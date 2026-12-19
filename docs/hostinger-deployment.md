# Hostinger deployment proof of concept (Phase 0)

Status: **not yet validated**. Nothing has been deployed. See ADR-001 (Hostinger first, Cloud Run ready).

Do not assume Docker, root access, or long-running processes are available on Business Web Hosting. Complete the validation checklist below before any deployment, and obtain explicit approval before publishing publicly.

## Candidate deployment paths (in order of preference)

1. **Managed Node.js app in hPanel** (if the plan offers it): build with `npm ci && npm run build`, startup file `server.mjs` (or `.next/standalone/server.js`), Node 22, `PORT` supplied by the platform.
2. **GitHub-connected deployment** from hPanel, if offered, using the same build/start commands.
3. **Build in GitHub Actions and upload** the `.next/standalone` output (plus `.next/static` and `public`) over SFTP/SSH, if a Node runtime is available.
4. **Fallback:** host a static/PHP-only holding page on Hostinger and run the app on Cloud Run (requires approval for cost).

## Start command

`npm start` runs `scripts/start.mjs`, which uses the standalone build when present and honours `PORT` and `BIND_HOST` (default `0.0.0.0`).

## Required environment variables

See `.env.example`. Set real values only in the hosting control panel, never in Git.

## Capabilities to validate before deployment

| # | Question | Why it matters |
|---|----------|----------------|
| 1 | Does the Business plan support Node.js apps (not just PHP/static)? | Next.js server routes need a Node runtime |
| 2 | Which Node.js versions are available (need 22 LTS)? | Next.js 16 requires Node 20.9+ |
| 3 | Is Docker supported? (assumed **no**) | Affects container deployment |
| 4 | Is SSH access available? | Build and troubleshooting |
| 5 | Can the process run persistently and restart on failure? | Avoids cold or killed processes |
| 6 | How is `PORT` assigned and how does the reverse proxy forward to it? | Required for the app to bind correctly |
| 7 | Are environment variables / secrets supported in the panel? | Avoid committing secrets |
| 8 | Memory, CPU, process and inode limits? Can `next build` run on-host? | Next.js builds are memory heavy |
| 9 | Can `npm ci` run on the server, and with outbound network access? | Dependency installation |
| 10 | Is outbound HTTPS to Supabase, Stripe, Play-Cricket and R2 allowed? | Future integrations |
| 11 | Are WebSockets, streaming and middleware supported through the proxy? | Next.js features |
| 12 | Are image optimisation (`sharp`) and native modules supported? | `next/image` |
| 13 | Is deployment via GitHub Actions (SSH/SFTP/Git) possible with a restricted key? | CI/CD |
| 14 | How are TLS certificates, domain mapping and www/apex redirects handled for swindonhunters.co.uk? | Production domain |
| 15 | Are logs accessible, and how long are they kept? | Production logging |
| 16 | Are background jobs/cron available (Phase 3+ reconciliation, notifications)? | Do not assume workers |
| 17 | Backup and rollback options for deployed files? | Recovery |
| 18 | Is there a staging subdomain for testing before production? | Safe validation |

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
