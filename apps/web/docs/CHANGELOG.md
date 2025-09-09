# Changelog

## feat: Requester Fixer UI + UX polish
- Added Requester Fixer page at `/tickets/requester-correction`
- Implemented Tool Bus endpoint `/api/tool` and orchestrator wiring
- Added adapters stubs (zendesk, mixpanel-mcp, openai, requester-fixer) with Zod validation
- Implemented CommandPalette, AI Bar, ToolRunPanel primitives
- Requester Fixer: search candidates, diff preview table, dry-run → confirmation → live apply
- UX: status filters, page size, tags editor, row selection, loading skeletons, spinners, inline toasts
- Typed env parser and real `.env` handling (ignored in VCS)
- Repo scaffolding: monorepo, turbo, TS strict, lint/format hooks
