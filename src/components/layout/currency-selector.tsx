"use client";

import { motion } from "framer-motion";
import { useCurrencyStore } from "@/lib/store";
import { Currency } from "@/types";

const currencies = [
  { code: Currency.KES, symbol: "KSh", label: "KES" },
  { code: Currency.USD, symbol: "$", label: "USD" },
];

export function CurrencySelector() {
  const { currentCurrency, setCurrency } = useCurrencyStore();

  return (
    <div className="relative flex items-center rounded-full bg-[#F0F4FA] p-1">
      {currencies.map((curr) => (
        <button
          key={curr.code}
          onClick={() => setCurrency(curr.code)}
          className="relative z-10 flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-medium transition-colors duration-200"
          style={{
            color: currentCurrency === curr.code ? "#FFFFFF" : "#6B7280",
          }}
        >
          {currentCurrency === curr.code && (
            <motion.span
              layoutId="currency-pill"
              className="absolute inset-0 rounded-full bg-[#1769FF]"
              transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
            />
          )}
          <span className="relative z-10">{curr.symbol}</span>
          <span className="relative z-10 text-xs">{curr.label}</span>
        </button>
      ))}
    </div>
  );
}
