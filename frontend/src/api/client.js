const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:4000/api";

const request = async (path, options = {}) => {
  const mergedHeaders = {
    "Content-Type": "application/json",
    ...(options.headers || {})
  };

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: mergedHeaders,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Error inesperado");
  }

  return data;
};

export const api = {
  get: (path, token) =>
    request(path, {
      method: "GET",
      headers: token ? { Authorization: `Bearer ${token}` } : {}
    }),
  post: (path, body, token) =>
    request(path, {
      method: "POST",
      body: JSON.stringify(body),
      headers: token ? { Authorization: `Bearer ${token}` } : {}
    }),
  patch: (path, body, token) =>
    request(path, {
      method: "PATCH",
      body: JSON.stringify(body),
      headers: token ? { Authorization: `Bearer ${token}` } : {}
    }),
  delete: (path, token) =>
    request(path, {
      method: "DELETE",
      headers: token ? { Authorization: `Bearer ${token}` } : {}
    })
};
