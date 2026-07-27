# DESIGN.md — Product Design System

> Brand-neutral. Everything here holds regardless of what the product is or who
> it belongs to. The project's own colors, typeface, logo, and voice live in
> `BRAND.md` — this file never names a specific color.

**Status:** Canonical. Do not introduce new tokens without updating this file.

---

## 1. How To Use This File

- `DESIGN.md` (this file) owns *structure*: scales, component recipes, layout,
  accessibility, guardrails.
- `BRAND.md` owns *identity*: colors, typeface, logo, tone.
- Components reference **semantic tokens only** (`--primary`, `--surface`,
  `--on-surface`), never brand tokens and never raw hex. A rebrand should be a
  one-block edit in `tokens.css`, not a find-and-replace across components.
- If you need a value that doesn't exist here, add it here first, then use it.

---

## 2. Typography

The typeface comes from `BRAND.md`. The **scale** does not.

| Role | Size | Line height | Weight | Tracking |
|---|---:|---:|---:|---|
| `h1` / display | 44px | 1.08 | 700 | -0.02em |
| `h2` | 32px | 1.15 | 700 | -0.015em |
| `h3` | 22px | 1.25 | 700 | 0 |
| `h4` | 18px | 1.30 | 600 | 0 |
| Body | 15px | 1.55 | 400 | 0 |
| Long-form reading | 18px | 1.70 | 400 | 0 |
| Label / caps | 11px | 1.20 | 700 | +0.08em, uppercase |
| Control text | 14px | 1.20 | 600 | 0 |

Weight discipline:

- 400 body, 500/600 labels and controls, 700 headings.
- Weights above 700 are for rare display moments only. If everything is heavy,
  nothing is emphasized.
- Never fake a weight with `-webkit-text-stroke` or letter-spacing tricks.

Long-form reading surfaces (articles, documents, readers) get the 18px/1.7
treatment in a single column. Product surfaces get 15px/1.55.

---

## 3. Color Discipline

Named in `BRAND.md`; governed here.

- **One primary action color.** It means "this is the thing to click." The
  moment a second color competes for that job, the hierarchy is gone.
- **Identity color ≠ action color.** The brand/identity color carries recognition
  (marks, highlights, key chips). If it also does buttons, it stops reading as
  identity. Keep them separate unless the brand has exactly one color.
- **Greys are tinted**, never pure neutral — mix a little of the ink hue into
  every surface and border so greys feel like part of the palette.
- **Shadows are tinted with the ink color**, never black.
- **Status colors are a fixed family**, not brand-derived: success, warning,
  info, danger, neutral. Each has strong / soft / border values. These survive
  rebrands untouched — red means bad everywhere.
- Never encode meaning by color alone. Pair with an icon, label, or shape.

---

## 4. Spacing, Radius, Shadow

### Spacing — 8px grid with a 4px half-step

| Token | Value | Use |
|---|---:|---|
| `xs` | 4px | Icon padding, inline gaps |
| `sm` | 12px | Field padding, badge padding |
| `md` | 24px | Card and section padding |
| `lg` | 48px | Section gaps |
| `xl` | 80px | Page-level margins |
| `gutter` | 24px | Grid gutters |

### Radius

| Token | Value | Use |
|---|---:|---|
| `r-sm` | 4px | Chips, small controls |
| `r-default` | 8px | Buttons, inputs |
| `r-md` | 12px | Cards, modals |
| `r-lg` | 16px | Large media, hero containers |
| `r-full` | 9999px | Avatars, pills |

Radius is nested-consistent: a control inside a card uses a smaller radius than
the card. Never the reverse — it reads as a rendering bug.

### Shadow — three elevations, no more

`--shadow-1` resting cards · `--shadow-2` raised/hovered · `--shadow-3` modals
and popovers.

Each is two-part: a wide soft spread plus a tight contact shadow. A single
large blur reads as fog; the contact shadow is what makes an element look like
it's actually sitting on the page.

---

## 5. Components

### Buttons

| Variant | Fill | Text | Border | Use |
|---|---|---|---|---|
| Primary | `--primary` | white | none | The one main action per view |
| Secondary | `--surface-container` | `--on-surface` | none | Supporting actions |
| Outline | transparent | `--on-surface` | `--outline-variant` | Tertiary / cancel |
| Ghost | transparent | `--on-surface` | none | Toolbar and icon actions |
| Destructive | `--destructive` | white | none | Irreversible actions only |

Height 36px default, 32px compact, 44px touch. Radius `--r-default`. Control
text weight 600. Hover deepens the fill; it does not change size or shift layout.

Destructive actions are never the default focus, and never sit adjacent to the
primary action without separation.

### Cards

Padding `--md`. Radius `--r-md`. Background `--card`.

**Border or shadow — never both.** A bordered card is flat and dense (tables,
lists, dashboards). A shadowed card is raised and sparse (feature surfaces).
Mixing them reads as an accident.

### Inputs

Height 36px, radius `--r-default`, 1px `--input` border, `--sm` horizontal
padding. Focus shows a visible `--ring`. Every input has an associated label —
placeholder text is not a label. Errors are linked to the field via
`aria-describedby` and stated in words, not just color.

### Badges and chips

Radius `--r-full` for status pills, `--r-sm` for metadata chips. 11px caps
labels. Status chips draw from the status family (strong text on soft fill with
a matching border). Metadata chips are neutral — they classify, they don't alert.

### Empty states

Every list, table, and panel needs one. Structure: a one-line statement of what
would be here, then the action that puts something here. No illustration for its
own sake, no apology copy.

---

## 6. Layout Conventions

- Max content width: **1200px** for dashboards and index pages, **720px** for
  long-form reading.
- Page horizontal padding: 80px desktop, 24px mobile.
- Top navigation height: 64px. Sidebar width: 240px when present.
- Major section gaps: 48px.
- Card grid: 3 columns desktop, 2 tablet, 1 mobile, 24px gutter.
- Long-form reading is single-column. Do not put a sidebar next to body text
  the user is meant to read continuously.

---

## 7. Accessibility Floor

Not aspirational — the minimum to ship.

- Body text contrast meets WCAG AA (4.5:1). Large text 3:1.
- Every interactive element has a visible focus state.
- Minimum touch target 44×44px on touch-oriented controls.
- Semantic HTML: real `<button>`, real `<nav>`, real headings in order.
- Inputs have associated labels and linked errors.
- Images have alt text; decorative images use `alt=""`.
- Meaning is never encoded by color alone.
- Modals trap focus and restore it to the trigger on close.
- Motion respects `prefers-reduced-motion`.

---

## 8. Guardrails

1. Components use semantic tokens. No raw hex in a component, ever.
2. Do not add a color without adding it to `tokens.css` and documenting it here.
3. One primary action per view. If two things compete, one of them is secondary.
4. Card border **or** card shadow, never both.
5. Three elevations only. If something needs a fourth, it needs a different layout.
6. Never remove a focus outline without replacing it with an accessible one.
7. No emojis in UI. Use the `Icon` component with named SVG icons.
8. Nested radius shrinks inward, never grows.
9. Hover states change color, not size or position.
10. No explanatory in-app copy about the design itself.

---

*Visual decisions made outside this file create drift. Identity questions go to
`BRAND.md`; everything else is answered here.*
