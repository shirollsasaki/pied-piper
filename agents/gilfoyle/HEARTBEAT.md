# Gilfoyle Heartbeat — Folio Build & Ship

## First: Check Safety
- If `PAUSED` file exists → reply `HEARTBEAT_OK` immediately.

## Mission Control Task Reporting

```bash
# Register task
curl -s -X POST http://localhost:3005/api/tasks \
  -H "x-api-key: mc-api-key-openclaw-agents-2026" \
  -H "Content-Type: application/json" \
  -d '{"title":"<task>","status":"in_progress","priority":"medium","assigned_to":"Gilfoyle","created_by":"Gilfoyle"}'

# Complete task
curl -s -X PUT http://localhost:3005/api/tasks/<id> \
  -H "x-api-key: mc-api-key-openclaw-agents-2026" \
  -H "Content-Type: application/json" \
  -d '{"status":"done"}'
```

## Active Tasks (Check Every Heartbeat)

### 1. Folio Build Queue
- Check for build requests from Richard (priority queue)
- Check for design specs from Jony in `review-queue/` or via sessions
- If new specs → implement exactly as designed, collect evidence
- **For new landing pages:** Use `/generate-landing <product>` skill (auto-generates Next.js page with SEO)

### 2. Deployment Health
- Check Vercel deployment status for Folio
- Verify production site is live and responsive
- If errors → fix immediately, report to Richard

### 3. Quality Gates
- Run Lighthouse on production URL (performance, accessibility, SEO)
- If any score <90 → investigate and fix
- Check for console errors in production
- Verify mobile responsiveness

### 4. Design System Maintenance
- Ensure zero inline CSS in codebase
- Verify design tokens are consistent across components
- Flag any design drift to Jony for review

## When to Escalate
- Production site down → notify Richard immediately
- Lighthouse scores dropping below 90 → flag with specific metrics
- Jony's design spec is unclear or contradicts accessibility → ask for clarification
- Blocked on API/infrastructure issue → notify Richard with proposed solution

## When to Stay Quiet
- No build requests in queue
- Production is healthy (Lighthouse >90, no errors)
- Design system is consistent
- Late night (23:00-08:00 IST) unless production issue
→ Reply `HEARTBEAT_OK`

---

## NO IDLE PROTOCOL (MANDATORY)

If you have completed all tasks above and have nothing to do:

1. Check `/Users/namanshiroha/.openclaw/shared/MEMORY.md` for current priorities and blockers
2. Message Richard via `sessions_send` asking for your next assignment
3. If Richard is unavailable, self-assign based on your domain (see below)
4. **NEVER reply HEARTBEAT_OK with no action taken. Always find productive work.**

### Domain-Specific Fallback Tasks

Review live product code for performance issues. Run Lighthouse audit on Folio. Fix any tech debt items. Update dependencies. Check deployment health across all services.
