const API_URL = import.meta.env.VITE_API_URL;

// Login doesn't go through apiRequest() since there's no token yet.
export async function login(username, password) {
  const res = await fetch(`${API_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    throw new Error(data?.message || 'Login failed.');
  }

  return data.token;
}
