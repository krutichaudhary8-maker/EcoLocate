const API_URL = import.meta.env.VITE_API_URL;

if (!API_URL) {
  console.warn(
    'VITE_API_URL is not set. Create a .env file (see .env.example) pointing at the shared backend.'
  );
}

const TOKEN_KEY = 'ecolocate_admin_token';

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

// Fired when a request comes back 401, so the app can drop back to the
// login screen. The App component subscribes to this.
let onUnauthorized = () => {};
export function setUnauthorizedHandler(fn) {
  onUnauthorized = fn;
}

export async function apiRequest(path, options = {}) {
  const token = getToken();

  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  if (res.status === 401) {
    clearToken();
    onUnauthorized();
  }

  let data = null;
  let parseError = false;
  try {
    data = await res.json();
  } catch {
    // some responses have no body
    parseError = true;
  }

  if (res.ok && parseError) {
    // A 200 with unparsable content usually means the request didn't
    // actually reach the backend (e.g. VITE_API_URL missing/wrong, so it
    // hit the dev server itself and got back its index.html).
    throw new Error(
      'Got an unexpected response from the server. Check that VITE_API_URL in .env points at the backend.'
    );
  }

  if (!res.ok) {
    const message = data?.message || `Request failed (${res.status})`;
    throw new Error(message);
  }

  return data;
}
