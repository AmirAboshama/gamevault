# Ludex

A game review and rating platform — Next.js 14 (App Router) + MongoDB.

This repo is being rebuilt from a static HTML/Bootstrap page into a full-stack
app. The original static site is preserved under [`legacy/`](./legacy) for
reference.

## Status

- ✅ **Phase 1 — Catalog**: Next.js 14 app scaffolded, games stored in our own
  MongoDB (no more third-party API dependency), category browsing and game
  detail pages.
- ✅ **Phase 2 — Auth**: JWT + httpOnly cookies, register/login/logout,
  `GET /api/auth/me`, `middleware.ts` protecting `/profile`.
- ✅ **Phase 3 — Reviews & ratings**: post/edit/delete your own review, 1–5
  star ratings, `Game.avgRating`/`reviewCount` recomputed on every change.

## Getting started

```bash
npm install
cp .env.local.example .env.local   # fill in MONGODB_URI
npm run seed                       # populate MongoDB with sample games
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

| Variable       | Required for       | Notes                                   |
| -------------- | ------------------- | ---------------------------------------- |
| `MONGODB_URI`  | catalog, auth, reviews | MongoDB Atlas connection string        |
| `JWT_SECRET`   | auth                 | long random string, never commit this   |

## Project structure

```
src/
├── app/
│   ├── page.tsx                    # browse games, ?category= filter
│   ├── games/[slug]/page.tsx       # game detail
│   ├── login/page.tsx              # login form
│   ├── register/page.tsx           # registration form
│   ├── profile/page.tsx            # protected example page
│   └── api/
│       ├── games/                  # GET /api/games, GET /api/games/[slug]
│       ├── auth/                   # register, login, logout, me
│       └── reviews/                # GET ?gameId=, POST, PATCH/DELETE [id]
├── components/
│   ├── games/                      # GameCard, GameGrid, CategoryTabs, CoverArt
│   ├── auth/                       # LoginForm, RegisterForm, LogoutButton
│   ├── reviews/                    # ReviewsSection, ReviewForm, ReviewCard
│   ├── layout/                     # Navbar, NavAuthLinks
│   └── ui/                         # StarRating (dual-mode: display + input)
├── lib/
│   ├── db.ts                       # cached Mongoose connection
│   ├── data/
│   │   ├── games.ts                # data-access layer used by pages + API routes
│   │   └── reviews.ts              # review CRUD + Game.avgRating/reviewCount recompute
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
```

## Tech stack

Next.js 14 (App Router, TypeScript) · MongoDB + Mongoose · Tailwind CSS ·
Zod · React Hook Form · JWT via `jose` + bcrypt via `bcryptjs` · deployed on
Vercel.

## Deploying

This app needs a Node runtime for its API routes and can't be hosted on
GitHub Pages (static-only). Deploy to [Vercel](https://vercel.com/new) and
set `MONGODB_URI` (and later `JWT_SECRET`) as project environment variables.
