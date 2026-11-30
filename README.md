# SpendScope

Spending insights web app for interview demonstration. The React UI talks only to a Node BFF; the BFF talks to gateway interfaces that currently return mocked data.

```
app (Vite + React)  →  /api  →  server (Express BFF)  →  gateways  →  mock fixtures
```

## Run

```bash
docker compose up app server
```

- App: http://localhost:5173
- BFF: http://localhost:3001

Without Docker:

```bash
npm install
npm run dev
```

## Layout

| Package | Role |
| --- | --- |
| `app/` | React UI. Pages, hooks, and a typed client for BFF DTOs only. |
| `server/` | Express BFF. Routes → handlers → gateway interfaces. Aggregation (overview, categories) lives here. |

Swap `MockTransactionsGateway` for an HTTP adapter later without changing handlers or the UI.

Auth is intentionally out of scope: the BFF serves one mocked customer.

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | App + server together |
| `npm run build` | Production build of both |
| `npm test` | BFF unit tests (period + category aggregation) |
| `npm run lint` | Frontend ESLint |
