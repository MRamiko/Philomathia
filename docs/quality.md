# Code quality

Run `bun run test`, `bun run lint`, and `bun run build` independently. CI runs all three even if one fails.

The initial check found substantial existing formatting debt and explicit-any usage, particularly in import handlers and data-driven components. Fix types against the actual database and API response shapes rather than suppressing lint rules. Apply formatting separately from behavior changes.

The first cleanup clarifies intentionally ignored exceptions, removes a literal byte-order mark from a regular expression in favor of an escape, and fixes a mutable binding that is not reassigned.

A successful build is not a verified deployment or security assessment.
