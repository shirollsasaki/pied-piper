# Pied Piper: Operational Bootstrap + Vertical SaaS Launch

## TL;DR

> **Quick Summary**: Bootstrap all 7 Pied Piper agents from idle to operational by creating CONTEXT.md files, fixing Jared's disabled heartbeat, and launching a vertical micro-SaaS discovery + build pipeline — all within this week.
> 
> **Deliverables**:
> - All 7 agents with live CONTEXT.md and clear missions
> - Jared reactivated (HEARTBEAT enabled)
> - Dinesh producing industry research with scored opportunities
> - Richard scoring and routing top 3-5 vertical SaaS ideas
> - Gilfoyle shipping MVP landing pages + waitlists
> - Monica writing launch copy for each product
> - Jared + Erlich distributing and selling
> - Big Head tracking revenue from day 1
> 
> **Estimated Effort**: Medium (agent workspace configs, not code)
> **Parallel Execution**: YES — 3 waves
> **Critical Path**: Task 1-7 (bootstrap) → Task 8 (research) → Task 9 (scoring) → Tasks 10-14 (build+launch)

---

## Context

### Original Request
User wants to get Pied Piper agents operationally running and approach specific industries with vertical micro-SaaS products ($49-199/mo). Ship landing pages + waitlists for 3-5 ideas this week.

### Interview Summary
**Key Discussions**:
- Full system audit revealed 6/7 agents technically running but operationally idle
- All agents missing CONTEXT.md except Richard — no priorities, no projects, no targets
- Jared completely dead (HEARTBEAT disabled, 3 days idle)
- Revenue: $0 actual across everything
- User chose: Dinesh researches verticals first → vertical micro-SaaS → ship this week

**Research Findings**:
- Agent-to-agent coordination via `sessions_send` (already enabled in openclaw.json)
- Context flows FORWARD only — each CONTEXT.md must be self-contained
- Monica has existing monetization artifacts (affiliate lists, sponsor templates) — reuse them
- Richard's existing CONTEXT.md tracks CYCLE 0 validation — extend it, don't replace
- All SOUL.md and HEARTBEAT.md files are well-written — don't touch them

### Metis Review
**Identified Gaps** (addressed):
- Agent-to-agent handoffs must use `sessions_send`, not just file reads — incorporated into HEARTBEAT instructions
- Each CONTEXT.md must be self-contained (no cross-agent file reads) — all contexts include relevant cross-agent info
- Spending guardrails needed — $50/day max spend, $1K autonomous deal limit enforced per agent
- Dinesh research must have exit criteria — max 24 hours, minimum 5 scored opportunities
- Jared's HEARTBEAT needs activation with concrete tasks, not just "check things"

---

## Work Objectives

### Core Objective
Transform Pied Piper from 7 idle heartbeats into an operational SaaS factory: researching industries, scoring opportunities, building MVPs, writing copy, distributing, and selling — within this week.

### Concrete Deliverables
- 7 CONTEXT.md files (one per agent) with live priorities and missions
- Jared's HEARTBEAT.md reactivated with distribution tasks
- 3-5 vertical SaaS opportunities researched, scored, and selected
- 3-5 MVP landing pages with waitlist signups deployed
- Launch copy for each product (landing page + X threads + blog posts)
- Distribution pipeline active across all channels
- Revenue tracking initialized in Big Head's PORTFOLIO.md

### Definition of Done
- [ ] All 7 agents responding to heartbeats with productive output (not HEARTBEAT_OK)
- [ ] Dinesh has delivered ≥5 scored vertical SaaS opportunities
- [ ] Richard has scored and selected ≥3 for build
- [ ] Gilfoyle has deployed ≥3 landing pages with working waitlist forms
- [ ] Monica has published launch copy for each deployed product
- [ ] Jared has executed distribution for each launched product
- [ ] Erlich has sent ≥25 outreach DMs to target ICPs

