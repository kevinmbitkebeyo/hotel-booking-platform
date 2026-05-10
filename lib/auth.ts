import Cookies from 'js-cookie';
import { User } from '@/types';

const TOKEN_KEY = 'auth_token';
const USER_KEY = 'user';

export const authManager = {
  setToken(token: string) {
    Cookies.set(TOKEN_KEY, token, { secure: true, sameSite: 'lax' });
  },

  getToken() {
    return Cookies.get(TOKEN_KEY);
  },

  clearToken() {
    Cookies.remove(TOKEN_KEY);
  },

  setUser(user: User) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  },

  getUser(): User | null {
    const user = localStorage.getItem(USER_KEY);
    return user ? JSON.parse(user) : null;
  },

  clearUser() {
    localStorage.removeItem(USER_KEY);
  },

  isAuthenticated() {
    return !!this.getToken();
  },

  logout() {
    this.clearToken();
    this.clearUser();
  },

  isAdmin() {
    const user = this.getUser();
    return user?.role === 'admin';
  },
};
