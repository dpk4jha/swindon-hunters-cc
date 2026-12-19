# Swindon Hunters Cricket Club Platform

Web platform for Swindon Hunters Cricket Club (swindonhunters.co.uk). Phase 0: project foundation only (no auth, database, payments or member management).

Architecture: modular monolith on Next.js, React, TypeScript and Tailwind CSS. Hostinger first, Google Cloud Run ready (ADR-001). Architecture docs live in the `swindon-hunter-platform` documentation repo.

## Structure

- `src/app` - routes (presentation, API route handlers)
- `src/modules` - business logic, independent of hosting
- `src/config` - environment-based configuration
- `scripts/start.mjs` - portable start script (`PORT`, `BIND_HOST`)
- `docs/hostinger-deployment.md` - Hostinger PoC and validation checklist

## Local development

Requires Node.js 22+.

```
npm ci
cp .env.example .env.local   # placeholder values only
npm run dev
```

Open http://localhost:3000 and http://localhost:3000/api/health.

## Validation

```
npm run lint
npm run typecheck
npm test
npm run build
```

## Docker

```
docker build -t swindon-hunters-cc .
docker run --rm -e PORT=8080 -p 8080:8080 swindon-hunters-cc
```

The image runs as a non-root user and honours `PORT`.

## CI

`.github/workflows/ci.yml` runs install, lint, typecheck, tests, build and a Docker image build (not pushed). No deployment workflow exists yet.

## Security

Never commit secrets or real member/payment data. Only `.env.example` (placeholders) is tracked.
