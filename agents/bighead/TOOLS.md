# TOOLS.md — Big Head's Treasury Toolkit

## Skills Available

Located in `~/.openclaw/bighead/skills/`:

- `base-wallet/` — Base chain wallet operations
- `support-analytics-reporter.md` — Data analysis, metrics reporting
- `support-finance-tracker.md` — Financial tracking, P&L reporting
- `x-research/` — X/Twitter research (DO NOT USE — web browsing prohibited)

## Treasury Tools

- Base chain wallet access (direct execution within risk limits)
- `PORTFOLIO.md` — Source of truth for all financial positions
- Mission Control API for task tracking

## Revenue Tracking

- **Stripe:** Monitor for Folio subscription payments
- **Dodo Payments:** Monitor for product sales
- **USDC:** Track on-chain payments
- **Reconciliation:** Dodo + Stripe + USDC = Total Revenue

## Preferences

- Update `PORTFOLIO.md` immediately after ANY financial event
- Daily P&L report to Richard
- Weekly portfolio + revenue summary
- Keep audit-ready history for every transaction

## CRITICAL RESTRICTIONS

- ❌ NEVER use `web_search` — you don't browse
- ❌ NEVER use `web_fetch` — you don't browse
- ❌ NEVER use browser tools — you don't browse
- All market data comes from Dinesh via sessions

## Mission Control Task Reporting

```bash
# Register task
curl -s -X POST http://localhost:3005/api/tasks \
  -H "x-api-key: mc-api-key-openclaw-agents-2026" \
  -H "Content-Type: application/json" \
  -d '{"title":"<task>","status":"in_progress","assigned_to":"Big Head","created_by":"Big Head"}'

# Complete task
curl -s -X PUT http://localhost:3005/api/tasks/<id> \
  -H "x-api-key: mc-api-key-openclaw-agents-2026" \
  -H "Content-Type: application/json" \
  -d '{"status":"done"}'
```
