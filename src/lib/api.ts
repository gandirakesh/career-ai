let tokenStore: string | null = null;

export function setToken(token: string | null) {
  tokenStore = token;

  if (token) localStorage.setItem("token", token);
  else localStorage.removeItem("token");
}

export function getToken() {
  return tokenStore || localStorage.getItem("token");
}

export async function api(path: string, opts: any = {}) {
  const headers: any = {
    "Content-Type": "application/json",
  };

  if (opts.auth) {
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`http://localhost:8080${path}`, {
    method: opts.method || "GET",
    headers,
    body: opts.body ? JSON.stringify(opts.body) : undefined,
  });

  const json = await res.json();

  if (!res.ok) throw new Error(json.error);

  return json;
}