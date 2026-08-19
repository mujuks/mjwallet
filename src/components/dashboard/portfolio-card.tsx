"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { TrendingUp, TrendingDown, Wallet } from "lucide-react";
import { formatCurrency, getGreeting, cn } from "@/lib/utils";
import { useWalletStore, useCurrencyStore } from "@/lib/store";
import { Currency } from "@/types";

function AnimatedNumber({ value, prefix }: { value: number; prefix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (latest) =>
    latest.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  );

  useEffect(() => {
    const controls = animate(motionValue, value, {
      duration: 1.5,
      ease: "easeOut",
    });
    return controls.stop;
  }, [value, motionValue]);

  useEffect(() => {
    const unsubscribe = rounded.on("change", (v) => {
      if (ref.current) ref.current.textContent = v;
    });
    return unsubscribe;
  }, [rounded]);

  return (
    <span className="tabular-nums">
      {prefix}
      <span ref={ref}>0.00</span>
    </span>
  );
}

export default function PortfolioCard() {
  const { selectedCurrency } = useWalletStore();
  const { currentCurrency } = useCurrencyStore();

  const kesBalance = 125450.0;
  const usdBalance = 850.75;
  const trendUp = true;
  const trendPercent = 12.5;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#0B1736] via-[#0f2045] to-[#111d3a] p-6 sm:p-8 text-white shadow-2xl"
    >
      {/* Mesh pattern background */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.07]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="mesh" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="1.5" fill="white" />
              <circle cx="0" cy="0" r="1" fill="white" />
              <circle cx="40" cy="0" r="1" fill="white" />
              <circle cx="0" cy="40" r="1" fill="white" />
              <circle cx="40" cy="40" r="1" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#mesh)" />
        </svg>
      </div>

      {/* Glow accent */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#1769FF]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-[#12B8A6]/10 blur-3xl" />

      <div className="relative z-10">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm">
            <Wallet className="h-5 w-5 text-[#1769FF]" />
          </div>
          <div>
            <p className="text-sm font-medium text-white/60">TOTAL WALLET VALUE</p>
            <p className="text-xs text-white/40">{getGreeting()}</p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center rounded-md bg-white/10 px-2 py-0.5 text-xs font-medium text-white/80 backdrop-blur-sm">
              KES
            </span>
            <motion.span
              className="text-3xl sm:text-4xl font-bold tracking-tight"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <AnimatedNumber value={kesBalance} prefix="KSh " />
            </motion.span>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center rounded-md bg-white/10 px-2 py-0.5 text-xs font-medium text-white/80 backdrop-blur-sm">
              USD
            </span>
            <motion.span
              className="text-2xl sm:text-3xl font-semibold tracking-tight text-white/80"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <AnimatedNumber value={usdBalance} prefix="$" />
            </motion.span>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.4 }}
          className="mt-5 flex items-center gap-2"
        >
          <div
            className={cn(
              "flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium",
              trendUp
                ? "bg-emerald-500/20 text-emerald-300"
                : "bg-red-500/20 text-red-300"
            )}
          >
            {trendUp ? (
              <TrendingUp className="h-3.5 w-3.5" />
            ) : (
              <TrendingDown className="h-3.5 w-3.5" />
            )}
            {trendUp ? "+" : "-"}
            {trendPercent}%
          </div>
          <span className="text-xs text-white/40">vs last month</span>
        </motion.div>
      </div>
    </motion.div>
  );
}
