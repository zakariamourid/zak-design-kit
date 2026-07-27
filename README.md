# zak-design-kit

A transversal design system, extracted from the ABS Case Platform. Primarily an
**agent harness**: the docs teach an agent how to build, the registry gives it
the parts.

## Structure

```
zak-design-kit/
├── .claude-plugin/          plugin + marketplace manifests
├── skills/design-kit/       SKILL.md — the agent harness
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

## Install (any machine)

As a Claude Code plugin — this repo is its own marketplace:

```
/plugin marketplace add zakariamourid/zak-design-kit
/plugin install design-kit@zak-design-kit
```

Then in any project, just say **"install the design kit"**.

## Use the registry directly

In a project's `components.json`:

```json
"registries": {
  "@kit": "https://raw.githubusercontent.com/zakariamourid/zak-design-kit/main/r/{name}.json"
}
```

```bash
npx shadcn@latest add @kit/tokens @kit/button @kit/ConfirmDialog --yes
```

Transitive deps resolve on their own — `ConfirmDialog` pulls `button`, `dialog`,
and `utils`.

> That field accepts **http(s) URLs only**; a filesystem path resolves against
> `ui.shadcn.com` and 404s. Hence hosting rather than local paths.

## Change it

```bash
npm run build   # regenerates registry.json from imports, rebuilds r/
git push        # consumers read r/ from main over raw GitHub
```

`KIT_BASE=` overrides the URL that `registryDependencies` resolve against, if
hosting ever moves off raw GitHub.

Components are **copied** into consuming projects, not linked. Projects diverge
freely; pulling an update is a deliberate re-add plus manual reconciliation.

## The one rule

Components reference semantic tokens only — `--primary`, `--surface`,
`--on-surface`. Never brand tokens, never raw hex. That single constraint is what
makes a rebrand a one-block edit instead of a migration.
