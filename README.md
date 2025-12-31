## Supplement Store – Front + Provider Portal

Next.js (TS, app router) with Tailwind + shadcn/ui. Mock API via json-server with seeded data (~80 records).

## Prerequisites

- Node 18+ and npm

## Install

```bash
npm install
```

## Run (dev)

Runs Next dev and json-server (port 4000) concurrently.

```bash
npm run dev
```

- App: http://localhost:3000
- API: http://localhost:4000

Run separately if needed:

```bash
npm run dev:app   # Next dev
npm run dev:api   # json-server
```

Health check (requires dev servers running):

```bash
npm run check:services
```

## Testing

```bash
npm run test
```

## Lint

```bash
npm run lint
```

## Seed Data

`data/db.json` includes products, categories, orders, and FAQs consumed by json-server.

## Scripts Overview

- `dev` – Next dev + json-server (concurrently)
- `dev:app` – Next dev only
- `dev:api` – json-server only
- `check:services` – sanity check for running services
- `test` – vitest suite
- `lint` – eslint (type-aware, no any/unknown/never/console)
