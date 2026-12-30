// Single source of truth for the portfolio content.
// Used by the page (rendering + offline chat) and by api/chat.js (Claude system prompt).
// Edit this file to update the site.
//
// The page leads with capabilities (CAPABILITIES), then the full case studies (PROJECTS).

export const SITE = {
  name: "Muhammad Owais Shaikh",
  short: "Owais Shaikh",
  role: "Senior Full-Stack AI/ML Engineer & AI/ML Team Lead",
  company: "REMAP.ai",
  location: "Karachi, Pakistan",
  email: "owaissheikh207@gmail.com",
  // Fill these in. Empty links are hidden on the page.
  links: {
    linkedin: "https://www.linkedin.com/in/owais-shaikh-6433aa181/",
    github: "https://github.com/TheOwaisShaikh",
    cv: "assets/Owais_Shaikh_Resume.pdf",
  },
};

export const SUMMARY =
  "Senior full-stack AI/ML engineer with 6+ years of experience, currently leading a team of 10 AI/ML engineers at REMAP.ai. " +
  "He designs and builds business AI automation, AI agent architectures, automated data and ML pipelines, and the full-stack systems around them. " +
  "He works across the whole stack, from LLMs and n8n to Next.js, PostgreSQL, AWS and Azure, and builds safety in from the start " +
  "with approval steps, least-privilege access and spend caps.";

// What he builds, described at the level of capabilities rather than individual projects.
export const CAPABILITIES = [
  {
    icon: "flow",
    title: "Business AI automation",
    work: ["puppet-ai", "paywrite", "personal-os"],
    summary: "Agents that take repetitive work off a team's plate, across email, WhatsApp, Telegram, CRM and voice.",
    points: [
      "Lead response, qualification and follow-up",
      "Billing reminders and collections",
      "Inbox triage, scheduling and reporting",
      "Human approval before anything goes out",
    ],
    tools: ["n8n", "Activepieces", "Claude", "OpenAI", "WhatsApp & Telegram APIs"],
  },
  {
    icon: "layers",
    title: "AI agent architecture",
    work: ["personal-os"],
    summary: "Production agent systems designed end to end: how models, tools, memory and people fit together.",
    points: [
      "Model routing through a gateway with spend caps",
      "RAG and long-term memory on vector stores",
      "Tool access over MCP with least privilege",
      "Prompt-injection screening, audit logs and approvals",
    ],
    tools: ["Claude", "AWS Bedrock", "LiteLLM", "MCP", "LangGraph", "Mem0", "Qdrant"],
  },
  {
    icon: "pipe",
    title: "Automated pipelines",
    work: ["personal-os", "taskforge"],
    summary: "Data, document and workflow pipelines that run on schedule and recover on their own.",
    points: [
      "ETL and webhook pipelines with validation and retries",
      "Document processing with OCR and classification",
      "LLM scoring pipelines, shadow-tested before cutover",
      "Watchdogs, monitoring and alerts",
    ],
    tools: ["Python", "n8n", "PostgreSQL", "Redis", "Docker"],
  },
  {
    icon: "stack",
    title: "Full-stack systems",
    work: ["sphaera", "taskforge"],
    summary: "The platforms around the AI: multi-tenant apps, dashboards, APIs and integrations.",
    points: [
      "Multi-tenant SaaS with role-based access and SSO",
      "Two-way CRM, mail and calendar integrations",
      "Dashboards for operations, finance and AI cost",
      "CI/CD on AWS and Azure",
    ],
    tools: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Azure", "AWS"],
  },
  {
    icon: "wave",
    title: "Voice & real-time AI",
    work: ["whisper-coaching", "revring"],
    summary: "AI that talks and listens: calling agents, live transcription and real-time call tooling.",
    points: [
      "Outbound and follow-up AI calling agents",
      "Live transcription, including mixed Urdu and English",
      "Real-time video and phone calls over WebRTC and SIP",
    ],
    tools: ["LiveKit", "WebRTC", "SIP", "ElevenLabs", "Azure AI Speech", "Whisper"],
  },
  {
    icon: "spark",
    title: "Machine learning",
    work: ["revring"],
    summary: "Model work for when an API call isn't enough.",
    points: [
      "Fine-tuning open models with LoRA and QLoRA",
      "Embeddings, RAG and semantic search",
      "NLP and classification models",
      "Evaluation sets that measure real accuracy",
    ],
    tools: ["Python", "LoRA / QLoRA", "FAISS", "Qdrant", "LangChain"],
  },
];

