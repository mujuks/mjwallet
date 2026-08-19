"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Zap,
  Wifi,
  Tv,
  Shield,
  Building2,
  GraduationCap,
  Bus,
  Receipt,
  ChevronRight,
  Check,
  Clock,
  ArrowRight,
  Info,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Currency } from "@/types";

interface Biller {
  id: string;
  name: string;
  category: string;
  icon: React.ElementType;
  accountPlaceholder: string;
}

interface RecentBiller {
  biller: Biller;
  accountNumber: string;
  lastPaid: string;
  amount: number;
  currency: Currency;
}

const categories = [
  { id: "utilities", label: "Utilities", icon: Zap, color: "text-amber-500 bg-amber-50" },
  { id: "internet", label: "Internet", icon: Wifi, color: "text-blue-500 bg-blue-50" },
  { id: "tv", label: "TV", icon: Tv, color: "text-purple-500 bg-purple-50" },
  { id: "insurance", label: "Insurance", icon: Shield, color: "text-green-500 bg-green-50" },
  { id: "government", label: "Government", icon: Building2, color: "text-gray-500 bg-gray-100" },
  { id: "education", label: "Education", icon: GraduationCap, color: "text-indigo-500 bg-indigo-50" },
  { id: "transport", label: "Transport", icon: Bus, color: "text-orange-500 bg-orange-50" },
] as const;

const allBillers: Biller[] = [
  { id: "kplc", name: "Kenya Power (KPLC)", category: "utilities", icon: Zap, accountPlaceholder: "Account/Token Number" },
  { id: "nairobi-water", name: "Nairobi Water & Sewerage", category: "utilities", icon: Zap, accountPlaceholder: "Account Number" },
  { id: "safaricom-fibre", name: "Safaricom Home Fibre", category: "internet", icon: Wifi, accountPlaceholder: "Fibre Account Number" },
  { id: "zuku", name: "Zuku Internet", category: "internet", icon: Wifi, accountPlaceholder: "Account Number" },
  { id: "dstv", name: "DSTV Kenya", category: "tv", icon: Tv, accountPlaceholder: "Smartcard Number" },
  { id: "gotv", name: "GOtv Kenya", category: "tv", icon: Tv, accountPlaceholder: "Smartcard Number" },
  { id: "startimes", name: "StarTimes Kenya", category: "tv", icon: Tv, accountPlaceholder: "Account Number" },
  { id: "jubilee", name: "Jubilee Insurance", category: "insurance", icon: Shield, accountPlaceholder: "Policy Number" },
  { id: "britam", name: "Britam Insurance", category: "insurance", icon: Shield, accountPlaceholder: "Policy Number" },
  { id: "kra", name: "KRA (Tax Payments)", category: "government", icon: Building2, accountPlaceholder: "PIN Number" },
  { id: "ntsa", name: "NTSA (Driving License)", category: "government", icon: Building2, accountPlaceholder: "License Number" },
  { id: "strathmore", name: "Strathmore University", category: "education", icon: GraduationCap, accountPlaceholder: "Student ID" },
  { id: "uon", name: "University of Nairobi", category: "education", icon: GraduationCap, accountPlaceholder: "Student Number" },
  { id: "ntv", name: "NTV Bus Pass", category: "transport", icon: Bus, accountPlaceholder: "Card Number" },
  { id: "sg", name: "Super Metro Sacco", category: "transport", icon: Bus, accountPlaceholder: "Pass Number" },
];

const MOCK_RECENT: RecentBiller[] = [
  {
    biller: allBillers[0],
    accountNumber: "847291034",
    lastPaid: "16 Aug 2026",
    amount: 1200,
    currency: Currency.KES,
  },
  {
    biller: allBillers[4],
    accountNumber: "9876543210",
    lastPaid: "11 Aug 2026",
    amount: 2500,
    currency: Currency.KES,
  },
  {
    biller: allBillers[2],
    accountNumber: "SF-00847291",
    lastPaid: "03 Aug 2026",
    amount: 3500,
    currency: Currency.KES,
  },
];

