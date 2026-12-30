// On-page AI agent.
// Uses /api/chat (Claude, see api/chat.js) when deployed; falls back to local answers otherwise.
import { LOCAL_ANSWERS, SITE } from "./knowledge.js";

const MAX_TURNS = 10;

export function initAgent() {
  const log = document.getElementById("agent-log");
  const form = document.getElementById("agent-form");
  const input = document.getElementById("agent-q");
  const chips = document.getElementById("agent-chips");
  const sendBtn = form.querySelector(".send");
  if (!log || !form) return;

  const history = [];
  let apiAvailable = true;
  let busy = false;

  const scrollDown = () => { log.scrollTop = log.scrollHeight; };
  scrollDown();

  function addMessage(role, text) {
    const el = document.createElement("div");
    el.className = `msg ${role}`;
    const p = document.createElement("p");
    p.textContent = text;
    el.appendChild(p);
    log.appendChild(el);
    scrollDown();
    return el;
  }

  function addTyping() {
    const el = document.createElement("div");
    el.className = "msg bot";
    el.innerHTML = '<span class="typing" aria-label="Typing"><i></i><i></i><i></i></span>';
    log.appendChild(el);
    scrollDown();
    return el;
  }

  async function typeInto(el, text, meta) {
    el.innerHTML = "";
    const p = document.createElement("p");
    el.appendChild(p);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      p.textContent = text;
    } else {
      const step = Math.max(2, Math.round(text.length / 140));
      for (let i = 0; i < text.length; i += step) {
        p.textContent = text.slice(0, i + step);
        scrollDown();
        await new Promise((r) => setTimeout(r, 12));
      }
    }
    if (meta) {
      const m = document.createElement("span");
      m.className = "meta";
      m.textContent = meta;
      el.appendChild(m);
    }
    scrollDown();
  }

  async function askApi() {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 30000);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.slice(-MAX_TURNS * 2) }),
        signal: ctrl.signal,
      });
      if (res.status === 404 || res.status === 405 || res.status === 501) {
        apiAvailable = false;
        return null;
      }
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.reply) return null;
      return data.reply;
    } catch {
      return null;
    } finally {
      clearTimeout(timer);
    }
  }

  async function send(q) {
    q = q.trim();
    if (!q || busy) return;
    busy = true;
    sendBtn.disabled = true;
    input.value = "";

    addMessage("user", q);
    history.push({ role: "user", content: q });
    const typing = addTyping();

    let reply = null;
    let meta = "";
    if (apiAvailable && location.protocol.startsWith("http")) {
      reply = await askApi();
      if (reply) meta = "answered by Claude";
    }
    if (!reply) {
      await new Promise((r) => setTimeout(r, 450));
      reply = localAnswer(q);
      meta = "instant answer";
    }

    history.push({ role: "assistant", content: reply });
    await typeInto(typing, reply, meta);
    busy = false;
    sendBtn.disabled = false;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    send(input.value);
  });

  chips?.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-q]");
    if (b) send(b.dataset.q);
  });

  return {
    focus() {
      document.getElementById("agent")?.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => input.focus({ preventScroll: true }), 400);
    },
    ask: send,
  };
}

export function localAnswer(q) {
  const s = q.toLowerCase();
  if (/^(hi|hey|hello|salam|assalam|yo|sup)\b/.test(s) && s.length < 24) {
    return "Hi! I can tell you what Owais builds (AI automation, agent architectures, pipelines and full-stack systems), his stack, his results or how to work with him. What would you like to know?";
  }

  let best = null;
  let bestScore = 0;
  for (const entry of LOCAL_ANSWERS) {
    let score = 0;
    for (const k of entry.keys) {
      if (s.includes(k)) score += k.length > 4 ? 2 : 1;
    }
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }
  if (best) return best.answer;
  return `I don't have a detailed answer for that one. Owais can tell you directly: ${SITE.email}. You can also ask me what he builds, his stack, ML work, safety approach or results.`;
}
