# SpendScope

Spending insights web app for interview demonstration. The React UI talks only to a Node BFF. The BFF composes mocked core systems and returns screen DTOs. The fixtures are the stand-in for those cores: each gateway function is the port an HTTP client would implement.

```
app (Vite + React)  →  /api  →  server (Express BFF)  →  gateway ports  →  mock cores
```

## Data flow

1. **Session first.** `GET /api/session` loads in `AppProvider`. It joins the customer, account, and account-detail cores. Account ids stay on the server.
2. **Workspace.** The selected account (`all` or a number) and a calendar month live in the URL (`account`, `month`). The month is clamped to the three months on or after that account’s inception, and an invalid month snaps to the current one.
3. **Widgets.** Overview, categories, and transactions each call their own route with `accountNumber` and `month`. A failed widget does not blank the others.
4. **Two spend figures.** Overview and categories read the monthly statement core (`basis: "statement"`). Transactions read the posted-transaction core (`basis: "posted"`), either as one list or as a category series. Those totals are allowed to differ, and the UI names which core a figure came from.
5. **Edge.** A month that is not `YYYY-MM` is `400`. An account number that is not on the customer is `404`. A valid month with no rows is an empty statement, not an error.

Auth is intentionally out of scope. The BFF serves one mocked customer with two accounts (Global One from January 2026, Live Better from October 2026). A real deployment would take the customer from the session instead of the customer fixture.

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
| `server/` | Express BFF. Routes → handlers → gateway ports. Aggregation and mapping live here. |
| `acceptance/` | Dashboard screenshot. It stubs the four BFF calls so the visual check does not depend on fixture totals. |

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | `docker compose up app server` |
| `npm run build` | Production build of both |
| `npm test` | BFF composition, HTTP contract, period, and client cache tests |
| `docker compose run acceptance` | Dashboard visual snapshot (Jest + Puppeteer in Docker) |
| `npm run lint` | Frontend ESLint |

## Tests

Unit tests do not start the Vite app. The HTTP test boots the Express app on an ephemeral port:

```bash
npm test
```

Visual acceptance tests run in Docker. They intercept `/api/session`, `/api/overview`, `/api/categories`, and `/api/transactions` with `acceptance/fixtures/bff-responses.ts`, then compare a full-page screenshot:

```bash
docker compose run acceptance
```

The baseline is `acceptance/__image_snapshots__/dashboard-loaded.png`. Update it after an intentional UI change:

```bash
docker compose run acceptance npm test -- -u
```
