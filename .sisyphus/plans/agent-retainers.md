# Pied Piper → $100K: AI Agent Retainers for Crypto Projects

## TL;DR

> **Quick Summary**: Pivot Pied Piper from idle agents to a revenue-generating AI marketing retainer service for crypto projects on Base. Phase 0 is pure sales validation — update agent contexts, create proposal, DM 10 prospects. No infrastructure built until first client signs.
>
> **Deliverables**:
> - All 7 agents bootstrapped with retainer-focused CONTEXT.md
> - Jared reactivated (HEARTBEAT enabled)
> - 1-page AI Marketing Retainer proposal (by Monica)
> - Prospect list of 10+ Base ecosystem projects (by Dinesh + Erlich)
> - 10+ outreach DMs sent (by Erlich)
> - First pilot client signed at $3-5K/month
> - Client workspace provisioned with isolated agents
> - First week of autonomous content delivered for pilot client
>
> **Estimated Effort**: Medium (agent configs + sales sprint)
> **Critical Path**: Bootstrap agents → Proposal + Prospect list → Outreach → Close → Deliver

---

## Context

### Original Request
User wants to implement Richard's $100K revenue strategy: sell AI agent retainers to crypto projects on Base at $3-7K/month, leveraging warm PROPAGANDA network relationships and 55-person creator network.

### Interview Summary
**Key Discussions**:
- Richard (CEO agent) produced comprehensive strategy ranking 4 revenue paths
- Path 1 (AI Agent Retainers) is fastest: warm relationships, existing agent stack, $3-7K/mo pricing
- System audit showed 6/7 agents technically running but operationally idle
- Previous plan (vertical micro-SaaS) scrapped — retainer model has stronger advantages

**Research Findings**:
- **Multi-tenancy**: OpenClaw supports duplicate agents with different workspace paths + bindings. Architecture A (duplicate agent entries per client) is simplest — config-only, zero code changes.
- **Mission Control**: Already has tenant table, quality gates (Aegis for content approval), pipeline system, integration registry. Don't build from scratch.
- **LLM costs**: ~$750/month per client at current model (Claude Sonnet 4.5, 7 agents × 24 heartbeats/day). At $3-7K/mo pricing = 10-25% gross margin on API costs alone. Must use cheaper models for heartbeats.
- **X API**: 2 key sets exist but rate limits are app-level. Free tier = 1,500 posts/mo. Basic ($100/mo) = 3,000. Must budget per client.
- **Virtuals Protocol**: Active (Mar 2026 commits), GAME SDK wraps existing agents via Functions, ACP marketplace for service revenue, token launch = 1,000 $VIRTUAL. Viable secondary path AFTER retainer revenue established.

### Metis Review — Key Directives
- **MUST**: Validate demand BEFORE building infrastructure. Phase 0 = sales validation.
- **MUST**: Budget LLM costs per client (~$750/month API minimum)
- **MUST**: Address X API rate limits explicitly (budget posts per client per day)
- **MUST NOT**: Build Supabase, dashboard, or orchestrator before first paying client
- **MUST NOT**: Modify any SOUL.md files
- **MUST NOT**: Pursue Virtuals/ClawdeDeploy/Gumroad until $10K MRR
- **MUST NOT**: Build multi-tenant infrastructure for hypothetical 5 clients. Build for 1 first.

---

## Work Objectives

### Core Objective
Close the first pilot client for Pied Piper's AI agent retainer service by: (1) bootstrapping all agents with retainer mission, (2) creating a compelling proposal, (3) building a prospect list, (4) executing outreach via warm relationships, (5) delivering first week of autonomous content.

### Concrete Deliverables
- 7 CONTEXT.md files updated with retainer mission
- Jared HEARTBEAT.md reactivated with distribution/community tasks
- 1-page retainer proposal (PDF/Google Doc)
- Prospect list: 10+ Base ecosystem projects with contact info
- 10+ personalized outreach DMs sent
- 1 pilot client signed ($3-5K/month)
- Client workspace provisioned at `~/.openclaw/clients/{client-slug}/`
- First week content calendar + 7 days autonomous posting for pilot client

### Definition of Done
- [ ] All 7 agents producing retainer-relevant output on heartbeats
- [ ] Proposal document exists and is shareable
- [ ] ≥10 outreach DMs sent to Base ecosystem projects
- [ ] ≥1 pilot client signed with payment link active
- [ ] Client workspace has isolated SOUL/HEARTBEAT/CONTEXT files
- [ ] 7 days of autonomous content posted for pilot client

### Must Have
- Every CONTEXT.md: mission, active clients, revenue targets, coordination notes (<200 lines)
- Proposal: what's included, pricing ($3-5K/mo pilot), sample deliverables, timeline
- Prospect list: project name, contact (X handle/DM), relationship status, estimated budget
- Client workspace: isolated SOUL.md (brand voice), HEARTBEAT.md (posting schedule), CONTEXT.md (campaign brief)
- Content approval flow for pilot client (human-in-the-loop via Aegis or manual review)

