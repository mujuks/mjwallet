import { create } from "zustand";
import { Currency, UserRole } from "@/types";

interface WalletBalance {
  currency: Currency;
  balance: number;
  availableBalance: number;
}

interface WalletState {
  selectedCurrency: Currency;
  walletBalances: WalletBalance[];
  selectedWalletId: string | null;
  setCurrency: (currency: Currency) => void;
  setWalletBalances: (balances: WalletBalance[]) => void;
  setSelectedWalletId: (id: string) => void;
}

export const useWalletStore = create<WalletState>((set) => ({
  selectedCurrency: Currency.KES,
  walletBalances: [
    { currency: Currency.KES, balance: 0, availableBalance: 0 },
    { currency: Currency.USD, balance: 0, availableBalance: 0 },
  ],
  selectedWalletId: null,
  setCurrency: (currency) => set({ selectedCurrency: currency }),
  setWalletBalances: (balances) => set({ walletBalances: balances }),
  setSelectedWalletId: (id) => set({ selectedWalletId: id }),
}));

interface AuthUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  avatarUrl?: string;
  phoneNumber: string;
  referralCode: string;
}

interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  token: string | null;
  login: (user: AuthUser, token: string) => void;
  logout: () => void;
  updateUser: (user: Partial<AuthUser>) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  token: null,
  login: (user, token) => set({ user, isAuthenticated: true, token }),
  logout: () => set({ user: null, isAuthenticated: false, token: null }),
  updateUser: (partial) =>
    set((state) => ({
      user: state.user ? { ...state.user, ...partial } : null,
    })),
}));

interface Toast {
  id: string;
  type: "success" | "error" | "info" | "warning";
  title: string;
  message?: string;
  duration?: number;
}

interface UIState {
  sidebarCollapsed: boolean;
  activeModal: string | null;
  toasts: Toast[];
  theme: "light" | "dark";
  mobileMenuOpen: boolean;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  openModal: (modalId: string) => void;
  closeModal: () => void;
  addToast: (toast: Omit<Toast, "id">) => void;
  removeToast: (id: string) => void;
  setTheme: (theme: "light" | "dark") => void;
  setMobileMenuOpen: (open: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  sidebarCollapsed: false,
  activeModal: null,
  toasts: [],
  theme: "light",
  mobileMenuOpen: false,
  toggleSidebar: () =>
    set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
  openModal: (modalId) => set({ activeModal: modalId }),
  closeModal: () => set({ activeModal: null }),
  addToast: (toast) =>
    set((state) => ({
      toasts: [
        ...state.toasts,
        { ...toast, id: `toast-${Date.now()}-${Math.random()}` },
      ],
    })),
  removeToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    })),
  setTheme: (theme) => set({ theme }),
  setMobileMenuOpen: (open) => set({ mobileMenuOpen: open }),
}));

interface CurrencyState {
  currentCurrency: Currency;
  exchangeRates: Record<string, number>;
  setCurrency: (currency: Currency) => void;
  setExchangeRates: (rates: Record<string, number>) => void;
}

export const useCurrencyStore = create<CurrencyState>((set) => ({
  currentCurrency: Currency.KES,
  exchangeRates: {
    "KES-USD": 0.0077,
    "USD-KES": 129.5,
    "KES-KES": 1,
    "USD-USD": 1,
  },
  setCurrency: (currency) => set({ currentCurrency: currency }),
  setExchangeRates: (rates) =>
    set((state) => ({
      exchangeRates: { ...state.exchangeRates, ...rates },
    })),
}));
