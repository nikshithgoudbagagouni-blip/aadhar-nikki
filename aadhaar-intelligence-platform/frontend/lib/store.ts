import { create } from 'zustand';

interface User {
  id: string;
  email: string;
  role: 'admin' | 'analyst' | 'citizen';
  mfaEnabled: boolean;
  lastLogin: string;
}

interface AuthStore {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setUser: (user: User | null) => void;
  setAuthenticated: (auth: boolean) => void;
  setLoading: (loading: boolean) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  setUser: (user) => set({ user, isAuthenticated: !!user }),
  setAuthenticated: (auth) => set({ isAuthenticated: auth }),
  setLoading: (loading) => set({ isLoading: loading }),
  logout: () => set({ user: null, isAuthenticated: false }),
}));

interface DashboardStore {
  selectedPeriod: 'week' | 'month' | 'quarter' | 'year';
  setPeriod: (period: 'week' | 'month' | 'quarter' | 'year') => void;
}

export const useDashboardStore = create<DashboardStore>((set) => ({
  selectedPeriod: 'month',
  setPeriod: (period) => set({ selectedPeriod: period }),
}));
