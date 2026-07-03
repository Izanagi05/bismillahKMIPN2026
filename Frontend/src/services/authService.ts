import apiClient from './api/client';
import { ENDPOINTS } from './api/endpoints';
import type { AuthResponse, User } from '../types/user';

const AUTH_TOKEN_KEY = 'auth_token';
const AUTH_USER_KEY = 'auth_user';

export const authService = {
  async login(email: string, password: string): Promise<AuthResponse> {
    const data = await apiClient.post<AuthResponse>(ENDPOINTS.LOGIN, { email, password });
    // Persist session
    localStorage.setItem(AUTH_TOKEN_KEY, data.token);
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(data.user));
    return data;
  },

  async logout(): Promise<void> {
    try {
      await apiClient.post(ENDPOINTS.LOGOUT, {});
    } catch {
      // even if fails, clear local session
    } finally {
      localStorage.removeItem(AUTH_TOKEN_KEY);
      localStorage.removeItem(AUTH_USER_KEY);
    }
  },

  async getCurrentUser(): Promise<User | null> {
    const data = await apiClient.get<User>(ENDPOINTS.USERLOGIN);
    // const raw = localStorage.getItem(AUTH_USER_KEY);
    console.log('usre ',data)
    if (!data) return null;
    try {
      return data ;
    } catch {
      return null;
    }
  },

  getToken(): string | null {
    return localStorage.getItem(AUTH_TOKEN_KEY);
  },

  isAuthenticated(): boolean {
    return !!localStorage.getItem(AUTH_TOKEN_KEY);
  },
  
  updateUser(user: User): void {
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
  },
};

export default authService;