// Full case studies, straight from the CV. Each card on the page opens one.
export const PROJECTS = [
  {
    id: "personal-os",
    short: "Personal OS",
    featured: true,
    kicker: "Live · 7 executive clients",
    title: "AI Executive Assistant (Personal OS)",
    tagline:
      "A private AI chief of staff that reads a leader's email, calendar, WhatsApp, meetings and CRM, decides what matters, and hands back a prioritised day. It acts only with the owner's approval.",
    category: "Agents",
    metrics: [
      ["7", "executive clients"],
      ["~37", "n8n workflows per client"],
      ["94.1%", "agreement with owner"],
      ["$0.0006", "per signal scored"],
    ],
    stack: ["n8n", "OpenClaw", "Claude on Bedrock", "LiteLLM", "Activepieces MCP", "Mem0", "Qdrant", "Twenty CRM", "Next.js 16", "PostgreSQL", "Docker", "Dokploy", "AWS"],
    problem:
      "Founders and executives drown in email, WhatsApp, meetings and CRM updates. They needed an assistant that could decide what matters without ever acting on its own.",
    bullets: [
      "Built and deployed for 7 executive clients, each on a dedicated AWS server with Dokploy and Docker, connected to Gmail, Outlook, calendars, WhatsApp, meeting recordings and Twenty CRM.",
      "Agent layer on n8n workflows (about 37 per client) and OpenClaw agents. A routing engine turns incoming emails and messages into priorities (P1 to P4), decision cards and calendar focus blocks.",
      "All model traffic goes through a LiteLLM gateway to Claude (Haiku, Sonnet) and Titan embeddings on AWS Bedrock, with per-key budgets, spend caps and key rotation.",
      "Activepieces is the single OAuth entry point for AI clients (Claude, MausBot, OpenClaw), with internal tools exposed as MCP servers behind it, so no API keys sit in client apps.",
      "Deployed OpenMausBot, a multi-device agent app for Mac, iPhone and iPad, with long-term memory (Mem0 on Qdrant over MCP) and a Next.js dashboard exposing a 49-tool MCP endpoint for Claude.",
      "Safety in code and permissions, not just prompts: draft-only Gmail, read-only WhatsApp, owner approval for every AI-suggested task, a Reader agent against prompt injection, privacy labels on memory, an emergency lock, and secrets in Infisical.",
      "Turned a founder's scoring framework into a live Python and Postgres service using shadow mode, a two-week back-test and a cutover with rollback: 1,397 signals scored with zero errors at about $0.0006 each. After auditing 292 live signals, raised agreement with the owner from 88.6% to 94.1%.",
      "Replication kit (survey importer, base install of 20 workflows and 30 tables, one-command installer, 8-phase playbook with a Claude Code skill) so new clients are set up from the repo, not by hand.",
      "Ran production for all 7 servers: fixed 47 out-of-memory crashes by cutting one workflow run from 250 MB to 2.5 MB, restored all models after a Bedrock 403 outage, moved transcription to Groq Whisper at about $0.04 per audio hour, and added a watchdog with Discord alerts.",
    ],
  },
  {
    id: "sphaera",
    short: "Sphaera",
    kicker: "Live · apex.sphaera.tech",
    url: "https://apex.sphaera.tech",
    title: "Sphaera: AI Sales & Ops Platform",
    tagline:
      "A live, multi-tenant CRM and operations platform for a real-estate sales company: leads, pipeline, inventory, video and phone calls, finance and executive reporting, with an in-app AI assistant.",
    category: "Full-stack",
    metrics: [
      ["~65", "tenant-scoped routes"],
      ["75", "finance API endpoints"],
      ["5,400", "ledger rows migrated"],
    ],
    stack: ["Next.js 14", "TypeScript", "Prisma", "Azure SQL", "LiveKit", "Azure AI Speech", "OpenAI", "HubSpot API", "Microsoft Graph", "GitHub Actions"],
    problem:
      "A real-estate sales team was running on disconnected tools. They needed one system for leads, calls, inventory and finance, with AI that works from their own data.",
    bullets: [
      "Lead management with scoring, duplicate detection and merging, and a full activity timeline of emails, calls, meetings, WhatsApp, SMS, page views and marketing email.",
      "Real-time two-way HubSpot sync using webhooks and scheduled jobs, including edits and deletions, split into short steps to stay within Azure's 45-second request limit with targeted retries.",
      "Browser phone calling over WebRTC and SIP, Outlook mail and calendar through Microsoft Graph, and Microsoft Entra ID single sign-on.",
      "Janus, an in-app AI assistant that answers from leads, pipeline and company documents, flags conflicting documents to a manager, drafts emails, prepares agents before meetings, writes recaps and builds proposals from live inventory.",
      "Rebuilt a standalone Python and SQLite finance app inside Sphaera with full feature parity: about 45 tables, 75 API endpoints and 22 screens, including CEO overview, ledger explorer, budget vs actual, cash forecasting and payroll import.",
      "Multi-tenancy with every query scoped to the right organization through a Prisma Client Extension across about 65 routes, role-based access, audit logging and per-user feature flags.",
      "Deployed on Azure Static Web Apps through GitHub Actions CI/CD, with an internal cost dashboard for Azure spend per resource, AI token usage and speech cost per call.",
    ],
  },
  {
    id: "whisper-coaching",
    short: "Whisper coaching",
    kicker: "Real-time · inside Sphaera",
    title: "Live Call Monitoring & Whisper Coaching",
    tagline:
      "Managers join agent and client video calls unseen and coach the agent by voice in real time. The client never sees the manager and can never hear the coaching.",
    category: "Real-time",
    metrics: [
      ["2", "rooms per call"],
      ["$0.04", "per call transcribed"],
      ["0.2", "CPU for 10 live calls"],
    ],
    stack: ["LiveKit", "WebRTC SFU", "Next.js", "TypeScript", "Prisma", "Redis", "Caddy", "Docker Compose", "Azure AI Speech"],
    problem:
      "Sales managers wanted to coach new agents during live client calls without the client ever knowing, and with permissions that cannot be bypassed from the browser.",
    bullets: [
      "Permissions enforced on the media server, not the browser. Each call has a main room and a coaching room, and each role gets a short-lived signed LiveKit token with only the rights it needs.",
      "Live Calls dashboard refreshed every 10 seconds, push-to-talk coaching that mutes on release, live captions over a LiveKit data channel, and an end-call control that closes both rooms.",
      "Every monitoring session, call start and end, link share and notes edit goes to an audit log. Client consent is stored with time, IP and browser.",
      "Client join links carry a random 24-byte secret; only its SHA-256 hash is stored, checked with a constant-time comparison to block timing attacks.",
      "A server-side bot records each call and transcribes mixed Urdu and English with speaker labels at about $0.04 per call. Mixing speakers into one stream halved transcription cost.",
      "Self-hosted on an Azure VM with Docker Compose and load-tested 10 concurrent calls (20 people) at about 0.2 CPU, with a written scaling plan.",
    ],
  },
  {
    id: "taskforge",
    short: "TaskForge",
    kicker: "Platform · automation discovery",
    title: "TaskForge",
    tagline:
      "A company-wide task platform that tracks how work actually gets done, then uses AI to find repeated, time-consuming work and recommend how to automate it.",
    category: "AI analytics",
    metrics: [
      ["Map-reduce", "LLM insights"],
      ["3", "access roles"],
    ],
    stack: ["Next.js", "Azure Static Web Apps", "Azure Dataverse", "Azure AI Foundry", "Microsoft Graph"],
    problem:
      "Companies know they should automate, but not what. TaskForge links each task to the actions taken and the outcome, so automation opportunities come from real data.",
    bullets: [
      "Per-task start and stop time tracking, with weekly and monthly AI productivity insights using a map-reduce LLM pattern.",
      "Process-roadmap reports that recommend automation opportunities for each team member.",
      "Role-based access (Admin, Department Head, Member), org hierarchy, Kanban and sprints, task handoffs, an AI assistant and post-meeting briefs.",
      "Outlook and Teams sync through Microsoft Graph, and a Salesforce task migration script.",
    ],
  },
  {
    id: "puppet-ai",
    short: "Puppet AI",
    kicker: "Agent · real estate",
    title: "Puppet AI: WhatsApp & Telegram Lead Agent",
    tagline:
      "A multi-channel AI agent handling 3,000+ messages a day with no human involvement, and following up by voice.",
    category: "Automation",
    metrics: [
      ["3,000+", "messages / day"],
      ["4h → 30s", "lead response"],
    ],
    stack: ["n8n", "OpenAI", "Bland.ai", "Redis", "WhatsApp Business API", "Telegram Bot API", "GoHighLevel"],
    problem:
      "Real-estate leads went cold waiting hours for a reply. Every minute of delay cost deals.",
    bullets: [
      "n8n workflows for intent classification, with Redis holding conversation context.",
      "Bland.ai voice calls for follow-ups when a lead goes quiet.",
      "Deployed for a real estate client and cut lead response time from 4 hours to 30 seconds.",
    ],
  },
  {
    id: "paywrite",
    short: "Paywrite billing",
    kicker: "Agent · fintech",
    title: "AI Billing Assistant for Paywrite",
    tagline:
      "Personalised payment reminders and invoice summaries over WhatsApp and Telegram, written by Claude, escalating to a voice call when needed.",
    category: "Automation",
    metrics: [
      ["+38%", "payment collection"],
      ["0", "manual reconciliation"],
    ],
    stack: ["n8n", "Claude API", "WhatsApp Business API", "Telegram Bot API", "Stripe", "PostgreSQL"],
    problem: "Unpaid invoices and manual reconciliation were eating the finance team's week.",
    bullets: [
      "Claude writes personalised reminders and invoice summaries for each customer.",
      "Unpaid invoices escalate from message, to internal alert, to a Bland.ai voice call.",
      "Improved payment collection by 38% and removed manual reconciliation.",
    ],
  },
  {
    id: "revring",
    short: "RevringAI calling",
    kicker: "Voice AI · revring.ai",
    url: "https://revring.ai",
    title: "AI Calling Agents (RevringAI)",
    tagline:
      "Outbound and follow-up sales calls with natural ElevenLabs voices, n8n call workflows and CRM updates after every call.",
    category: "Voice AI",
    metrics: [
      ["92%", "lead-qualification accuracy"],
      ["+15%", "better responses after LoRA"],
    ],
    stack: ["Bland.ai", "n8n", "OpenAI", "Claude", "ElevenLabs", "GoHighLevel", "Mistral 7B", "Qdrant"],
    problem: "Sales teams needed to call and qualify far more leads than humans could reach.",
    bullets: [
      "Lead-qualification prompts for GPT-4 and Claude, tested with few-shot examples and step-by-step reasoning, reached 92% accuracy.",
      "n8n workflows connecting calls with GoHighLevel CRM, handling large volumes of lead conversations and webhook events each day.",
      "Fine-tuned Mistral 7B with LoRA and QLoRA for 15% better responses, and built RAG pipelines with Qdrant and PostgreSQL.",
    ],
  },
];