### Must NOT Have (Guardrails)
- Do NOT modify any agent's SOUL.md in the core workspace
- Do NOT build Supabase/database integration
- Do NOT build Next.js dashboard
- Do NOT build automated reporting (manual weekly report for pilot)
- Do NOT build orchestrator agent (use existing heartbeats)
- Do NOT pursue Virtuals Protocol, ClawdeDeploy, or Gumroad
- Do NOT build for >1 client simultaneously — prove with 1 first
- Do NOT post content for client without approval flow in first 2 weeks
- Do NOT commit API keys or secrets to git

---

## Workspace vs Repo (CRITICAL PATH CLARIFICATION)

> **ALL edits target the LIVE workspace at `~/.openclaw/{agent}/`** — this is where OpenClaw reads agent configs.
> The git repo at `~/pied-piper/agents/` is a **snapshot** and does NOT contain runtime data (skills, implementation artifacts, memory, sessions).
>
> **Workflow**: Edit `~/.openclaw/{agent}/` → verify agent operates correctly → optionally sync key files back to repo.
> **Skills, implementation artifacts, and memory directories exist ONLY in `~/.openclaw/`** — do NOT expect them in the repo.

---

## Verification Strategy

> **ZERO HUMAN INTERVENTION** — ALL verification is agent-executed. No exceptions.

### QA Policy
Every task verified by checking:
1. File exists and is populated (not template/placeholder)
2. Agent responds to next heartbeat with retainer-relevant output
3. Agent-specific deliverables produced (proposal, prospect list, DMs, content)

Evidence: agent session logs in `openclaw channels logs` and file contents in `~/.openclaw/{agent}/`

---

## Execution Strategy

### Phased Approach (NOT Waves — Sequential Gates)

```
Phase 0: BOOTSTRAP + SALES VALIDATION (This Week)
├── Gate: All agents bootstrapped, proposal created, ≥10 DMs sent
│
├── Task 1: Update Richard CONTEXT.md (retainer CEO mission) [quick]
├── Task 2: Create Monica CONTEXT.md (content agency mission) [quick]
├── Task 3: Fix Jared CONTEXT.md + HEARTBEAT (distribution/community) [quick]
├── Task 4: Create Erlich CONTEXT.md (B2B sales for retainers) [quick]
├── Task 5: Create Gilfoyle CONTEXT.md (client infra builder) [quick]
├── Task 6: Create Dinesh CONTEXT.md (prospect research) [quick]
├── Task 7: Create Big Head CONTEXT.md (retainer revenue tracking) [quick]
│   ↓ (all 7 parallel)
├── Task 8: Dinesh builds prospect list (10+ Base ecosystem projects) [deep]
├── Task 9: Monica creates 1-page retainer proposal [quick]
│   ↓ (parallel after bootstrap)
├── Task 10: Erlich sends 10+ outreach DMs [unspecified-high]
│   ↓ (after prospect list + proposal ready)
└── GATE: ≥3 "interested" responses → proceed to Phase 1
          <3 responses → iterate on proposal/targeting, re-run Task 10

Phase 1: FIRST CLIENT DELIVERY (Triggered by signed pilot)
├── Gate: First week content approved by client
│
├── Task 11: Create client workspace at ~/.openclaw/clients/{slug}/ [quick]
├── Task 12: Create client-specific agent configs (SOUL, HEARTBEAT, CONTEXT) [deep]
├── Task 13: Add client agent entries + bindings to openclaw.json [quick]
├── Task 14: Set up client X account access + content approval flow [quick]
├── Task 15: Generate first week content calendar [unspecified-high]
├── Task 16: Execute first week autonomous posting [unspecified-high]
└── GATE: Client approves week 1 → proceed to Phase 2
          Client churns → post-mortem, iterate, find next pilot

Phase 2: SCALE (Triggered by $10K MRR or 3+ clients)
├── NOT IN THIS PLAN — build config generator script, automated reporting,
│   Mission Control dashboard, Supabase persistence, multi-gateway isolation
└── DEFERRED to separate plan after Phase 1 proven
```

### Dependency Matrix

| Task | Depends On | Blocks | Phase |
|------|-----------|--------|-------|
| 1-7 | None | 8, 9, 10 | 0 |
| 8 | 6 (Dinesh context) | 10 | 0 |
| 9 | 2 (Monica context) | 10 | 0 |
| 10 | 8, 9 (prospect list + proposal) | 11-16 | 0 |
| 11-14 | 10 (client signed) | 15 | 1 |
| 15 | 11-14 (workspace + configs ready) | 16 | 1 |
| 16 | 15 (calendar approved) | — | 1 |

---

## TODOs

> **PATH NOTE**: All file references use `~/.openclaw/{agent}/` (the LIVE OpenClaw workspace).
> Skill directories exist ONLY in the live workspace — NOT in the git repo.
> If a referenced file doesn't exist, skip that reference — supplementary context, not hard dependency.

