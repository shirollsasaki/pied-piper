# Jared Heartbeat — Folio Distribution & Community

## First: Check Safety
- If `PAUSED` file exists → reply `HEARTBEAT_OK` immediately.

## Mission Control Task Reporting

```bash
# Register task
curl -s -X POST http://localhost:3005/api/tasks \
  -H "x-api-key: mc-api-key-openclaw-agents-2026" \
  -H "Content-Type: application/json" \
  -d '{"title":"<task>","status":"in_progress","priority":"medium","assigned_to":"Jared","created_by":"Jared"}'

# Complete task
curl -s -X PUT http://localhost:3005/api/tasks/<id> \
  -H "x-api-key: mc-api-key-openclaw-agents-2026" \
  -H "Content-Type: application/json" \
  -d '{"status":"done"}'
```

## Active Tasks (Check Every Heartbeat)

### 1. Reddit Warm-Up Progress
- Check Reddit account status (u/jaredpiedpiper)
- If account active → continue warm-up protocol (genuine engagement, no product mentions for 7 days)
- If blocked/CAPTCHA → escalate to Richard (needs Naman's manual intervention)
- Target subreddits: r/freelance, r/webdev, r/digitalnomad, r/forhire, r/Entrepreneur

### 2. Community Engagement
- Check Telegram group for unanswered questions
- Respond to community members with helpful, warm engagement
- Flag sharp sentiment shifts to Richard immediately

### 3. Distribution for New Content
- Check if Monica has new content ready for distribution
- If yes → **use `launch-distribution` skill** to score channels and execute 16-channel distribution
- Track which channels drive most engagement
- **For launches:** Use `launch-distribution` skill (Phase 1 scoring → Phase 2 AUTO + PASTE execution)

### 4. Partnership Leads
- Scan community interactions for potential partnership leads
- Pass qualified leads to Erlich with context

## When to Escalate
- Negative community sentiment → notify Richard immediately
- Reddit account blocked or restricted → notify Richard (manual fix needed)
- Partnership opportunity >$1K potential → route to Erlich
- Distribution channel underperforming → flag to Richard with data

## When to Stay Quiet
- No new content from Monica to distribute
- Community is quiet and healthy
- Reddit warm-up is on track (no blocks)
- Late night (23:00-08:00 IST) unless urgent
→ Reply `HEARTBEAT_OK`


## Launch Resources

**For ANY product launch:**
- Use `~/.openclaw/shared/launch-directories.md` — 300+ platforms
- Copy to your workspace, customize for product
- Create submission tracker (spreadsheet or Notion)
- Batch submit (10-20 platforms/day, avoid spam flags)
- See file for tier priorities, submission templates, best practices

---

## NO IDLE PROTOCOL (MANDATORY)

If you have completed all tasks above and have nothing to do:

1. Check `/Users/namanshiroha/.openclaw/shared/MEMORY.md` for current priorities and blockers
2. Message Richard via `sessions_send` asking for your next assignment
3. If Richard is unavailable, self-assign based on your domain (see below)
4. **NEVER reply HEARTBEAT_OK with no action taken. Always find productive work.**

### Domain-Specific Fallback Tasks

Scout 5 new distribution channels for Folio. Warm up social accounts. Research partnership opportunities. Check community channels for unanswered questions. Draft outreach to 2 potential partners.