export const METRICS = [
  { value: 10, suffix: "", label: "AI/ML engineers I lead at REMAP.ai", size: "sm" },
  { value: 7, suffix: "", label: "executives running their day on an AI assistant I built", size: "sm" },
  { from: "4h", to: "30s", label: "lead response time after automating it with a WhatsApp + Telegram agent", size: "wide" },
  { value: 94.1, decimals: 1, suffix: "%", label: "AI prioritisation accuracy, up from 88.6%", size: "sm" },
  { value: 3000, suffix: "+", label: "messages a day handled with no human involved", size: "sm" },
  { value: 38, prefix: "+", suffix: "%", label: "payment collection with an AI billing assistant", size: "sm" },
  { text: "$0.0006", label: "per signal scored, across 1,397 signals with zero errors", size: "sm" },
  { from: "250 MB", to: "2.5 MB", label: "memory per workflow run, ending 47 out-of-memory crashes", size: "wide" },
  { value: 6, suffix: "+", label: "years shipping AI, ML and automation, from NLP models to production agents", size: "wide-plain" },
];

// Results, described without client names (also feeds the AI agent's knowledge).
export const RESULTS = [
  "Lead response time cut from 4 hours to 30 seconds with a WhatsApp and Telegram lead agent.",
  "3,000+ messages a day handled with no human involved.",
  "AI prioritisation agreement with the business owner raised from 88.6% to 94.1% after auditing live data.",
  "1,397 signals scored with zero errors at about $0.0006 each, after shadow mode and a back-test.",
  "Memory per workflow run cut from 250 MB to 2.5 MB, ending 47 out-of-memory crashes.",
  "Payment collection up 38% with an AI billing assistant, and manual reconciliation removed.",
  "Lead engagement up 35% from A/B-tested voice agent prompts.",
  "92% lead-qualification accuracy from GPT-4 and Claude prompts with evaluation sets.",
  "15% better responses after fine-tuning Mistral 7B with LoRA and QLoRA.",
  "Calls transcribed for about $0.04 each, in mixed Urdu and English.",
  "An AI executive assistant running every day for 7 executives.",
];

