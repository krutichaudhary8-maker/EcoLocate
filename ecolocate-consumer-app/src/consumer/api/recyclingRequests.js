import { getToken } from './auth.js';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function authHeaders() {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${getToken()}`,
  };
}

export async function submitRecyclingRequest(payload) {
  const res = await fetch(`${API_BASE}/api/recycling-requests`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Could not submit request.');
  return data;
}

export async function fetchMyRecyclingRequests() {
  const res = await fetch(`${API_BASE}/api/recycling-requests/mine`, {
    headers: authHeaders(),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Could not load your requests.');
  return data;
}