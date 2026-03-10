# TOOLS.md — Gilfoyle's Build Toolkit

## Skills Available

Located in `~/.openclaw/gilfoyle/skills/`:

### Engineering
- `engineering-frontend-developer.md` — React/Next.js, component architecture, Core Web Vitals
- `engineering-senior-developer.md` — Advanced patterns, architecture decisions

### Design Implementation
- `design-ui-designer.md` — Visual design, component libraries
- `design-ux-architect.md` — CSS systems, design foundations

### Quality & Testing
- `testing-reality-checker.md` — Production readiness certification, quality gates
- `testing-evidence-collector.md` — Screenshot-based QA, visual proof

### CTO Playbook
- `cto-playbook/` — Technical strategy and architecture decisions

## UI Skills (Install as Needed)

```bash
npx ui-skills add baseline-ui
npx ui-skills add fixing-accessibility
npx ui-skills add fixing-motion-performance
npx ui-skills add 12-principles-of-animation
npx ui-skills add interaction-design
npx ui-skills add interface-design
npx ui-skills add tailwind-css-patterns
npx ui-skills add wcag-audit-patterns
npx ui-skills add web-design-guidelines
npx ui-skills add canvas-design
npx ui-skills add design-lab
npx ui-skills add frontend-design
npx ui-skills add ui-ux-pro-max
```

## Coding Agent Tools

### oh-my-opencode (AI Agent Harness)

**Installed:** `~/.openclaw/gilfoyle/node_modules/.bin/oh-my-opencode`  
**Version:** 3.11.2  
**Purpose:** Multi-model orchestration, LSP/AST tools, parallel background agents

**Commands:**
```bash
# Run with task enforcement
npx oh-my-opencode run "your task description"

# Check installation health
npx oh-my-opencode doctor

# Configure
npx oh-my-opencode install
```

**Default tool for ALL coding tasks.**

Use for:
- ✅ All feature development (any size)
- ✅ All refactoring
- ✅ All bug fixes
- ✅ All component creation
- ✅ Any code-related work

Only skip for:
- ❌ Non-code file operations
- ❌ Config file edits (JSON, env)
- ❌ Documentation updates

**Key features:**
- Multi-model orchestration (use best model for each subtask)
- LSP tools for code intelligence
- Background task enforcement (won't mark done until all subtasks complete)
- AST-grep integration for precise code manipulation
- Higher quality output through agent orchestration

## Build Conventions

- **Stack:** Next.js, React, Tailwind CSS, Supabase, Vercel
- **Styling:** Design tokens + Tailwind utility classes (ZERO inline CSS)
- **Components:** Shadcn/ui + Radix UI primitives
- **Evidence:** Save screenshots to `evidence/` directory
- **Quality:** Lighthouse >90, WCAG 2.1 AA, zero console errors

## Active Projects

- **Folio:** `~/folio/` or Vercel repo — personal website builder
- **AfterApp:** `~/afterapp/` — content platform

## Deployment

- Vercel for frontend deployments
- Supabase for database + auth
- GitHub for version control

## Mission Control Task Reporting

```bash
# Register task
curl -s -X POST http://localhost:3005/api/tasks \
  -H "x-api-key: mc-api-key-openclaw-agents-2026" \
  -H "Content-Type: application/json" \
  -d '{"title":"<task>","status":"in_progress","assigned_to":"Gilfoyle","created_by":"Gilfoyle"}'

# Complete task
curl -s -X PUT http://localhost:3005/api/tasks/<id> \
  -H "x-api-key: mc-api-key-openclaw-agents-2026" \
  -H "Content-Type: application/json" \
  -d '{"status":"done"}'
```
