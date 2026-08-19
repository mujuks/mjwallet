import { Currency, TransactionType } from "@/types";
import type { CurrencyConfig } from "@/types";

export const APP_NAME = "MJ Wallet";
export const APP_TAGLINE = "Move Money. Manage Life.";

export const CURRENCIES: Record<Currency, CurrencyConfig> = {
  [Currency.KES]: {
    symbol: "KSh",
    code: Currency.KES,
    name: "Kenyan Shilling",
    decimals: 2,
    minorUnitMultiplier: 100,
  },
  [Currency.USD]: {
    symbol: "$",
    code: Currency.USD,
    name: "US Dollar",
    decimals: 2,
    minorUnitMultiplier: 100,
  },
};

export const EXCHANGE_RATE_PROVIDER = {
  name: "MJ Wallet Internal",
  refreshIntervalMs: 300_000,
  source: "central_bank",
};

export const DEFAULT_EXCHANGE_RATE = {
  fromCurrency: Currency.USD,
  toCurrency: Currency.KES,
  rate: 130.0,
  inverseRate: 1 / 130.0,
};

export const FEE_DEFAULTS: Record<
  Currency,
  Partial<Record<TransactionType, number>>
> = {
  [Currency.KES]: {
    [TransactionType.SEND]: 15,
    [TransactionType.WITHDRAWAL]: 25,
    [TransactionType.DEPOSIT]: 0,
    [TransactionType.RECEIVE]: 0,
    [TransactionType.PAYMENT]: 10,
    [TransactionType.CONVERSION]: 50,
    [TransactionType.FEE]: 0,
  },
  [Currency.USD]: {
    [TransactionType.SEND]: 0.5,
    [TransactionType.WITHDRAWAL]: 1.0,
    [TransactionType.DEPOSIT]: 0,
    [TransactionType.RECEIVE]: 0,
    [TransactionType.PAYMENT]: 0.25,
    [TransactionType.CONVERSION]: 2.0,
    [TransactionType.FEE]: 0,
  },
};

export const API_ENDPOINTS = {
  auth: {
    login: "/api/auth/login",
    register: "/api/auth/register",
    logout: "/api/auth/logout",
    refresh: "/api/auth/refresh",
    forgotPassword: "/api/auth/forgot-password",
    resetPassword: "/api/auth/reset-password",
    verifyEmail: "/api/auth/verify-email",
    verifyOtp: "/api/auth/verify-otp",
  },
  users: {
    me: "/api/users/me",
    update: "/api/users/update",
    kyc: "/api/users/kyc",
    security: "/api/users/security",
  },
  wallets: {
    list: "/api/wallets",
    create: "/api/wallets/create",
    detail: (id: string) => `/api/wallets/${id}`,
    balance: (id: string) => `/api/wallets/${id}/balance`,
    accounts: (id: string) => `/api/wallets/${id}/accounts`,
  },
  transactions: {
    list: "/api/transactions",
    detail: (id: string) => `/api/transactions/${id}`,
    send: "/api/transactions/send",
    receive: "/api/transactions/receive",
    deposit: "/api/transactions/deposit",
    withdraw: "/api/transactions/withdraw",
    convert: "/api/transactions/convert",
    history: "/api/transactions/history",
    export: "/api/transactions/export",
  },
  payments: {
    links: "/api/payments/links",
    create: "/api/payments/links/create",
    detail: (id: string) => `/api/payments/links/${id}`,
    pay: (id: string) => `/api/payments/links/${id}/pay`,
  },
  exchange: {
    rate: "/api/exchange/rate",
    convert: "/api/exchange/convert",
    history: "/api/exchange/history",
  },
  merchants: {
    register: "/api/merchants/register",
    dashboard: "/api/merchants/dashboard",
    settlements: "/api/merchants/settlements",
  },
  notifications: {
    list: "/api/notifications",
    read: (id: string) => `/api/notifications/${id}/read`,
    readAll: "/api/notifications/read-all",
    preferences: "/api/notifications/preferences",
  },
  savings: {
    list: "/api/savings",
    create: "/api/savings/create",
    detail: (id: string) => `/api/savings/${id}`,
    contribute: (id: string) => `/api/savings/${id}/contribute`,
  },
  beneficiaries: {
    list: "/api/beneficiaries",
    create: "/api/beneficiaries",
    detail: (id: string) => `/api/beneficiaries/${id}`,
    delete: (id: string) => `/api/beneficiaries/${id}`,
  },
} as const;

