# BRAND.md — <PROJECT NAME>

> The identity slot. This is the **only** file that names specific colors,
> typefaces, or voice. Structure, scales, and component rules live in
> `DESIGN.md` and are inherited unchanged.
>
> Fill every `<…>`. If a field genuinely doesn't apply, delete the row rather
> than leaving a placeholder.

---

## 1. What this product is

- **Product:** <one line — what it does, for whom>
- **Owner:** <organization or person>
- **Feel in three adjectives:** <e.g. operational, calm, precise>
- **What it must NOT feel like:** <e.g. a marketing landing page, a consumer app>

The adjectives are load-bearing. When a design decision is ambiguous, they break
the tie.

---

## 2. Color

Fill the seven brand-slot values. These map directly onto the `LAYER 1` block in
`tokens.css` — nothing else needs to change.

| Slot | Value | Role |
|---|---|---|
| `--brand-primary` | `<#______>` | Main action color — buttons, links, focus rings |
| `--brand-primary-strong` | `<#______>` | Hover/active state of primary |
| `--brand-accent` | `<#______>` | Identity color — marks, highlights, key chips |
| `--brand-ink` | `<#______>` | Darkest text and dark surfaces |
| `--brand-tint` | `<#______>` | Neutral hue that tints surfaces, borders, shadows |
| `--brand-paper` | `<#______>` | Page background |

Plus the surface ramp, tinted toward `--brand-tint`:

| Slot | Value | Role |
|---|---|---|
| `--surface-1` | `<#______>` | Cards, popovers |
| `--surface-2` | `<#______>` | Muted fills, secondary buttons |
| `--surface-3` | `<#______>` | Accent fills, hover states |
| `--line` | `<#______>` | Borders and dividers |
| `--ink-soft` | `<#______>` | Secondary text |

### Approved pairings

List the combinations that are known-good, so nobody has to re-derive them:

- <e.g. white on primary>
- <e.g. ink on accent>
- <e.g. white on ink>

### Forbidden pairings

- <e.g. accent text on white — fails contrast>

Status colors (success/warning/info/danger/neutral) are **not** brand-derived.
They ship with the kit and stay put.

---

## 3. Typography

- **Latin typeface:** <e.g. Inter>
- **Loading method:** <e.g. next/font/google>
- **Weights shipped:** <e.g. 400, 500, 600, 700>
- **Secondary script:** <e.g. none / Arabic: "SST Arabic">
- **Monospace:** <e.g. none / ui-monospace>

The type *scale* comes from `DESIGN.md`. Only the family is set here.

---

## 4. Logo and marks

- **Primary asset:** `<path/to/logo.svg>`
- **Dark-surface variant:** `<path or "none">`
- **Minimum height:** <e.g. 28px desktop, 24px mobile>
- **Clear space:** <e.g. equal to the mark's cap height on all sides>
- **Rules:** <e.g. never recreate in live text; never place on a busy image>

---

## 5. Voice

- **Tone:** <e.g. plain, direct, no exclamation marks>
- **Person:** <e.g. second person for actions, no "we">
- **Error copy:** <e.g. state what happened and what to do next; never blame>
- **Empty states:** <e.g. name what would be here, then the action to create it>
- **Terminology:** <list any words the product insists on, and their banned synonyms>

---

## 6. Project-specific extensions

Anything this product needs that the kit doesn't cover — domain color coding,
extra chip families, specialized surfaces. Document them here so they don't get
mistaken for kit defaults.

- <none yet>