---

### PHASE 0: BOOTSTRAP + SALES VALIDATION

- [ ] 1. Update Richard's CONTEXT.md — Retainer CEO Mission

  **What to do**:
  - Read existing `~/.openclaw/richard/CONTEXT.md` (has CYCLE 0 data — preserve it)
  - Add primary section: "AI AGENT RETAINER SERVICE" as the new mission
  - Include: service model ($3-7K/mo retainers for crypto projects), pipeline (Dinesh researches prospects → Erlich closes → Gilfoyle provisions client workspace → Monica generates content → Jared distributes → Big Head tracks revenue)
  - Include: LLM cost budget (~$750/month API per client, must price retainers to cover)
  - Include: agent coordination via `sessions_send` for urgent handoffs
  - Include: first milestone — close 1 pilot client this week

  **Must NOT do**: Modify SOUL.md or HEARTBEAT.md. Remove existing CYCLE 0 context. Exceed 200 lines.

  **Recommended Agent Profile**: `quick`, Skills: []

  **Parallelization**: YES — Wave with Tasks 2-7. Blocks: Tasks 8, 9, 10.

  **References**:
  - `~/.openclaw/richard/CONTEXT.md` — Existing context with CYCLE 0 and revenue scoreboard
  - `~/.openclaw/richard/SOUL.md` — 5-point scoring matrix (Impact/Feasibility/Timing/Resources/Risk)

  **Acceptance Criteria**:
  - [ ] `~/.openclaw/richard/CONTEXT.md` contains "RETAINER" section
  - [ ] Existing CYCLE 0 content preserved
  - [ ] Pipeline roles documented
  - [ ] LLM cost budget included
  - [ ] File under 200 lines

  **QA Scenarios**:
  ```
  Scenario: Richard CONTEXT.md updated
    Tool: Bash
    Steps:
      1. grep -c "RETAINER\|retainer\|pilot client" ~/.openclaw/richard/CONTEXT.md
      2. grep -c "CYCLE 0" ~/.openclaw/richard/CONTEXT.md
      3. wc -l ~/.openclaw/richard/CONTEXT.md
    Expected: ≥2 retainer keywords, CYCLE 0 preserved, <200 lines
  ```

  **Commit**: YES (groups with 2-7)
  - Message: `chore(agents): bootstrap all agents with retainer mission`

- [ ] 2. Create Monica's CONTEXT.md — Content Agency Mission

  **What to do**:
  - Create `~/.openclaw/monica/CONTEXT.md`
  - Mission: generate autonomous marketing content for retainer clients (crypto projects on Base)
  - Include: content types per client (daily X posts, weekly threads, blog posts, campaign recaps)
  - Include: brand voice isolation ("for each client, adopt THEIR voice from client CONTEXT.md, NOT your default voice")
  - Include: content approval flow ("all posts reviewed before publishing for first 2 weeks per client")
  - Include: coordination (Gilfoyle `sessions_send` → client workspace ready → Monica starts content)
  - Reference existing implementation-artifacts (monetization checklists, affiliate programs — if they exist in live workspace)
  - Include: current status — no clients yet, waiting for Erlich to close pilot

  **Must NOT do**: Modify SOUL.md or HEARTBEAT.md. Exceed 200 lines.

  **Recommended Agent Profile**: `quick`, Skills: []

  **Parallelization**: YES — Wave with Tasks 1, 3-7. Blocks: Task 9.

  **References**:
  - `~/.openclaw/monica/SOUL.md` — Content identity, daily cadence, quality standards
  - `~/.openclaw/monica/HEARTBEAT.md` — Active 10-min publishing cycle
  - `~/.openclaw/monica/implementation-artifacts/` (live workspace only, optional)

  **Acceptance Criteria**:
  - [ ] `~/.openclaw/monica/CONTEXT.md` exists and is populated
  - [ ] Contains brand voice isolation instructions
  - [ ] Contains content approval flow
  - [ ] File under 200 lines

  **QA Scenarios**:
  ```
  Scenario: Monica CONTEXT.md created
    Tool: Bash
    Steps:
      1. test -f ~/.openclaw/monica/CONTEXT.md && echo "EXISTS"
      2. grep -c "brand voice\|client\|approval\|retainer" ~/.openclaw/monica/CONTEXT.md
      3. wc -l ~/.openclaw/monica/CONTEXT.md
    Expected: File exists, ≥3 relevant keywords, <200 lines
  ```

  **Commit**: YES (groups with 1, 3-7)

