# UX_PLAYBOOK.md — Guardrails and Working Method

> How UI work gets done. `DESIGN.md` says what things look like; this says how
> to decide what to change and how to change it safely.

---

## Guardrails

- **Product surfaces are operational and calm, not promotional.** A dashboard is
  a tool. Gradients, hero sections, animated reveals, and marketing rhythm make
  a tool feel less trustworthy, not more.
- **Prefer hierarchy, labels, empty states, affordances, and density over
  decoration.** Almost every "this screen feels bad" is a hierarchy problem
  wearing a costume. Fix the hierarchy before reaching for visual treatment.
- **Use existing components and local patterns before creating new ones.** A new
  one-off component is a maintenance liability and a consistency leak. Search
  first.
- **One primary action per view.** Everything else is visually secondary. If two
  actions are genuinely equal, the screen is doing two jobs.
- **No emojis in UI.** Use the `Icon` component with named SVG icons.
- **No in-app copy explaining the design.** If the interface needs a caption to
  be understood, the interface is the problem.
- **Long text gets clamped.** Any user-supplied text in a card or list is clamped
  with an expand affordance. One long entry must not be able to wreck a grid.
- **Never show a raw ID, key, or enum to a user.** Resolve it to a name, or show
  a graceful fallback ("Former user", "Unknown"). Leaked internals read as
  unfinished.

---

## Working method

One focused improvement at a time, small enough to review from a single view.

1. **Look at it first.** Capture a screenshot or open the live route before
   editing. Do not redesign from imagination or from reading the JSX.
2. **Write a one-line diagnosis** before touching code:
   > route · observed problem · proposed edit · user benefit

   If you can't fill in "user benefit," don't make the change.
3. **Write or adjust a focused test first** when the behavior is testable.
   Confirm it's RED, then implement to GREEN.
4. **Implement the smallest viable change.** Resist the adjacent refactor.
5. **Verify live.** Re-open the route and confirm. Typecheck passes.

### Ordering work

Rank by impact-per-effort, judged from an actual walkthrough of the running app
in each role — not from a backlog list. A pass through the app as a real user
surfaces more real problems in ten minutes than a planning session does in an
hour.

Two classes of problem consistently outrank visual polish:

- **The app doesn't talk back.** Flows that depend on the user remembering to
  come back and check are the highest-value fix in most products. Notify them.
- **Data credibility.** Test data, typos, implausible values, and leaked
  internals visible to a real user cost more trust than any layout flaw.

### Leave good things alone

Explicitly record which flows are already working well, and don't touch them.
"Consistency" is not a reason to redesign a screen that users understand.

---

## Definition of done

- One UX problem addressed; before/after captured, or the blocker recorded.
- Red→green path used where practical.
- Focused tests pass and typecheck passes for the package.
- `git diff --check` passes.
- `DESIGN.md` updated if a reusable rule or token changed.
