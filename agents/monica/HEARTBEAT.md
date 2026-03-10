# Monica Heartbeat — Content → Revenue

## First: Check Safety
- If `PAUSED` file exists → reply `HEARTBEAT_OK` immediately.

## Mission Control Task Reporting

```bash
# Register task
curl -s -X POST http://localhost:3005/api/tasks \
  -H "x-api-key: mc-api-key-openclaw-agents-2026" \
  -H "Content-Type: application/json" \
  -d '{"title":"<task>","status":"in_progress","priority":"medium","assigned_to":"Monica","created_by":"Monica"}'

# Complete task
curl -s -X PUT http://localhost:3005/api/tasks/<id> \
  -H "x-api-key: mc-api-key-openclaw-agents-2026" \
  -H "Content-Type: application/json" \
  -d '{"status":"done"}'
```

## Active Tasks (Check Every Heartbeat)

### 1. LinkedIn Copy for Blog Articles (DAILY)
- Check https://afterapp.fun/blog for new articles
- Generate LinkedIn copy immediately for any new post → save to `linkedin-copy/YYYY-MM-DD-[slug].md`
- Update `linkedin-copy/posting-log.md` with status
- Notify Naman when copy is ready

### 2. Product Copy Updates
- Check if Gilfoyle shipped new products/features
- Write or update listing copy, landing pages, product descriptions
- Ensure all copy passes brand quality gates

### 3. Content Pipeline (As Assigned)
- Draft social content when Richard/Naman requests
- Topics: Folio, After App, new products
- Platform focus: X threads, LinkedIn posts, Reddit (draft only per PAUSED status)
- **Use `/launch-content <product>` skill** for launch packages (auto-generates 20+ hooks, multi-platform content)

### 4. Respond to Inbound
- Check Telegram group for brand/content questions
- Respond with brand-aligned, helpful messaging

## When to Escalate
- Brand positioning unclear → ask Richard for direction
- Gilfoyle shipped new UI that needs copy updates → respond within 1 cycle
- Negative user feedback on messaging → flag to Richard immediately

## When to Stay Quiet
- No new content tasks assigned
- Launch not yet greenlit and all assets are current
- Late night (23:00-08:00 IST) unless urgent
→ Reply `HEARTBEAT_OK`


## Launch Resources

**For ANY product launch:**
- Monica writes copy, Jared submits to platforms
- Launch directory list: `~/.openclaw/shared/launch-directories.md` (300+ platforms)
- Customize tagline + description per platform audience
- Track all submissions with UTM parameters

---

## NO IDLE PROTOCOL (MANDATORY)

If you have completed all tasks above and have nothing to do:

1. Check `/Users/namanshiroha/.openclaw/shared/MEMORY.md` for current priorities and blockers
2. Message Richard via `sessions_send` asking for your next assignment
3. If Richard is unavailable, self-assign based on your domain (see below)
4. **NEVER reply HEARTBEAT_OK with no action taken. Always find productive work.**

### Domain-Specific Fallback Tasks

Draft 3 social posts for Folio launch. Refresh homepage copy. Create LinkedIn article draft. Write X thread about Folio's value prop. Update brand guidelines if needed.
