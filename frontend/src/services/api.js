const BASE_URL = '/api';

function getToken() {
  return localStorage.getItem('token');
}

function authHeaders() {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

function parseJsonBody(text) {
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch {
    return { message: text };
  }
}

async function handleResponse(res) {
  const text = await res.text();
  const data = parseJsonBody(text);
  if (!res.ok) {
    const message = data.error || data.message || `Request failed (${res.status})`;
    const err = new Error(message);
    err.status = res.status;
    throw err;
  }
  return data;
}

export const api = {
  login: async (email, password) => {
    const res = await fetch(`${BASE_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    return handleResponse(res);
  },

  register: async (formData) => {
    const res = await fetch(`${BASE_URL}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });
    return handleResponse(res);
  },

  getUsers: async () => {
    const res = await fetch(`${BASE_URL}/users`, {
      headers: authHeaders(),
    });
    return handleResponse(res);
  },

  getTeachers: async () => {
    const res = await fetch(`${BASE_URL}/teachers`, {
      headers: authHeaders(),
    });
    return handleResponse(res);
  },
};
