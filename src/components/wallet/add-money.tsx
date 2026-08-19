"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Smartphone,
  Building2,
  CreditCard,
  Check,
  ChevronRight,
  ArrowLeft,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Currency } from "@/types";

type Method = "mpesa" | "bank" | "card";

interface AddForm {
  currency: Currency;
  method: Method;
  amount: string;
  mpesaNumber: string;
  bankName: string;
  bankAccount: string;
  cardNumber: string;
  cardExpiry: string;
  cardCvv: string;
}

const methodConfig = {
  mpesa: {
    label: "M-Pesa",
    icon: Smartphone,
    color: "text-[#16A34A]",
    bg: "bg-[#16A34A]/10",
    description: "Send money from your M-Pesa account",
  },
  bank: {
    label: "Bank Transfer",
    icon: Building2,
    color: "text-[#1769FF]",
    bg: "bg-[#1769FF]/10",
    description: "Transfer from your bank account",
  },
  card: {
    label: "Card",
    icon: CreditCard,
    color: "text-[#0B1736]",
    bg: "bg-[#0B1736]/10",
    description: "Pay with debit or credit card",
  },
};

const fees: Record<Method, { flat: number; percent: number }> = {
  mpesa: { flat: 15, percent: 0 },
  bank: { flat: 50, percent: 0 },
  card: { flat: 0, percent: 2.5 },
};

