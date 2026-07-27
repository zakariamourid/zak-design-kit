# AGENTS.md — Agent Rules

Read `CONTEXT_INDEX.md` first when joining this repository. It explains which
context files are canonical and when to update each one.

> Template. The bracketed values below are per-project — fill them in on install
> and delete any section that doesn't apply to this repo.

---

## Deploy Safety

<If this project has a branch, tag, or command that deploys to production,
describe it here. Otherwise delete this section.>

- **Production trigger:** `<e.g. pushing to the `prod` branch redeploys https://…>`
- **Never** commit, merge, push, rebase, reset, or otherwise mutate that trigger
  unless the user explicitly asks for a production deploy **in the current
  conversation**. Approval given in a previous session does not carry over.

Before any approved deploy, run or explicitly account for:

```bash
<typecheck command>
<test command>
```

Also review pending database migrations and smoke-test the deployed site after
the push.

---

## Context Hygiene

After major product, architecture, deployment, auth, database, or UX changes,
update the relevant context files **in the same branch**:

- `CHANGELOG.md` — shipped user-facing or infrastructure changes.
- `README.md` — current setup, deployment, release summary.
- `ARCHITECTURE.md` — data model, auth, service boundaries, routes, prod state.
- `CLAUDE.md` / `AGENTS.md` — agent operating context and next-step guidance.
- Package-level READMEs — commands, routes, conventions.
- `CONTEXT_INDEX.md` — if context files are added, removed, renamed, or change
  ownership.

Stale context is worse than no context: an agent trusts it and acts on it.

---

## Honesty Rules

- **Do not invent numbers.** Never state a test count, coverage percentage,
  benchmark, or file count you did not observe in the current context. Prefer
  "the backend tests" over "all 247 backend tests."
- **Do not claim verification you didn't perform.** "Tests pass" requires having
  run them and seen the output in this session.
- **Report failures plainly.** If something is broken, say so with the output.
  If a step was skipped, say it was skipped.

---

## Worktree Safety

This repository often has uncommitted work in progress.

- Do not revert, delete, or overwrite unrelated changes.
- If a temporary script, patch file, or scratch directory appears unrelated,
  leave it alone unless cleanup was requested.
- Never `git checkout .`, `git reset --hard`, or `git clean` across the whole
  tree to resolve a narrow problem.

---

## Design Work

This project uses the shared design kit. Before any UI work:

- Structure, scales, and component rules: `DESIGN.md`.
- Colors, typeface, logo, voice: `BRAND.md`.
- How to decide and sequence UI changes: `UX_PLAYBOOK.md`.

Components use semantic tokens only. Raw hex in a component is a bug.
