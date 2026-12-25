# Regression report — 2026-12-25

Environment: Node 24.24.0, npm 11.21.3. Local verification; no GitHub CI conclusion implied.

| Command | Result |
| --- | --- |
| npm ci --strict-peer-deps | Pass |
| npm ls --all | Pass |
| npm run check | Pass |
| npm test (build + Node test runner) | 3 passed, 0 failed |
| npm start | Pass; course v2.2.0 printed |

Tests cover runtime input validation, non-mutating filter and mock summary (including empty data). Markdown snippets were reviewed and updated but not automatically compiled in isolation. React TSX and live network examples belong to the companion repository. No live AI calls.
