import { SITE, CAPABILITIES, PROJECTS, METRICS, EXPERIENCE, SKILLS, PRINCIPLES, EXTRAS } from "./knowledge.js";
import { initAgent } from "./agent.js";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

/* ---------------- Rendering ---------------- */

function renderMarquee() {
  const items = ["Claude", "AWS Bedrock", "n8n", "LiteLLM", "MCP", "Next.js", "TypeScript", "Python", "PostgreSQL", "Qdrant", "Mem0", "LangGraph", "LiveKit", "WebRTC", "Azure AI Foundry", "Docker", "Activepieces", "FastAPI", "Prisma", "Redis", "LoRA / QLoRA", "ElevenLabs"];
  const html = items.map((t) => `<span>${esc(t)}</span>`).join("");
  $("#marquee").innerHTML = html + html; // duplicated for a seamless loop
}

const ICONS = {
  flow: '<circle cx="5" cy="6" r="2"/><circle cx="19" cy="18" r="2"/><path d="M7 6h4a3 3 0 0 1 3 3v6a3 3 0 0 0 3 3"/>',
  layers: '<path d="M12 3 3 8l9 5 9-5-9-5Z"/><path d="m3 13 9 5 9-5"/>',
  pipe: '<rect x="3" y="4" width="6" height="6" rx="1.5"/><rect x="15" y="14" width="6" height="6" rx="1.5"/><path d="M9 7h4a2 2 0 0 1 2 2v5"/>',
  stack: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M3 8.5h18M9 21h6M12 17v4"/>',
  wave: '<path d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4"/>',
  spark: '<path d="M12 3c.5 4.5 4.5 8.5 9 9-4.5.5-8.5 4.5-9 9-.5-4.5-4.5-8.5-9-9 4.5-.5 8.5-4.5 9-9Z"/>',
};

function renderCapabilities() {
  $("#capabilities").innerHTML = CAPABILITIES.map((c, i) => `
    <article class="cap glass spot reveal" style="transition-delay:${(i % 3) * 70}ms">
      <span class="cap-icon" aria-hidden="true"><svg viewBox="0 0 24 24">${ICONS[c.icon] ?? ""}</svg></span>
      <h3>${esc(c.title)}</h3>
      <p class="cap-summary">${esc(c.summary)}</p>
      <ul>${c.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
      <p class="cap-tools">${c.tools.map(esc).join('<span aria-hidden="true"> · </span>')}</p>
      ${c.work?.length ? `<p class="cap-work"><span>See it in</span>${c.work.map((id) => {
        const p = PROJECTS.find((x) => x.id === id);
        return p ? `<button type="button" data-case="${esc(p.id)}">${esc(p.short ?? p.title)}</button>` : "";
      }).join("")}</p>` : ""}
    </article>`).join("");
  $("#capabilities").addEventListener("click", (e) => {
    const b = e.target.closest("[data-case]");
    if (b) openCase(b.dataset.case);
  });
}

