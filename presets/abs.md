# BRAND.md — ABS Case Platform

> Reference preset. This is `BRAND.template.md` filled in for a real product —
> use it as a worked example of how much detail the slot wants.

---

## 1. What this product is

- **Product:** Case study platform for Africa Business School — professors browse
  a peer-reviewed catalog, request cases for their modules, editors approve, and
  students read via a unique access link.
- **Owner:** Africa Business School (ABS), University Mohammed VI Polytechnic (UM6P).
- **Feel in three adjectives:** institutional, precise, academic.
- **What it must NOT feel like:** a marketing landing page, a consumer edtech app.

---

## 2. Color

Yellow carries school identity; charcoal carries institutional seriousness;
orange carries action and UM6P alignment.

| Slot | Value | Role |
|---|---|---|
| `--brand-primary` | `#D7492A` | UM6P orange — main action color |
| `--brand-primary-strong` | `#D75529` | ABS orange — hover/active |
| `--brand-accent` | `#FFD040` | ABS yellow — identity, highlights, chips |
| `--brand-ink` | `#3B3B3C` | UM6P charcoal — text and dark surfaces |
| `--brand-tint` | `#8C7B6B` | Deep earth — tints surfaces, borders, shadows |
| `--brand-paper` | `#FBFBF9` | Page background |

| Slot | Value |
|---|---|
| `--surface-1` | `#FFFFFF` |
| `--surface-2` | `#F7F4EF` |
| `--surface-3` | `#EFE7DC` |
| `--line` | `#E6DED6` |
| `--ink-soft` | `#6D625C` |

### Approved pairings

- White on dark yellow (`#EAA902`)
- Charcoal on light yellow
- White on charcoal
- Orange on white / white on orange
- Charcoal on light orange

### Forbidden pairings

- Charcoal on `#D7492A` — insufficient contrast
- Yellow text on white — identity color is a fill, never body text

### Project-specific color coding

Program areas: Executive → charcoal · Research → `#ED6E47` · Initial → `#D7492A` ·
Research centers → `#8C7B6B`.

---

## 3. Typography

- **Latin typeface:** Poppins
- **Loading method:** `next/font/google`
- **Weights shipped:** 400, 500, 600, 700
- **Secondary script:** Arabic — `"SST Arabic", var(--font-latin)`
- **Monospace:** none

---

## 4. Logo and marks

- **Primary asset:** `abs-case-web/public/abs-logo.png`
- **Structure:** yellow `ABS` mark + charcoal `Africa Business School` wordmark
- **Dark-surface variant:** required on charcoal or dark photographic surfaces
- **Minimum height:** 28px desktop, 24px mobile
- **Clear space:** no text, nav, imagery, pattern, or controls inside the safe zone
- **Rules:** use approved artwork only — never recreate the logo in live text.
  Use the UM6P + ABS lockup on institutional, auth, footer, and export surfaces;
  ABS-only in compact product chrome.

---

## 5. Voice

- **Tone:** plain and institutional. No exclamation marks, no hype.
- **Person:** second person for actions.
- **Error copy:** state what happened and what to do next.
- **Terminology:** "case", "module", "cohort", "usage request", "access link".
  Not "course", not "class", not "coupon".

---

## 6. Project-specific extensions

- **ABS pattern:** a 20px diagonal weave over ABS yellow, used with restraint on
  institutional surfaces only — never behind reading text.
- **Highlight colors** for reader annotations, all derived from the palette:
  yellow `#FBE9A8`, sage `#DDE6D2`, slate `#D8E0EA`, terracotta `#F3D9CC`.