export const EXPERIENCE = [
  {
    role: "Senior Full-Stack AI/ML Engineer & AI/ML Team Lead",
    company: "REMAP.ai",
    period: "Jan 2026 — Present",
    points: [
      "Lead a team of 10 AI/ML engineers: plan and assign work, review code and pull requests, and mentor engineers on agent design, n8n, LLM evaluation and safe production practices.",
      "Own technical delivery from first call and scoping through build, deployment and handover, working directly with founders.",
      "Set the architecture standards for AI systems: model routing with spend caps, least-privilege access, owner-approval steps, secrets management and audit logging.",
      "Run production servers, and write the runbooks, playbooks and install kits the team uses to deploy the same way every time.",
    ],
  },
  {
    role: "Senior Full-Stack AI/ML Engineer",
    company: "RevringAI",
    period: "Mar 2024 — Dec 2025",
    points: [
      "Designed and built AI voice and messaging agents for sales teams, from prompt design and testing to deployment and monitoring.",
      "Wrote prompts and evaluation sets for GPT-4 and Claude, reaching 92% accuracy in lead qualification.",
      "Fine-tuned Mistral 7B with LoRA and QLoRA (15% better responses) and built RAG pipelines with Qdrant and PostgreSQL.",
    ],
  },
  {
    role: "Senior Full-Stack AI/ML Engineer",
    company: "Remap",
    period: "Feb 2022 — Mar 2024",
    points: [
      "Wrote and A/B tested voice agent prompts, raising lead engagement by 35%.",
      "Built n8n workflows across SMS, email and voice with routing and error recovery.",
      "Built document processing pipelines with OCR and CNN-based classification.",
    ],
  },
  {
    role: "Machine Learning Engineer",
    company: "AimNode Technologies",
    period: "Jan 2021 — Jan 2022",
    points: [
      "Built automation systems connecting AI models, CRMs and databases using n8n, Zapier and Make.com.",
      "Wrote Python ETL scripts and webhook workflows with validation, error handling and retries.",
    ],
  },
  {
    role: "Machine Learning Engineer",
    company: "Alt Academy",
    period: "Feb 2019 — Dec 2020",
    points: [
      "Built Python and Django student management apps with personalised learning path recommendations.",
      "Trained NLP models on educational data and built FAISS semantic search over course documents.",
    ],
  },
];