function renderProjects() {
  const cats = ["All", ...new Set(PROJECTS.map((p) => p.category))];
  $("#filters").innerHTML = cats.map((c, i) =>
    `<button type="button" role="tab" aria-selected="${i === 0}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");

  $("#projects").innerHTML = PROJECTS.map((p) => `
    <article tabindex="0" role="button" class="project glass spot reveal ${p.featured ? "featured" : ""}" data-id="${p.id}" data-cat="${esc(p.category)}" aria-label="Open case study: ${esc(p.title)}">
      <div class="p-main">
        <span class="kicker">${p.featured ? '<span class="status-dot"></span>' : ""}${esc(p.kicker)}</span>
        <h3>${esc(p.title)}</h3>
        <p class="tagline">${esc(p.tagline)}</p>
        ${p.featured ? `<div class="chips">${p.stack.slice(0, 9).map((s) => `<span class="chip">${esc(s)}</span>`).join("")}</div>` : ""}
        ${p.featured ? '<span class="more">Read the case study <i aria-hidden="true">→</i></span>' : ""}
      </div>
      <div class="p-side">
        <div class="pmetrics">${p.metrics.map(([v, l]) => `<div class="pm"><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join("")}</div>
        ${p.featured ? "" : `<div class="chips">${p.stack.slice(0, 6).map((s) => `<span class="chip">${esc(s)}</span>`).join("")}</div>`}
        ${p.featured ? "" : '<span class="more">Read the case study <i aria-hidden="true">→</i></span>'}
      </div>
    </article>`).join("");

  $("#filters").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-cat]");
    if (!b) return;
    $$("#filters button").forEach((x) => x.setAttribute("aria-selected", String(x === b)));
    const cat = b.dataset.cat;
    $$("#projects .project").forEach((card) => {
      card.hidden = !(cat === "All" || card.dataset.cat === cat);
      if (!card.hidden) card.classList.add("in");
    });
  });

  $("#projects").addEventListener("click", (e) => {
    const card = e.target.closest(".project");
    if (card) openCase(card.dataset.id);
  });
  $("#projects").addEventListener("keydown", (e) => {
    const card = e.target.closest(".project");
    if (card && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openCase(card.dataset.id); }
  });
}

/* ---------------- Case study dialog ---------------- */

const caseDialog = $("#case");

function openCase(id) {
  const i = PROJECTS.findIndex((x) => x.id === id);
  if (i < 0) return;
  const p = PROJECTS[i];
  const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  $("#case-body").innerHTML = `
    <p class="case-kicker">${esc(p.kicker)}</p>
    <h3 id="case-title">${esc(p.title)}</h3>
    <p class="tagline">${esc(p.tagline)}</p>
    <div class="pmetrics">${p.metrics.map(([v, l]) => `<div class="pm"><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join("")}</div>
    <h4>The problem</h4>
    <p class="problem">${esc(p.problem)}</p>
    <h4>What I built</h4>
    <ul class="built">${p.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
    <h4>Stack</h4>
    <div class="chips">${p.stack.map((s) => `<span class="chip">${esc(s)}</span>`).join("")}</div>
    ${p.url ? `<a class="btn btn-glass visit" href="${esc(p.url)}" target="_blank" rel="noopener">Visit ${esc(p.url.replace(/^https?:\/\//, ""))} ↗</a>` : ""}
    <nav class="case-nav" aria-label="More case studies">
      <button type="button" data-case="${esc(prev.id)}"><small>Previous</small>${esc(prev.title)}</button>
      <button type="button" data-case="${esc(next.id)}"><small>Next</small>${esc(next.title)}</button>
    </nav>
  `;
  if (!caseDialog.open) caseDialog.showModal();
  caseDialog.querySelector(".case-inner").scrollTop = 0;
  caseDialog.scrollTop = 0;
  history.replaceState(null, "", `#work/${p.id}`);
}

