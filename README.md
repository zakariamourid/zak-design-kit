# zak-design-kit

A transversal design system, extracted from the ABS Case Platform. Primarily an
**agent harness**: the docs teach an agent how to build, the registry gives it
the parts.

## Structure

```
zak-design-kit/
├── SKILL.md                 → installed to ~/.claude/skills/design-kit/
├── docs/
│   ├── DESIGN.md            brand-neutral: scales, components, layout, a11y
│   ├── BRAND.template.md    the identity slot — fill per project
│   ├── UX_PLAYBOOK.md       guardrails + working method
│   ├── AGENTS.md            deploy safety, context hygiene, honesty rules
│   └── CONTEXT_INDEX.md     context file map + current-truth ladder
├── presets/
│   └── abs.md               worked BRAND.md example (ABS Case Platform)
├── registry/
│   ├── lib/tokens.css       four-layer token system
│   ├── lib/utils.ts         cn()
│   └── ui/*.tsx             19 curated primitives
├── registry.json            generated from actual imports — do not hand-edit
└── r/                       built output, consumed by shadcn
```

## Use it

```bash
KIT=/Users/zakaria/code/zak-design-kit/r
npx shadcn@latest add $KIT/tokens.json $KIT/button.json $KIT/ConfirmDialog.json --yes
```

Transitive deps resolve on their own — `ConfirmDialog` pulls `button`, `dialog`,
and `utils`.

> shadcn's `registries` alias field accepts **http(s) URLs only**; a local path
> there resolves against `ui.shadcn.com` and 404s. Pass local paths directly as
> shown. Hosting the `r/` directory later enables `@kit/{name}` aliases with no
> other change.

Or just tell the agent: **"install the design kit"**.

## Change it

```bash
npm run build   # regenerates registry.json from imports, rebuilds r/
```

Components are **copied** into consuming projects, not linked. Projects diverge
freely; pulling an update is a deliberate re-add plus manual reconciliation.

## The one rule

Components reference semantic tokens only — `--primary`, `--surface`,
`--on-surface`. Never brand tokens, never raw hex. That single constraint is what
makes a rebrand a one-block edit instead of a migration.
