// Adjust this if your backend runs on a different port.
// Same backend the Provider Web App and Admin Panel already use.
export const API_BASE = 'https://ecolocate-backend.onrender.com/api';

export async function fetchApprovedFacilities() {
  const res = await fetch(`${API_BASE}/facilities`);
  if (!res.ok) {
    throw new Error('Could not load facilities.');
  }
  return res.json();
}

export async function askAssistant(question) {
  const res = await fetch(`${API_BASE}/assistant/ask`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question }),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || 'Could not get an answer.');
  }
  return data; // { answer, sources }
}