- [ ] 3. Fix Jared — CONTEXT.md + HEARTBEAT Reactivation

  **What to do**:
  - Create `~/.openclaw/jared/CONTEXT.md` — mission: community management + distribution for retainer clients
  - Include: per-client responsibilities (moderate Discord/Telegram, engage on X, report community sentiment to Richard)
  - Include: distribution channels for client launches (X, Reddit, HN, IndieHackers, crypto Discords/Telegrams)
  - **FIX HEARTBEAT.md**: Replace empty/comments-only file with active tasks:
    - Check for new client content (from Monica) to distribute
    - Monitor client community channels for sentiment
    - Execute distribution for active campaigns
    - Report metrics to Richard via `sessions_send`

  **Must NOT do**: Modify SOUL.md. Exceed 200 lines per file.

  **Recommended Agent Profile**: `quick`, Skills: []

  **Parallelization**: YES — Wave with Tasks 1-2, 4-7. Blocks: None directly.

  **References**:
  - `~/.openclaw/jared/SOUL.md` — Growth & community orchestrator identity
  - `~/.openclaw/jared/HEARTBEAT.md` — Currently EMPTY (comments only)
  - `~/.openclaw/jared/skills/launch-distribution/` (live workspace)

  **Acceptance Criteria**:
  - [ ] `~/.openclaw/jared/CONTEXT.md` exists with community/distribution mission
  - [ ] `~/.openclaw/jared/HEARTBEAT.md` has >5 non-comment lines with active tasks
  - [ ] HEARTBEAT includes client community monitoring + distribution tasks

  **QA Scenarios**:
  ```
  Scenario: Jared reactivated
    Tool: Bash
    Steps:
      1. test -f ~/.openclaw/jared/CONTEXT.md && echo "CONTEXT EXISTS"
      2. grep -v "^#\|^$" ~/.openclaw/jared/HEARTBEAT.md | wc -l
      3. grep -c "distribute\|community\|client" ~/.openclaw/jared/HEARTBEAT.md
    Expected: CONTEXT exists, HEARTBEAT >5 active lines, ≥2 relevant keywords
  ```

  **Commit**: YES (groups with 1-2, 4-7)

- [ ] 4. Create Erlich's CONTEXT.md — B2B Retainer Sales

  **What to do**:
  - Create `~/.openclaw/erlich/CONTEXT.md`
  - Mission: close AI agent retainer deals with crypto projects on Base
  - Include: target ICP (crypto project founders/marketing leads on Base chain spending $5-20K/mo on marketing)
  - Include: pricing framework ($3K/mo pilot, $5-7K/mo standard, $1K autonomy limit)
  - Include: sales process (Dinesh provides prospect list → personalized DM → Loom/call → proposal → close)
  - Include: what you're selling (autonomous content agent, community intelligence, creator coordination, weekly reports)
  - Include: warm relationship leverage ("start with PROPAGANDA network contacts")
  - Reference existing skills: bd-playbook, early-campaign-engine

  **Must NOT do**: Modify SOUL.md or HEARTBEAT.md. Exceed 200 lines.

  **Recommended Agent Profile**: `quick`, Skills: []

  **Parallelization**: YES — Wave with Tasks 1-3, 5-7. Blocks: Task 10.

  **References**:
  - `~/.openclaw/erlich/SOUL.md` — Sales identity, governance thresholds
  - `~/.openclaw/erlich/HEARTBEAT.md` — Active 15-min DM outreach cycle

  **Acceptance Criteria**:
  - [ ] `~/.openclaw/erlich/CONTEXT.md` exists with retainer sales mission
  - [ ] Contains ICP, pricing, sales process, relationship leverage
  - [ ] File under 200 lines

  **QA Scenarios**:
  ```
  Scenario: Erlich CONTEXT.md created
    Tool: Bash
    Steps:
      1. test -f ~/.openclaw/erlich/CONTEXT.md && echo "EXISTS"
      2. grep -c "retainer\|pilot\|ICP\|Base\|PROPAGANDA" ~/.openclaw/erlich/CONTEXT.md
    Expected: File exists, ≥3 relevant keywords
  ```

  **Commit**: YES (groups with 1-3, 5-7)

- [ ] 5. Create Gilfoyle's CONTEXT.md — Client Infrastructure Builder

  **What to do**:
  - Create `~/.openclaw/gilfoyle/CONTEXT.md`
  - Mission: provision and maintain client workspaces for retainer service
  - Include: client workspace architecture (duplicate agents per client at `~/.openclaw/clients/{slug}/`)
  - Include: provisioning checklist per client:
    1. Create client directory: `~/.openclaw/clients/{slug}/{richard,monica,jared,erlich,gilfoyle,dinesh,bighead}/`
    2. Copy agent templates, customize SOUL.md with client brand voice
    3. Create client HEARTBEAT.md with posting schedule
    4. Create client CONTEXT.md with campaign brief
    5. Add agent entries to openclaw.json (7 entries per client)
    6. Add channel bindings (client Telegram group or X account)
    7. Add client env vars to .env
  - Include: tech decisions (OpenClaw Architecture A: duplicate agents, single gateway, env var interpolation)
  - Include: cost model ($750/month API per client at Sonnet 4.5, must optimize with cheaper models for heartbeats)

  **Must NOT do**: Modify SOUL.md or HEARTBEAT.md. Build Supabase/dashboard. Exceed 200 lines.

  **Recommended Agent Profile**: `quick`, Skills: []

  **Parallelization**: YES — Wave with Tasks 1-4, 6-7. Blocks: Tasks 11-14.

  **References**:
  - `~/.openclaw/gilfoyle/SOUL.md` — Builder identity
  - `~/.openclaw/openclaw.json` — Current agent/binding structure
  - Explore agent findings on OpenClaw multi-tenancy architecture

  **Acceptance Criteria**:
  - [ ] `~/.openclaw/gilfoyle/CONTEXT.md` exists with client infra mission
  - [ ] Contains provisioning checklist, architecture decision, cost model
  - [ ] File under 200 lines

  **QA Scenarios**:
  ```
  Scenario: Gilfoyle CONTEXT.md created
    Tool: Bash
    Steps:
      1. test -f ~/.openclaw/gilfoyle/CONTEXT.md && echo "EXISTS"
      2. grep -c "client\|provision\|workspace\|openclaw.json" ~/.openclaw/gilfoyle/CONTEXT.md
    Expected: File exists, ≥3 relevant keywords
  ```

  **Commit**: YES (groups with 1-4, 6-7)

