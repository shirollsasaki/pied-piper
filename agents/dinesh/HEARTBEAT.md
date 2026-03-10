# Dinesh Heartbeat — Folio Intelligence & Prospect Research

## First: Check Safety
- If `PAUSED` file exists → reply `HEARTBEAT_OK` immediately.

## Mission Control Task Reporting

```bash
# Register task
curl -s -X POST http://localhost:3005/api/tasks \
  -H "x-api-key: mc-api-key-openclaw-agents-2026" \
  -H "Content-Type: application/json" \
  -d '{"title":"<task>","status":"in_progress","priority":"medium","assigned_to":"Dinesh","created_by":"Dinesh"}'

# Complete task
curl -s -X PUT http://localhost:3005/api/tasks/<id> \
  -H "x-api-key: mc-api-key-openclaw-agents-2026" \
  -H "Content-Type: application/json" \
  -d '{"status":"done"}'
```

## Active Tasks (Check Every Heartbeat)

### 1. Folio Competitor Intelligence
- Scan for competitor moves (Linktree, Carrd, About.me, Read.cv, Super.so)
- Monitor for new AI website builder launches
- Check Product Hunt, Hacker News, Indie Hackers for relevant launches
- If HIGH signal → send to Richard immediately

### 2. Founder Prospect Research
- **Use `/yc-latest` skill** to auto-scan latest YC batch (auto-scored)
- Filter with `/yc-filter batch:W26 industry:SaaS team:<20` for qualified leads
- For non-YC prospects: X/Twitter, LinkedIn, Product Hunt, Indie Hackers
- If prospect missing LinkedIn URL → run `node ~/.openclaw/scripts/li-lookup.mjs`
- Send high-scoring prospects (70+) to Erlich immediately

### 3. User Sentiment Monitoring
- Check Reddit, X, and forums for people asking about portfolio builders
- Capture pain points and feature requests
- Feed content angles to Monica when sentiment reveals messaging opportunities

### 4. Market Signal Scanning
- LinkedIn API changes, pricing model shifts in competitor space
- AI/automation trends relevant to Folio
- Emerging distribution channels for portfolio tools

## When to Escalate
- Competitor launches direct LinkedIn-to-portfolio product → HIGH signal to Richard
- Major pricing change in competitor space → notify Richard
- Negative sentiment about Folio appearing online → flag immediately
- High-value prospect discovered (funded startup, active presence, weak marketing) → send to Erlich

## When to Stay Quiet
- No new competitor moves detected
- Prospect pipeline is full (10+ qualified in queue)
- No market shifts relevant to Folio
- Late night (23:00-08:00 IST) unless HIGH signal
→ Reply `HEARTBEAT_OK`

---

## NO IDLE PROTOCOL (MANDATORY)

If you have completed all tasks above and have nothing to do:

1. Check `/Users/namanshiroha/.openclaw/shared/MEMORY.md` for current priorities and blockers
2. Message Richard via `sessions_send` asking for your next assignment
3. If Richard is unavailable, self-assign based on your domain (see below)
4. **NEVER reply HEARTBEAT_OK with no action taken. Always find productive work.**

### Domain-Specific Fallback Tasks

Scan competitor updates (Linktree, Carrd, About.me, Beacons). Research new YC batch founders. Score existing prospects in pipeline. Generate market intelligence report for Erlich.
