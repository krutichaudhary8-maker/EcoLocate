# EcoLocate — Admin Panel

React + Vite dashboard for reviewing facility submissions from the
Facility Provider Web App.

## Setup

```bash
npm install
cp .env.example .env
# VITE_API_URL should point at the same backend the provider app uses
npm run dev
```

Runs on http://localhost:5174 by default (provider app uses 5173, so both
can run at the same time).

## What it does

- Fetches every facility via `GET /api/facilities/all`
- Tabs to filter by status: Pending review / Approved / Rejected / All
- Approve/Reject buttons on pending cards call:
  - `PATCH /api/facilities/:id/approve`
  - `PATCH /api/facilities/:id/reject`
- Updates the list in place after an action, no full page reload

## Not included yet

- No login/authentication — anyone with the URL can approve or reject.
  Fine for local hackathon development; add auth before deploying this
  publicly.