export default function BillPayment() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedBiller, setSelectedBiller] = useState<Biller | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState<Currency>(Currency.KES);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const filteredBillers = allBillers.filter((b) => {
    const matchesCategory = !selectedCategory || b.category === selectedCategory;
    const matchesSearch =
      !searchQuery ||
      b.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const fee = selectedBiller ? (currency === "KES" ? 25 : 0.5) : 0;

  const handlePay = () => {
    setShowConfirmation(true);
  };

  const confirmPay = () => {
    setShowConfirmation(false);
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setAccountNumber("");
      setAmount("");
      setSelectedBiller(null);
    }, 3000);
  };

  if (showSuccess) {
    return (
      <div className="space-y-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 text-center space-y-4"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", damping: 12, delay: 0.2 }}
            className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full"
          >
            <motion.div
              initial={{ scale: 0, rotate: -45 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Check className="w-10 h-10 text-green-600" />
            </motion.div>
          </motion.div>
          <h3 className="text-xl font-bold text-gray-900">Payment Successful!</h3>
          <p className="text-sm text-gray-500">
            Your payment to {selectedBiller?.name} has been processed.
          </p>
          <div className="bg-gray-50 rounded-xl p-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Amount</span>
              <span className="font-semibold">
                {currency === "KES" ? "KSh " : "$"}
                {parseFloat(amount || "0").toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Fee</span>
              <span className="font-semibold">
                {currency === "KES" ? "KSh " : "$"}
                {fee.toLocaleString()}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  if (selectedBiller) {
    return (
      <div className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3"
        >
          <button
            onClick={() => setSelectedBiller(null)}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowRight className="w-5 h-5 text-gray-600 rotate-180" />
          </button>
          <h2 className="text-xl font-bold text-gray-900">
            {selectedBiller.name}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-5"
        >
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-2">
              {selectedBiller.accountPlaceholder}
            </label>
            <input
              type="text"
              value={accountNumber}
              onChange={(e) => setAccountNumber(e.target.value)}
              placeholder={selectedBiller.accountPlaceholder}
              className="w-full px-4 py-3 text-sm text-gray-900 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1769FF]/20 focus:border-[#1769FF] placeholder:text-gray-400"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-2">
              Amount
            </label>
            <div className="flex items-center gap-3">
              <div className="relative">
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as Currency)}
                  className="appearance-none pl-4 pr-8 py-3 text-sm font-bold bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1769FF]/20 focus:border-[#1769FF] cursor-pointer"
                >
                  <option value="KES">KES</option>
                  <option value="USD">USD</option>
                </select>
              </div>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="flex-1 text-right text-xl font-bold text-gray-900 bg-transparent border-none focus:outline-none placeholder:text-gray-300"
              />
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-4 space-y-2">
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-500">Subtotal</span>
              <span className="font-medium text-gray-900">
                {currency === "KES" ? "KSh " : "$"}
                {parseFloat(amount || "0").toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                })}
              </span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-500">Processing Fee</span>
              <span className="font-medium text-gray-900">
                {currency === "KES" ? "KSh " : "$"}
                {fee.toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                })}
              </span>
            </div>
            <div className="h-px bg-gray-200" />
            <div className="flex justify-between items-center">
              <span className="text-sm font-semibold text-gray-900">Total</span>
              <span className="text-lg font-bold text-gray-900">
                {currency === "KES" ? "KSh " : "$"}
                {(
                  parseFloat(amount || "0") + fee
                ).toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                })}
              </span>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={handlePay}
            disabled={!accountNumber || !amount || parseFloat(amount) <= 0}
            className="w-full py-4 bg-[#12B8A6] text-white font-bold text-base rounded-xl hover:bg-[#12B8A6]/90 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-lg shadow-[#12B8A6]/20"
          >
            Pay Now
          </motion.button>
        </motion.div>

        <AnimatePresence>
          {showConfirmation && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowConfirmation(false)}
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
                    Confirm Payment
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    You are paying {selectedBiller.name}
                  </p>
                </div>

                <div className="bg-gray-50 rounded-xl p-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Bill Amount</span>
                    <span className="font-semibold">
                      {currency === "KES" ? "KSh " : "$"}
                      {parseFloat(amount || "0").toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Fee</span>
                    <span className="font-semibold">
                      {currency === "KES" ? "KSh " : "$"}
                      {fee.toLocaleString()}
                    </span>
                  </div>
                  <div className="h-px bg-gray-200" />
                  <div className="flex justify-between text-sm">
                    <span className="font-semibold">Total</span>
                    <span className="font-bold text-[#12B8A6]">
                      {currency === "KES" ? "KSh " : "$"}
                      {(parseFloat(amount || "0") + fee).toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setShowConfirmation(false)}
                    className="flex-1 py-3 border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={confirmPay}
                    className="flex-1 py-3 bg-[#12B8A6] text-white rounded-xl text-sm font-bold hover:bg-[#12B8A6]/90 transition-colors"
                  >
                    Confirm
                  </button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-xl font-bold text-gray-900">Pay Bills</h2>
        <p className="text-sm text-gray-500 mt-0.5">
          Pay utilities, subscriptions, and more
        </p>
      </motion.div>

      {MOCK_RECENT.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="space-y-3"
        >
          <h3 className="text-sm font-semibold text-gray-900">Recent Billers</h3>
          {MOCK_RECENT.map((recent, i) => (
            <motion.button
              key={recent.accountNumber}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 + i * 0.05 }}
              whileHover={{ scale: 1.01 }}
              onClick={() => {
                setSelectedBiller(recent.biller);
                setAccountNumber(recent.accountNumber);
              }}
              className="w-full flex items-center gap-3 bg-white rounded-xl border border-gray-100 p-3.5 text-left hover:shadow-sm transition-all"
            >
              <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center shrink-0">
                <Receipt className="w-5 h-5 text-gray-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900 truncate">
                  {recent.biller.name}
                </p>
                <p className="text-xs text-gray-500">
                  {recent.accountNumber} · {recent.lastPaid}
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-sm font-bold text-gray-900">
                  {recent.currency === "KES" ? "KSh " : "$"}
                  {recent.amount.toLocaleString()}
                </p>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-300 shrink-0" />
            </motion.button>
          ))}
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <h3 className="text-sm font-semibold text-gray-900 mb-3">
          Browse by Category
        </h3>
        <div className="grid grid-cols-4 gap-2">
          {categories.map((cat, i) => (
            <motion.button
              key={cat.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + i * 0.03 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() =>
                setSelectedCategory(
                  selectedCategory === cat.id ? null : cat.id
                )
              }
              className={cn(
                "flex flex-col items-center gap-1.5 p-3 rounded-xl transition-all",
                selectedCategory === cat.id
                  ? "bg-[#0B1736] text-white"
                  : "bg-white border border-gray-100 text-gray-700 hover:bg-gray-50"
              )}
            >
              <cat.icon
                className={cn(
                  "w-5 h-5",
                  selectedCategory === cat.id
                    ? "text-white"
                    : cat.color.split(" ")[0]
                )}
              />
              <span className="text-[10px] font-medium leading-tight text-center">
                {cat.label}
              </span>
            </motion.button>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="relative"
      >
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search billers..."
          className="w-full pl-10 pr-4 py-3 text-sm bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1769FF]/20 focus:border-[#1769FF] placeholder:text-gray-400"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="space-y-2"
      >
        {filteredBillers.length === 0 ? (
          <div className="py-12 text-center">
            <Search className="w-8 h-8 text-gray-300 mx-auto mb-3" />
            <p className="text-sm font-medium text-gray-500">
              No billers found
            </p>
          </div>
        ) : (
          filteredBillers.map((biller, i) => {
            const catDef = categories.find((c) => c.id === biller.category);
            return (
              <motion.button
                key={biller.id}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.02 }}
                whileHover={{ x: 4 }}
                onClick={() => setSelectedBiller(biller)}
                className="w-full flex items-center gap-3 bg-white rounded-xl border border-gray-100 p-4 text-left hover:shadow-sm transition-all"
              >
                <div
                  className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center shrink-0",
                    catDef?.color || "bg-gray-100 text-gray-500"
                  )}
                >
                  <biller.icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-900">
                    {biller.name}
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {catDef?.label || biller.category}
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-300 shrink-0" />
              </motion.button>
            );
          })
        )}
      </motion.div>
    </div>
  );
}
