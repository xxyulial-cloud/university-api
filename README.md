# University API

A local Express and SQLite API used by the `asylzhan-mobile-rk` student app.

## Run locally

Install dependencies and start the API:

```bash
npm install
npm start
```

The server listens on `http://localhost:3000`.

## Endpoints

- `GET /api/health` — returns `{ "status": "ok" }`
- `GET /api/courses` — returns the seeded course list from SQLite

The SQLite database is created automatically as `university.db` and is intentionally not committed.
