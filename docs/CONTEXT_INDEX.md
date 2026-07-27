# CONTEXT_INDEX.md — Context Index

Starting point for a new agent joining this repository: which context files
exist, what each is for, and when to update them.

> Template. Trim rows for files this project doesn't have. An index that lists
> files which don't exist is actively harmful.

---

## Canonical context files

| File | Purpose | Update when |
|---|---|---|
| `README.md` | Public overview: what it is, live URL, layout, quick start, stack, deployment. | Scope, deploy process, or stack changes. |
| `PRD.md` | Requirements **and** roadmap: problem, personas, journeys, functional/non-functional requirements with build status, prioritized roadmap, non-goals, risks. | Requirements, build status, or priorities change. |
| `ARCHITECTURE.md` | System design: frontend/backend/data flow, schema, route guards, seams, production state, known gaps. | Data model, auth, API, services, or topology change. |
| `CHANGELOG.md` | Chronological record of shipped changes. Best source for the current timeline. | Anything user-facing or infrastructural ships. |
| `DESIGN.md` | Design system: scales, component recipes, layout, a11y, guardrails. Brand-neutral. | Reusable visual rules or tokens change. |
| `BRAND.md` | Identity: colors, typeface, logo, voice. The only file naming specific colors. | Brand identity changes. |
| `UX_PLAYBOOK.md` | UX guardrails, working method, prioritized UX backlog. | UX priorities or guardrails change. |
| `AGENTS.md` | Hard rules for agents: deploy safety, context hygiene, honesty, worktree safety. | Agent rules or deploy policy change. |
| `CLAUDE.md` | Agent project context: architecture summary, workflows, current state, conventions. | Major implementation state changes. |

## Planning and historical docs

| Path | Purpose |
|---|---|
| `docs/specs/*` | Design specs — the validated *what* and *why*. |
| `docs/plans/*` | Implementation plans — the *how* and in what order. |
| `docs/ops/*` | Runbooks: deploy, database, incident response. |
| `archive/` | Superseded reviews and early context dumps. Historical only — **not current truth**. |

---

## Current-truth priority

Context files drift. When they conflict, trust in this order:

1. **Current code and migrations** — the only thing that can't lie.
2. `CHANGELOG.md`
3. `README.md`, `ARCHITECTURE.md`, `CLAUDE.md`, `PRD.md`
4. Package-level READMEs
5. Historical and archived files

If you find a conflict, fix the losing file in the same branch. Leaving it is
how the next agent gets misled.

---

## Standing reminders

<Project-specific things every agent must know before acting — deploy state,
migration status, in-flight infrastructure work, anything with real-world
consequences. Keep this short and current, or delete it.>
