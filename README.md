# SpendScope

Spending insights web app for interview demonstration. The React UI talks only to a Node BFF; the BFF talks to gateway interfaces that currently return mocked data. **No gateway returns a complete UI DTO** — the BFF composes owner, account list, account detail, and scoped transactions.

```
app (Vite + React)  →  /api  →  server (Express BFF)  →  gateways  →  mock fixtures
```

## Data flow

1. **Session first.** `GET /api/session` loads in `WorkspaceProvider`. The handler `Promise.all`s owner + account list (independent), then sequentially fetches account details (needs account numbers). Inception dates come from detail, not list.
2. **Context.** Owner, accounts, selected account (`all` or a number), and a period clamped to that account’s inception live in workspace context and the URL (`account`, `from`, `to`).
3. **Subsequent widgets.** Overview KPIs, categories, and transactions each call their own BFF with `accountNumber` + `from` + `to`. A 502 in one widget does not blank the others.
4. **All accounts.** Transaction loads `Promise.allSettled` per account number; one upstream outage drops that account’s rows instead of failing the widget. If every account fails, the widget errors.

Every gateway invocation is wrapped in `callGateway` (`try/catch` → 502).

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
| `server/` | Express BFF. Routes → handlers → gateway interfaces. Aggregation lives here. |

Swap a mock gateway for an HTTP adapter later without changing handlers or the UI.

Auth is intentionally out of scope: the BFF serves one mocked customer with two accounts (Global One from January 2026, Live Better from October 2026).

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | `docker compose up app server` |
| `npm run build` | Production build of both |
| `npm test` | BFF unit tests (period, aggregation, account-scoped loads) plus period clamping |
| `npm run test:e2e` | Dashboard visual snapshot (Jest + Puppeteer). Stack must already be running |
| `npm run lint` | Frontend ESLint |

## Tests

Unit tests do not start the app:

```bash
npm test
```

Visual e2e hits the running UI at http://localhost:5173 (override with `BASE_URL`) and intercepts the four dashboard BFF calls with fixtures in `app/e2e/fixtures/bff-responses.ts`. Start the stack first (`npm run dev`), then:

```bash
npm run test:e2e
```

The first run writes `app/e2e/__image_snapshots__/dashboard-loaded.png`. Later runs compare against that baseline. Update it after an intentional UI change:

```bash
npm run test:e2e -- -- -u
```
