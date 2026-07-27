---
name: design-kit
description: Use when installing or applying the shared design kit — starting UI work in a new project, scaffolding a design system, setting up tokens/components, or when a repo has a BRAND.md and design/UX rules need to be followed. Triggers on "install the design kit", "set up the design system", "/design-kit", or beginning frontend work in a project that already has the kit.
---

# Design Kit

A transversal design system: brand-neutral structure plus a per-project identity
slot. Components are **copied into** the target project, so every project owns
and can diverge from its copy.

**Kit root:** `~/code/zak-design-kit`

## Architecture

Three layers. Only the first is per-project.

| Layer | File | Per-project? |
|---|---|---|
| Identity — colors, typeface, logo, voice | `BRAND.md` | **Yes** |
| Structure — scales, components, layout, a11y | `DESIGN.md` | No |
| Method — UX guardrails, agent rules, context index | `UX_PLAYBOOK.md`, `AGENTS.md`, `CONTEXT_INDEX.md` | Lightly customized |

The rule that makes this work: **components reference semantic tokens only**
(`--primary`, `--surface`, `--on-surface`). A rebrand is a one-block edit in
`tokens.css` — never a find-and-replace across components.

---

## Mode A — Installing into a project

Run these in order. Do not skip step 1.

### 1. Establish BRAND.md (interview)

Check for `BRAND.md` in the target repo.

If it exists, read it and skip to step 2. If not, **ask the user these questions
one at a time** — do not guess, and do not invent brand colors:

1. What is this product, who is it for, and what three adjectives should it feel
   like? (Also: what must it *not* feel like?)
2. Brand colors — do you have them? If not, do you want me to propose a palette
   from the adjectives? (Need: primary action, identity/accent, ink.)
3. Typeface — specific one, or should I recommend?
4. Logo asset — path, or none yet?

Then copy `~/code/zak-design-kit/docs/BRAND.template.md` → `BRAND.md` in the
target repo and fill it in. `~/code/zak-design-kit/presets/abs.md` is a worked
example of the expected depth.

Derive the surface ramp (`--surface-1/2/3`, `--line`, `--ink-soft`) by tinting
neutrals toward `--brand-tint`. Pure greys next to a warm palette look broken.

### 2. Confirm the project is shadcn-ready

The target needs a `components.json`, a `@/*` tsconfig path alias, and Tailwind.
If there's no `components.json`, run `npx shadcn@latest init` first.

### 3. Install tokens and components

Items are installed **by absolute local path**. Verified working:

```bash
KIT=/Users/zakaria/code/zak-design-kit/r
npx shadcn@latest add $KIT/tokens.json $KIT/button.json $KIT/card.json --yes
```

> The `registries` alias field in `components.json` accepts **http(s) URLs
> only** — a local filesystem path there gets prefixed with `ui.shadcn.com` and
> 404s. Do not try to register `@kit` locally; pass paths directly. If the kit
> is ever hosted, the `@kit/{name}` alias becomes available and nothing else
> changes.

Transitive dependencies resolve automatically — `ConfirmDialog.json` pulls
`button`, `dialog`, and `utils` on its own. Install components on demand; don't
add all 19 speculatively.

`tokens.json` lands at `<src>/styles/tokens.css`. Import it from the app's
global stylesheet, after `@import "tailwindcss"`.

Available: `button` `card` `badge` `input` `textarea` `select` `dialog`
`popover` `separator` `skeleton` `sonner` `Switch` `Toast` `ConfirmDialog`
`ActionMenu` `Icon` `Pill` `Check` `FilterGroup`

Note the casing — multi-word components are PascalCase (`ConfirmDialog.json`),
shadcn-derived primitives are lowercase (`button.json`).

### 4. Apply the brand

Edit **only** the `LAYER 1 — BRAND SLOT` block in `styles/tokens.css`, filling
values from `BRAND.md`. Layers 2–4 are derived; leave them alone.

### 5. Install the doc layer

Copy from `~/code/zak-design-kit/docs/`: `DESIGN.md`, `UX_PLAYBOOK.md`, and —
if the project doesn't already have them — `AGENTS.md` and `CONTEXT_INDEX.md`.

`AGENTS.md` and `CONTEXT_INDEX.md` are templates with bracketed placeholders.
**Fill them in or delete the rows that don't apply.** An index listing files
that don't exist is worse than no index.

### 6. Verify

Render one screen using a primary button, a card, and a badge. Confirm the brand
color actually appears and contrast holds. Typecheck passes.

---

## Mode B — Working in a project that has the kit

Before writing any UI code, read `BRAND.md`, `DESIGN.md`, and `UX_PLAYBOOK.md`
from the target repo. Then follow them. In particular:

- Semantic tokens only. **Raw hex in a component is a bug.**
- One primary action per view.
- Card border **or** shadow, never both.
- No emojis — use the `Icon` component.
- Clamp user-supplied text in cards and lists.
- Never show a raw ID or enum to a user.
- Look at the running screen before redesigning it; write the one-line diagnosis
  (route · problem · edit · benefit) before touching code.
- Every list, table, and panel needs an empty state.

If a needed rule isn't in `DESIGN.md`, add it there first, then use it.

---

## Mode C — Changing the kit itself

Improvements discovered while working in a project should flow back.

1. Edit `~/code/zak-design-kit/registry/ui/*.tsx` or `registry/lib/tokens.css`.
2. Run `npm run build` in the kit root — this regenerates `registry.json` from
   actual imports, then rebuilds `r/`.
3. Commit in the kit repo.

Existing projects don't auto-update — components were copied. That's the
intended trade: re-run `npx shadcn@latest add @kit/<name>` to pull a newer copy,
and expect to reconcile local divergence by hand.

**Only promote things that are genuinely generic.** Domain components
(`DifficultyBadge`, `CaseCard`) stay in their project. The test: would this make
sense in a product from a different industry?