export default function AddMoney() {
  const [form, setForm] = useState<AddForm>({
    currency: Currency.KES,
    method: "mpesa",
    amount: "",
    mpesaNumber: "",
    bankName: "",
    bankAccount: "",
    cardNumber: "",
    cardExpiry: "",
    cardCvv: "",
  });
  const [step, setStep] = useState<"form" | "confirm" | "processing" | "done">("form");

  const amount = parseFloat(form.amount) || 0;
  const fee = fees[form.method];
  const feeAmount = fee.flat + amount * (fee.percent / 100);
  const total = amount + feeAmount;

  const isFormValid =
    amount > 0 &&
    ((form.method === "mpesa" && form.mpesaNumber.length >= 9) ||
      (form.method === "bank" && form.bankName.length > 0 && form.bankAccount.length > 0) ||
      (form.method === "card" &&
        form.cardNumber.length >= 16 &&
        form.cardExpiry.length >= 4 &&
        form.cardCvv.length >= 3));

  const handleConfirm = () => {
    setStep("processing");
    setTimeout(() => setStep("done"), 2500);
  };

  return (
    <div className="rounded-2xl bg-white p-5 sm:p-6 shadow-sm border border-gray-100">
      <AnimatePresence mode="wait">
        {step === "form" && (
          <motion.div
            key="form"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-4"
          >
            {/* Currency */}
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#64748B]">
                Select Currency
              </label>
              <div className="flex gap-2">
                {[Currency.KES, Currency.USD].map((c) => (
                  <button
                    key={c}
                    onClick={() => setForm((f) => ({ ...f, currency: c }))}
                    className={cn(
                      "flex-1 rounded-xl border-2 py-2.5 text-sm font-medium transition-all",
                      form.currency === c
                        ? "border-[#1769FF] bg-[#1769FF]/5 text-[#1769FF]"
                        : "border-gray-100 text-[#64748B] hover:border-gray-200"
                    )}
                  >
                    {c === Currency.KES ? "🇰🇪 KES" : "🇺🇸 USD"}
                  </button>
                ))}
              </div>
            </div>

            {/* Method */}
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#64748B]">
                Payment Method
              </label>
              <div className="space-y-2">
                {(Object.keys(methodConfig) as Method[]).map((m) => {
                  const config = methodConfig[m];
                  const Icon = config.icon;
                  return (
                    <button
                      key={m}
                      onClick={() => setForm((f) => ({ ...f, method: m }))}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-xl border-2 p-3.5 text-left transition-all",
                        form.method === m
                          ? "border-[#1769FF] bg-[#1769FF]/5"
                          : "border-gray-100 hover:border-gray-200"
                      )}
                    >
                      <div
                        className={cn(
                          "flex h-10 w-10 items-center justify-center rounded-full",
                          config.bg
                        )}
                      >
                        <Icon className={cn("h-5 w-5", config.color)} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-[#111827]">
                          {config.label}
                        </p>
                        <p className="text-xs text-[#64748B]">
                          {config.description}
                        </p>
                      </div>
                      {form.method === m && (
                        <Check className="h-5 w-5 text-[#1769FF]" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Amount */}
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#64748B]">
                Amount
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-[#64748B]">
                  {form.currency === Currency.KES ? "KSh" : "$"}
                </span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  value={form.amount}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, amount: e.target.value }))
                  }
                  className="w-full rounded-xl border border-gray-200 bg-[#F7F9FC] py-3 pl-12 pr-4 text-lg font-bold text-[#111827] placeholder:text-[#64748B]/30 focus:border-[#1769FF] focus:outline-none focus:ring-2 focus:ring-[#1769FF]/10 transition-all tabular-nums"
                />
              </div>
            </div>

            {/* Method-specific fields */}
            <AnimatePresence mode="wait">
              {form.method === "mpesa" && (
                <motion.div
                  key="mpesa"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <label className="mb-1.5 block text-xs font-medium text-[#64748B]">
                    M-Pesa Phone Number
                  </label>
                  <input
                    type="tel"
                    placeholder="+254 7XX XXX XXX"
                    value={form.mpesaNumber}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, mpesaNumber: e.target.value }))
                    }
                    className="w-full rounded-xl border border-gray-200 bg-[#F7F9FC] px-4 py-3 text-sm text-[#111827] placeholder:text-[#64748B]/50 focus:border-[#1769FF] focus:outline-none focus:ring-2 focus:ring-[#1769FF]/10 transition-all"
                  />
                  <p className="mt-1.5 text-xs text-[#64748B]">
                    You will receive an STK push to confirm payment
                  </p>
                </motion.div>
              )}

              {form.method === "bank" && (
                <motion.div
                  key="bank"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-3"
                >
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#64748B]">
                      Bank Name
                    </label>
                    <select
                      value={form.bankName}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, bankName: e.target.value }))
                      }
                      className="w-full rounded-xl border border-gray-200 bg-[#F7F9FC] px-4 py-3 text-sm text-[#111827] focus:border-[#1769FF] focus:outline-none focus:ring-2 focus:ring-[#1769FF]/10 transition-all"
                    >
                      <option value="">Select bank</option>
                      <option value="KCB">KCB Bank</option>
                      <option value="Equity">Equity Bank</option>
                      <option value="Coop">Co-operative Bank</option>
                      <option value="Absa">Absa Bank</option>
                      <option value="Stanbic">Stanbic Bank</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#64748B]">
                      Account Number
                    </label>
                    <input
                      type="text"
                      placeholder="Enter account number"
                      value={form.bankAccount}
                      onChange={(e) =>
                        setForm((f) => ({
                          ...f,
                          bankAccount: e.target.value,
                        }))
                      }
                      className="w-full rounded-xl border border-gray-200 bg-[#F7F9FC] px-4 py-3 text-sm text-[#111827] placeholder:text-[#64748B]/50 focus:border-[#1769FF] focus:outline-none focus:ring-2 focus:ring-[#1769FF]/10 transition-all"
                    />
                  </div>
                </motion.div>
              )}

              {form.method === "card" && (
                <motion.div
                  key="card"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-3"
                >
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#64748B]">
                      Card Number
                    </label>
                    <input
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                      value={form.cardNumber}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, cardNumber: e.target.value }))
                      }
                      className="w-full rounded-xl border border-gray-200 bg-[#F7F9FC] px-4 py-3 text-sm text-[#111827] placeholder:text-[#64748B]/50 focus:border-[#1769FF] focus:outline-none focus:ring-2 focus:ring-[#1769FF]/10 transition-all font-mono"
                    />
                  </div>
                  <div className="flex gap-3">
                    <div className="flex-1">
                      <label className="mb-1.5 block text-xs font-medium text-[#64748B]">
                        Expiry
                      </label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        maxLength={5}
                        value={form.cardExpiry}
                        onChange={(e) =>
                          setForm((f) => ({
                            ...f,
                            cardExpiry: e.target.value,
                          }))
                        }
                        className="w-full rounded-xl border border-gray-200 bg-[#F7F9FC] px-4 py-3 text-sm text-[#111827] placeholder:text-[#64748B]/50 focus:border-[#1769FF] focus:outline-none focus:ring-2 focus:ring-[#1769FF]/10 transition-all font-mono"
                      />
                    </div>
                    <div className="flex-1">
                      <label className="mb-1.5 block text-xs font-medium text-[#64748B]">
                        CVV
                      </label>
                      <input
                        type="password"
                        placeholder="•••"
                        maxLength={4}
                        value={form.cardCvv}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, cardCvv: e.target.value }))
                        }
                        className="w-full rounded-xl border border-gray-200 bg-[#F7F9FC] px-4 py-3 text-sm text-[#111827] placeholder:text-[#64748B]/50 focus:border-[#1769FF] focus:outline-none focus:ring-2 focus:ring-[#1769FF]/10 transition-all font-mono"
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              disabled={!isFormValid}
              onClick={() => setStep("confirm")}
              className={cn(
                "flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold text-white transition-all active:scale-95",
                isFormValid
                  ? "bg-[#1769FF] hover:bg-[#1769FF]/90"
                  : "bg-gray-200 text-[#64748B] cursor-not-allowed"
              )}
            >
              Continue <ChevronRight className="h-4 w-4" />
            </button>
          </motion.div>
        )}

        {step === "confirm" && (
          <motion.div
            key="confirm"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-4"
          >
            <button
              onClick={() => setStep("form")}
              className="flex items-center gap-1 text-xs font-medium text-[#64748B] hover:text-[#111827] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back
            </button>

            <h3 className="text-sm font-semibold text-[#111827]">
              Confirm Deposit
            </h3>

            <div className="rounded-xl bg-[#F7F9FC] p-4 space-y-2.5">
              <div className="flex justify-between text-sm">
                <span className="text-[#64748B]">Method</span>
                <span className="font-medium text-[#111827]">
                  {methodConfig[form.method].label}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#64748B]">Currency</span>
                <span className="font-medium text-[#111827]">
                  {form.currency}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#64748B]">Amount</span>
                <span className="font-bold text-[#111827]">
                  {form.currency === Currency.KES ? "KSh" : "$"}{" "}
                  {amount.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#64748B]">Fee</span>
                <span className="font-medium text-[#111827]">
                  {form.currency === Currency.KES ? "KSh" : "$"}{" "}
                  {feeAmount.toFixed(2)}
                </span>
              </div>
              <div className="border-t border-gray-200 pt-2.5 flex justify-between text-sm">
                <span className="font-semibold text-[#111827]">
                  Total Deduction
                </span>
                <span className="font-bold text-[#1769FF]">
                  {form.currency === Currency.KES ? "KSh" : "$"}{" "}
                  {total.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </span>
              </div>
            </div>

            <button
              onClick={handleConfirm}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1769FF] py-3 text-sm font-semibold text-white transition-all hover:bg-[#1769FF]/90 active:scale-95"
            >
              Confirm & Pay
            </button>
          </motion.div>
        )}

        {step === "processing" && (
          <motion.div
            key="processing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center py-10"
          >
            <Loader2 className="mb-4 h-10 w-10 animate-spin text-[#1769FF]" />
            <p className="text-sm font-medium text-[#111827]">
              Processing your deposit...
            </p>
            <p className="mt-1 text-xs text-[#64748B]">
              {form.method === "mpesa"
                ? "Check your phone for STK push"
                : "Please wait while we process your payment"}
            </p>
          </motion.div>
        )}

        {step === "done" && (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center py-10 text-center"
          >
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#16A34A]/10">
              <Check className="h-8 w-8 text-[#16A34A]" />
            </div>
            <h3 className="mb-1 text-lg font-bold text-[#111827]">
              Deposit Successful!
            </h3>
            <p className="mb-1 text-sm text-[#64748B]">
              {form.currency === Currency.KES ? "KSh" : "$"}{" "}
              {amount.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}{" "}
              has been added to your {form.currency} wallet
            </p>
            <p className="text-xs text-[#64748B]">
              Fee: {form.currency === Currency.KES ? "KSh" : "$"}{" "}
              {feeAmount.toFixed(2)}
            </p>
            <button
              onClick={() => {
                setStep("form");
                setForm((f) => ({
                  ...f,
                  amount: "",
                  mpesaNumber: "",
                  bankName: "",
                  bankAccount: "",
                  cardNumber: "",
                  cardExpiry: "",
                  cardCvv: "",
                }));
              }}
              className="mt-6 rounded-xl bg-[#1769FF] px-6 py-2.5 text-sm font-medium text-white transition-all hover:bg-[#1769FF]/90 active:scale-95"
            >
              Done
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
