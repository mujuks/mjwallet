import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Currency } from "@/types";
import { CURRENCIES } from "./constants";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency: Currency): string {
  const config = CURRENCIES[currency];
  const formatted = formatAmount(amount, currency);
  return `${config.symbol} ${formatted}`;
}

export function formatAmount(amount: number, currency: Currency): string {
  const config = CURRENCIES[currency];
  const absAmount = Math.abs(amount);
  const sign = amount < 0 ? "-" : "";

  const wholePart = Math.floor(absAmount);
  const minorUnits = Math.round((absAmount - wholePart) * config.minorUnitMultiplier);

  const wholeFormatted = wholePart.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });

  const minorFormatted = String(minorUnits).padStart(config.decimals, "0");

  return `${sign}${wholeFormatted}.${minorFormatted}`;
}

export function generateTransactionId(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let result = "TXN-MJ-";
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export function generatePaymentLinkId(): string {
  const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
  let result = "pay_";
  for (let i = 0; i < 16; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return "Good morning";
  if (hour >= 12 && hour < 17) return "Good afternoon";
  if (hour >= 17 && hour < 21) return "Good evening";
  return "Good night";
}

export function formatDate(date: Date): string {
  const d = new Date(date);
  return d.toLocaleDateString("en-KE", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function formatDateTime(date: Date): string {
  const d = new Date(date);
  return d.toLocaleDateString("en-KE", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

export function timeAgo(date: Date): string {
  const now = new Date();
  const d = new Date(date);
  const diffMs = now.getTime() - d.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHr = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHr / 24);
  const diffWeek = Math.floor(diffDay / 7);
  const diffMonth = Math.floor(diffDay / 30);
  const diffYear = Math.floor(diffDay / 365);

  if (diffSec < 10) return "just now";
  if (diffSec < 60) return `${diffSec} seconds ago`;
  if (diffMin === 1) return "1 minute ago";
  if (diffMin < 60) return `${diffMin} minutes ago`;
  if (diffHr === 1) return "1 hour ago";
  if (diffHr < 24) return `${diffHr} hours ago`;
  if (diffDay === 1) return "yesterday";
  if (diffDay < 7) return `${diffDay} days ago`;
  if (diffWeek === 1) return "1 week ago";
  if (diffWeek < 4) return `${diffWeek} weeks ago`;
  if (diffMonth === 1) return "1 month ago";
  if (diffMonth < 12) return `${diffMonth} months ago`;
  if (diffYear === 1) return "1 year ago";
  return `${diffYear} years ago`;
}

export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout> | null = null;

  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

export function truncateAddress(address: string, chars = 4): string {
  if (!address) return "";
  if (address.length <= chars * 2 + 2) return address;
  return `${address.slice(0, chars)}...${address.slice(-chars)}`;
}

export function capitalizeFirst(str: string): string {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function generateQRData(
  paymentLinkId: string,
  amount: number,
  currency: Currency
): string {
  return JSON.stringify({
    type: "mj_wallet_payment",
    version: "1.0",
    paymentLinkId,
    amount,
    currency,
    timestamp: new Date().toISOString(),
  });
}

export const safeDecimal = {
  add(a: number, b: number): number {
    const factor = 10 ** 10;
    return (Math.round(a * factor) + Math.round(b * factor)) / factor;
  },

  subtract(a: number, b: number): number {
    const factor = 10 ** 10;
    return (Math.round(a * factor) - Math.round(b * factor)) / factor;
  },

  multiply(a: number, b: number): number {
    const factor = 10 ** 10;
    return (Math.round(a * factor) * Math.round(b * factor)) / factor / factor;
  },

  divide(a: number, b: number): number {
    if (b === 0) throw new Error("Division by zero");
    const factor = 10 ** 10;
    return Math.round(a * factor) / Math.round(b * factor);
  },
};

export function convertMinorUnits(
  amount: number,
  fromCurrency: Currency,
  toCurrency: Currency,
  rate: number
): number {
  if (fromCurrency === toCurrency) return amount;
  return safeDecimal.multiply(amount, rate);
}

export function luhnChecksum(input: string): boolean {
  const digits = input.replace(/\D/g, "");
  if (digits.length === 0) return false;

  let sum = 0;
  let alternate = false;

  for (let i = digits.length - 1; i >= 0; i--) {
    let n = parseInt(digits[i], 10);
    if (alternate) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
    alternate = !alternate;
  }

  return sum % 10 === 0;
}