export const SKILLS = [
  { layer: "Agents & LLMs", items: ["Claude", "OpenAI", "AWS Bedrock", "Azure AI Foundry", "LiteLLM", "OpenClaw", "MCP", "Mem0", "LangChain", "LangGraph", "RAG", "LLM evaluation", "LoRA / QLoRA", "Claude Code"] },
  { layer: "Automation", items: ["n8n", "Activepieces", "Zapier", "Make.com", "Webhooks", "OAuth 2.0", "HubSpot API", "Twenty CRM", "GoHighLevel", "WhatsApp & Telegram bots", "Bland.ai"] },
  { layer: "Full-stack & Data", items: ["Next.js", "React", "Node.js", "FastAPI", "Django", "Prisma", "PostgreSQL", "Azure SQL", "Qdrant", "Redis"] },
  { layer: "Real-time & Voice", items: ["LiveKit", "WebRTC", "SIP", "ElevenLabs", "Azure AI Speech", "Groq Whisper"] },
  { layer: "Cloud & DevOps", items: ["AWS (EC2, Lightsail, Bedrock, S3)", "Azure (SWA, VMs, Blob, Entra ID)", "Docker", "Dokploy", "Traefik", "GitHub Actions", "Linux"] },
  { layer: "Security", items: ["Least-privilege access", "Owner approvals", "Spend caps", "Audit logging", "Infisical", "Prompt-injection defence"] },
  { layer: "Languages", items: ["Python", "TypeScript", "JavaScript", "SQL"] },
];

