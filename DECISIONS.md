# Technical decisions — Open Theory Cove

Public, durable technical decisions only. For each new entry record date, decision, reason and affected files. Do not include confidential plans or business strategy.

## 2026-12-19 — shared lightweight project memory
- Keep instructions in `AGENTS.md` and reference files in the root so authorized collaborators can share the same versioned technical context; no third-party memory service is required.
- Preserve the existing external-link rule and enforcement workflow. Approved explicit same-tab exceptions must stay intact; preserve existing rel values.
- Keep edits scoped, preserve approved layouts and shared behavior, and review relevant diffs before publishing. Use Git history for rollback and review rather than replacing files blindly.
- Keep CoveScapes browser start pages and their customization/layout behavior intact when working on unrelated pages.
- Shared navigation is synchronized using the existing script/workflow; do not create competing implementations.