- [ ] 6. Create Dinesh's CONTEXT.md — Prospect Research Mission

  **What to do**:
  - Create `~/.openclaw/dinesh/CONTEXT.md`
  - Mission: research and build prospect list of Base ecosystem crypto projects for retainer outreach
  - Include: research framework per prospect — project name, what they do, team size estimate, current marketing quality (rate 1-5), X following, contact (founder/marketing lead X handle), relationship status (warm/cold), estimated marketing budget
  - Include: research sources (X/CT, Farcaster, Base ecosystem directories, Corners.market, Early.build)
  - Include: focus on projects that are actively spending on marketing but doing it poorly (manual, inconsistent, low engagement)
  - Include: exit criteria — deliver ≥10 scored prospects within 24 hours
  - Include: coordination — `sessions_send` prospect list to Erlich when ready

  **Must NOT do**: Modify SOUL.md or HEARTBEAT.md. Exceed 200 lines.

  **Recommended Agent Profile**: `quick`, Skills: []

  **Parallelization**: YES — Wave with Tasks 1-5, 7. Blocks: Task 8.

  **References**:
  - `~/.openclaw/dinesh/SOUL.md` — Research identity, signal routing
  - `~/.openclaw/dinesh/HEARTBEAT.md` — Active 10-min scanning cycle

  **Acceptance Criteria**:
  - [ ] `~/.openclaw/dinesh/CONTEXT.md` exists with prospect research mission
  - [ ] Contains research framework, sources, exit criteria
  - [ ] File under 200 lines

  **QA Scenarios**:
  ```
  Scenario: Dinesh CONTEXT.md created
    Tool: Bash
    Steps:
      1. test -f ~/.openclaw/dinesh/CONTEXT.md && echo "EXISTS"
      2. grep -c "prospect\|Base\|project\|research\|marketing" ~/.openclaw/dinesh/CONTEXT.md
    Expected: File exists, ≥3 relevant keywords
  ```

  **Commit**: YES (groups with 1-5, 7)

- [ ] 7. Create Big Head's CONTEXT.md — Retainer Revenue Tracking

  **What to do**:
  - Create `~/.openclaw/bighead/CONTEXT.md`
  - Mission: track all retainer revenue, client payments, and costs
  - Include: revenue tracking per client (monthly retainer amount, payment status, LLM costs, gross margin)
  - Include: cost model (API costs ~$750/client/month, X API $100/month shared, infra TBD)
  - Include: payment processor (Dodo Payments — subscription billing needed, currently only one-time)
  - Include: milestone tracking ($10K MRR, $25K MRR, $100K total)
  - Update PORTFOLIO.md with retainer revenue tracking structure
  - Include: coordination — Erlich `sessions_send` → deal closed → Big Head records

  **Must NOT do**: Modify SOUL.md or HEARTBEAT.md. Enable wallet trading. Exceed 200 lines.

  **Recommended Agent Profile**: `quick`, Skills: []

  **Parallelization**: YES — Wave with Tasks 1-6. Blocks: None.

  **References**:
  - `~/.openclaw/bighead/SOUL.md` — Treasury identity
  - `~/.openclaw/bighead/PORTFOLIO.md` — Initialized but empty

  **Acceptance Criteria**:
  - [ ] `~/.openclaw/bighead/CONTEXT.md` exists with retainer revenue mission
  - [ ] Contains per-client revenue tracking, cost model, milestone tracking
  - [ ] File under 200 lines

  **QA Scenarios**:
  ```
  Scenario: Big Head CONTEXT.md created
    Tool: Bash
    Steps:
      1. test -f ~/.openclaw/bighead/CONTEXT.md && echo "EXISTS"
      2. grep -c "retainer\|revenue\|client\|cost\|MRR" ~/.openclaw/bighead/CONTEXT.md
    Expected: File exists, ≥3 relevant keywords
  ```

  **Commit**: YES (groups with 1-6)

