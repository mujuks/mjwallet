"use client";

import { motion } from "framer-motion";
import {
  Send,
  Download,
  Plus,
  ArrowDownToLine,
  ArrowRightLeft,
  Landmark,
  Globe,
} from "lucide-react";
import { formatCurrency, cn } from "@/lib/utils";
import { Currency } from "@/types";
import Link from "next/link";

interface WalletCardProps {
  currency: Currency;
  balance: number;
  pendingBalance: number;
  index?: number;
}

const walletConfig = {
  [Currency.KES]: {
    label: "KES WALLET",
    flag: "🇰🇪",
    prefix: "KSh",
    gradient: "from-blue-50 to-white",
    accent: "bg-[#1769FF]",
    accentLight: "bg-[#1769FF]/10",
    textColor: "text-[#1769FF]",
    actions: [
      { label: "Send", icon: Send, href: "/wallet/send" },
      { label: "Receive", icon: Download, href: "/wallet/receive" },
      { label: "Add Money", icon: Plus, href: "/wallet/add" },
      { label: "Withdraw", icon: ArrowDownToLine, href: "/wallet/withdraw" },
    ],
  },
  [Currency.USD]: {
    label: "USD WALLET",
    flag: "🇺🇸",
    prefix: "$",
    gradient: "from-teal-50 to-white",
    accent: "bg-[#12B8A6]",
    accentLight: "bg-[#12B8A6]/10",
    textColor: "text-[#12B8A6]",
    actions: [
      { label: "Send", icon: Send, href: "/wallet/send" },
      { label: "Receive", icon: Download, href: "/wallet/receive" },
      { label: "Convert", icon: ArrowRightLeft, href: "/wallet/convert" },
      { label: "Add Money", icon: Plus, href: "/wallet/add" },
      { label: "Withdraw", icon: ArrowDownToLine, href: "/wallet/withdraw" },
    ],
  },
};

export default function WalletCard({
  currency,
  balance,
  pendingBalance,
  index = 0,
}: WalletCardProps) {
  const config = walletConfig[currency];
  const availableBalance = balance - pendingBalance;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.15, ease: "easeOut" }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={cn(
        "relative overflow-hidden rounded-2xl bg-gradient-to-br border border-gray-100 p-5 sm:p-6 shadow-sm hover:shadow-lg transition-shadow duration-300",
        config.gradient
      )}
    >
      {/* Subtle accent stripe */}
      <div
        className={cn(
          "absolute top-0 left-0 h-1 w-full rounded-t-2xl",
          config.accent
        )}
      />

      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <span className="text-2xl">{config.flag}</span>
          <span className="text-xs font-semibold tracking-wider text-[#64748B]">
            {config.label}
          </span>
        </div>
        {currency === Currency.KES ? (
          <Landmark className="h-4 w-4 text-[#64748B]" />
        ) : (
          <Globe className="h-4 w-4 text-[#64748B]" />
        )}
      </div>

      <div className="mb-1 text-3xl font-bold tracking-tight text-[#111827]">
        {config.prefix}{" "}
        {availableBalance.toLocaleString("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}
      </div>

      <div className="mb-5 flex items-center gap-4 text-xs text-[#64748B]">
        <span>
          Available:{" "}
          <span className="font-medium text-[#111827]">
            {config.prefix}{" "}
            {availableBalance.toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </span>
        </span>
        {pendingBalance > 0 && (
          <span>
            Pending:{" "}
            <span className="font-medium text-[#F59E0B]">
              {config.prefix}{" "}
              {pendingBalance.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </span>
          </span>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {config.actions.map((action) => {
          const Icon = action.icon;
          return (
            <Link
              key={action.label}
              href={action.href}
              className={cn(
                "group flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium transition-all duration-200",
                config.accentLight,
                config.textColor,
                "hover:scale-105 active:scale-95"
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              {action.label}
            </Link>
          );
        })}
      </div>
    </motion.div>
  );
}
