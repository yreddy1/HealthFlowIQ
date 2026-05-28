'use client';

const USERNAME = process.env.NEXT_PUBLIC_ADMIN_USERNAME ?? 'admin';
const PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD ?? 'hie2024';

const SESSION_KEY = 'hie_auth_session';

export function login(username: string, password: string): boolean {
  if (username === USERNAME && password === PASSWORD) {
    sessionStorage.setItem(SESSION_KEY, 'true');
    return true;
  }
  return false;
}

export function logout(): void {
  sessionStorage.removeItem(SESSION_KEY);
}

export function isAuthenticated(): boolean {
  if (typeof window === 'undefined') return false;
  return sessionStorage.getItem(SESSION_KEY) === 'true';
}