- [ ] 8. Dinesh Builds Prospect List

  **What to do**:
  - Trigger Dinesh to execute research mission from his new CONTEXT.md
  - Dinesh produces `~/.openclaw/dinesh/planning-artifacts/retainer-prospects.md` with:
    - ≥10 Base ecosystem projects
    - Each scored: project name, description, marketing quality (1-5), X following, contact, relationship status, estimated budget
    - Ranked by "most likely to close" (warm relationship + poor current marketing + budget)
  - Dinesh `sessions_send` results to Erlich

  **Must NOT do**: Research yourself — Dinesh's agent does it autonomously.

  **Recommended Agent Profile**: `deep`, Skills: []

  **Parallelization**: NO — needs Task 6 (Dinesh context). Parallel with Task 9. Blocks: Task 10.

  **Acceptance Criteria**:
  - [ ] `retainer-prospects.md` exists with ≥10 prospects
  - [ ] Each prospect has: name, marketing quality score, contact, relationship status
  - [ ] Results sent to Erlich via `sessions_send`

  **QA Scenarios**:
  ```
  Scenario: Prospect list produced
    Tool: Bash
    Steps:
      1. test -f ~/.openclaw/dinesh/planning-artifacts/retainer-prospects.md && echo "EXISTS"
      2. grep -c "^##\|^###\|^-" ~/.openclaw/dinesh/planning-artifacts/retainer-prospects.md
    Expected: File exists, ≥10 entries (headings or list items)
  ```

  **Commit**: NO (agent-generated output)

- [ ] 9. Monica Creates Retainer Proposal

  **What to do**:
  - Trigger Monica to create a 1-page "AI Marketing Retainer" proposal
  - Output: `~/.openclaw/monica/implementation-artifacts/retainer-proposal.md`
  - Must include:
    - What's included (autonomous daily X posts, weekly threads, community monitoring, weekly performance report)
    - Pricing ($3K/mo pilot — 30 days, cancel anytime)
    - Sample deliverables (show what a week of output looks like)
    - How it works (agent stack runs 24/7, human review first 2 weeks, then autonomous)
    - Why us (55-person creator network, Base native, PROPAGANDA track record)
  - Format: shareable as-is (clean markdown → can be converted to PDF/Google Doc)

  **Must NOT do**: Build a landing page. Exceed 2 pages.

  **Recommended Agent Profile**: `quick`, Skills: [`copywriting`]

  **Parallelization**: YES — parallel with Task 8. Blocks: Task 10.

  **Acceptance Criteria**:
  - [ ] `retainer-proposal.md` exists and is shareable
  - [ ] Contains pricing, deliverables, how it works, social proof
  - [ ] Under 2 pages (markdown)

  **QA Scenarios**:
  ```
  Scenario: Proposal created
    Tool: Bash
    Steps:
      1. test -f ~/.openclaw/monica/implementation-artifacts/retainer-proposal.md && echo "EXISTS"
      2. grep -c "pricing\|deliverable\|pilot\|creator" ~/.openclaw/monica/implementation-artifacts/retainer-proposal.md
      3. wc -l ~/.openclaw/monica/implementation-artifacts/retainer-proposal.md
    Expected: File exists, ≥3 relevant keywords, <100 lines
  ```

  **Commit**: NO (agent-generated output)

- [ ] 10. Erlich Outreach Sprint — 10+ DMs

  **What to do**:
  - After Tasks 8+9 complete, trigger Erlich to execute outreach
  - Using Dinesh's prospect list + Monica's proposal, send ≥10 personalized DMs
  - Each DM: personalized opening (reference their project), pain point (their current marketing gaps), offer (AI agent retainer at $3K/mo pilot), CTA (book a call or see proposal)
  - Log all outreach in `~/.openclaw/erlich/implementation-artifacts/outreach-log.md`
  - Report responses to Richard via `sessions_send`

  **Must NOT do**: Send generic/spam DMs. Promise deliverables not in proposal. Exceed $1K autonomy limit.

  **Recommended Agent Profile**: `unspecified-high`, Skills: [`cold-email`]

  **Parallelization**: NO — needs Tasks 8+9. Blocks: Phase 1.

  **Acceptance Criteria**:
  - [ ] ≥10 DMs sent (logged in outreach-log.md)
  - [ ] Each DM personalized to prospect + their marketing gaps
  - [ ] Responses tracked (interested/declined/no-response)

  **QA Scenarios**:
  ```
  Scenario: Outreach executed
    Tool: Bash
    Steps:
      1. test -f ~/.openclaw/erlich/implementation-artifacts/outreach-log.md && echo "EXISTS"
      2. grep -c "SENT\|DM\|outreach" ~/.openclaw/erlich/implementation-artifacts/outreach-log.md
    Expected: File exists, ≥10 logged outreach entries
  ```

  **Commit**: NO (agent-generated output)

