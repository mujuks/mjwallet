"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2,
  Smartphone,
  Check,
  ChevronRight,
  ArrowLeft,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Currency } from "@/types";

type Destination = "bank" | "mpesa";

interface WithdrawForm {
  currency: Currency;
  destination: Destination;
  amount: string;
  bankName: string;
  bankAccount: string;
  bankBranch: string;
  mpesaNumber: string;
}

const balances: Record<Currency, number> = {
  [Currency.KES]: 125450.0,
  [Currency.USD]: 850.75,
};

const withdrawalFees: Record<Currency, Record<Destination, { flat: number; percent: number }>> = {
  [Currency.KES]: {
    bank: { flat: 50, percent: 0 },
    mpesa: { flat: 22, percent: 0 },
  },
  [Currency.USD]: {
    bank: { flat: 5, percent: 0 },
    mpesa: { flat: 0, percent: 0 },
  },
};

const destinationConfig = {
  bank: {
    label: "Bank Account",
    icon: Building2,
    color: "text-[#1769FF]",
    bg: "bg-[#1769FF]/10",
    description: "Withdraw to your bank account",
  },
  mpesa: {
    label: "M-Pesa",
    icon: Smartphone,
    color: "text-[#16A34A]",
    bg: "bg-[#16A34A]/10",
    description: "Send to your M-Pesa account",
  },
};

export default function WithdrawMoney() {
  const [form, setForm] = useState<WithdrawForm>({
    currency: Currency.KES,
    destination: "mpesa",
    amount: "",
    bankName: "",
    bankAccount: "",
    bankBranch: "",
    mpesaNumber: "",
  });
  const [step, setStep] = useState<"form" | "confirm" | "processing" | "done">(
    "form"
  );

  const amount = parseFloat(form.amount) || 0;
  const balance = balances[form.currency];
  const fee = withdrawalFees[form.currency][form.destination];
  const feeAmount = fee.flat + amount * (fee.percent / 100);
  const total = amount + feeAmount;
  const insufficientFunds = total > balance;

  const isFormValid =
    amount > 0 &&
    !insufficientFunds &&
    ((form.destination === "mpesa" && form.mpesaNumber.length >= 9) ||
      (form.destination === "bank" &&
        form.bankName.length > 0 &&
        form.bankAccount.length > 0));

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

            {/* Balance display */}
            <div className="rounded-xl bg-[#F7F9FC] px-4 py-3 flex items-center justify-between">
              <span className="text-xs text-[#64748B]">Available Balance</span>
              <span className="text-sm font-bold text-[#111827]">
                {form.currency === Currency.KES ? "KSh" : "$"}{" "}
                {balance.toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </span>
            </div>

            {/* Destination */}
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#64748B]">
                Withdraw To
              </label>
              <div className="space-y-2">
                {(Object.keys(destinationConfig) as Destination[]).map((d) => {
                  const config = destinationConfig[d];
                  const Icon = config.icon;
                  return (
                    <button
                      key={d}
                      onClick={() => setForm((f) => ({ ...f, destination: d }))}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-xl border-2 p-3.5 text-left transition-all",
                        form.destination === d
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
                      {form.destination === d && (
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
                  className={cn(
                    "w-full rounded-xl border bg-[#F7F9FC] py-3 pl-12 pr-4 text-lg font-bold text-[#111827] placeholder:text-[#64748B]/30 focus:outline-none focus:ring-2 transition-all tabular-nums",
                    insufficientFunds && amount > 0
                      ? "border-[#DC2626] focus:border-[#DC2626] focus:ring-[#DC2626]/10"
                      : "border-gray-200 focus:border-[#1769FF] focus:ring-[#1769FF]/10"
                  )}
                />
              </div>
              {insufficientFunds && amount > 0 && (
                <p className="mt-1.5 flex items-center gap-1 text-xs text-[#DC2626]">
                  <AlertCircle className="h-3 w-3" />
                  Insufficient funds (including fee)
                </p>
              )}
              <button
                onClick={() =>
                  setForm((f) => ({
                    ...f,
                    amount: balance.toFixed(2),
                  }))
                }
                className="mt-1.5 text-xs font-medium text-[#1769FF] hover:underline"
              >
                Withdraw Max ({form.currency === Currency.KES ? "KSh" : "$"}
                {balance.toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
                )
              </button>
            </div>

            {/* Method-specific fields */}
            <AnimatePresence mode="wait">
              {form.destination === "mpesa" && (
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
                </motion.div>
              )}

              {form.destination === "bank" && (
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
                      <option value="Family">Family Bank</option>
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
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#64748B]">
                      Branch (optional)
                    </label>
                    <input
                      type="text"
                      placeholder="Branch name"
                      value={form.bankBranch}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, bankBranch: e.target.value }))
                      }
                      className="w-full rounded-xl border border-gray-200 bg-[#F7F9FC] px-4 py-3 text-sm text-[#111827] placeholder:text-[#64748B]/50 focus:border-[#1769FF] focus:outline-none focus:ring-2 focus:ring-[#1769FF]/10 transition-all"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Fee breakdown */}
            {amount > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="rounded-xl bg-[#F7F9FC] p-4 space-y-2"
              >
                <div className="flex justify-between text-sm">
                  <span className="text-[#64748B]">Amount</span>
                  <span className="text-[#111827]">
                    {form.currency === Currency.KES ? "KSh" : "$"}{" "}
                    {amount.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#64748B]">Fee</span>
                  <span className="text-[#111827]">
                    {form.currency === Currency.KES ? "KSh" : "$"}{" "}
                    {feeAmount.toFixed(2)}
                  </span>
                </div>
                <div className="border-t border-gray-200 pt-2 flex justify-between text-sm">
                  <span className="font-semibold text-[#111827]">
                    You'll Receive
                  </span>
                  <span className="font-bold text-[#16A34A]">
                    {form.currency === Currency.KES ? "KSh" : "$"}{" "}
                    {amount.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </span>
                </div>
              </motion.div>
            )}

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
              Confirm Withdrawal
            </h3>

            <div className="rounded-xl bg-[#F7F9FC] p-4 space-y-2.5">
              <div className="flex justify-between text-sm">
                <span className="text-[#64748B]">Destination</span>
                <span className="font-medium text-[#111827]">
                  {destinationConfig[form.destination].label}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#64748B]">
                  {form.destination === "mpesa" ? "Phone" : "Account"}
                </span>
                <span className="font-medium text-[#111827]">
                  {form.destination === "mpesa"
                    ? form.mpesaNumber
                    : `${form.bankName} - ${form.bankAccount}`}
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
                <span className="font-bold text-[#DC2626]">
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
              Confirm Withdrawal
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
              Processing withdrawal...
            </p>
            <p className="mt-1 text-xs text-[#64748B]">
              This may take a few moments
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
              Withdrawal Successful!
            </h3>
            <p className="mb-1 text-sm text-[#64748B]">
              {form.currency === Currency.KES ? "KSh" : "$"}{" "}
              {amount.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}{" "}
              is on its way to your{" "}
              {destinationConfig[form.destination].label.toLowerCase()}
            </p>
            <p className="text-xs text-[#64748B]">
              {form.destination === "mpesa"
                ? "You should receive it within minutes"
                : "Bank transfers typically take 1-2 business days"}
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
                  bankBranch: "",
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