function initCase() {
  caseDialog.addEventListener("click", (e) => {
    if (e.target === caseDialog || e.target.closest("[data-close]")) return caseDialog.close();
    const b = e.target.closest("[data-case]");
    if (b) openCase(b.dataset.case);
  });
  caseDialog.addEventListener("close", () => {
    if (location.hash.startsWith("#work/")) history.replaceState(null, "", "#work");
  });
  // Shared links like /#work/sphaera open that case study directly.
  const m = location.hash.match(/^#work\/([\w-]+)/);
  if (m) {
    document.getElementById("work")?.scrollIntoView();
    openCase(m[1]);
  }
}

function metricValueHTML(m) {
  if (m.from) return `<span class="from">${esc(m.from)}</span><span class="arrow">→</span>${esc(m.to)}`;
  if (m.text) return esc(m.text);
  const final = `${m.prefix ?? ""}${m.decimals ? m.value.toFixed(m.decimals) : m.value.toLocaleString("en-US")}${m.suffix ?? ""}`;
  return `<span data-count="${m.value}" data-decimals="${m.decimals ?? 0}" data-prefix="${esc(m.prefix ?? "")}" data-suffix="${esc(m.suffix ?? "")}">${esc(final)}</span>`;
}

function renderBento() {
  $("#bento").innerHTML = METRICS.map((m, i) => `
    <div class="tile glass spot reveal ${m.size === "wide" ? "wide hl" : m.size === "wide-plain" ? "wide" : ""}" style="transition-delay:${(i % 4) * 60}ms">
      <div class="num">${metricValueHTML(m)}</div>
      <p>${esc(m.label)}</p>
    </div>`).join("");
}

function renderPrinciples() {
  $("#principle-list").innerHTML = PRINCIPLES.map((p, i) => `
    <div class="principle glass spot reveal" style="transition-delay:${i * 70}ms">
      <span class="idx">0${i + 1}</span>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.text)}</p>
    </div>`).join("");
}

function renderTimeline() {
  $("#timeline").innerHTML = EXPERIENCE.map((e) => `
    <li class="tl reveal">
      <div class="tl-when">${esc(e.period)}</div>
      <div class="tl-body">
        <h3>${esc(e.role)}</h3>
        <p class="co">${esc(e.company)}</p>
        <ul>${e.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}</ul>
      </div>
    </li>`).join("");
}

function renderStack() {
  $("#layers").innerHTML = SKILLS.map((s) => `
    <div class="layer glass reveal">
      <div class="layer-name">${esc(s.layer)}</div>
      <div class="chips">${s.items.map((it) => `<span class="chip">${esc(it)}</span>`).join("")}</div>
    </div>`).join("");
  $("#leadership").textContent = EXTRAS.leadership;
  $("#products").innerHTML = EXTRAS.products.map((p) => `<a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.name)}</a>`).join(", ");
  $("#award").textContent = EXTRAS.award;
  $("#education").textContent = EXTRAS.education;
}

function renderContact() {
  const mail = `mailto:${SITE.email}?subject=${encodeURIComponent("Let's work together")}`;
  $("#email-btn").href = mail;
  $("#email-btn").textContent = `Email ${SITE.email}`;
  $("#copy-email").addEventListener("click", copyEmail);

  const links = [
    ["LinkedIn", SITE.links.linkedin],
    ["GitHub", SITE.links.github],
    ["Download CV", SITE.links.cv],
  ].filter(([, url]) => url);
  $("#socials").innerHTML = links.map(([label, url]) =>
    `<a href="${esc(url)}" ${label === "Download CV" ? "download" : 'target="_blank" rel="noopener"'}>${esc(label)} ↗</a>`).join("");

  $$("[data-cv]").forEach((a) => {
    if (SITE.links.cv) { a.href = SITE.links.cv; a.setAttribute("download", ""); }
    else a.remove();
  });
  // Hide every CV link until the PDF actually exists, so nobody hits a 404.
  if (SITE.links.cv) {
    fetch(SITE.links.cv, { method: "HEAD" })
      .then((r) => { if (!r.ok) throw 0; })
      .catch(() => $$(`[data-cv], #socials a[href="${SITE.links.cv}"]`).forEach((a) => a.remove()));
  }
  $("#footer-links").innerHTML = [["LinkedIn", SITE.links.linkedin], ["GitHub", SITE.links.github]]
    .filter(([, url]) => url)
    .map(([label, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${label}</a>`).join("");
  $("#year").textContent = new Date().getFullYear();
}

/* ---------------- Architecture diagram ---------------- */

const FLOW_INFO = {
  email: ["Email", "Connected through OAuth with draft-only access: the agent can prepare replies but never send them on its own."],
  calendar: ["Calendar", "Meetings and free time feed the agent, which turns priorities into scheduled focus time."],
  chat: ["Chat apps", "WhatsApp, Telegram and team chat come in as signals. Read-only by default, so the agent never speaks for anyone without approval."],
  meetings: ["Meetings & calls", "Recordings are transcribed, including mixed languages, and turned into decisions and follow-ups."],
  crm: ["CRM & data", "Adds context on people, deals and history to every signal."],
  router: ["Orchestrator", "n8n workflows route every incoming signal, handle retries and errors, and screen content for prompt injection before any model sees it."],
  gateway: ["Model gateway", "Every model call goes through one gateway with per-key budgets, spend caps and key rotation. Tools sit behind MCP with least-privilege access, so no API keys live in client apps."],
  llm: ["LLM", "Claude or GPT does the reasoning, picked per task for quality and cost."],
  memory: ["Memory", "Long-term memory and retrieval on a vector store, with privacy labels on what can be remembered."],
  priority: ["Decision engine", "Business rules turned into a scoring service. It runs in shadow mode and gets back-tested before cutover, with a rollback ready."],
  approval: ["Human approval", "Nothing goes out without a person. Every AI-suggested action needs approval, and an emergency lock can stop everything."],
  drafts: ["Drafts", "Replies wait as drafts. A human reviews and sends every one."],
  tasks: ["Tasks & updates", "Approved actions become tasks, CRM updates and calendar changes."],
  reports: ["Reports", "Daily priorities, summaries and dashboards, including what the AI cost to run."],
};

function initFlow() {
  const svg = $("#flow");
  const info = $("#flow-info");
  if (!svg) return;
  const select = (node) => {
    const [title, text] = FLOW_INFO[node.dataset.node] ?? [];
    if (!title) return;
    $$(".node", svg).forEach((n) => n.classList.toggle("active", n === node));
    info.innerHTML = `<p class="flow-info-title">${esc(title)}</p><p>${esc(text)}</p>`;
  };
  svg.addEventListener("click", (e) => {
    const node = e.target.closest(".node");
    if (node) select(node);
  });
  svg.addEventListener("keydown", (e) => {
    const node = e.target.closest(".node");
    if (node && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); select(node); }
  });
  select($('.node[data-node="router"]', svg));
  if (reduceMotion && svg.pauseAnimations) svg.pauseAnimations();
}

/* ---------------- Command palette ---------------- */

let agent;
const palette = $("#palette");
const pInput = $("#palette-q");
const pList = $("#palette-list");
let pItems = [];
let pIndex = 0;

function commands() {
  const go = (id) => () => document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  const list = [
    { label: "Ask my AI agent", hint: "Action", run: () => agent?.focus() },
    { label: "Copy email address", hint: "Action", run: copyEmail },
    { label: "Send an email", hint: "Action", run: () => { location.href = `mailto:${SITE.email}`; } },
  ];
  if ($("[data-cv]")) list.push({ label: "Download CV", hint: "Action", run: () => { const a = document.createElement("a"); a.href = SITE.links.cv; a.download = ""; a.click(); } });
  if (SITE.links.linkedin) list.push({ label: "Open LinkedIn", hint: "Link", run: () => window.open(SITE.links.linkedin, "_blank", "noopener") });
  if (SITE.links.github) list.push({ label: "Open GitHub", hint: "Link", run: () => window.open(SITE.links.github, "_blank", "noopener") });
  list.push(
    { label: "What I build", hint: "Go to", run: go("build") },
    { label: "Selected work", hint: "Go to", run: go("work") },
    { label: "Impact", hint: "Go to", run: go("impact") },
    { label: "Architecture", hint: "Go to", run: go("architecture") },
    { label: "How I build", hint: "Go to", run: go("principles") },
    { label: "Experience", hint: "Go to", run: go("experience") },
    { label: "Stack", hint: "Go to", run: go("stack") },
    { label: "Contact", hint: "Go to", run: go("contact") },
  );
  for (const p of PROJECTS) list.push({ label: p.title, hint: "Case study", run: () => openCase(p.id) });
  for (const c of CAPABILITIES) list.push({ label: c.title, hint: "Capability", run: go("build") });
  return list;
}

function renderPalette() {
  const q = pInput.value.trim().toLowerCase();
  pItems = commands().filter((c) => !q || `${c.label} ${c.hint}`.toLowerCase().includes(q));
  pIndex = Math.min(pIndex, Math.max(0, pItems.length - 1));
  pList.innerHTML = pItems.length
    ? pItems.map((c, i) => `<li role="option" data-i="${i}" aria-selected="${i === pIndex}"><span>${esc(c.label)}</span><small>${esc(c.hint)}</small></li>`).join("")
    : '<li class="empty">No results</li>';
  pList.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
}

function openPalette() {
  if (palette.open) return;
  pInput.value = "";
  pIndex = 0;
  renderPalette();
  palette.showModal();
  pInput.focus();
}

function runPalette(i) {
  const c = pItems[i];
  if (!c) return;
  palette.close();
  setTimeout(c.run, 60);
}

function initPalette() {
  $$(".mod-key").forEach((k) => { k.textContent = isMac ? "⌘" : "Ctrl"; });
  $("#open-palette").addEventListener("click", openPalette);
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      palette.open ? palette.close() : openPalette();
    }
  });
  pInput.addEventListener("input", () => { pIndex = 0; renderPalette(); });
  pInput.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); pIndex = (pIndex + 1) % Math.max(1, pItems.length); renderPalette(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); pIndex = (pIndex - 1 + pItems.length) % Math.max(1, pItems.length); renderPalette(); }
    else if (e.key === "Enter") { e.preventDefault(); runPalette(pIndex); }
  });
  pList.addEventListener("click", (e) => {
    const li = e.target.closest("li[data-i]");
    if (li) runPalette(Number(li.dataset.i));
  });
  palette.addEventListener("click", (e) => { if (e.target === palette) palette.close(); });
}

/* ---------------- Utilities ---------------- */

let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
}

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(SITE.email);
    toast("Email copied to clipboard");
  } catch {
    toast(SITE.email);
  }
}

function animateCount(el) {
  const target = Number(el.dataset.count);
  const decimals = Number(el.dataset.decimals);
  const { prefix, suffix } = el.dataset;
  const dur = 1400;
  const start = performance.now();
  const fmt = (v) => `${prefix}${decimals ? v.toFixed(decimals) : Math.round(v).toLocaleString("en-US")}${suffix}`;
  const tick = (now) => {
    const t = Math.min(1, (now - start) / dur);
    const eased = 1 - Math.pow(1 - t, 4);
    el.textContent = fmt(target * eased);
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function initReveal() {
  if (reduceMotion || !("IntersectionObserver" in window)) {
    $$(".reveal").forEach((el) => el.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("in");
      entry.target.querySelectorAll("[data-count]").forEach(animateCount);
      io.unobserve(entry.target);
    }
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal").forEach((el) => io.observe(el));
}

function initSpotlight() {
  document.addEventListener("pointermove", (e) => {
    const card = e.target.closest?.(".spot");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  }, { passive: true });
}

function initNav() {
  const nav = $("#nav");
  const links = $$(".nav-links a");
  const onScroll = () => nav.classList.toggle("scrolled", scrollY > 30);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`));
      }
    }
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => io.observe(s));
}

