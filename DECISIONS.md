# Technical decisions — Open Theory Cove

Public, durable technical decisions only. For each new entry record date, decision, reason and affected files. Do not include confidential plans or business strategy.

## 2026-12-19 — shared lightweight project memory
- Keep instructions in `AGENTS.md` and reference files in the root so authorized collaborators can share the same versioned technical context; no third-party memory service is required.
- Preserve the existing external-link rule and enforcement workflow. Approved explicit same-tab exceptions must stay intact; preserve existing rel values.
- Keep edits scoped, preserve approved layouts and shared behavior, and review relevant diffs before publishing. Use Git history for rollback and review rather than replacing files blindly.
- Keep CoveScapes browser start pages and their customization/layout behavior intact when working on unrelated pages.
- Shared navigation is synchronized using the existing script/workflow; do not create competing implementations.

2026-12-19 — Load the browser exclusion check before GA4 and assets/contact-clicks.js on public pages. Use analytics-preferences.html per browser. Verify website_click, phone_click, email_click and directions_click in GA4 after rollout.

2026-12-28 — Use each CoveScapes product’s regular mockup as the static default in both catalog and product markup, without relying on the date-triggered Christmas image swap. Keep existing seasonal assets unreferenced for future reuse.