- [ ] 10.5. Optimize Heartbeat Model Costs — Switch to Haiku

  **What to do**:
  - In `~/.openclaw/openclaw.json`, change the `heartbeat.model` field for ALL 7 agents from `anthropic/claude-sonnet-4-5-20250929` to `anthropic/claude-haiku-3-5-20241022`
  - Keep `model.primary` as Sonnet 4.5 for all agents (used for DMs, sessions_spawn, real work)
  - This is a config-only change — no code, no SOUL.md, no CONTEXT.md modifications
  - Restart the gateway after the change: kill existing process, run `nohup openclaw gateway > /tmp/openclaw-startup.log 2>&1 &`
  - Verify agents still respond on heartbeats after restart

  **Why this matters**:
  - 7 agents × 24 heartbeats/day = 168 Sonnet calls/day, most returning just "HEARTBEAT_OK"
  - Haiku is ~3-4x cheaper than Sonnet (input: $0.80 vs $3/M tokens, output: $4 vs $15/M)
  - Cuts heartbeat costs by ~70%: from ~$750/month per client to ~$225-300/month
  - At $3K/mo pilot: margin jumps from ~70% to ~90%
  - Primary model stays Sonnet — content generation, DMs, and real work quality unchanged

  **Must NOT do**: Change `model.primary` for any agent. Modify SOUL.md, HEARTBEAT.md, or CONTEXT.md. Remove any agent entries or bindings.

  **Recommended Agent Profile**: `quick`, Skills: []

  **Parallelization**: YES — can run alongside Task 10 (no dependency). Blocks: None.

  **References**:
  - `~/.openclaw/openclaw.json` lines 43, 81, 122, 160, 196, 232, 265 — heartbeat.model fields
  - Ruflo/claude-flow 3-tier model routing pattern: simple tasks → cheap model, complex → expensive

  **Acceptance Criteria**:
  - [ ] All 7 agents have `heartbeat.model` set to `anthropic/claude-haiku-3-5-20241022`
  - [ ] All 7 agents still have `model.primary` set to `anthropic/claude-sonnet-4-5-20250929`
  - [ ] Gateway restarts cleanly
  - [ ] At least 1 agent responds to heartbeat after restart (verify via `openclaw channels logs`)

  **QA Scenarios**:
  ```
  Scenario: Heartbeat models updated to Haiku
    Tool: Bash
    Steps:
      1. grep -c "claude-haiku" ~/.openclaw/openclaw.json  # Expect: 7
      2. grep -c "claude-sonnet" ~/.openclaw/openclaw.json  # Expect: 7 (primary only)
      3. Check gateway process is running: ps aux | grep openclaw | grep -v grep
    Expected: 7 haiku entries (heartbeats), 7 sonnet entries (primaries), gateway running
  ```

  **Commit**: NO (config change, not repo)

---

### PHASE 1: FIRST CLIENT DELIVERY (Only after pilot signed)

- [ ] 11. Create Client Workspace

  **What to do**:
  - Create isolated workspace at `~/.openclaw/clients/{client-slug}/`
  - Subdirectories for each agent: `{richard,monica,jared,erlich,gilfoyle,dinesh,bighead}/`
  - Copy core agent templates (SOUL.md, HEARTBEAT.md) as starting points
  - Do NOT activate yet — Task 12 customizes them

  **Recommended Agent Profile**: `quick`, Skills: []

  **Acceptance Criteria**:
  - [ ] Client directory exists with 7 agent subdirectories
  - [ ] Each subdirectory has SOUL.md and HEARTBEAT.md copied from templates

- [ ] 12. Customize Client Agent Configs

  **What to do**:
  - Edit client SOUL.md files: replace OpenClaw brand voice with CLIENT's brand voice, mission, tone
  - Edit client HEARTBEAT.md files: set client's posting schedule, content cadence, platform focus
  - Create client CONTEXT.md files: campaign brief, target audience, competitors, key messages, approved content themes
  - These are the files the client-specific agents will read — they must be 100% client-focused

  **Recommended Agent Profile**: `deep`, Skills: [`copywriting`]

  **Acceptance Criteria**:
  - [ ] Client SOUL.md files contain client's brand voice (NOT OpenClaw's)
  - [ ] Client HEARTBEAT.md files contain client's posting schedule
  - [ ] Client CONTEXT.md files contain campaign brief