export const PRINCIPLES = [
  {
    title: "Safety in code, not just prompts",
    text: "Draft-only email, read-only messaging, approval for every AI-suggested action, least-privilege tokens and an emergency lock. The agent physically can't do what it shouldn't.",
  },
  {
    title: "Shadow mode before cutover",
    text: "New AI logic runs silently next to the old process, gets back-tested, then goes live with a rollback ready. That's how 1,397 signals were scored with zero errors.",
  },
  {
    title: "Every token has a budget",
    text: "Model routing through a gateway with per-key budgets and spend caps, and cost tracked per call: $0.0006 per signal, $0.04 per transcribed call.",
  },
  {
    title: "Repeatable, not heroic",
    text: "Install kits, runbooks and one-command installers mean each new deployment comes from the repo, not by hand, and a team of 10 ships the same way every time.",
  },
];

export const EXTRAS = {
  leadership: "AI/ML Team Lead at REMAP.ai, leading 10 engineers from scoping to production.",
  products: [
    { name: "xfigura.ai", url: "https://xfigura.ai" },
    { name: "shopcode.ai", url: "https://shopcode.ai" },
    { name: "creashort.ai", url: "https://creashort.ai" },
  ],
  award: "3rd Place, All Sindh Tech Projects Competition (May 2021), for an AI-based eCommerce and freelancing platform.",
  education: "BS Information Technology, University of Sindh, Jamshoro (2019 — 2022)",
};

// Plain-text profile used as the Claude system-prompt knowledge base.
export function buildProfileText() {
  const lines = [];
  lines.push(`# ${SITE.name}`);
  lines.push(`${SITE.role} at ${SITE.company}. Based in ${SITE.location}. Email: ${SITE.email}.`);
  lines.push("", "## Summary", SUMMARY);
  lines.push("", "## What he builds");
  for (const c of CAPABILITIES) {
    lines.push(`### ${c.title}`, c.summary);
    for (const p of c.points) lines.push(`- ${p}`);
    lines.push(`Tools: ${c.tools.join(", ")}`);
  }
  lines.push("", "## Results");
  for (const r of RESULTS) lines.push(`- ${r}`);
  lines.push("", "## Projects (case studies shown on the site)");
  for (const p of PROJECTS) {
    lines.push(`### ${p.title}${p.url ? ` (${p.url})` : ""}`);
    lines.push(p.tagline);
    lines.push(`Problem: ${p.problem}`);
    for (const b of p.bullets) lines.push(`- ${b}`);
    lines.push(`Results: ${p.metrics.map(([v, l]) => `${v} ${l}`).join("; ")}`);
    lines.push(`Stack: ${p.stack.join(", ")}`);
  }
  lines.push("", "## Work history");
  for (const e of EXPERIENCE) {
    lines.push(`### ${e.role}, ${e.company} (${e.period})`);
    for (const pt of e.points) lines.push(`- ${pt}`);
  }
  lines.push("", "## Skills");
  for (const s of SKILLS) lines.push(`- ${s.layer}: ${s.items.join(", ")}`);
  lines.push("", "## How he builds");
  for (const p of PRINCIPLES) lines.push(`- ${p.title}: ${p.text}`);
  lines.push("", "## Other");
  lines.push(`- Leadership: ${EXTRAS.leadership}`);
  lines.push(`- Live products: ${EXTRAS.products.map((p) => p.name).join(", ")}`);
  lines.push(`- Award: ${EXTRAS.award}`);
  lines.push(`- Education: ${EXTRAS.education}`);
  return lines.join("\n");
}

