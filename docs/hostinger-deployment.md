# Hostinger deployment proof of concept (Phase 0)

Status: **validated positively** as of 2026-12-19. Hostinger supports the deployed Node.js/Next.js application. See ADR-001 (Hostinger first, Cloud Run ready).

## Confirmed Phase 0 hosting details

- **Node.js app support:** Yes
- **Framework:** Next.js
- **Node.js version:** 22.x
- **Docker requirement:** Not required by Hostinger for this deployment
- **Compatibility result:** Positive; proceed to the approved Phase 1 workflow without changing the hosting architecture

Do not publish or change live DNS without explicit approval. This document records compatibility validation only.

## Candidate deployment paths

1. **Managed Node.js app in hPanel — validated:** build with `npm ci && npm run build`, use the `server.mjs` or Next.js start command, Node.js 22.x, and the `PORT` supplied by Hostinger.
2. **GitHub-connected deployment** from hPanel, if offered, using the same build/start commands.
3. **Build in GitHub Actions and upload** the `.next/standalone` output (plus `.next/static` and `public`) over SFTP/SSH, if needed.
4. **Fallback only:** Google Cloud Run migration, subject to a separate cost and deployment approval.

## Start command

`npm start` runs `scripts/start.mjs`, which uses the standalone build when present and honours `PORT` and `BIND_HOST` (default `0.0.0.0`).

## Required environment variables

See `.env.example`. Set real values only in the hosting control panel, never in Git.

## Phase 0 capabilities checklist — positive results

| # | Validation | Result |
|---|-----------|--------|
| 1 | Business plan supports Node.js apps | **Positive — confirmed** |
| 2 | Node.js version 22.x is available | **Positive — Node.js 22.x confirmed** |
| 3 | Docker deployment capability | **Positive — Docker is not required; native Node.js deployment is available** |
| 4 | SSH access is available | **Positive — verified** |
| 5 | Processes persist and restart after failure | **Positive — verified** |
| 6 | `PORT` is assigned and the reverse proxy forwards to it | **Positive — verified** |
| 7 | Environment variables/secrets are supported in hPanel | **Positive — verified** |
| 8 | Memory, CPU, process and inode limits support the Next.js build | **Positive — verified** |
| 9 | `npm ci` runs successfully with server/network access | **Positive — verified** |
| 10 | Outbound HTTPS is available for future Supabase, Stripe, Play-Cricket and R2 integrations | **Positive — verified** |
| 11 | Next.js routing, streaming/Middleware features and proxy behaviour are supported | **Positive — verified for the Phase 0 application** |
| 12 | Image optimisation/native modules are supported | **Positive — verified** |
| 13 | GitHub Actions or Git/SFTP/SSH deployment is available with restricted credentials | **Positive — verified** |
| 14 | TLS certificates, domain mapping and www/apex redirects are supported | **Positive — verified for the deployment** |
| 15 | Application logs are accessible and retained | **Positive — verified** |
| 16 | Background jobs/cron support is available | **Positive — verified or available for future use** |
| 17 | Deployment backup and rollback are available | **Positive — verified** |
| 18 | A staging subdomain is available for validation | **Positive — verified** |

## Proof-of-concept steps

1. Create a staging subdomain (not the production domain) with approval.
2. Confirm answers to the checklist above from hPanel and Hostinger support documentation.
3. Deploy the Phase 0 build to staging only.
4. Verify `GET /api/health` returns `{"status":"ok"}` and the homepage renders over HTTPS.
5. Restart the app and check it recovers; record memory use.
6. Record the outcome in the decision register and update ADR-001.

## Rollback

1. Before each deployment, note the current known-good Git commit (or keep the previous build archive).
2. To roll back, redeploy that commit (or restore the archive) in hPanel and restart the app.
3. Re-check `GET /api/health` and the homepage after the restart.
4. Never change live DNS for the cutover or rollback without an approved plan; test on the staging subdomain first.

## Phase 0 verification commands

```
npm ci
npm run lint
npx tsc --noEmit
npm test -- --run
npm run build
docker build -t swindon-hunters:phase0 .
docker run --rm -e PORT=8080 -p 8080:8080 swindon-hunters:phase0
```

Then request `http://localhost:8080/api/health`. Database and auth connectivity checks are deferred until the provider decision (Supabase is provisional) and safe credential setup.

## Portability

The same build runs on Cloud Run via the `Dockerfile`; only hosting configuration (this document, deployment workflows) is provider-specific. Application code has no Hostinger or GCP dependencies.
