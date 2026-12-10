# PROJECT_SPEC.md — Swindon Hunters Cricket Club (Option A: Full Club Management Platform)

## 1. Executive Summary
**Swindon Hunters Cricket Club** is a full-stack web application built for a 3-team Wiltshire County Cricket League (WCCL) club based in Swindon, UK (40+ active playing members across **1st XI**, **2nd XI**, and **3rd XI**).

Option A delivers an end-to-end club operations and public showcase platform:
* Public club portal, team hubs (`1st-xi`, `2nd-xi`, `3rd-xi`), seasonal player leaderboards, events/gallery, and new-member recruitment (`Join Us`).
* Self-service player matchday availability (`AVAILABLE`, `MAYBE`, `UNAVAILABLE` + notes).
* Interactive Captain Selection Desk with **cross-XI duplicate-player prevention** (a player cannot be selected into more than one Saturday XI on the same fixture date) and one-click team sheet publishing.

---

## 2. Technical Architecture & Environment Constraints

| Layer | Technology / Configuration | Notes |
| :--- | :--- | :--- |
| **Framework** | Next.js 16.5+ (App Router) | Server Components + Server Actions (`"use server"`) |
| **Bundler (Production)** | Webpack (`next build --webpack`) | Required on Hostinger Linux (`GLIBC < 2.29` blocks native Turbopack bindings) |
| **Config Format** | `next.config.mjs` & `postcss.config.mjs` | ES Module JS configs avoid SWC TypeScript config compilation errors on Hostinger |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/postcss`) | `@import "tailwindcss";` in `src/app/globals.css` |
| **ORM / Database Layer** | Prisma 8 (Contract-First) | `src/prisma/contract.prisma` → `contract.json` + `contract.d.ts` → `src/prisma/db.ts` |
| **Database Engine** | MySQL / MariaDB (Hostinger) | Connected via `DATABASE_URL` over port `3306` |
| **Deployment** | GitHub (`main`) → Hostinger Web App | Auto-build on push with `npm run build` (`next build --webpack`) |

---

## 3. Data Model (`src/prisma/contract.prisma`)

All primary keys use `cuid(2)` defaults, and timestamps use `@onCreate` / `@onUpdate` lifecycle hooks per Prisma 8 contract specifications.

### 3.1 Enums
* **`Role`**: `PLAYER` | `CAPTAIN` | `ADMIN`
* **`Venue`**: `HOME` | `AWAY`
* **`AvailabilityStatus`**: `AVAILABLE` | `MAYBE` | `UNAVAILABLE`

### 3.2 Core Entities
1. **`User`** (Club Members & Captains)
   * `id` (PK), `email` (Unique), `name`, `passwordHash`, `role` (`Role`), `primaryTeam` (`1st XI` | `2nd XI` | `3rd XI`), `playingRole` (`Top-Order Batter`, `Opening Bowler`, `All-Rounder`, `Wicketkeeper-Batter`, etc.), `battingStyle`, `bowlingStyle`, `createdAt`.
2. **`Team`** (Club Sides)
   * `id` (PK), `name` (Unique: `1st XI`, `2nd XI`, `3rd XI`), `slug` (Unique: `1st-xi`, `2nd-xi`, `3rd-xi`), `divisionName` (WCCL division), `description`.
3. **`Match`** (Fixtures, Results & Team Sheets)
   * `id` (PK), `matchDate`, `teamId` (FK → `Team`), `opponent`, `venue` (`HOME` | `AWAY`), `groundName`, `resultText`, `matchReport`, `squadJson` (JSON map: `{ "1st XI": string[], "2nd XI": string[], "3rd XI": string[] }`), `published` (Boolean).
4. **`Availability`** (Weekly Player Availability)
   * `id` (PK), `matchDate`, `userId` (FK → `User`), `status` (`AvailabilityStatus`), `note`, `updatedAt`.
   * **Unique Constraint:** `@@unique([matchDate, userId])` — one status entry per player per matchday.
5. **`PlayerMatchStat`** (Scorecard & Seasonal Aggregates)
   * `id` (PK), `matchId` (FK → `Match`), `userId` (FK → `User`), `runsScored`, `ballsFaced`, `notOut`, `wicketsTaken`, `oversBowled`, `runsConceded`, `catches`.
   * **Unique Constraint:** `@@unique([matchId, userId])`.
6. **`EventItem`** (Club Socials, Nets & Gallery Highlights)
   * `id` (PK), `title`, `eventDate`, `location`, `description`, `createdAt`.
7. **`JoinInquiry`** (New Player Recruitment Submissions)
   * `id` (PK), `name`, `email`, `phone`, `playingRole`, `experience`, `createdAt`.

---

## 4. Application Routes & Functional Modules

### 4.1 Implemented Routes
* **`/` (`src/app/page.tsx`)** — Club hero banner, WCCL overview, quick CTAs (`/join-us`, `/availability`), and 1st XI / 2nd XI / 3rd XI overview cards.
* **`/availability` (`src/app/availability/page.tsx`)** — Fixture date selector, live headcount badges (`Available`, `Maybe`, `Unavailable`), player availability submission/update form (Server Action upsert), and full squad response list.
* **`/selection` (`src/app/selection/page.tsx` + `SelectionBoardClient.tsx`)** — Three-column interactive selection board (`1st XI`, `2nd XI`, `3rd XI`) with searchable player pool, live availability badges, publish toggle, and **client + server duplicate-player validation**.

### 4.2 Pending Routes (Next Build Phase)
* **`/teams/[slug]` (`src/app/teams/[slug]/page.tsx`)**
  * Dynamic hub for `1st-xi`, `2nd-xi`, and `3rd-xi`.
  * Displays division info, upcoming fixtures, latest published XI team sheet (resolved from `Match.squadJson`), and recent match reports/results.
* **`/players` (`src/app/players/page.tsx`)**
  * Club roster filterable by team/role and seasonal batting/bowling/fielding leaderboards aggregated from `PlayerMatchStat` (runs, batting average, high score, wickets, economy rate, catches).
* **`/gallery-events` (`src/app/gallery-events/page.tsx`)**
  * Upcoming winter nets, pre-season friendlies, and club social calendar powered by `EventItem`, plus photo highlights.
* **`/join-us` (`src/app/join-us/page.tsx`)**
  * Club membership info (training nights, home ground details in Swindon, subscriptions) and working inquiry form saving directly to `JoinInquiry`.

---

## 5. Business Rules & Integrity Guardrails

1. **Zero Duplicate Saturday Selections:**
   * A player ID may appear in at most **one** array (`1st XI`, `2nd XI`, or `3rd XI`) within a fixture's `squadJson`.
   * Enforced interactively in `SelectionBoardClient.tsx` (locks assigned players with `In 1st XI` / `In 2nd XI` / `In 3rd XI` badges) and validated server-side via `findDuplicatePlayerIds()` in `src/lib/selection.ts` before persisting to MySQL.
2. **Prisma 8 Contract-First Workflow:**
   * Never introduce legacy `@prisma/client` or `src/lib/prisma.ts`.
   * Always import the database client from `@/prisma/db` (`db.orm.<Model>`).
   * After any edit to `src/prisma/contract.prisma`, run `npm run contract:emit` before building.
3. **Hostinger MariaDB Schema Sync:**
   * Because Hostinger's MariaDB version does not expose MySQL 8's `INFORMATION_SCHEMA.STATISTICS.EXPRESSION` column, apply DDL changes via phpMyAdmin SQL when needed and align Prisma's local ref using `npx prisma migration ref set db <contract_hash>`.

---

## 6. Seed Data & Testing Baseline (`src/prisma/seed.ts`)
To verify all pages end-to-end, populate:
* **3 Teams:** `1st XI` (`1st-xi`), `2nd XI` (`2nd-xi`), `3rd XI` (`3rd-xi`).
* **42 Club Members:** Realistic WCCL squad distribution (batters, seamers, spinners, wicketkeepers, and 3 team captains).
* **Fixtures & Stats:** 3 upcoming Saturday fixtures, 3 completed results with `PlayerMatchStat` records, initial `Availability` responses, and 3 `EventItem` entries.

---

## 7. Deployment Checklist (GitHub → Hostinger)
- [ ] `.env` is excluded via `.gitignore`; `DATABASE_URL` is configured in Hostinger Web App environment variables.
- [ ] `package.json` contains `"build": "next build --webpack"`.
- [ ] `next.config.mjs` and `postcss.config.mjs` are committed at repository root.
- [ ] Local production test (`Remove-Item -Recurse -Force .next; npm run build; npm run start`) succeeds with zero TypeScript or CSS issues before pushing to `main`.