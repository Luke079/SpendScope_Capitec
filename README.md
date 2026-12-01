# SpendScope

Spending insights web app for interview demonstration. The React UI talks only to a Node BFF. The BFF loads mock fixtures, filters them by account and date range, and returns UI DTOs.

```
app (Vite + React)  →  /api  →  server (Express BFF)  →  mock fixtures
```

## Data flow

1. **Session first.** `GET /api/session` loads in `WorkspaceProvider`. Owner, accounts, and inception dates come from the mock fixtures.
2. **Context.** Owner, accounts, selected account (`all` or a number), and a period clamped to that account’s inception live in workspace context and the URL (`account`, `from`, `to`).
3. **Subsequent widgets.** Overview KPIs, categories, and transactions each call their own BFF with `accountNumber` + `from` + `to`. A failed request in one widget does not blank the others.
4. **Mock data.** Handlers filter the fixture transactions by the selected account and period, then map and aggregate them. Each handler wraps that in try/catch.

## Run

Everything runs in Docker.

```bash
docker compose up app server
```

- App (Vite dev): http://localhost:5173
- BFF: http://localhost:3001

## Layout

| Package | Role |
| --- | --- |
| `app/` | React UI. Pages, hooks, and a typed client for BFF DTOs only. |
| `server/` | Express BFF. Routes → handlers → mock fixtures. Aggregation lives here. |

Auth is intentionally out of scope: the BFF serves one mocked customer with two accounts (Global One from January 2026, Live Better from October 2026).

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | `docker compose up app server` |
| `npm run build` | Production build of both |
| `npm test` | BFF unit tests (period, aggregation) plus period clamping |
| `docker compose run acceptance` | Dashboard visual snapshot (Jest + Puppeteer in Docker) |
| `npm run lint` | Frontend ESLint |

## Tests

Unit tests do not start the app:

```bash
npm test
```

Visual acceptance tests run in Docker. They start `app` (and `server`) if needed, intercept the four dashboard BFF calls with fixtures in `acceptance_tests/fixtures/bff-responses.ts`, and compare a full-page screenshot:

```bash
docker compose run acceptance
```

The baseline is `acceptance_tests/__image_snapshots__/dashboard-loaded.png`. Update it after an intentional UI change:

```bash
docker compose run acceptance npm test -- -u
```