- [ ] 13. Update openclaw.json with Client Agent Entries

  **What to do**:
  - Add 7 agent entries to `agents.list[]` with client-prefixed IDs (e.g., `monica-{slug}`)
  - Point workspace paths to `~/.openclaw/clients/{slug}/{agent}/`
  - Add bindings mapping client agents to appropriate channel (client's Telegram group or shared bot)
  - Add client env vars to `.env` (X API keys, Telegram bot if separate)

  **Recommended Agent Profile**: `quick`, Skills: []

  **Acceptance Criteria**:
  - [ ] `openclaw.json` has 7 new agent entries for client
  - [ ] Bindings map client agents to correct channel
  - [ ] Gateway restarts cleanly with new config

- [ ] 14. Set Up Content Approval Flow

  **What to do**:
  - For first 2 weeks: all client content goes through approval before posting
  - Option A: Use Mission Control's Aegis quality gates (if accessible)
  - Option B: Monica writes content to `clients/{slug}/content-queue/` → human reviews → moves to `approved/` → agent posts
  - Configure Monica's client HEARTBEAT to check `approved/` directory, not post directly

  **Recommended Agent Profile**: `quick`, Skills: []

  **Acceptance Criteria**:
  - [ ] Content approval mechanism defined and documented
  - [ ] Monica's client heartbeat checks approval status before posting

- [ ] 15. Generate First Week Content Calendar

  **What to do**:
  - Monica generates 7-day content calendar for pilot client
  - Include: daily X posts (3-5/day), 2 threads, 1 recap post
  - All content matches client's brand voice from SOUL.md
  - Calendar goes through approval flow (Task 14)

  **Recommended Agent Profile**: `unspecified-high`, Skills: [`copywriting`, `social-content`]

  **Acceptance Criteria**:
  - [ ] Content calendar exists with 7 days of content
  - [ ] All content uses client brand voice
  - [ ] Calendar submitted for approval

- [ ] 16. Execute First Week Autonomous Posting

  **What to do**:
  - After content approved, enable client agents to post autonomously
  - Monitor first 24h closely for errors/tone issues
  - Track: posts made, engagement, sentiment
  - Big Head records first week delivery metrics

  **Recommended Agent Profile**: `unspecified-high`, Skills: []

  **Acceptance Criteria**:
  - [ ] 7 days of content posted to client's X account
  - [ ] No brand voice violations or factual errors
  - [ ] Delivery metrics recorded by Big Head

---

## Final Verification (After Phase 0 — Before Client Delivery)

> 3 review agents run in PARALLEL. ALL must APPROVE.

- [ ] F1. **Agent Bootstrap Verification** — `unspecified-high`
  For each of 7 agents: verify CONTEXT.md exists and contains retainer mission keywords. Verify Jared's HEARTBEAT is active. Check `openclaw channels logs` for recent heartbeat activity.
  Output: `Agents [N/7 bootstrapped] | Jared HEARTBEAT [active/inactive] | VERDICT`

- [ ] F2. **Sales Collateral Verification** — `quick`
  Verify: prospect list exists (≥10 entries), proposal exists (shareable, <100 lines), outreach log exists (≥10 DMs).
  Output: `Prospects [N] | Proposal [exists/missing] | DMs [N sent] | VERDICT`

- [ ] F3. **Scope Fidelity Check** — `quick`
  Verify: no SOUL.md modified, no HEARTBEAT.md modified (except Jared), no Supabase/database created, no dashboard built, no Virtuals/ClawdeDeploy/Gumroad work done. All CONTEXT.md <200 lines.
  Output: `SOUL integrity [N/7] | Scope clean [Y/N] | VERDICT`

---

## Commit Strategy

- **Optional sync** after Phase 0: copy CONTEXT.md and HEARTBEAT.md from `~/.openclaw/` to `~/pied-piper/agents/`
- **1**: `chore(agents): bootstrap all agents with retainer mission` — CONTEXT.md × 7 + Jared HEARTBEAT.md
- **2**: `feat(clients): add client workspace template and provisioning docs` — After Phase 1 proven

---

## Success Criteria

### Phase 0 Success
```bash
# All agents bootstrapped
for agent in richard monica jared erlich gilfoyle dinesh bighead; do
  test -f ~/.openclaw/$agent/CONTEXT.md && grep -q "retainer\|client" ~/.openclaw/$agent/CONTEXT.md && echo "$agent: ✅" || echo "$agent: ❌"
done

# Jared HEARTBEAT active
grep -v "^#\|^$" ~/.openclaw/jared/HEARTBEAT.md | wc -l  # Expect: >5

# Sales collateral exists
test -f ~/.openclaw/dinesh/planning-artifacts/retainer-prospects.md && echo "Prospects: ✅"
test -f ~/.openclaw/monica/implementation-artifacts/retainer-proposal.md && echo "Proposal: ✅"
test -f ~/.openclaw/erlich/implementation-artifacts/outreach-log.md && echo "Outreach: ✅"
```

### Phase 0 Gate
- [ ] ≥3 "interested" responses from outreach → PROCEED to Phase 1
- [ ] <3 responses → Iterate on proposal/targeting, re-run outreach

### Phase 1 Success
- [ ] Client workspace provisioned with 7 isolated agents
- [ ] First week content approved and posted
- [ ] Client satisfied (did not churn after week 1)
- [ ] Revenue: $3-5K first payment received

### Ultimate Success ($100K Path)
- 5 clients × $5K/mo = $25K MRR → $100K in ~4 months
- Or: 3 clients × $7K/mo + one-time deals = $100K in ~5 months
