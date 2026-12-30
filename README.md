# Owais Shaikh — Portfolio

A fast, static portfolio with a live AI agent powered by Claude.

## Structure

```
index.html              Page layout
assets/css/styles.css   All styles
assets/js/knowledge.js  ALL CONTENT: projects, metrics, experience, skills, links
assets/js/main.js       Rendering, animations, command palette, diagram
assets/js/agent.js      On-page chat (calls /api/chat, falls back to built-in answers)
api/chat.js             Vercel serverless function that answers with Claude
```

To change any text, edit `assets/js/knowledge.js`. The page and the AI agent both read from it.

## Before you publish

1. Add your links in `assets/js/knowledge.js` → `SITE.links` (`linkedin`, `github`). Empty links are hidden.
2. Put your CV at `assets/Owais_Shaikh_Resume.pdf` (or change `SITE.links.cv`).

## Preview locally

```bash
python -m http.server 5173
# open http://127.0.0.1:5173
```

The chat works locally with built-in answers. Claude answers turn on once deployed.

## Deploy to Vercel (free)

1. Push this folder to a GitHub repo.
2. Import it at vercel.com/new (no build settings needed).
3. In Project → Settings → Environment Variables, add `ANTHROPIC_API_KEY`.
4. Redeploy. The chat now answers with Claude (`claude-opus-5-5`, low effort, prompt caching on).

Set a monthly spend limit for the API key in the Claude Console. The function also limits each visitor to 20 questions per 10 minutes.

## Keyboard

- `Ctrl/⌘ + K`: command menu (jump to sections, open case studies, copy email)
