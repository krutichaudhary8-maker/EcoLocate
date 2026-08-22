# EcoLocate — Facility Provider Web App

React + Vite web app for e-waste facility owners to register their facility
with EcoLocate. Talks only to the shared Express backend over HTTP — never
touches MongoDB directly.

## Setup

```bash
npm install
cp .env.example .env
# edit .env: set VITE_API_URL to the shared backend's address
npm run dev
```

## Pages

- `/` — Landing page (what EcoLocate is, why join, CTA)
- `/register` — Add Facility form: basic info, address, map location picker
  (MapLibre), accepted device chips, opening hours, validation, and submit

## Backend contract

- `POST /api/facilities` — submits a new facility. The backend sets
  `verificationStatus: "PENDING"` automatically; this app never sends that
  field.
- Payload shape sent from the form:

```json
{
  "name": "string",
  "address": "string",
  "city": "string",
  "latitude": 0,
  "longitude": 0,
  "phone": "string",
  "openingHours": "string",
  "acceptedDevices": ["smartphone", "laptop", "..."]
}
```

Device values are defined once in `src/constants/devices.js` — keep that
list in sync with whatever the backend/admin panel/consumer app expect.

## Map

Uses `maplibre-gl` with the free MapLibre demo style and Nominatim
(OpenStreetMap) for address search — no API key required. To upgrade the
cartography later, swap `MAP_STYLE` in `src/components/LocationPicker.jsx`
for a MapTiler style URL + key.

## Notes

- Do not hardcode a personal `localhost` URL — always read the backend URL
  from `VITE_API_URL` so teammates can point at the shared server.
- Provider authentication (register/login/logout) is not wired up yet per
  the project brief — this phase focuses on the facility registration flow.
