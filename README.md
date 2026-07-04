# GameVault

[![CI](https://github.com/AmirAboshama/Game-Reviews/actions/workflows/ci.yml/badge.svg)](https://github.com/AmirAboshama/Game-Reviews/actions/workflows/ci.yml)

A game review and rating platform — Next.js 14 (App Router) + MongoDB.

This repo was rebuilt from a static HTML/Bootstrap page into a full-stack
app. The original static site is preserved under [`legacy/`](./legacy) for
reference.

## Status

- ✅ **Catalog**: games stored in our own MongoDB (no third-party API
  dependency), category browsing and game detail pages.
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
cp .env.local.example .env.local   # fill in MONGODB_URI and JWT_SECRET
npm run seed                       # populate MongoDB with sample games
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

| Variable      | Required for           | Notes                                                     |
| ------------- | ----------------------- | ---------------------------------------------------------- |
| `MONGODB_URI` | catalog, auth, reviews  | MongoDB Atlas connection string                            |
| `JWT_SECRET`  | auth                    | long random string (e.g. `openssl rand -base64 32`) — never commit this |

Both are documented in [`.env.local.example`](./.env.local.example).

## Testing

```bash
npm run test        # unit tests (Vitest) — no database required, models are mocked
npm run test:e2e     # Playwright E2E — needs a running dev server + a seeded database
npm run typecheck    # tsc --noEmit
npm run lint         # ESLint
```

The E2E test expects the seed data to exist (`npm run seed`) since it exercises
a real seeded game (`/games/emberreach-online`). CI seeds a fresh MongoDB
service container automatically — see [`.github/workflows/ci.yml`](./.github/workflows/ci.yml).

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
scripts/seed.ts                     # seeds MongoDB with sample games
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
- This was built and verified in a sandbox with no reachable MongoDB
  instance, so live database behavior (register/login/reviews against a
  real Atlas cluster) hasn't been exercised end-to-end by the author —
  verify that flow yourself after setting `MONGODB_URI`.
