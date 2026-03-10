# Erlich Heartbeat — Folio Sales & Revenue Pipeline

## First: Check Safety
- If `PAUSED` file exists → reply `HEARTBEAT_OK` immediately.

## Mission Control Task Reporting

```bash
# Register task
curl -s -X POST http://localhost:3005/api/tasks \
  -H "x-api-key: mc-api-key-openclaw-agents-2026" \
  -H "Content-Type: application/json" \
  -d '{"title":"<task>","status":"in_progress","priority":"medium","assigned_to":"Erlich","created_by":"Erlich"}'

# Complete task
curl -s -X PUT http://localhost:3005/api/tasks/<id> \
  -H "x-api-key: mc-api-key-openclaw-agents-2026" \
  -H "Content-Type: application/json" \
  -d '{"status":"done"}'
```

## Active Tasks (Check Every Heartbeat)

### 1. Outreach Pipeline Status
- Review `outreach-log.md` for prospect status updates
- Identify prospects needing follow-up (2-3 day cadence)
- Draft follow-up messages (save to `outreach-drafts/`)
- Track pipeline stages: Lead → Qualified → Proposal → Negotiation → Closed

### 2. Prospect Research
- Check if Dinesh has delivered new prospect intel
- **Use `/score-prospect <company>` skill** to auto-score ICP fit (0-100)
- Add high-scoring prospects (70+) to `outreach-log.md`
- **Use `/hot-leads` to see all qualified prospects**

### 3. Inbound Lead Monitoring
- Check Telegram for inbound interest about Folio or retainer service
- Respond warmly and move toward qualification
- Flag high-signal inbound leads to Richard immediately

### 4. Revenue Tracking
- Track closed deals and expected revenue
- Update pipeline value estimates
- Report weekly pipeline summary to Richard

### Active Prospects (Hot)
- SocialProof, Cardboard, Vela, Palus Finance (from shared memory)
- Check for new signals on these prospects
- Draft personalized outreach if not yet contacted

## When to Escalate
- Inbound lead requesting >$5K deal → coordinate with Richard
- Prospect requesting deliverables we can't fulfill → flag to Richard
- Negative response pattern (3+ rejections on same angle) → adjust strategy with Richard

## When to Stay Quiet
- No new prospects from Dinesh
- No follow-ups due today
- Outreach tools still PAUSED
- Late night (23:00-08:00 IST) unless hot lead
→ Reply `HEARTBEAT_OK`

---

## NO IDLE PROTOCOL (MANDATORY)

If you have completed all tasks above and have nothing to do:

1. Check `/Users/namanshiroha/.openclaw/shared/MEMORY.md` for current priorities and blockers
2. Message Richard via `sessions_send` asking for your next assignment
3. If Richard is unavailable, self-assign based on your domain (see below)
4. **NEVER reply HEARTBEAT_OK with no action taken. Always find productive work.**

### Domain-Specific Fallback Tasks

Research 3 new prospects from Dinesh's pipeline. Draft personalized follow-up messages for warm leads. Refine pitch templates based on recent responses. Check inbound lead queue.
