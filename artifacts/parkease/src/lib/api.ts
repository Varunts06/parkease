const BASE_URL = "/api";

export function getHeaders(token?: string | null): HeadersInit {
  const headers: HeadersInit = { "Content-Type": "application/json" };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
    try {
      const user = JSON.parse(localStorage.getItem("parkease_user") || "{}");
      if (user.id) headers["x-user-id"] = String(user.id);
    } catch {}
  }
  return headers;
}

export async function apiFetch<T>(path: string, opts: RequestInit & { token?: string | null } = {}): Promise<T> {
  const { token, ...rest } = opts;
  const res = await fetch(`${BASE_URL}${path}`, {
    ...rest,
    headers: { ...getHeaders(token), ...(rest.headers || {}) },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(err.error || res.statusText);
  }
  if (res.status === 204) return undefined as T;
  return res.json();
}
