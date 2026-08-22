// All facility requests go through the shared Express backend.
// This app never talks to MongoDB directly, and never sends verificationStatus —
// the backend always creates new facilities as PENDING.

const API_URL = import.meta.env.VITE_API_URL;

if (!API_URL) {
  // Fails loudly in dev so a missing .env doesn't silently hit the wrong server.
  console.warn(
    'VITE_API_URL is not set. Create a .env file (see .env.example) pointing at the shared backend.'
  );
}

/**
 * Submit a new facility for review.
 * Backend contract: POST /api/facilities
 * The backend sets verificationStatus: "PENDING" automatically.
 */
export async function submitFacility(payload) {
  const res = await fetch(`${API_URL}/api/facilities`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  let data = null;
  try {
    data = await res.json();
  } catch {
    // backend may return no body on some error paths
  }

  if (!res.ok) {
    const message = data?.message || data?.error || `Request failed (${res.status})`;
    throw new Error(message);
  }

  return data;
}
