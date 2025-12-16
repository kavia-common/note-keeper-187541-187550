const defaultBase = 'http://localhost:4000/api';

/**
 * Resolve the API base URL from environment variables with fallbacks.
 * Order:
 * 1. REACT_APP_API_BASE
 * 2. REACT_APP_BACKEND_URL + '/api' (if not already ending with /api)
 * 3. http://localhost:4000/api
 */
export function getApiBase() {
  const apiBase = process.env.REACT_APP_API_BASE;
  if (apiBase && apiBase.trim().length > 0) {
    return apiBase.replace(/\/+$/, '');
  }
  const backend = process.env.REACT_APP_BACKEND_URL;
  if (backend && backend.trim().length > 0) {
    const cleaned = backend.replace(/\/+$/, '');
    return cleaned.endsWith('/api') ? cleaned : `${cleaned}/api`;
  }
  return defaultBase;
}

const BASE_URL = getApiBase();

/**
 * Basic fetch wrapper that handles JSON and errors.
 */
async function request(path, options = {}) {
  const url = `${BASE_URL}${path}`;
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  const res = await fetch(url, { ...options, headers });
  const isJson = res.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await res.json().catch(() => null) : null;

  if (!res.ok) {
    const message = data?.message || data?.error || `Request failed with ${res.status}`;
    const err = new Error(message);
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

/**
 * Notes API methods
 */
export const NotesAPI = {
  // PUBLIC_INTERFACE
  async list() {
    /** Returns an array of notes */
    return request('/notes', { method: 'GET' });
  },
  // PUBLIC_INTERFACE
  async create(payload) {
    /** Creates a note { title, content } and returns it */
    return request('/notes', { method: 'POST', body: JSON.stringify(payload) });
  },
  // PUBLIC_INTERFACE
  async get(id) {
    /** Gets a single note by id */
    return request(`/notes/${encodeURIComponent(id)}`, { method: 'GET' });
  },
  // PUBLIC_INTERFACE
  async update(id, payload) {
    /** Updates a note by id with { title, content } */
    return request(`/notes/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
  },
  // PUBLIC_INTERFACE
  async remove(id) {
    /** Deletes a note by id */
    return request(`/notes/${encodeURIComponent(id)}`, { method: 'DELETE' });
  },
};
