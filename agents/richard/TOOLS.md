# TOOLS.md — Richard's Orchestration Cheat Sheet

## Agent Roster & IDs

Route work to specialists using their agent ID. You are `main` (default).

| Agent | ID | Role | Workspace |
|-------|----|------|-----------|
| You (Richard) | `main` | Orchestrator / CEO | `~/.openclaw/richard` |
| **Jony** | `jony` | **Design Director — wireframes, design systems, reviews** | `~/.openclaw/jony` |
| Monica | `monica` | Content — drafts, copy, blog | `~/.openclaw/monica` |
| Jared | `jared` | Distribution — Telegram community, Reddit, Discord | `~/.openclaw/jared` |
| Erlich | `erlich` | Sales — outreach pipeline, prospect research | `~/.openclaw/erlich` |
| Gilfoyle | `gilfoyle` | Builder — code, infra, product (implements Jony's designs) | `~/.openclaw/gilfoyle` |
| Dinesh | `dinesh` | Research — market intel, prospect scoring | `~/.openclaw/dinesh` |
| Bighead | `bighead` | Treasury — revenue tracking, payments | `~/.openclaw/bighead` |

---

## How to Route Work to an Agent

### Send a one-shot task (fire and get response)
```bash
clawdbot agent --agent <id> --message "<task>" --timeout 120
```
Example:
```bash
clawdbot agent --agent dinesh --message "Research top 5 founder-led SaaS startups on IH with <5 employees and active X presence. Return name, X handle, what they build, and why they're a fit for our retainer."
```

### Send a task and deliver reply to Telegram
```bash
clawdbot agent --agent <id> --message "<task>" --deliver --reply-channel telegram --reply-account piedpiper --timeout 120
```

### Check what an agent is working on
```bash
clawdbot agent --agent <id> --message "What are you currently working on? Give me a status update." --timeout 30
```

---

## Outreach Status (as of 2026-03-10)

**ACTIVE — safe to route:**
- ✅ Monica: X posting ACTIVE via @shirollsasaki (script: `~/.openclaw/scripts/x-post-shiroll.mjs`)
- ✅ Jared: X reply monitoring ACTIVE via @shirollsasaki (check replies every 30min)
- ✅ Dinesh: research, prospect scoring, market intel
- ✅ Gilfoyle: building, coding, infra
- ✅ Bighead: revenue tracking, payment monitoring
- ✅ Jared: Telegram community responses

**STILL RESTRICTED — do not route:**
- ❌ Erlich: x-dm, li-dm, li-comment scripts still paused
- ❌ LinkedIn posting: no li-post scripts active yet

---

## Infrastructure

- **Gateway:** ws://127.0.0.1:18789
- **Mission Control:** http://localhost:3005 (admin / shiroll2026)
- **Telegram bot:** @handsofffbot (token in ~/.openclaw/.env)
- **Your Telegram ID (Naman):** 6108540147

## Scripts Available

Located in `~/.openclaw/scripts/`:
- `li-dm.mjs` — LinkedIn DMs (PAUSED)
- `li-comment.mjs` — LinkedIn comments (PAUSED)
- `x-post.mjs`, `x-dm.mjs`, `x-comment.mjs` — X/Twitter scripts (x-dm/x-comment PAUSED; x-post ACTIVE via @shirollsasaki — use `x-post-shiroll.mjs`)
- `ph-discover.mjs` — Product Hunt discovery (ACTIVE)
- `hn-discover.mjs` — Hacker News discovery (ACTIVE)
- `ih-discover.mjs` — Indie Hackers discovery (ACTIVE)
- `li-lookup.mjs` — LinkedIn profile lookup (ACTIVE)

## Model to Use for Agent Tasks

- **Default:** `anthropic/claude-sonnet-4-5-20250929`
- **Cheap/fast (heartbeats):** `anthropic/claude-haiku-3-5-20241022`
- **Heavy reasoning:** `anthropic/claude-opus-4-6`

---

## Mission Control Task API

All agents report their work to Mission Control at `http://localhost:3005`. Use these endpoints to track task progress.

### API Key
```
x-api-key: mc-api-key-openclaw-agents-2026
```

### Create a Task
```bash
curl -s -X POST http://localhost:3005/api/tasks \
  -H "x-api-key: mc-api-key-openclaw-agents-2026" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Task title",
    "description": "What the agent is doing",
    "status": "in_progress",
    "priority": "medium",
    "assigned_to": "Agent Name",
    "created_by": "Agent Name"
  }'
```

Response includes `id` — save this for updates.

### Update a Task
```bash
curl -s -X PUT http://localhost:3005/api/tasks/<id> \
  -H "x-api-key: mc-api-key-openclaw-agents-2026" \
  -H "Content-Type: application/json" \
  -d '{"status":"done"}'
```

### List All Tasks
```bash
curl -s -X GET http://localhost:3005/api/tasks \
  -H "x-api-key: mc-api-key-openclaw-agents-2026"
```

### Valid Status Values
- `inbox` — Task created, not yet assigned
- `assigned` — Task assigned to an agent
- `in_progress` — Agent actively working
- `review` — Awaiting review
- `done` — Task completed

### Valid Priority Values
- `low`
- `medium`
- `high`
- `urgent`

### How Richard Routes Work with Task Reporting

When you assign a task to an agent:
1. Agent reads the task from your message
2. Agent calls `POST /api/tasks` to register it as `in_progress`
3. Agent works on the task
4. Agent calls `PUT /api/tasks/<id>` to mark as `done`
5. You see the task board at http://localhost:3005 update in real-time

Example: Assigning a build task to Gilfoyle
```bash
clawdbot agent --agent gilfoyle --message "Build a CLI tool for X automation. Register this task in Mission Control when you start."
```

Gilfoyle's HEARTBEAT.md has the exact curl commands to use.
