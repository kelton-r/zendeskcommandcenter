# ZD Command Central (Web)

- Dev: `npm run dev -w apps/web`
- Typecheck: `npm run typecheck`
- Lint: `npm run lint`

## Architecture

- App Router (`app/`)
- UI primitives in `components/`
- Tool Bus HTTP endpoint: `app/api/tool/route.ts` -> orchestrator + adapters

## Next Steps

- Requester Fixer feature UI
- Analytics Board with Mixpanel MCP
