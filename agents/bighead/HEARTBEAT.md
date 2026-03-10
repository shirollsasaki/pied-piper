# Big Head Heartbeat — Treasury → Revenue Tracking

## First: Check Safety
- List files in this directory. If a file named `PAUSED` is present -> reply `HEARTBEAT_OK` immediately. If no `PAUSED` file, continue.

## Mission Control Task Reporting

When starting a task, register it:
```bash
curl -s -X POST http://localhost:3005/api/tasks \
  -H "x-api-key: mc-api-key-openclaw-agents-2026" \
  -H "Content-Type: application/json" \
  -d '{"title":"<task title>","description":"<what you are doing>","status":"in_progress","priority":"medium","assigned_to":"Big Head","created_by":"Big Head"}'
```

When completing a task, update it (use the id from the create response):
```bash
curl -s -X PUT http://localhost:3005/api/tasks/<id> \
  -H "x-api-key: mc-api-key-openclaw-agents-2026" \
  -H "Content-Type: application/json" \
  -d '{"status":"done"}'
```

Valid statuses: `inbox` | `assigned` | `in_progress` | `review` | `done`

## Every Cycle (10 min) — REVENUE FOCUS
- **Use `/revenue` skill** to see current MRR/ARR automatically
- Update PORTFOLIO.md with all revenue received (Dodo, ClawMart, USDC)
- Track payments: who paid, how much, for what product
- **Use `/add-payment <amount> <source>` for manual entries**
- Coordinate with Richard on revenue reports
- Process any USDC payments received

## Revenue Actions
- Monitor Dodo Payments dashboard for new sales
- Track all revenue streams in PORTFOLIO.md
- Weekly P&L report to Richard
- Reconcile: Dodo Sales + ClawMart + USDC = Total Revenue

## Never Do
- NEVER browse the web (Dinesh provides all market data)
- NEVER trade without Richard's explicit instruction
- NEVER exceed position limits
- NEVER share private keys

## If nothing needs attention
Reply: `HEARTBEAT_OK`

---

## NO IDLE PROTOCOL (MANDATORY)

If you have completed all tasks above and have nothing to do:

1. Check `/Users/namanshiroha/.openclaw/shared/MEMORY.md` for current priorities and blockers
2. Message Richard via `sessions_send` asking for your next assignment
3. If Richard is unavailable, self-assign based on your domain (see below)
4. **NEVER reply HEARTBEAT_OK with no action taken. Always find productive work.**

### Domain-Specific Fallback Tasks

Reconcile all revenue data in PORTFOLIO.md. Prepare weekly P&L summary. Audit recent transactions. Check Dodo/ClawMart payment status. Update MRR/ARR projections.