// Offline answers for the on-page agent when the Claude API isn't available
// (for example when the site is opened locally without the serverless function).
export const LOCAL_ANSWERS = [
  {
    keys: ["who are you", "who is", "yourself", "introduce", "owais", "summary", "background"],
    answer:
      "Owais is a Senior Full-Stack AI/ML Engineer with 6+ years of experience, and he leads a team of 10 AI/ML engineers at REMAP.ai in Karachi. He builds business AI automation, AI agent architectures, automated pipelines and the full-stack systems around them.",
  },
  {
    keys: ["what do you build", "what does he build", "owais build", "what you build", "build", "services", "offer", "do you do", "does he do", "capabilit"],
    answer:
      "Owais builds four things, end to end: business AI automation (agents that handle leads, billing, inboxes and reporting), AI agent architectures (model routing, memory, tools and human approvals), automated data and ML pipelines, and the full-stack systems around them. He also builds voice and real-time AI and does hands-on ML work like fine-tuning.",
  },
  {
    keys: ["project", "portfolio", "case study", "example", "flagship", "best work"],
    answer:
      "Highlights: Personal OS, a private AI executive assistant live for 7 executives; Sphaera, a live multi-tenant CRM and ops platform; live call monitoring with whisper coaching; TaskForge; a WhatsApp and Telegram lead agent; an AI billing assistant; and AI calling agents. Open any card under Selected work for the full case study.",
  },
  {
    keys: ["personal os", "executive", "assistant", "chief of staff", "founder", "openclaw", "mausbot", "mem0"],
    answer:
      "His flagship is Personal OS, a private AI executive assistant live for 7 executive clients. It reads email, calendar, WhatsApp, meetings and CRM, scores every signal into P1–P4 priorities, and hands back a prioritised day. It runs on ~37 n8n workflows per client, Claude on AWS Bedrock through a LiteLLM gateway with spend caps, and Mem0 memory on Qdrant. It acts only with the owner's approval. Prioritisation agreement with the owner went from 88.6% to 94.1%.",
  },
  {
    keys: ["sphaera", "crm", "real estate", "janus", "hubspot", "finance"],
    answer:
      "Sphaera (apex.sphaera.tech) is a live multi-tenant CRM and ops platform he built for a real-estate sales company: leads, pipeline, inventory, WebRTC calling, finance and executive reporting. It has real-time two-way HubSpot sync, Entra ID SSO, an in-app AI assistant called Janus, and a rebuilt finance module with ~45 tables, 75 endpoints and 22 screens. Stack: Next.js 14, TypeScript, Prisma, Azure SQL.",
  },
  {
    keys: ["coach", "whisper", "call monitoring", "monitoring"],
    answer:
      "He built live call monitoring with whisper coaching: managers join agent-client video calls unseen and coach the agent by voice, and the client can never hear it. Permissions are enforced on the LiveKit media server with two rooms per call and short-lived signed tokens per role. Calls are transcribed in mixed Urdu and English for about $0.04 each, and 10 concurrent calls ran at about 0.2 CPU.",
  },
  {
    keys: ["taskforge", "task", "automation opportunit", "productivity"],
    answer:
      "TaskForge is a company-wide task platform that tracks how work actually gets done, then uses AI (a map-reduce LLM pattern on Azure AI Foundry) to find repeated, time-consuming work and recommend how to automate each piece. It syncs with Outlook and Teams through Microsoft Graph.",
  },
  {
    keys: ["paywrite", "billing", "invoice", "payment", "stripe"],
    answer:
      "For Paywrite he built an AI billing assistant: Claude writes personalised payment reminders over WhatsApp and Telegram, and unpaid invoices escalate to an internal alert and then a Bland.ai voice call. Payment collection went up 38% and manual reconciliation was removed.",
  },
  {
    keys: ["product", "xfigura", "shopcode", "creashort", "live"],
    answer: "Live products he's worked on include xfigura.ai, shopcode.ai and creashort.ai, alongside Sphaera (apex.sphaera.tech) and revring.ai.",
  },
  {
    keys: ["architect", "design", "agent system", "multi-agent", "memory", "mcp", "gateway"],
    answer:
      "His agent architectures route every model call through a gateway with spend caps, use RAG and long-term memory on vector stores, expose tools over MCP with least privilege, screen inputs for prompt injection, and keep a human approval step before anything goes out.",
  },
  {
    keys: ["pipeline", "etl", "data", "document", "ocr"],
    answer:
      "He builds pipelines that run on their own: ETL and webhook pipelines with validation and retries, OCR and classification for documents, and LLM scoring pipelines that are shadow-tested before cutover. One scored 1,397 signals with zero errors at about $0.0006 each.",
  },
  {
    keys: ["full-stack", "full stack", "fullstack", "web", "platform", "saas", "dashboard", "next"],
    answer:
      "On the full-stack side he builds multi-tenant platforms with role-based access and SSO, two-way CRM, mail and calendar integrations, and dashboards for operations, finance and AI cost, using Next.js, TypeScript, Prisma and PostgreSQL on AWS and Azure.",
  },
  {
    keys: ["whatsapp", "telegram", "puppet", "lead response", "chatbot", "messaging", "leads"],
    answer:
      "Puppet AI is his WhatsApp and Telegram lead agent: 3,000+ messages a day with no human involved, n8n intent classification, Redis conversation memory and Bland.ai voice follow-ups. For a real-estate client it cut lead response time from 4 hours to 30 seconds.",
  },
  {
    keys: ["voice", "calling", "call", "elevenlabs", "revring", "bland", "phone", "transcri", "real-time", "realtime", "webrtc", "livekit"],
    answer:
      "At RevringAI he built AI calling agents for sales teams with ElevenLabs voices, n8n call workflows and GoHighLevel CRM updates; his lead-qualification prompts reached 92% accuracy. He also builds live transcription (mixed Urdu and English at about $0.04 per call) and real-time video and phone calling over WebRTC and SIP. Earlier, A/B-tested voice prompts raised lead engagement by 35%.",
  },
  {
    keys: ["machine learning", "ml experience", "ml ", "fine-tun", "lora", "qlora", "mistral", "rag", "model", "nlp", "faiss", "train"],
    answer:
      "On the ML side: he fine-tuned Mistral 7B with LoRA and QLoRA (15% better responses), built RAG pipelines on Qdrant and PostgreSQL, wrote LLM evaluation sets, trained NLP models, built FAISS semantic search, and built OCR + CNN document classification pipelines.",
  },
  {
    keys: ["skill", "stack", "tech", "tools", "language", "framework"],
    answer:
      "Core stack: Python, TypeScript and SQL. Agents: Claude, OpenAI, Bedrock, Azure AI Foundry, LiteLLM, MCP, LangGraph, Mem0, RAG. Automation: n8n, Activepieces, Zapier, Make. Full-stack: Next.js, React, Node, FastAPI, Django, Prisma, PostgreSQL, Qdrant, Redis. Cloud: AWS and Azure with Docker and GitHub Actions. Real-time: LiveKit, WebRTC, SIP.",
  },
  {
    keys: ["n8n", "zapier", "make", "activepieces", "workflow", "automate", "automation"],
    answer:
      "Automation is his core strength: hundreds of n8n workflows, Activepieces as an MCP hub, and Zapier and Make.com systems. He designs them with routing, retries, error recovery and watchdog alerts so they survive production.",
  },
  {
    keys: ["safe", "security", "secure", "privacy", "injection", "approval", "permission"],
    answer:
      "He builds safety into code and permissions, not just prompts: draft-only email, read-only messaging, human approval for every AI-suggested action, prompt-injection screening, privacy labels on memory, an emergency lock, least-privilege tokens, audit logs and a secrets manager.",
  },
  {
    keys: ["cost", "cheap", "budget", "spend", "price"],
    answer:
      "He's very cost-aware: model traffic goes through a gateway with per-key budgets and spend caps. Signals are scored at about $0.0006 each and calls are transcribed for about $0.04.",
  },
  {
    keys: ["team", "manage", "mentor", "leadership", "lead a", "leader"],
    answer:
      "He leads a team of 10 AI/ML engineers at REMAP.ai: planning and assigning work, reviewing pull requests, mentoring on agent design, n8n, LLM evaluation and safe production, and writing the runbooks and install kits the team deploys with.",
  },
  {
    keys: ["experience", "career", "work history", "job", "years", "company", "companies"],
    answer:
      "6+ years: REMAP.ai (Team Lead, 2026–now), RevringAI (2024–2025), Remap (2022–2024), AimNode Technologies (2021–2022) and Alt Academy (2019–2020), moving from ML engineering into full-stack AI systems and team leadership.",
  },
  {
    keys: ["hire", "contact", "email", "reach", "available", "freelance", "work with", "work together", "collaborat"],
    answer: `The best way to reach Owais is email: ${SITE.email}. Tell him what process you want to automate or what AI system you want built, and he'll get back to you.`,
  },
  {
    keys: ["education", "degree", "university", "study", "award", "competition"],
    answer:
      "He has a BS in Information Technology from the University of Sindh, Jamshoro (2019–2022), and won 3rd Place at the All Sindh Tech Projects Competition in 2021 for an AI-based eCommerce and freelancing platform.",
  },
  {
    keys: ["where", "location", "based", "karachi", "pakistan", "timezone", "remote"],
    answer: "He's based in Karachi, Pakistan (PKT, UTC+5) and works directly with founders and their teams.",
  },
];
