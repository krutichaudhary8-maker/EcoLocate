# EcoLocate Backend

Minimal Express + MongoDB backend implementing the facility API contract:

- `POST /api/facilities` — create a facility (always starts as `PENDING`)
- `GET /api/facilities` — list `APPROVED` facilities only (consumer app)
- `GET /api/facilities/pending` — list `PENDING` facilities (admin panel)
- `PATCH /api/facilities/:id/approve` — `PENDING` → `APPROVED`
- `PATCH /api/facilities/:id/reject` — `PENDING` → `REJECTED`

## Setup

```bash
npm install
cp .env.example .env
# paste your MongoDB Atlas connection string into .env
npm run dev
```

Server runs at `http://localhost:5000`. Visit it in a browser — you should
see `{"status":"EcoLocate backend is running."}`.

## Testing the connection to the provider web app

Make sure the provider web app's `.env` has:

```
VITE_API_URL=http://localhost:5000
```

Then submit the facility form — it should hit this backend and store a
`PENDING` facility in MongoDB.
