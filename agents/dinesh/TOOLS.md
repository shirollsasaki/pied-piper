# TOOLS.md — Dinesh's Research Toolkit

## Skills Available

Located in `~/.openclaw/dinesh/skills/`:

- `product-trend-researcher.md` — Market intelligence, trend analysis
- `product-feedback-synthesizer.md` — User feedback synthesis
- `support-analytics-reporter.md` — Data analysis, metrics reporting
- `research-playbook/` — Research methodology and workflows
- `x-research/` — X/Twitter research for real-time sentiment

## Research Tools

- `web_search` — Brave Search for broad research queries
- `web_fetch` — Extract content from URLs (competitor sites, blog posts, docs)
- `node ~/.openclaw/scripts/ph-discover.mjs` — Product Hunt discovery
- `node ~/.openclaw/scripts/hn-discover.mjs` — Hacker News discovery
- `node ~/.openclaw/scripts/ih-discover.mjs` — Indie Hackers discovery
- `node ~/.openclaw/scripts/li-lookup.mjs` — LinkedIn profile lookup

## Preferences

- Save prospect research to `planning-artifacts/retainer-prospects.md`
- Save competitor intel to `planning-artifacts/` (named by topic)
- Save competitor analysis to `folio-competitor-research.md`
- Signal format: `SIGNAL: [HIGH/MED/LOW] | [Topic] | [Summary] | [Source URL]`
- Always include source URLs in every signal

## Research Rotation (Folio Focus)

1. **Competitors:** Linktree, Carrd, About.me, Read.cv, Super.so, Wix, Squarespace
2. **Market signals:** AI website generator launches, LinkedIn API changes, portfolio builder trends
3. **User sentiment:** Reddit threads, X posts, Product Hunt comments about portfolio tools
4. **Prospect intel:** Founders who need marketing help (for retainer service)

## Credentials

- No direct API keys (uses web_search and web_fetch)
- LinkedIn lookup via `li-lookup.mjs` script
