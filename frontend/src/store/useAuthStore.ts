import { create } from 'zustand';
import { api } from '../services/api';
import { IUser } from '../types';

interface AuthState {
  user: IUser | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  checkAuth: () => Promise<void>;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  googleLogin: (credentialData: any) => Promise<boolean>;
  logout: () => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isLoading: true,
  error: null,

  clearError: () => set({ error: null }),

  checkAuth: async () => {
    try {
      set({ isLoading: true });
      const res = await api.get('/auth/me');
      if (res.data.success && res.data.data.user) {
        set({ user: res.data.data.user, isLoading: false, error: null });
      } else {
        set({ user: null, isLoading: false });
      }
    } catch {
      set({ user: null, isLoading: false });
    }
  },

  login: async (email, password) => {
    try {
      set({ isLoading: true, error: null });
      const res = await api.post('/auth/login', { email, password });
      if (res.data.success) {
        const { user, token } = res.data.data;
        if (typeof window !== 'undefined' && token) {
          localStorage.setItem('craftcv_token', token);
        }
        set({ user, token, isLoading: false, error: null });
        return true;
      }
      return false;
    } catch (err: any) {
      set({
        error: err.response?.data?.message || 'Invalid email or password',
        isLoading: false,
      });
      return false;
    }
  },

  register: async (name, email, password) => {
    try {
      set({ isLoading: true, error: null });
      const res = await api.post('/auth/register', { name, email, password });
      if (res.data.success) {
        const { user, token } = res.data.data;
        if (typeof window !== 'undefined' && token) {
          localStorage.setItem('craftcv_token', token);
        }
        set({ user, token, isLoading: false, error: null });
        return true;
      }
      return false;
    } catch (err: any) {
      set({
        error: err.response?.data?.message || 'Registration failed',
        isLoading: false,
      });
      return false;
    }
  },

  googleLogin: async (credentialData: any) => {
    try {
      set({ isLoading: true, error: null });
      const res = await api.post('/auth/google', credentialData);
      if (res.data.success) {
        const { user, token } = res.data.data;
        if (typeof window !== 'undefined' && token) {
          localStorage.setItem('craftcv_token', token);
        }
        set({ user, token, isLoading: false, error: null });
        return true;
      }
      return false;
    } catch (err: any) {
      set({
        error: err.response?.data?.message || 'Google sign-in failed',
        isLoading: false,
      });
      return false;
    }
  },

  logout: async () => {
    try {
      await api.post('/auth/logout');
    } catch {
      // silent
    } finally {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('craftcv_token');
      }
      set({ user: null, token: null, error: null });
    }
  },
}));

