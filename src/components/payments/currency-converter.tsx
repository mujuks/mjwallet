"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDownUp,
  RefreshCw,
  ArrowRight,
  ChevronDown,
  Check,
  Info,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Currency } from "@/types";

const exchangeRates: Record<string, number> = {
  "USD-KES": 130.25,
  "KES-USD": 1 / 130.25,
};

interface ConversionBreakdown {
  exchangeRate: number;
  conversionFee: number;
  youReceive: number;
}

export default function CurrencyConverter() {
  const [fromCurrency, setFromCurrency] = useState<Currency>(Currency.USD);
  const [toCurrency, setToCurrency] = useState<Currency>(Currency.KES);
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState(exchangeRates["USD-KES"]);
  const [lastUpdated, setLastUpdated] = useState("18 Aug 2026, 14:32");
  const [isSwapping, setIsSwapping] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const rateKey = `${fromCurrency}-${toCurrency}`;
  const currentRate = exchangeRates[rateKey] || 1;

  const breakdown: ConversionBreakdown = (() => {
    const numAmount = parseFloat(amount) || 0;
    const rateVal = currentRate;
    const fee = numAmount * 0.02;
    const youReceive = numAmount * rateVal - fee;
    return {
      exchangeRate: rateVal,
      conversionFee: fee,
      youReceive: Math.max(0, youReceive),
    };
  })();

  const swap = useCallback(() => {
    setIsSwapping(true);
    setTimeout(() => {
      setFromCurrency(toCurrency);
      setToCurrency(fromCurrency);
      setIsSwapping(false);
    }, 300);
  }, [fromCurrency, toCurrency]);

  const refreshRate = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      const fluctuation = 1 + (Math.random() - 0.5) * 0.002;
      exchangeRates["USD-KES"] = 130.25 * fluctuation;
      exchangeRates["KES-USD"] = 1 / exchangeRates["USD-KES"];
      setRate(exchangeRates[rateKey] || 130.25);
      const now = new Date();
      setLastUpdated(
        `${now.getDate()} ${now.toLocaleString("en", { month: "short" })} ${now.getFullYear()}, ${now.toLocaleTimeString("en", { hour: "2-digit", minute: "2-digit", hour12: false })}`
      );
      setIsRefreshing(false);
    }, 1200);
  };

  const handleConvert = () => {
    setShowConfirm(true);
  };

  const confirmConvert = () => {
    setShowConfirm(false);
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setAmount("");
    }, 3000);
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <h2 className="text-xl font-bold text-gray-900">Convert Currency</h2>
        <button
          onClick={refreshRate}
          disabled={isRefreshing}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1769FF] bg-[#1769FF]/5 rounded-lg hover:bg-[#1769FF]/10 transition-colors"
        >
          <RefreshCw
            className={cn("w-3.5 h-3.5", isRefreshing && "animate-spin")}
          />
          Refresh Rate
        </button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-4"
      >
        <div>
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-2">
            From
          </label>
          <div className="flex items-center gap-3">
            <div className="relative">
              <select
                value={fromCurrency}
                onChange={(e) => {
                  const val = e.target.value as Currency;
                  if (val === toCurrency) {
                    setToCurrency(fromCurrency);
                  }
                  setFromCurrency(val);
                }}
                className="appearance-none pl-4 pr-8 py-3 text-lg font-bold bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1769FF]/20 focus:border-[#1769FF] cursor-pointer"
              >
                <option value="KES">KES</option>
                <option value="USD">USD</option>
              </select>
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="flex-1 text-right text-2xl font-bold text-gray-900 bg-transparent border-none focus:outline-none placeholder:text-gray-300 tabular-nums"
            />
          </div>
          <div className="h-px bg-gray-100 mt-3" />
        </div>

        <div className="flex justify-center -my-2 relative z-10">
          <motion.button
            whileHover={{ scale: 1.1, rotate: 180 }}
            whileTap={{ scale: 0.9 }}
            onClick={swap}
            className="w-10 h-10 bg-[#1769FF] text-white rounded-full flex items-center justify-center shadow-lg shadow-[#1769FF]/25"
          >
            <ArrowDownUp className="w-4 h-4" />
          </motion.button>
        </div>

        <div>
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-2">
            To
          </label>
          <div className="flex items-center gap-3">
            <div className="relative">
              <select
                value={toCurrency}
                onChange={(e) => {
                  const val = e.target.value as Currency;
                  if (val === fromCurrency) {
                    setFromCurrency(toCurrency);
                  }
                  setToCurrency(val);
                }}
                className="appearance-none pl-4 pr-8 py-3 text-lg font-bold bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1769FF]/20 focus:border-[#1769FF] cursor-pointer"
              >
                <option value="KES">KES</option>
                <option value="USD">USD</option>
              </select>
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
            <div className="flex-1 text-right">
              <AnimatePresence mode="wait">
                <motion.p
                  key={breakdown.youReceive}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="text-2xl font-bold text-gray-900 tabular-nums"
                >
                  {breakdown.youReceive > 0
                    ? breakdown.youReceive.toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })
                    : "0.00"}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
          <div className="h-px bg-gray-100 mt-3" />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-[#1769FF]/5 rounded-xl p-4 space-y-3"
      >
        <div className="flex items-center gap-2 text-[#1769FF]">
          <Info className="w-4 h-4" />
          <span className="text-xs font-semibold">Exchange Rate</span>
        </div>
        <p className="text-lg font-bold text-gray-900">
          1 {fromCurrency} ={" "}
          {currentRate.toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}{" "}
          {toCurrency}
        </p>
        <p className="text-xs text-gray-500">
          Updated: {lastUpdated}
        </p>
        <p className="text-xs text-gray-500">
          Rate Source: MJ Wallet Exchange
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="bg-white rounded-xl border border-gray-100 p-4 space-y-3"
      >
        <h3 className="text-sm font-semibold text-gray-900">
          Conversion Breakdown
        </h3>

        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-500">Exchange Rate</span>
          <span className="text-sm text-gray-900 font-medium">
            1 {fromCurrency} ={" "}
            {currentRate.toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}{" "}
            {toCurrency}
          </span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-500">Conversion Fee (2%)</span>
          <span className="text-sm text-gray-900 font-medium">
            {fromCurrency === "KES" ? "KSh " : "$"}
            {breakdown.conversionFee.toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </span>
        </div>

        <div className="h-px bg-gray-100" />

        <div className="flex justify-between items-center">
          <span className="text-sm font-semibold text-gray-900">
            You Receive
          </span>
          <span className="text-lg font-bold text-[#12B8A6] tabular-nums">
            {toCurrency === "KES" ? "KSh " : "$"}
            {breakdown.youReceive.toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </span>
        </div>
      </motion.div>

      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleConvert}
        disabled={!amount || parseFloat(amount) <= 0}
        className="w-full py-4 bg-[#12B8A6] text-white font-bold text-base rounded-xl hover:bg-[#12B8A6]/90 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-lg shadow-[#12B8A6]/20"
      >
        Convert Now
      </motion.button>

      <AnimatePresence>
        {showConfirm && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowConfirm(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-sm bg-white rounded-2xl shadow-2xl z-50 p-6 space-y-5"
            >
              <div className="text-center">
                <h3 className="text-lg font-bold text-gray-900">
                  Confirm Conversion
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  Please review the details below
                </p>
              </div>

              <div className="bg-gray-50 rounded-xl p-4 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">You Send</span>
                  <span className="font-semibold text-gray-900">
                    {fromCurrency === "KES" ? "KSh " : "$"}
                    {parseFloat(amount || "0").toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                    })}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Fee</span>
                  <span className="font-semibold text-gray-900">
                    {fromCurrency === "KES" ? "KSh " : "$"}
                    {breakdown.conversionFee.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                    })}
                  </span>
                </div>
                <div className="h-px bg-gray-200" />
                <div className="flex justify-between text-sm">
                  <span className="font-semibold text-gray-900">
                    You Receive
                  </span>
                  <span className="font-bold text-[#12B8A6]">
                    {toCurrency === "KES" ? "KSh " : "$"}
                    {breakdown.youReceive.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                    })}
                  </span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowConfirm(false)}
                  className="flex-1 py-3 border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmConvert}
                  className="flex-1 py-3 bg-[#12B8A6] text-white rounded-xl text-sm font-bold hover:bg-[#12B8A6]/90 transition-colors"
                >
                  Confirm
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showSuccess && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl shadow-2xl z-50 p-8 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  type: "spring",
                  damping: 12,
                  delay: 0.2,
                }}
                className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -45 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <Check className="w-10 h-10 text-green-600" />
                </motion.div>
              </motion.div>
              <h3 className="text-xl font-bold text-gray-900">
                Conversion Successful!
              </h3>
              <p className="text-sm text-gray-500 mt-2">
                {fromCurrency === "KES" ? "KSh " : "$"}
                {parseFloat(amount || "0").toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                })}{" "}
                has been converted to{" "}
                {toCurrency === "KES" ? "KSh " : "$"}
                {breakdown.youReceive.toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                })}
              </p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