export interface NavItem {
  label: string;
  href: string;
  icon: string;
  badge?: number;
}

export const NAVIGATION_ITEMS: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: "LayoutDashboard" },
  { label: "Wallets", href: "/wallets", icon: "Wallet" },
  { label: "Send Money", href: "/send", icon: "Send" },
  { label: "Receive", href: "/receive", icon: "Download" },
  { label: "Transactions", href: "/transactions", icon: "ArrowLeftRight" },
  { label: "Pay Bills", href: "/payments", icon: "Receipt" },
  { label: "Exchange", href: "/exchange", icon: "ArrowRightLeft" },
  { label: "Savings", href: "/savings", icon: "PiggyBank" },
  { label: "Beneficiaries", href: "/beneficiaries", icon: "Users" },
  { label: "Merchants", href: "/merchants", icon: "Store" },
  { label: "Settings", href: "/settings", icon: "Settings" },
];

export const MOBILE_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/dashboard", icon: "LayoutDashboard" },
  { label: "Wallets", href: "/wallets", icon: "Wallet" },
  { label: "Send", href: "/send", icon: "Send" },
  { label: "Activity", href: "/transactions", icon: "ArrowLeftRight" },
  { label: "More", href: "/more", icon: "Menu" },
];

export const TRANSACTION_LIMITS = {
  [Currency.KES]: {
    daily: { min: 10, max: 500_000 },
    single: { min: 10, max: 150_000 },
    monthly: { min: 0, max: 5_000_000 },
  },
  [Currency.USD]: {
    daily: { min: 0.1, max: 5_000 },
    single: { min: 0.1, max: 2_000 },
    monthly: { min: 0, max: 50_000 },
  },
};

export const SECURITY_CONFIG = {
  tokenExpiryMs: 60 * 60 * 1000,
  refreshTokenExpiryMs: 7 * 24 * 60 * 60 * 1000,
  maxLoginAttempts: 5,
  lockoutDurationMs: 30 * 60 * 1000,
  pinLength: 6,
  minPasswordLength: 8,
  maxSessionDurationMs: 24 * 60 * 60 * 1000,
  sessionWarningMinutes: 5,
  otpExpiryMinutes: 5,
  maxOtpAttempts: 3,
  passwordHistoryCount: 5,
  passwordExpiryDays: 90,
};

export const DATE_FORMATS = {
  short: "dd MMM yyyy",
  medium: "dd MMM yyyy",
  long: "MMMM dd, yyyy",
  full: "EEEE, MMMM dd, yyyy",
  time: "HH:mm",
  time12: "hh:mm a",
  dateTime: "dd MMM yyyy, HH:mm",
  dateTime12: "dd MMM yyyy, hh:mm a",
  iso: "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'",
} as const;

export const COLORS = {
  navy: {
    900: "#0B1736",
    800: "#112240",
    700: "#1A2F54",
    600: "#243D6A",
    500: "#2E4F80",
  },
  blue: {
    600: "#1769FF",
    500: "#3D85FF",
    400: "#6BA1FF",
    300: "#9DBFFF",
    200: "#C2D8FF",
    100: "#E8F0FF",
  },
  teal: {
    600: "#0D9488",
    500: "#12B8A6",
    400: "#2DD4BF",
    300: "#5EEAD4",
    200: "#99F6E4",
    100: "#CCFBF1",
  },
  success: "#10B981",
  warning: "#F59E0B",
  error: "#EF4444",
  white: "#FFFFFF",
  gray: {
    50: "#F9FAFB",
    100: "#F3F4F6",
    200: "#E5E7EB",
    300: "#D1D5DB",
    400: "#9CA3AF",
    500: "#6B7280",
    600: "#4B5563",
    700: "#374151",
    800: "#1F2937",
    900: "#111827",
  },
};

export const MERCHANT_TYPES = {
  INDIVIDUAL: "Individual Seller",
  BUSINESS: "Registered Business",
  ENTERPRISE: "Enterprise",
} as const;
