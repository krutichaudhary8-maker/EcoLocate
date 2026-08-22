# EcoLocate — Consumer Web App

Lets users find nearby verified e-waste drop-off facilities. Filters by device
type and city, using the same backend as the Provider Web App and Admin Panel.

## Setup

```
npm install
npm run dev
```

Opens at http://localhost:5175

## Backend

Uses `GET /api/facilities` (returns only APPROVED facilities). If your backend
runs on a different host/port, update `API_BASE` in `src/api.js`.

Make sure the backend server is running before starting this app.
