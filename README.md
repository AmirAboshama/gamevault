# GameVault

[![CI](https://github.com/AmirAboshama/Game-Reviews/actions/workflows/ci.yml/badge.svg)](https://github.com/AmirAboshama/Game-Reviews/actions/workflows/ci.yml)

A game review and rating platform — Next.js 14 (App Router) + MongoDB.

This repo was rebuilt from a static HTML/Bootstrap page into a full-stack
app. The original static site is preserved under [`legacy/`](./legacy) for
reference.

## Status

- ✅ **Catalog**: games live in our own MongoDB — seeded from the same
  Free-to-Play Games Database API the legacy site used (real titles, real
  cover art), not called live from the browser — plus category browsing and
  game detail pages.
- ✅ **Auth**: JWT + httpOnly cookies, register/login/logout,
  `GET /api/auth/me`, `middleware.ts` protecting `/profile`.
- ✅ **Reviews & ratings**: post/edit/delete your own review, 1–5 star
  ratings, `Game.avgRating`/`reviewCount` recomputed on every change.
- ✅ **Polish**: streaming loading skeletons, paginated reviews with "load
  more", rate limiting on auth + review creation, toast feedback on review
  actions.
- ✅ **Testing**: unit tests (Vitest) on the review ownership logic, one
  Playwright E2E test covering register → login → post → edit → delete.
- ✅ **CI**: GitHub Actions runs lint, typecheck, unit tests, build, and the
  E2E test (against a real MongoDB service container) on every push.

## Getting started

```bash
npm install
cp .env.local.example .env.local   # fill in MONGODB_URI, JWT_SECRET, RAPIDAPI_KEY
npm run seed                       # fetches real games from RapidAPI, stores them in MongoDB
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

| Variable       | Required for           | Notes                                                                |
| -------------- | ----------------------- | ----------------------------------------------------------------------- |
| `MONGODB_URI`  | catalog, auth, reviews  | MongoDB Atlas connection string                                          |
| `JWT_SECRET`   | auth                    | long random string (e.g. `openssl rand -base64 32`) — never commit this |
| `RAPIDAPI_KEY` | `npm run seed` only     | free key for the Free-to-Play Games Database API on RapidAPI            |

All three are documented in [`.env.local.example`](./.env.local.example).
`RAPIDAPI_KEY` is only read by the seed script — the running app never calls
RapidAPI directly, it only reads from MongoDB.

## Testing

```bash
npm run test        # unit tests (Vitest) — no database required, models are mocked
npm run test:e2e     # Playwright E2E — needs a running dev server + a seeded database
npm run typecheck    # tsc --noEmit
npm run lint         # ESLint
```

The E2E test expects the seed data to exist (`npm run seed`) — it navigates
via the UI to whatever the first game in the catalog happens to be, rather
than a hardcoded slug, since the catalog is now sourced live from RapidAPI.
CI seeds a fresh MongoDB service container automatically, but needs a
`RAPIDAPI_KEY` repository secret configured (Settings → Secrets and
variables → Actions) for the seed step to work — see
[`.github/workflows/ci.yml`](./.github/workflows/ci.yml).

## Project structure

```
src/
├── app/
│   ├── page.tsx                    # browse games, ?category= filter
│   ├── games/[slug]/page.tsx       # game detail + reviews (streamed via Suspense)
│   ├── login/page.tsx              # login form
│   ├── register/page.tsx           # registration form
│   ├── profile/page.tsx            # protected example page
│   └── api/
│       ├── games/                  # GET /api/games, GET /api/games/[slug]
│       ├── auth/                   # register, login, logout, me (rate-limited)
│       └── reviews/                # GET ?gameId=&page=&limit=, POST (rate-limited),
│                                     PATCH/DELETE [id]
├── components/
│   ├── games/                      # GameCard, GameGrid, CategoryTabs, CoverArt
│   ├── auth/                       # LoginForm, RegisterForm, LogoutButton
│   ├── reviews/                    # ReviewsSection, ReviewsList (load more),
│   │                                 ReviewForm, ReviewCard, skeleton
│   ├── layout/                     # Navbar, NavAuthLinks
│   └── ui/                         # StarRating (display + input), Toast
├── lib/
│   ├── db.ts                       # cached Mongoose connection
│   ├── rate-limit.ts               # in-memory rate limiter (per-instance)
│   ├── api-response.ts             # consistent error + 429 responses
│   ├── data/
│   │   ├── games.ts                # data-access layer used by pages + API routes
│   │   └── reviews.ts              # review CRUD + Game.avgRating/reviewCount recompute
│   │                                 (unit-tested in reviews.test.ts)
│   ├── session.ts                  # getCurrentUser/requireUser (DB-backed),
│   │                                 getSessionPayload/getSessionFromRequest (JWT-only)
│   ├── auth/
│   │   ├── jwt.ts                  # sign/verify session JWT — Edge-safe (jose only)
│   │   ├── password.ts             # bcrypt hash/compare — Node-only
│   │   └── safe-user.ts            # maps a User doc to the public-safe shape
│   └── validation/{auth,review}.ts # Zod schemas shared by forms + API routes
├── models/                         # Game, User, Review (Mongoose schemas)
├── middleware.ts                   # protects /profile/:path*
└── types/                          # game.ts, auth.ts, review.ts
scripts/seed.ts                     # fetches real games from RapidAPI, seeds MongoDB
e2e/review-flow.spec.ts             # Playwright: register → login → review CRUD
.github/workflows/ci.yml            # lint, typecheck, unit + E2E tests, build
```

## Tech stack

Next.js 14 (App Router, TypeScript) · MongoDB + Mongoose · Tailwind CSS ·
Zod · React Hook Form · JWT via `jose` + bcrypt via `bcryptjs` · Vitest ·
Playwright · GitHub Actions · deployed on Vercel.

## Deploying

This app needs a Node runtime for its API routes and can't be hosted on
GitHub Pages (static-only). Deploy to [Vercel](https://vercel.com/new) and
set `MONGODB_URI` and `JWT_SECRET` as project environment variables.

## Known limitations

- Rate limiting is in-memory and scoped to a single running instance — fine
  for one server, but a multi-instance serverless deployment would need a
  shared store (e.g. Upstash Redis) instead.
- `npm run seed` calls a third-party API (RapidAPI) and needs outbound
  network access plus a valid `RAPIDAPI_KEY`; it clears the `Game` and
  `Review` collections before reseeding, so don't run it against data you
  want to keep.
- This was built and verified in a sandbox with no reachable MongoDB
  instance and no outbound access to RapidAPI, so neither the live database
  flow nor a real seed run has been exercised end-to-end by the author —
  verify both yourself after setting `MONGODB_URI` and `RAPIDAPI_KEY`.
