// lib/api.ts
// ─────────────────────────────────────────────────────────────────────────────
// Canonical — moved here from shared/lib/api.ts.
// shared/lib/api.ts has been removed.
// ─────────────────────────────────────────────────────────────────────────────

export const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

/** Alias — some older files import API_BASE_URL from here. */
export { API as API_BASE_URL };

export const apiFetch = async (
  path: string,
  token: string,
  options: RequestInit = {},
) => {
  const res = await fetch(`${API}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...(options.headers || {}),
    },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Request failed");
  }
  return res.json();
};

/** Like apiFetch but also returns the X-Total-Count header (used by paginated list endpoints). */
export const apiFetchWithMeta = async <T = unknown>(
  path: string,
  token: string,
  options: RequestInit = {},
): Promise<{ data: T; total: number | null }> => {
  const res = await fetch(`${API}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...(options.headers || {}),
    },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Request failed");
  }
  const header = res.headers.get("X-Total-Count");
  return { data: (await res.json()) as T, total: header ? Number(header) : null };
};
