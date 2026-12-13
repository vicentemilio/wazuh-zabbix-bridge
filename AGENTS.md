# AGENTS.md — guide for Codex and other coding agents

## Project
Node.js 20+ service, no runtime dependencies. Entry: `src/index.js`.
Flow: `receivers/webhook.js` → `mappers/severity.js` → `dedup/` → `senders/zabbix.js`.

## Commands
- Lint: `npm run lint`
- Test: `npm test` (node:test, no network; Zabbix is injected as a fake `send`)

## Rules
- Do not add runtime dependencies without discussing in an issue.
- Every behavior change needs a test in `tests/unit/` and a CHANGELOG entry.
- Never log tokens or full alert bodies. Never commit `.env` or real IPs (use 192.0.2.0/24, 198.51.100.0/24).
- Keep the webhook auth constant-time and the body size limit enforced.

## PR review focus
Security of input handling, backwards compatibility of the payload sent to Zabbix, test coverage.