/* ---------------- Starfield ---------------- */

function initStars() {
  const canvas = $("#stars");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let w, h, dpr, stars = [];
  const shooting = [];
  const mouse = { x: -9999, y: -9999 };
  let nextShot = performance.now() + 1500;

  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = innerWidth; h = innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(320, Math.round((w * h) / 4200));
    stars = Array.from({ length: n }, () => {
      const depth = Math.random(); // 0 = far, 1 = near
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.35 + depth * 1.05,
        a: 0.25 + depth * 0.6,
        depth,
        tw: Math.random() * Math.PI * 2,
        ts: 0.6 + Math.random() * 1.8,
        vx: (Math.random() - 0.5) * 0.04 * (0.3 + depth),
        vy: (Math.random() - 0.5) * 0.04 * (0.3 + depth),
      };
    });
  }

  function spawnShot() {
    const fromLeft = Math.random() < 0.5;
    const angle = Math.PI / 7 + Math.random() * Math.PI / 9; // shallow downward dive
    const speed = 11 + Math.random() * 7;
    shooting.push({
      x: fromLeft ? Math.random() * w * 0.6 : w * 0.4 + Math.random() * w * 0.6,
      y: Math.random() * h * 0.45,
      vx: Math.cos(angle) * speed * (fromLeft ? 1 : -1),
      vy: Math.sin(angle) * speed,
      len: 140 + Math.random() * 120,
      life: 1,
    });
  }

  function draw(t) {
    ctx.clearRect(0, 0, w, h);
    const sy = scrollY;

    for (const s of stars) {
      if (!reduceMotion) {
        s.x += s.vx; s.y += s.vy;
        if (s.x < -4) s.x = w + 4; else if (s.x > w + 4) s.x = -4;
        if (s.y < -4) s.y = h + 4; else if (s.y > h + 4) s.y = -4;
      }
      // Near stars move more with scroll: gentle parallax through the whole page.
      const y = (((s.y - sy * (0.04 + s.depth * 0.12)) % h) + h) % h;
      const twinkle = reduceMotion ? 1 : 0.65 + 0.35 * Math.sin(s.tw + (t / 1000) * s.ts);
      const alpha = s.a * twinkle;

      const dm = Math.hypot(s.x - mouse.x, y - mouse.y);
      if (dm < 150 && s.depth > 0.35) {
        ctx.strokeStyle = `rgba(255,255,255,${0.16 * (1 - dm / 150)})`;
        ctx.lineWidth = 0.6;
        ctx.beginPath(); ctx.moveTo(s.x, y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
      }
      ctx.fillStyle = `rgba(255,255,255,${alpha})`;
      ctx.beginPath(); ctx.arc(s.x, y, s.r, 0, Math.PI * 2); ctx.fill();
      if (s.r > 1.1) { // a soft halo on the brightest stars
        ctx.fillStyle = `rgba(255,255,255,${alpha * 0.12})`;
        ctx.beginPath(); ctx.arc(s.x, y, s.r * 3.2, 0, Math.PI * 2); ctx.fill();
      }
    }

    if (reduceMotion) return;
    if (t > nextShot) { spawnShot(); nextShot = t + 2800 + Math.random() * 4200; }
    for (let i = shooting.length - 1; i >= 0; i--) {
      const m = shooting[i];
      m.x += m.vx; m.y += m.vy; m.life -= 0.014;
      const mag = Math.hypot(m.vx, m.vy);
      const tx = m.x - (m.vx / mag) * m.len, ty = m.y - (m.vy / mag) * m.len;
      const g = ctx.createLinearGradient(m.x, m.y, tx, ty);
      g.addColorStop(0, `rgba(255,255,255,${0.9 * m.life})`);
      g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.strokeStyle = g; ctx.lineWidth = 1.4; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(tx, ty); ctx.stroke();
      ctx.fillStyle = `rgba(255,255,255,${m.life})`;
      ctx.beginPath(); ctx.arc(m.x, m.y, 1.5, 0, Math.PI * 2); ctx.fill();
      if (m.life <= 0 || m.x < -300 || m.x > w + 300 || m.y > h + 300) shooting.splice(i, 1);
    }
  }

  let raf;
  const loop = (t) => { draw(t); raf = requestAnimationFrame(loop); };
  resize();
  addEventListener("resize", () => { resize(); if (reduceMotion) draw(0); });
  addEventListener("pointermove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
  document.addEventListener("pointerleave", () => { mouse.x = mouse.y = -9999; });
  if (reduceMotion) {
    draw(0);
    addEventListener("scroll", () => draw(0), { passive: true });
    return;
  }
  document.addEventListener("visibilitychange", () => {
    cancelAnimationFrame(raf);
    if (!document.hidden) raf = requestAnimationFrame(loop);
  });
  raf = requestAnimationFrame(loop);
}

/* ---------------- Boot ---------------- */

renderMarquee();
renderCapabilities();
renderProjects();
renderBento();
renderPrinciples();
renderTimeline();
renderStack();
renderContact();
initFlow();
initPalette();
initReveal();
initSpotlight();
initNav();
initStars();
initCase();
agent = initAgent();
window.__booted = true;
