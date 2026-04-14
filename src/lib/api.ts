let tokenStore: string | null = null;

// ---------------- TOKEN ----------------
export function setToken(token: string | null) {
  tokenStore = token;

  if (token) localStorage.setItem("token", token);
  else localStorage.removeItem("token");
}

export function getToken(): string | null {
  return tokenStore || localStorage.getItem("token");
}

// ---------------- BASE URL ----------------
function getBaseUrl() {
  return "http://localhost:8080";
}

// ---------------- API ----------------
export async function api<T>(
  path: string,
  opts: { method?: string; body?: unknown; auth?: boolean } = {}
): Promise<T> {
  const url = `${getBaseUrl()}${path.startsWith("/") ? path : `/${path}`}`;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (opts.auth) {
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(url, {
    method: opts.method || (opts.body ? "POST" : "GET"),
    headers,
    body: opts.body ? JSON.stringify(opts.body) : undefined,
  });

  const json = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(json?.error || "API Error");
  }

  // 🔥 MAIN FIX → RETURN ONLY DATA
  return json.data ?? json;
}