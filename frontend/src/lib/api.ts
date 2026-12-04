import { API_BASE_URL, ACCESS_TOKEN_KEY } from '@/constants/index';
import type { ApiResponse } from '@/types/index';

let accessToken: string | null = null;

// On initial boot, attempt to restore access token from local storage (if running in browser)
if (typeof window !== 'undefined') {
  accessToken = localStorage.getItem(ACCESS_TOKEN_KEY);
}

export function setAccessToken(token: string): void {
  accessToken = token;
  if (typeof window !== 'undefined') {
    localStorage.setItem(ACCESS_TOKEN_KEY, token);
  }
}

export function clearAccessToken(): void {
  accessToken = null;
  if (typeof window !== 'undefined') {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
  }
}

export function getAccessToken(): string | null {
  return accessToken;
}

interface RequestOptions {
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  path: string;
  body?: Record<string, unknown> | FormData;
  requiresAuth?: boolean;
}

let refreshPromise: Promise<string> | null = null;

export function refreshAccessToken(): Promise<string> {
  if (!refreshPromise) {
    refreshPromise = (async () => {
      const response = await fetch(`${API_BASE_URL}/api/auth/refresh`, {
        method: 'POST',
        credentials: 'include',
      });
      const data = await response.json().catch(() => null) as ApiResponse<{ accessToken: string }> | null;

      if (!response.ok || !data || !data.success) {
        const code = data && !data.success ? data.error.code : 'ERR_HTTP_REQUEST_FAILED';
        const message = data && !data.success
          ? data.error.message
          : 'The server could not restore your session. Please try again.';
        if (response.status === 401 || code === 'ERR_AUTH_REFRESH_FAILED') {
          clearAccessToken();
        }
        throw new Error(message);
      }

      const newToken = data.data.accessToken;
      setAccessToken(newToken);
      return newToken;
    })().finally(() => {
      refreshPromise = null;
    });
  }
  return refreshPromise;
}

export async function apiRequest<T>(options: RequestOptions): Promise<T> {
  const { method, path, body, requiresAuth = true } = options;

  const headers: Record<string, string> = {};

  if (requiresAuth && accessToken) {
    headers['Authorization'] = `Bearer ${accessToken}`;
  }

  let fetchBody: BodyInit | undefined;

  if (body instanceof FormData) {
    fetchBody = body;
  } else if (body) {
    headers['Content-Type'] = 'application/json';
    fetchBody = JSON.stringify(body);
  }

  let response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers,
    body: fetchBody,
    credentials: 'include',
  });

  // If unauthorized, share a single refresh request across bootstrap and API callers.
  if (response.status === 401 && requiresAuth && accessToken) {
    const newToken = await refreshAccessToken();
    headers['Authorization'] = `Bearer ${newToken}`;

    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers,
      body: fetchBody,
      credentials: 'include',
    });
  }

  const data = await response.json();
  return data as T;
}
