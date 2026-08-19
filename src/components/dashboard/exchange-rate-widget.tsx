"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRightLeft,
  TrendingUp,
  TrendingDown,
  RefreshCw,
} from "lucide-react";
import { timeAgo, cn } from "@/lib/utils";
import Link from "next/link";

const mockRateHistory = [
  129.5, 129.8, 130.1, 129.9, 130.3, 130.0, 130.25, 130.5, 130.1, 130.25,
  130.4, 130.25, 130.6, 130.3, 130.25,
];

function MiniSparkline({ data }: { data: number[] }) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const width = 120;
  const height = 40;
  const padding = 4;

  const points = data
    .map((val, i) => {
      const x = padding + (i / (data.length - 1)) * (width - padding * 2);
      const y = padding + ((max - val) / range) * (height - padding * 2);
      return `${x},${y}`;
    })
    .join(" ");

  const fillPoints = `${padding},${height - padding} ${points} ${
    width - padding
  },${height - padding}`;

  return (
    <svg width={width} height={height} className="overflow-visible">
      <defs>
        <linearGradient id="sparkGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#12B8A6" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#12B8A6" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={fillPoints} fill="url(#sparkGrad)" />
      <polyline
        points={points}
        fill="none"
        stroke="#12B8A6"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ExchangeRateWidget() {
  const [rate] = useState(130.25);
  const [prevRate] = useState(129.8);
  const [lastUpdated] = useState(new Date(Date.now() - 1000 * 60 * 15));
  const [refreshing, setRefreshing] = useState(false);

  const change = rate - prevRate;
  const changePercent = ((change / prevRate) * 100).toFixed(2);
  const trendUp = change >= 0;

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="rounded-2xl bg-white p-5 sm:p-6 shadow-sm border border-gray-100"
    >
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-[#111827]">
          USD/KES Exchange Rate
        </h3>
        <button
          onClick={handleRefresh}
          className="rounded-lg p-1.5 text-[#64748B] transition-colors hover:bg-gray-100 hover:text-[#111827]"
        >
          <RefreshCw
            className={cn(
              "h-4 w-4 transition-transform",
              refreshing && "animate-spin"
            )}
          />
        </button>
      </div>

      <div className="flex items-end justify-between">
        <div>
          <p className="text-2xl font-bold tracking-tight text-[#111827]">
            1 USD = KSh {rate.toFixed(2)}
          </p>
          <div className="mt-1 flex items-center gap-2">
            <span
              className={cn(
                "flex items-center gap-0.5 text-xs font-medium",
                trendUp ? "text-[#16A34A]" : "text-[#DC2626]"
              )}
            >
              {trendUp ? (
                <TrendingUp className="h-3 w-3" />
              ) : (
                <TrendingDown className="h-3 w-3" />
              )}
              {trendUp ? "+" : ""}
              {change.toFixed(2)} ({trendUp ? "+" : ""}
              {changePercent}%)
            </span>
            <span className="text-xs text-[#64748B]">
              Updated {timeAgo(lastUpdated)}
            </span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={rate}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
          >
            <MiniSparkline data={mockRateHistory} />
          </motion.div>
        </AnimatePresence>
      </div>

      <Link
        href="/wallet/convert"
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#12B8A6]/10 py-2.5 text-sm font-medium text-[#12B8A6] transition-all hover:bg-[#12B8A6]/20 active:scale-[0.98]"
      >
        <ArrowRightLeft className="h-4 w-4" />
        Convert Now
      </Link>
    </motion.div>
  );
}