### Must Have
- Every CONTEXT.md must include: current mission, active projects, revenue targets, team coordination notes
- Dinesh research must include: industry, problem, ICP, market size estimate, competition level, SaaS opportunity score
- Richard must score every opportunity on the 5-point matrix (Impact/Feasibility/Timing/Resources/Risk)
- Gilfoyle MVPs must have: domain, landing page, waitlist form, payment link placeholder
- All agent-to-agent urgent handoffs via `sessions_send` (don't wait for 60m heartbeat)

### Must NOT Have (Guardrails)
- Do NOT modify any agent's SOUL.md — personalities are locked
- Do NOT modify HEARTBEAT.md for agents that already have active ones (Richard, Monica, Erlich, Gilfoyle, Dinesh, Big Head) — only fix Jared's
- Do NOT spend money on ads or paid channels before first revenue
- Do NOT build full SaaS products — MVPs are landing page + waitlist + payment link only
- Do NOT commit API keys or secrets to git
- Do NOT over-engineer agent instructions — keep CONTEXT.md under 200 lines each
- Do NOT create cross-agent file dependencies — each agent's workspace must be self-contained

---

## Verification Strategy

> **ZERO HUMAN INTERVENTION** — ALL verification is agent-executed. No exceptions.

### Test Decision
- **Infrastructure exists**: N/A (agent workspace config, not code)
- **Automated tests**: None (markdown files)
- **Framework**: N/A

### QA Policy
Every task verified by checking:
1. File exists and is populated (not template/placeholder)
2. Agent responds to next heartbeat with productive output (not HEARTBEAT_OK idle)
3. Agent-specific deliverables produced (research docs, landing pages, copy, etc.)

Evidence: agent session logs in `openclaw channels logs` and file contents in `~/.openclaw/{agent}/`

---

## Execution Strategy

### Parallel Execution Waves

```
Wave 1 (Start Immediately — bootstrap all agents, MAX PARALLEL):
├── Task 1: Richard CONTEXT.md update (new SaaS mission) [quick]
├── Task 2: Monica CONTEXT.md creation [quick]
├── Task 3: Jared CONTEXT.md + HEARTBEAT fix [quick]
├── Task 4: Erlich CONTEXT.md creation [quick]
├── Task 5: Gilfoyle CONTEXT.md creation [quick]
├── Task 6: Dinesh CONTEXT.md creation [quick]
└── Task 7: Big Head CONTEXT.md creation [quick]

Wave 2 (After Wave 1 — research + scoring):
├── Task 8: Dinesh vertical SaaS research sprint [deep]
├── Task 9: Richard opportunity scoring + selection [deep]
└── Task 10: Erlich payment setup (Dodo links) [quick]

Wave 3 (After Wave 2 — build + launch, MAX PARALLEL):
├── Task 11: Gilfoyle MVP build sprint [deep]
├── Task 12: Monica launch copy sprint [unspecified-high]
├── Task 13: Jared distribution execution [unspecified-high]
└── Task 14: Erlich outreach sprint [unspecified-high]

Wave FINAL (After ALL tasks):
├── Task F1: Plan compliance audit [oracle]
├── Task F2: Agent operational verification [unspecified-high]
├── Task F3: Revenue pipeline check [deep]
└── Task F4: Scope fidelity check [deep]

Critical Path: Tasks 1-7 → Task 8 → Task 9 → Tasks 11-14 → F1-F4
Parallel Speedup: ~60% faster than sequential
Max Concurrent: 7 (Wave 1)
```

### Dependency Matrix

| Task | Depends On | Blocks | Wave |
|------|-----------|--------|------|
| 1-7 | None | 8-14 | 1 |
| 8 | 6 (Dinesh context) | 9 | 2 |
| 9 | 8 (research results) | 10, 11, 12, 13, 14 | 2 |
| 10 | 9 (selected products) | 11 | 2 |
| 11 | 5, 9, 10 (context + selections + payment) | 12, 13, 14 | 3 |
| 12 | 2, 11 (context + deployed pages) | 13 | 3 |
| 13 | 3, 11, 12 (context + pages + copy) | — | 3 |
| 14 | 4, 9, 11 (context + targets + pages) | — | 3 |

### Agent Dispatch Summary

- **Wave 1**: **7 tasks** — T1-T7 → `quick` (all CONTEXT.md creation/updates)
- **Wave 2**: **3 tasks** — T8 → `deep`, T9 → `deep`, T10 → `quick`
- **Wave 3**: **4 tasks** — T11 → `deep`, T12-T14 → `unspecified-high`
- **FINAL**: **4 tasks** — F1 → `oracle`, F2-F3 → `unspecified-high`, F4 → `deep`

---

## TODOs

> **PATH NOTE**: All file references below use `~/.openclaw/{agent}/` (the LIVE OpenClaw workspace).
> Skill directories (e.g. `skills/launch-distribution/SKILL.md`) exist ONLY in the live workspace — they were installed via OpenClaw and are NOT in the git repo.
> Implementation artifacts and memory directories also exist ONLY in the live workspace.
> If a referenced file doesn't exist at the path shown, skip that reference — it is supplementary context, not a hard dependency.

- [ ] 1. Update Richard's CONTEXT.md — New SaaS Factory Mission

  **What to do**:
  - Read existing `~/.openclaw/richard/CONTEXT.md` (it has live CYCLE 0 data — preserve it)
  - Add new section: "VERTICAL SAAS FACTORY" as the primary mission
  - Include: target model (vertical micro-SaaS $49-199/mo), timeline (ship this week), pipeline (Dinesh researches → Richard scores → Gilfoyle builds → Monica writes → Jared distributes → Erlich sells → Big Head tracks)
  - Add agent coordination notes: use `sessions_send` for urgent handoffs, don't wait for heartbeat cycles
  - Keep existing revenue scoreboard and CYCLE 0 context — append, don't replace

  **Must NOT do**:
  - Don't modify SOUL.md or HEARTBEAT.md
  - Don't remove existing CYCLE 0 context
  - Don't exceed 200 lines total

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 1 (with Tasks 2-7)
  - **Blocks**: Tasks 8, 9
  - **Blocked By**: None

  **References**:
  - `~/.openclaw/richard/CONTEXT.md` — Existing live context with CYCLE 0 data, revenue scoreboard, team status
  - `~/.openclaw/richard/SOUL.md` — Richard's 5-point scoring matrix (Impact/Feasibility/Timing/Resources/Risk)
  - `~/.openclaw/richard/USER.md` — Naman's goals, $1M revenue target, speed-first mentality

  **Acceptance Criteria**:
  - [ ] `~/.openclaw/richard/CONTEXT.md` updated with VERTICAL SAAS FACTORY section
  - [ ] Existing CYCLE 0 content preserved
  - [ ] File under 200 lines
  - [ ] Pipeline roles documented (who does what)

  **QA Scenarios**:
  ```
  Scenario: Richard CONTEXT.md updated correctly
    Tool: Bash
    Steps:
      1. cat ~/.openclaw/richard/CONTEXT.md
      2. grep "VERTICAL SAAS" ~/.openclaw/richard/CONTEXT.md
      3. grep "CYCLE 0" ~/.openclaw/richard/CONTEXT.md
      4. wc -l ~/.openclaw/richard/CONTEXT.md
    Expected Result: File contains both "VERTICAL SAAS" and "CYCLE 0", under 200 lines
    Evidence: .sisyphus/evidence/task-1-richard-context.txt
  ```

  **Commit**: YES (groups with 2-7)
  - Message: `chore(agents): bootstrap CONTEXT.md for all 7 agents`
  - Files: `agents/richard/CONTEXT.md`

- [ ] 2. Create Monica's CONTEXT.md — Content Machine Mission

  **What to do**:
  - Create `~/.openclaw/monica/CONTEXT.md`
  - Mission: Write launch copy for vertical micro-SaaS products as they're built
  - Include: what products are in pipeline (none yet — "waiting for Richard's go signal"), daily output targets (5-10 X posts, 2 blog posts), content types needed (landing page copy, X launch threads, blog SEO posts, email sequences)
  - Include coordination notes: Gilfoyle will `sessions_send` deployed URLs → Monica writes copy for each
  - Reference her existing artifacts (LIVE workspace only — these exist at `~/.openclaw/monica/implementation-artifacts/`, NOT in the git repo): monetization checklists, affiliate programs, sponsor templates. If artifacts are missing, skip referencing them — they are optional context, not required
  - Include revenue targets: each product needs affiliate/referral tracking from day 1

  **Must NOT do**:
  - Don't modify SOUL.md or HEARTBEAT.md
  - Don't exceed 200 lines

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 1 (with Tasks 1, 3-7)
  - **Blocks**: Task 12
  - **Blocked By**: None

  **References**:
  - `~/.openclaw/monica/SOUL.md` — Monica's content identity, daily cadence, quality standards
  - `~/.openclaw/monica/HEARTBEAT.md` — Active 10-min publishing cycle
  - `~/.openclaw/monica/implementation-artifacts/` — 8 existing artifacts (monetization checklists, affiliate lists, sponsor targets)
  - `~/.openclaw/monica/USER.md` — Products context (Corners.market, Early.build)

  **Acceptance Criteria**:
  - [ ] `~/.openclaw/monica/CONTEXT.md` exists and is populated
  - [ ] Contains mission, pipeline status, daily targets, coordination notes
  - [ ] References existing implementation artifacts
  - [ ] File under 200 lines

  **QA Scenarios**:
  ```
  Scenario: Monica CONTEXT.md created correctly
    Tool: Bash
    Steps:
      1. test -f ~/.openclaw/monica/CONTEXT.md && echo "EXISTS"
      2. grep -c "pipeline\|products\|launch\|copy" ~/.openclaw/monica/CONTEXT.md
      3. wc -l ~/.openclaw/monica/CONTEXT.md
    Expected Result: File exists, contains ≥4 relevant keywords, under 200 lines
    Evidence: .sisyphus/evidence/task-2-monica-context.txt
  ```

  **Commit**: YES (groups with 1, 3-7)

- [ ] 3. Create Jared's CONTEXT.md + Fix HEARTBEAT — Distribution Engine Activation

  **What to do**:
  - Create `~/.openclaw/jared/CONTEXT.md` with mission: execute 16-channel distribution for every vertical SaaS product launched
  - Include: distribution channels (X, Reddit, HN, IndieHackers, Product Hunt, LinkedIn, Discord communities, Telegram groups, email lists, blog cross-posts, SEO, partnerships, cold outreach, referral, affiliate, community)
  - Include coordination: Monica `sessions_send` → copy ready, Gilfoyle `sessions_send` → page deployed, Jared executes distribution
  - **FIX HEARTBEAT.md**: Replace the empty/comments-only file with active distribution tasks:
    - Check for new product launches (read CONTEXT.md for active products)
    - Execute next distribution channel for each active product
    - Track distribution metrics (channels hit, responses, signups)
    - Report results back to Richard via `sessions_send`

  **Must NOT do**:
  - Don't modify SOUL.md
  - Don't create cross-agent file dependencies
  - Don't exceed 200 lines per file

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 1 (with Tasks 1-2, 4-7)
  - **Blocks**: Task 13
  - **Blocked By**: None

  **References**:
  - `~/.openclaw/jared/SOUL.md` — Growth & community orchestrator identity, 16-channel distribution mandate
  - `~/.openclaw/jared/HEARTBEAT.md` — Currently EMPTY (comments only) — this is the file to fix
  - `~/.openclaw/jared/skills/launch-distribution/SKILL.md` — 16-channel distribution engine skill
  - `~/.openclaw/jared/skills/cmo-playbook/SKILL.md` — CMO playbook skill

  **Acceptance Criteria**:
  - [ ] `~/.openclaw/jared/CONTEXT.md` exists with distribution mission
  - [ ] `~/.openclaw/jared/HEARTBEAT.md` has active tasks (not just comments)
  - [ ] HEARTBEAT includes: check for launches, execute distribution, track metrics, report to Richard
  - [ ] Both files under 200 lines

  **QA Scenarios**:
  ```
  Scenario: Jared reactivated with working heartbeat
    Tool: Bash
    Steps:
      1. test -f ~/.openclaw/jared/CONTEXT.md && echo "CONTEXT EXISTS"
      2. grep -v "^#\|^$" ~/.openclaw/jared/HEARTBEAT.md | wc -l
      3. grep "distribution\|launch\|channel" ~/.openclaw/jared/HEARTBEAT.md | wc -l
    Expected Result: CONTEXT exists, HEARTBEAT has >5 non-comment lines, contains distribution tasks
    Evidence: .sisyphus/evidence/task-3-jared-reactivated.txt

  Scenario: Jared fires heartbeat after fix
    Tool: Bash
    Steps:
      1. sleep 3700 (wait for next heartbeat cycle)
      2. openclaw channels logs | grep jared | tail -5
    Expected Result: Jared shows recent activity (not 3+ days ago)
    Evidence: .sisyphus/evidence/task-3-jared-heartbeat-firing.txt
  ```

  **Commit**: YES (groups with 1-2, 4-7)

- [ ] 4. Create Erlich's CONTEXT.md — Sales Pipeline Activation

  **What to do**:
  - Create `~/.openclaw/erlich/CONTEXT.md`
  - Mission: sell vertical micro-SaaS products to target ICPs identified by Dinesh's research
  - Include: sales channels (X DMs, email, Discord communities, Telegram groups, Reddit), deal pipeline (prospect → outreach → demo → close), pricing framework ($49-199/mo per product)
  - Include coordination: Richard `sessions_send` → scored opportunities with ICP profiles, Erlich targets those ICPs
  - Include guardrails: $1K autonomous deal limit, >$5K requires Richard coordination
  - Reference existing sales skills: bd-playbook, early-campaign-engine

  **Must NOT do**:
  - Don't modify SOUL.md or HEARTBEAT.md
  - Don't exceed 200 lines

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 1
  - **Blocks**: Task 14
  - **Blocked By**: None

  **References**:
  - `~/.openclaw/erlich/SOUL.md` — "Money cannon" identity, sales pipeline, governance thresholds
  - `~/.openclaw/erlich/HEARTBEAT.md` — Active 15-min cycle with DM outreach
  - `~/.openclaw/erlich/skills/bd-playbook/` — Business development playbook
  - `~/.openclaw/erlich/skills/early-campaign-engine/` — Campaign engine skill

  **Acceptance Criteria**:
  - [ ] `~/.openclaw/erlich/CONTEXT.md` exists with sales mission
  - [ ] Contains ICP targeting, pricing, deal pipeline, guardrails
  - [ ] File under 200 lines

  **QA Scenarios**:
  ```
  Scenario: Erlich CONTEXT.md created
    Tool: Bash
    Steps:
      1. test -f ~/.openclaw/erlich/CONTEXT.md && echo "EXISTS"
      2. grep -c "ICP\|pipeline\|pricing\|deal" ~/.openclaw/erlich/CONTEXT.md
    Expected Result: File exists, contains ≥3 sales-relevant keywords
    Evidence: .sisyphus/evidence/task-4-erlich-context.txt
  ```

  **Commit**: YES (groups with 1-3, 5-7)

- [ ] 5. Create Gilfoyle's CONTEXT.md — Builder Mission

  **What to do**:
  - Create `~/.openclaw/gilfoyle/CONTEXT.md`
  - Mission: build MVP landing pages + waitlists for every vertical SaaS product Richard approves
  - Include: tech stack (Next.js on Vercel, Tailwind, waitlist form → email collection, Dodo Payments for payment links), build cadence (1 MVP per day minimum), deploy checklist (domain, landing page, waitlist, payment link, analytics)
  - Include coordination: Richard `sessions_send` → approved opportunity with intake.md → Gilfoyle builds → `sessions_send` deployed URL to Monica + Jared
  - Include build standards: mobile-first, <3s load time, clear CTA, working waitlist form

  **Must NOT do**:
  - Don't modify SOUL.md or HEARTBEAT.md
  - Don't build full SaaS products (MVP = landing page + waitlist only)
  - Don't exceed 200 lines

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 1
  - **Blocks**: Task 11
  - **Blocked By**: None

  **References**:
  - `~/.openclaw/gilfoyle/SOUL.md` — Builder identity, "ship MVPs in hours," revenue-focused
  - `~/.openclaw/gilfoyle/HEARTBEAT.md` — Active 30-min cycle, 1 monetizable artifact/day
  - `~/.openclaw/gilfoyle/skills/cto-playbook/` — CTO playbook skill

  **Acceptance Criteria**:
  - [ ] `~/.openclaw/gilfoyle/CONTEXT.md` exists with build mission
  - [ ] Contains tech stack, build cadence, deploy checklist
  - [ ] File under 200 lines

  **QA Scenarios**:
  ```
  Scenario: Gilfoyle CONTEXT.md created
    Tool: Bash
    Steps:
      1. test -f ~/.openclaw/gilfoyle/CONTEXT.md && echo "EXISTS"
      2. grep -c "MVP\|deploy\|landing\|waitlist\|Vercel" ~/.openclaw/gilfoyle/CONTEXT.md
    Expected Result: File exists, contains ≥3 build-relevant keywords
    Evidence: .sisyphus/evidence/task-5-gilfoyle-context.txt
  ```

  **Commit**: YES (groups with 1-4, 6-7)

- [ ] 6. Create Dinesh's CONTEXT.md — Research Mission

  **What to do**:
  - Create `~/.openclaw/dinesh/CONTEXT.md`
  - Mission: research and identify top vertical SaaS opportunities for micro-SaaS ($49-199/mo)
  - Include research framework: for each opportunity document — industry, specific problem, ICP (who pays), market size estimate, existing competition, gap/angle, SaaS opportunity score (1-10)
  - Include research sources: X trending, Reddit communities, IndieHackers, ProductHunt, Google Trends, industry forums
  - Include exit criteria: deliver ≥5 scored opportunities within 24 hours
  - Include coordination: `sessions_send` research results to Richard for scoring
  - Focus areas: industries with manual/spreadsheet workflows that can be automated, high willingness-to-pay ICPs, low competition niches

  **Must NOT do**:
  - Don't modify SOUL.md or HEARTBEAT.md
  - Don't exceed 200 lines

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 1
  - **Blocks**: Task 8
  - **Blocked By**: None

  **References**:
  - `~/.openclaw/dinesh/SOUL.md` — Research identity, HIGH/MED/LOW signal routing, competitive analysis
  - `~/.openclaw/dinesh/HEARTBEAT.md` — Active 10-min market scanning cycle
  - `~/.openclaw/dinesh/skills/research-playbook/` — Research playbook skill
  - `~/.openclaw/dinesh/skills/x-research/` — X/Twitter research skill

  **Acceptance Criteria**:
  - [ ] `~/.openclaw/dinesh/CONTEXT.md` exists with research mission
  - [ ] Contains research framework, sources, exit criteria, focus areas
  - [ ] File under 200 lines

  **QA Scenarios**:
  ```
  Scenario: Dinesh CONTEXT.md created
    Tool: Bash
    Steps:
      1. test -f ~/.openclaw/dinesh/CONTEXT.md && echo "EXISTS"
      2. grep -c "industry\|ICP\|opportunity\|research\|vertical" ~/.openclaw/dinesh/CONTEXT.md
    Expected Result: File exists, contains ≥4 research-relevant keywords
    Evidence: .sisyphus/evidence/task-6-dinesh-context.txt
  ```

  **Commit**: YES (groups with 1-5, 7)

- [ ] 7. Create Big Head's CONTEXT.md — Treasury Activation

  **What to do**:
  - Create `~/.openclaw/bighead/CONTEXT.md`
  - Mission: track ALL revenue from vertical SaaS products from day 1
  - Include: revenue sources (Dodo Payments per product, waitlist signups as pipeline), P&L tracking (per product and aggregate), daily reporting format
  - Include: current status ($0 revenue, $0 expenses, pipeline TBD)
  - Update `~/.openclaw/bighead/PORTFOLIO.md` with initial product tracking structure
  - Include coordination: Erlich `sessions_send` → deal closed → Big Head records revenue, Richard gets P&L summary via `sessions_send`
  - Include guardrails: daily loss limit -$50, no trading until first revenue milestone

  **Must NOT do**:
  - Don't modify SOUL.md or HEARTBEAT.md
  - Don't enable wallet private key
  - Don't exceed 200 lines

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 1
  - **Blocks**: None
  - **Blocked By**: None

  **References**:
  - `~/.openclaw/bighead/SOUL.md` — Treasury identity, conservative trading mandate
  - `~/.openclaw/bighead/HEARTBEAT.md` — Active 10-min P&L tracking cycle
  - `~/.openclaw/bighead/PORTFOLIO.md` — Initialized but empty ($0 balances)

  **Acceptance Criteria**:
  - [ ] `~/.openclaw/bighead/CONTEXT.md` exists with treasury mission
  - [ ] PORTFOLIO.md updated with product tracking structure
  - [ ] File under 200 lines

  **QA Scenarios**:
  ```
  Scenario: Big Head CONTEXT.md created
    Tool: Bash
    Steps:
      1. test -f ~/.openclaw/bighead/CONTEXT.md && echo "EXISTS"
      2. grep -c "revenue\|P&L\|tracking\|Dodo" ~/.openclaw/bighead/CONTEXT.md
    Expected Result: File exists, contains ≥3 treasury-relevant keywords
    Evidence: .sisyphus/evidence/task-7-bighead-context.txt
  ```

  **Commit**: YES (groups with 1-6)

- [ ] 8. Dinesh Vertical SaaS Research Sprint

  **What to do**:
  - Using Dinesh's now-active CONTEXT.md and research framework, trigger Dinesh to execute his research mission
  - Send Dinesh a message via `sessions_send` or Telegram group: "Dinesh, execute your research mission. Find 5+ vertical SaaS opportunities. Follow the framework in your CONTEXT.md. Report back with scored opportunities within 24 hours."
  - Dinesh should produce a research document in `~/.openclaw/dinesh/planning-artifacts/vertical-saas-opportunities.md` with:
    - ≥5 industry opportunities
    - Each scored on: industry, problem, ICP, market size, competition, gap/angle, score (1-10)
    - Ranked by opportunity score
  - Dinesh `sessions_send` results to Richard when complete

  **Must NOT do**:
  - Don't do the research yourself — Dinesh's agent does it autonomously
  - Don't pick industries for Dinesh — let him research

  **Recommended Agent Profile**:
  - **Category**: `deep`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: NO (needs Dinesh's CONTEXT.md from Task 6)
  - **Parallel Group**: Wave 2
  - **Blocks**: Task 9
  - **Blocked By**: Task 6

  **References**:
  - `~/.openclaw/dinesh/CONTEXT.md` (created in Task 6) — Research mission and framework
  - `~/.openclaw/dinesh/SOUL.md` — Signal routing (HIGH/MED/LOW)
  - `~/.openclaw/dinesh/skills/research-playbook/` — Research methodology

  **Acceptance Criteria**:
  - [ ] `~/.openclaw/dinesh/planning-artifacts/vertical-saas-opportunities.md` exists
  - [ ] Contains ≥5 scored opportunities
  - [ ] Each opportunity has: industry, problem, ICP, market size, competition, gap, score
  - [ ] Results sent to Richard via `sessions_send`

  **QA Scenarios**:
  ```
  Scenario: Dinesh produces research output
    Tool: Bash
    Steps:
      1. test -f ~/.openclaw/dinesh/planning-artifacts/vertical-saas-opportunities.md && echo "EXISTS"
      2. grep -c "Score:" ~/.openclaw/dinesh/planning-artifacts/vertical-saas-opportunities.md
    Expected Result: File exists, contains ≥5 scored entries
    Evidence: .sisyphus/evidence/task-8-dinesh-research.txt
  ```

  **Commit**: NO (agent-generated output, not code)

- [ ] 9. Richard Scores + Selects Top Opportunities

  **What to do**:
  - After Dinesh delivers research, trigger Richard to score opportunities using his 5-point matrix
  - Send Richard a message: "Richard, Dinesh has delivered research. Score each opportunity using your 5-point matrix. Select top 3-5 scoring 40+/50. Create intake.md for each selected opportunity."
  - Richard produces in `~/.openclaw/richard/planning-artifacts/`:
    - `opportunity-scores.md` — All opportunities scored on Impact/Feasibility/Timing/Resources/Risk
    - `intake-{product-name}.md` for each selected opportunity (using Kelly OS intake template)
  - Richard `sessions_send` selections to Gilfoyle, Monica, Erlich with intake docs

  **Must NOT do**:
  - Don't score opportunities yourself — Richard's agent decides
  - Don't override Richard's scoring

  **Recommended Agent Profile**:
  - **Category**: `deep`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: NO (needs Dinesh's research from Task 8)
  - **Parallel Group**: Wave 2 (sequential after Task 8)
  - **Blocks**: Tasks 10, 11, 12, 13, 14
  - **Blocked By**: Task 8

  **References**:
  - `~/.openclaw/richard/SOUL.md` — 5-point scoring matrix
  - `~/.openclaw/richard/intake.md` — Kelly OS intake template
  - `~/.openclaw/dinesh/planning-artifacts/vertical-saas-opportunities.md` (from Task 8)

  **Acceptance Criteria**:
  - [ ] `opportunity-scores.md` exists with all opportunities scored
  - [ ] ≥3 opportunities scored 40+/50
  - [ ] intake.md created for each selected opportunity
  - [ ] Selections sent to Gilfoyle, Monica, Erlich

  **QA Scenarios**:
  ```
  Scenario: Richard produces scored selections
    Tool: Bash
    Steps:
      1. ls ~/.openclaw/richard/planning-artifacts/ | grep -E "opportunity|intake"
      2. grep -c "Score:" ~/.openclaw/richard/planning-artifacts/opportunity-scores.md
    Expected Result: Score file exists with ≥3 scored entries, ≥3 intake files created
    Evidence: .sisyphus/evidence/task-9-richard-scores.txt
  ```

  **Commit**: NO (agent-generated output)

- [ ] 10. Erlich Payment Setup (Dodo Links)

  **What to do**:
  - For each product Richard selected, Erlich creates payment links via Dodo Payments API
  - Each product needs: product listing, pricing ($49-199/mo), checkout link, referral tracking
  - Document payment links in `~/.openclaw/erlich/implementation-artifacts/payment-links.md`
  - Share payment links with Gilfoyle (for landing pages) and Monica (for CTAs) via `sessions_send`

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES (with Task 8-9 completion)
  - **Parallel Group**: Wave 2 (after Task 9)
  - **Blocks**: Task 11
  - **Blocked By**: Task 9

  **References**:
  - `~/.openclaw/.env` — DODO_API_KEY configured
  - Richard's intake docs (from Task 9) — Product names, pricing

  **Acceptance Criteria**:
  - [ ] Payment links created for each selected product
  - [ ] `payment-links.md` documents all links
  - [ ] Links shared with Gilfoyle and Monica

  **Commit**: NO (agent-generated output)

- [ ] 11. Gilfoyle MVP Build Sprint

  **What to do**:
  - For each product Richard selected, Gilfoyle builds and deploys an MVP:
    - Landing page (Next.js/Vercel or static site)
    - Waitlist form (email collection)
    - Payment link integration (from Erlich's Dodo links)
    - Basic analytics (page views, signups)
  - Deploy each to a unique domain/subdomain
  - Document deployments in `~/.openclaw/gilfoyle/implementation-artifacts/deployments.md`
  - `sessions_send` deployed URLs to Monica and Jared

  **Recommended Agent Profile**:
  - **Category**: `deep`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES (after Tasks 5, 9, 10)
  - **Parallel Group**: Wave 3
  - **Blocks**: Tasks 12, 13, 14
  - **Blocked By**: Tasks 5, 9, 10

  **References**:
  - `~/.openclaw/gilfoyle/CONTEXT.md` (from Task 5) — Build standards, tech stack, deploy checklist
  - Richard's intake docs (from Task 9) — What to build
  - Erlich's payment links (from Task 10) — Payment integration

  **Acceptance Criteria**:
  - [ ] ≥3 landing pages deployed with working URLs
  - [ ] Each has: headline, problem/solution, waitlist form, payment link, CTA
  - [ ] URLs shared with Monica and Jared
  - [ ] `deployments.md` documents all live URLs

  **QA Scenarios**:
  ```
  Scenario: Landing pages are live
    Tool: Bash (curl)
    Steps:
      1. Read ~/.openclaw/gilfoyle/implementation-artifacts/deployments.md for URLs
      2. curl -o /dev/null -s -w "%{http_code}" [each URL]
    Expected Result: All URLs return 200
    Evidence: .sisyphus/evidence/task-11-deployments.txt
  ```

  **Commit**: NO (agent-generated code in separate repos)

- [ ] 12. Monica Launch Copy Sprint

  **What to do**:
  - For each deployed product, Monica creates:
    - Landing page copy optimization (if needed)
    - 3-5 X launch threads per product
    - 1 blog post per product on afterapp.fun
    - Email waitlist welcome sequence draft
  - All copy includes product CTAs and payment links
  - Document in `~/.openclaw/monica/implementation-artifacts/launch-copy/`

  **Recommended Agent Profile**:
  - **Category**: `unspecified-high`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES (after Task 11)
  - **Parallel Group**: Wave 3
  - **Blocks**: Task 13
  - **Blocked By**: Tasks 2, 11

  **References**:
  - `~/.openclaw/monica/CONTEXT.md` (from Task 2) — Content mission
  - `~/.openclaw/monica/SOUL.md` — Voice, quality standards
  - Gilfoyle's deployment URLs (from Task 11)
  - `~/.openclaw/monica/skills/launch-copy-template/SKILL.md` — 16-channel copy templates

  **Acceptance Criteria**:
  - [ ] ≥3 X launch threads written (one per product)
  - [ ] ≥3 blog posts drafted
  - [ ] All copy includes product CTAs and links

  **Commit**: NO (agent-generated content)

- [ ] 13. Jared Distribution Execution

  **What to do**:
  - For each launched product, Jared executes distribution across channels:
    - X: Share Monica's threads, engage with replies
    - Reddit: Post in relevant subreddits
    - HN: Submit where appropriate
    - IndieHackers/ProductHunt: List products
    - Communities: Share in relevant Discord/Telegram groups
  - Track which channels hit, responses, signups per channel
  - Document in `~/.openclaw/jared/implementation-artifacts/distribution-log.md`

  **Recommended Agent Profile**:
  - **Category**: `unspecified-high`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES (after Tasks 11, 12)
  - **Parallel Group**: Wave 3
  - **Blocked By**: Tasks 3, 11, 12

  **References**:
  - `~/.openclaw/jared/CONTEXT.md` (from Task 3) — Distribution mission, 16 channels
  - `~/.openclaw/jared/skills/launch-distribution/SKILL.md` — Distribution engine
  - Monica's copy (from Task 12)
  - Gilfoyle's deployed URLs (from Task 11)

  **Acceptance Criteria**:
  - [ ] ≥5 distribution channels activated per product
  - [ ] Distribution log documents channels, dates, metrics

  **Commit**: NO (agent-generated output)

- [ ] 14. Erlich Outreach Sprint

  **What to do**:
  - Using ICP profiles from Richard's scored opportunities, Erlich executes outreach:
    - ≥25 personalized DMs to target ICPs
    - Focus on industries identified by Dinesh
    - Include product links and value propositions
    - Track pipeline: prospect → contacted → interested → demo → close
  - Document in `~/.openclaw/erlich/implementation-artifacts/outreach-log.md`

  **Recommended Agent Profile**:
  - **Category**: `unspecified-high`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES (after Task 9, 11)
  - **Parallel Group**: Wave 3
  - **Blocked By**: Tasks 4, 9, 11

  **References**:
  - `~/.openclaw/erlich/CONTEXT.md` (from Task 4) — Sales mission, ICP targeting
  - `~/.openclaw/erlich/SOUL.md` — Sales identity, governance thresholds
  - Richard's intake docs (from Task 9) — ICP profiles
  - Gilfoyle's deployed URLs (from Task 11)

  **Acceptance Criteria**:
  - [ ] ≥25 outreach DMs sent
  - [ ] Pipeline tracked in outreach log
  - [ ] Each DM personalized to ICP + industry

  **Commit**: NO (agent-generated output)

---

## Final Verification Wave (MANDATORY — after ALL implementation tasks)

> 4 review agents run in PARALLEL. ALL must APPROVE. Rejection → fix → re-run.

- [ ] F1. **Plan Compliance Audit** — `oracle`
  Read the plan end-to-end. For each "Must Have": verify implementation exists (read CONTEXT.md files, check agent sessions, verify deployed pages). For each "Must NOT Have": search for violations (modified SOUL.md, over-engineered contexts, cross-agent dependencies). Compare deliverables against plan.
  Output: `Must Have [N/N] | Must NOT Have [N/N] | Tasks [N/N] | VERDICT: APPROVE/REJECT`

- [ ] F2. **Agent Operational Verification** — `unspecified-high`
  For each of the 7 agents: read their CONTEXT.md, check `openclaw channels logs` for recent heartbeat activity, verify they're producing output (not just HEARTBEAT_OK). Check Jared specifically — is HEARTBEAT re-enabled and firing? Check sessions for each agent.
  Output: `Agents [N/7 operational] | Heartbeats [N/7 firing] | Productive [N/7 producing output] | VERDICT`

- [ ] F3. **Revenue Pipeline Check** — `deep`
  Verify: Dinesh produced research docs. Richard scored ≥3 opportunities. Gilfoyle deployed ≥3 landing pages (curl each URL, verify 200 status). Payment links configured (check Dodo). Monica published copy. Erlich sent ≥25 DMs. Big Head's PORTFOLIO.md updated.
  Output: `Research [N docs] | Scored [N opps] | Deployed [N pages] | Payment [N links] | Copy [N pieces] | Outreach [N DMs] | VERDICT`

- [ ] F4. **Scope Fidelity Check** — `deep`
  Verify no SOUL.md files were modified. Verify no HEARTBEAT.md files were modified (except Jared's). Verify CONTEXT.md files are under 200 lines each. Verify no secrets committed to git. Verify no paid spending occurred. Check for scope creep beyond vertical micro-SaaS.
  Output: `SOUL integrity [N/7] | HEARTBEAT integrity [6/6 + Jared fixed] | Context size [N/7 under 200 lines] | VERDICT`

---

## Workspace vs Repo (CRITICAL PATH CLARIFICATION)

> **ALL edits target the LIVE workspace at `~/.openclaw/{agent}/`** — this is where OpenClaw reads agent configs.
> The git repo at `~/pied-piper/agents/` is a **snapshot** and does NOT contain runtime data (skills installed via OpenClaw, implementation artifacts, memory, sessions).
> 
> **Workflow**: Edit `~/.openclaw/{agent}/` → verify agent operates correctly → optionally sync key files back to repo.
> **Skills, implementation artifacts, and memory directories exist ONLY in `~/.openclaw/`** — do NOT expect them in the repo.

## Commit Strategy

- **Optional sync**: After Wave 1 bootstrap, copy CONTEXT.md and HEARTBEAT.md files from `~/.openclaw/` to `~/pied-piper/agents/` for version control:
  ```bash
  for agent in richard monica jared erlich gilfoyle dinesh bighead; do
    cp ~/.openclaw/$agent/CONTEXT.md ~/pied-piper/agents/$agent/CONTEXT.md 2>/dev/null
  done
  cp ~/.openclaw/jared/HEARTBEAT.md ~/pied-piper/agents/jared/HEARTBEAT.md
  ```
- **1**: `chore(agents): bootstrap CONTEXT.md for all 7 agents` — `~/pied-piper/agents/*/CONTEXT.md` (synced from live)
- **2**: `fix(jared): reactivate heartbeat with distribution tasks` — `~/pied-piper/agents/jared/HEARTBEAT.md` (synced from live)
- **3**: `feat(pipeline): add vertical SaaS research + intake docs` — `~/pied-piper/agents/*/planning-artifacts/*` (synced from live)

---

## Success Criteria

### Verification Commands
```bash
# All agents have CONTEXT.md
for agent in richard monica jared erlich gilfoyle dinesh bighead; do test -f ~/.openclaw/$agent/CONTEXT.md && echo "$agent: ✅" || echo "$agent: ❌"; done

# Gateway healthy with all agents
openclaw health

# Recent heartbeat activity
openclaw channels logs | grep heartbeat | tail -10

# Jared not idle
openclaw channels logs | grep jared | tail -5
```

### Final Checklist
- [ ] All 7 CONTEXT.md files populated with missions
- [ ] Jared HEARTBEAT reactivated
- [ ] ≥5 vertical SaaS opportunities researched by Dinesh
- [ ] ≥3 opportunities scored 40+/50 by Richard
- [ ] ≥3 MVP landing pages deployed by Gilfoyle
- [ ] Launch copy published for each product
- [ ] Distribution executed by Jared
- [ ] ≥25 outreach DMs sent by Erlich
- [ ] Revenue tracking active in Big Head
