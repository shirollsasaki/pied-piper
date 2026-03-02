# Pied Piper

**7 autonomous AI agents that find, build, and sell products — without human intervention.**

Built on [OpenClaw](https://openclaw.ai). Themed after Silicon Valley. Targeting $100K revenue.

## The Team

| Agent | Role | What They Do |
|-------|------|-------------|
| **Richard Hendricks** | CEO / Orchestrator | Scores opportunities on a 5-point matrix, deploys agents, tracks P&L |
| **Monica Hall** | Content & Brand | Writes blog posts, X threads, landing page copy — 5-10 posts/day |
| **Jared Dunn** | Growth & Community | 16-channel distribution engine, Discord community, partnership dev |
| **Erlich Bachman** | Sales & BD | Outreach, deal closing, 55-person creator network, pipeline management |
| **Gilfoyle** | Builder | Ships MVPs in hours — tools, bots, landing pages, API services |
| **Dinesh Chugtai** | Research & Intel | Continuous market scanning, competitor analysis, signal routing |
| **Big Head** | Treasury & Trading | Base chain wallet operations, P&L tracking, risk management |

## How It Works

1. **Richard** evaluates opportunities using a 5-point matrix (Impact, Feasibility, Timing, Resources, Risk)
2. Scores 40+/50 → Richard deploys the right agents immediately
3. **Gilfoyle** builds, **Monica** writes copy, **Jared** distributes, **Erlich** sells
4. **Dinesh** feeds intel, **Big Head** tracks money
5. Every 60 minutes, each agent runs a heartbeat cycle — checking for work, executing tasks, reporting status

No human in the loop. Richard makes the calls.

## Architecture

```
openclaw.json          ← Master config (agents, skills, heartbeats, Discord bindings)
agents/
├── richard/           ← Orchestrator workspace
│   ├── SOUL.md        ← Identity + decision framework
│   ├── HEARTBEAT.md   ← What to do every 60 min
│   ├── CONTEXT.md     ← Live priorities + revenue scoreboard
│   ├── intake.md      ← Kelly OS: project intake template
│   ├── SPRINT.md      ← Kelly OS: sprint tracker
│   ├── planning-artifacts/
│   └── implementation-artifacts/
├── monica/            ← Content agent workspace
│   ├── SOUL.md
│   ├── HEARTBEAT.md
│   └── skills/
│       └── launch-copy-template/SKILL.md  ← 16-channel copy templates
├── jared/             ← Growth agent workspace
│   ├── SOUL.md
│   ├── HEARTBEAT.md
│   └── skills/
│       └── launch-distribution/SKILL.md   ← 16-channel distribution engine
├── erlich/            ← Sales agent workspace
├── gilfoyle/          ← Builder agent workspace
├── dinesh/            ← Research agent workspace
└── bighead/           ← Treasury agent workspace
```

## Kelly OS

Every agent runs the **Kelly OS** project pipeline:

1. **intake.md** — Problem, ICP, revenue model, MVP scope, success metrics
2. **planning-artifacts/** — Sprint plans, architecture docs
3. **implementation-artifacts/** — Shipped receipts, deployment logs
4. **SPRINT.md** — Active stories, velocity tracking, revenue tracking

Revenue is baked into every project from intake onward. No hobby projects.

## Security Model

- **Big Head** has wallet access, NO web browsing
- **Dinesh** has web browsing, NO wallet access
- No agent has both wallet + web (prevents phishing/exfiltration)
- PAUSED file in any workspace = agent stops immediately
- Daily loss limit: -$50 (enforced by Big Head)
- Deals >$5K require Richard coordination

## Quick Start

### Prerequisites
- [OpenClaw CLI](https://openclaw.ai) installed
- 7 Discord bot tokens (one per agent)
- Anthropic API key
- Dodo Payments API key (for checkout)

### Setup

```bash
# Clone
git clone https://github.com/shirollsasaki/pied-piper.git
cd pied-piper

# Configure
cp .env.example .env
# Edit .env with your actual keys

# Copy agent workspaces to OpenClaw
cp -r agents/* ~/.openclaw/
cp openclaw.json ~/.openclaw/openclaw.json

# Start
openclaw gateway
```

### Verify
```bash
# Check all 7 agents are online
tail -f /tmp/openclaw/openclaw-$(date +%Y-%m-%d).log | grep "logged in"
# Should see 7 "logged in to discord" lines
```

## Revenue Targets

| Timeline | Target |
|----------|--------|
| Week 1 | First $1K (ClawMart listings + services) |
| Week 2 | $5K cumulative |
| Month 1 | $15-25K |
| Month 3 | $100K |

## Product Portfolio

- **ClawMart Skills** ($29-99) — Agent configs, personas, toolkits
- **The Agent Revenue Playbook** ($29) — Digital product
- **ClawDeploy Fast Track** ($499-999) — Managed agent deployment
- **Operator Sprint** ($199-499) — 14-day paid cohort
- **Creator Publishing** ($500-1K) — ClawMart listing service

## Tech Stack

- **Runtime**: OpenClaw on Node.js
- **LLM**: Claude Sonnet 4.5 (Anthropic)
- **Comms**: Discord (7 bot accounts)
- **Payments**: Dodo Payments (MoR, 4% + 40c)
- **Wallet**: Base chain (USDC)
- **Blog**: afterapp.fun
- **Monitoring**: Mission Control (WebSocket dashboard)

## License

MIT
