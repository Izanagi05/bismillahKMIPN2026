import NProgress from 'nprogress';

const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000/api';

// Track in-flight requests for NProgress
let activeRequests = 0;

function startLoading() {
  if (activeRequests === 0) NProgress.start();
  activeRequests++;
}

function stopLoading() {
  activeRequests = Math.max(0, activeRequests - 1);
  if (activeRequests === 0) NProgress.done();
}

// ─── Request helper ─────────────────────────────────────────────────────────
interface RequestOptions {
  method?: string;
  body?: unknown;
  headers?: Record<string, string>;
}

/**
 * Centralized fetch wrapper.
 * - Injects JWT token from localStorage
 * - Normalizes response: returns `.data` if wrapped, else raw JSON
 * - Throws on non-2xx responses with parsed error message
 * - Automatically triggers NProgress for all requests
 */
async function request<T = unknown>(path: string, options: RequestOptions = {}): Promise<T> {
  const token = localStorage.getItem('auth_token');

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  startLoading();
  try {
    const res = await fetch(`${BASE_URL}${path}`, {
      method: options.method ?? 'GET',
      headers,
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    });

    // Parse JSON
    let json: any;
    try {
      json = await res.json();
    } catch {
      throw new Error(`HTTP ${res.status}: Response bukan JSON`);
    }

    // Handle non-2xx
    if (!res.ok) {
      const msg =
        json?.message || json?.error || `HTTP ${res.status}`;
      throw new Error(msg);
    }

    // Normalize: if wrapped in { status, data }, return .data; else return raw
    if (json && typeof json === 'object' && 'status' in json && 'data' in json) {
      return json.data as T;
    }

    return json as T;
  } finally {
    stopLoading();
  }
}

// ─── HTTP methods ────────────────────────────────────────────────────────────
export const apiClient = {
  get: <T = unknown>(path: string) => request<T>(path),
  post: <T = unknown>(path: string, body: unknown) => request<T>(path, { method: 'POST', body }),
  put: <T = unknown>(path: string, body: unknown) => request<T>(path, { method: 'PUT', body }),
  delete: <T = unknown>(path: string) => request<T>(path, { method: 'DELETE' }),
};

export default apiClient;
