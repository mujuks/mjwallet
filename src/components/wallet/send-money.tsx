"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  ChevronRight,
  ArrowLeft,
  Check,
  Smartphone,
  Mail,
  Wallet,
  Lock,
  AlertCircle,
} from "lucide-react";
import { formatCurrency, cn } from "@/lib/utils";
import { Currency } from "@/types";

type Step = "details" | "review" | "confirm";

interface SendForm {
  fromCurrency: Currency;
  toCurrency: Currency;
  recipient: string;
  recipientType: "phone" | "email" | "wallet";
  amount: string;
  note: string;
  pin: string;
}

const exchangeRate = 130.25;

const mockFees: Record<string, { flat: number; percent: number }> = {
  "KES-KES": { flat: 15, percent: 0 },
  "USD-USD": { flat: 1.5, percent: 0 },
  "KES-USD": { flat: 100, percent: 0.5 },
  "USD-KES": { flat: 1, percent: 0.5 },
};

export default function SendMoney() {
  const [step, setStep] = useState<Step>("details");
  const [form, setForm] = useState<SendForm>({
    fromCurrency: Currency.KES,
    toCurrency: Currency.KES,
    recipient: "",
    recipientType: "phone",
    amount: "",
    note: "",
    pin: "",
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const amount = parseFloat(form.amount) || 0;
  const feeKey = `${form.fromCurrency}-${form.toCurrency}`;
  const fee = mockFees[feeKey] || { flat: 0, percent: 0 };
  const feeAmount = fee.flat + amount * (fee.percent / 100);
  const total = amount + feeAmount;
  const convertedAmount =
    form.fromCurrency !== form.toCurrency
      ? form.fromCurrency === Currency.KES
        ? amount / exchangeRate
        : amount * exchangeRate
      : amount;

  const isValid =
    amount > 0 &&
    form.recipient.length >= 3 &&
    form.recipientType &&
    (step === "details" || step === "review"
      ? true
      : form.pin.length === 4);

  const handleSend = () => {
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
    }, 2000);
  };

  const stepIndex = step === "details" ? 0 : step === "review" ? 1 : 2;

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center rounded-2xl bg-white p-8 shadow-sm border border-gray-100 text-center"
      >
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#16A34A]/10">
          <Check className="h-8 w-8 text-[#16A34A]" />
        </div>
        <h2 className="mb-2 text-xl font-bold text-[#111827]">Money Sent!</h2>
        <p className="mb-1 text-sm text-[#64748B]">
          {form.fromCurrency === Currency.KES ? "KSh" : "$"}{" "}
          {amount.toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}{" "}
          sent to {form.recipient}
        </p>
        {form.fromCurrency !== form.toCurrency && (
          <p className="mb-1 text-xs text-[#64748B]">
            Converted to{" "}
            {form.toCurrency === Currency.KES ? "KSh" : "$"}{" "}
            {convertedAmount.toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </p>
        )}
        <p className="mb-6 text-xs text-[#64748B]">
          Fee: {form.fromCurrency === Currency.KES ? "KSh" : "$"}{" "}
          {feeAmount.toFixed(2)}
        </p>
        <button
          onClick={() => {
            setSent(false);
            setStep("details");
            setForm((f) => ({ ...f, amount: "", recipient: "", pin: "" }));
          }}
          className="rounded-xl bg-[#1769FF] px-6 py-2.5 text-sm font-medium text-white transition-all hover:bg-[#1769FF]/90 active:scale-95"
        >
          Send More
        </button>
      </motion.div>
    );
  }

  return (
    <div className="rounded-2xl bg-white p-5 sm:p-6 shadow-sm border border-gray-100">
      {/* Step indicator */}
      <div className="mb-6 flex items-center gap-2">
        {["details", "review", "confirm"].map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div
              className={cn(
                "flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold transition-colors",
                i <= stepIndex
                  ? "bg-[#1769FF] text-white"
                  : "bg-gray-100 text-[#64748B]"
              )}
            >
              {i < stepIndex ? <Check className="h-3.5 w-3.5" /> : i + 1}
            </div>
            {i < 2 && (
              <div
                className={cn(
                  "h-0.5 w-8 rounded-full",
                  i < stepIndex ? "bg-[#1769FF]" : "bg-gray-100"
                )}
              />
            )}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === "details" && (
          <motion.div
            key="details"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
            className="space-y-4"
          >
            {/* From Currency */}
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#64748B]">
                From Wallet
              </label>
              <div className="flex gap-2">
                {[Currency.KES, Currency.USD].map((c) => (
                  <button
                    key={c}
                    onClick={() =>
                      setForm((f) => ({
                        ...f,
                        fromCurrency: c,
                        toCurrency:
                          c === f.toCurrency
                            ? c === Currency.KES
                              ? Currency.USD
                              : Currency.KES
                            : f.toCurrency,
                      }))
                    }
                    className={cn(
                      "flex-1 rounded-xl border-2 py-2.5 text-sm font-medium transition-all",
                      form.fromCurrency === c
                        ? "border-[#1769FF] bg-[#1769FF]/5 text-[#1769FF]"
                        : "border-gray-100 text-[#64748B] hover:border-gray-200"
                    )}
                  >
                    {c === Currency.KES ? "🇰🇪 KES" : "🇺🇸 USD"}
                  </button>
                ))}
              </div>
            </div>

            {/* To Currency */}
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#64748B]">
                To Wallet
              </label>
              <div className="flex gap-2">
                {[Currency.KES, Currency.USD].map((c) => (
                  <button
                    key={c}
                    onClick={() =>
                      setForm((f) => ({ ...f, toCurrency: c }))
                    }
                    className={cn(
                      "flex-1 rounded-xl border-2 py-2.5 text-sm font-medium transition-all",
                      form.toCurrency === c
                        ? "border-[#12B8A6] bg-[#12B8A6]/5 text-[#12B8A6]"
                        : "border-gray-100 text-[#64748B] hover:border-gray-200"
                    )}
                  >
                    {c === Currency.KES ? "🇰🇪 KES" : "🇺🇸 USD"}
                  </button>
                ))}
              </div>
            </div>

            {/* Recipient */}
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#64748B]">
                Recipient
              </label>
              <div className="flex gap-2 mb-2">
                {(
                  [
                    { type: "phone", icon: Smartphone, label: "Phone" },
                    { type: "email", icon: Mail, label: "Email" },
                    { type: "wallet", icon: Wallet, label: "Wallet" },
                  ] as const
                ).map((r) => (
                  <button
                    key={r.type}
                    onClick={() =>
                      setForm((f) => ({ ...f, recipientType: r.type }))
                    }
                    className={cn(
                      "flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-all",
                      form.recipientType === r.type
                        ? "border-[#1769FF] bg-[#1769FF]/5 text-[#1769FF]"
                        : "border-gray-100 text-[#64748B]"
                    )}
                  >
                    <r.icon className="h-3 w-3" />
                    {r.label}
                  </button>
                ))}
              </div>
              <input
                type={
                  form.recipientType === "email"
                    ? "email"
                    : form.recipientType === "phone"
                    ? "tel"
                    : "text"
                }
                placeholder={
                  form.recipientType === "phone"
                    ? "+254 7XX XXX XXX"
                    : form.recipientType === "email"
                    ? "email@example.com"
                    : "Wallet address"
                }
                value={form.recipient}
                onChange={(e) =>
                  setForm((f) => ({ ...f, recipient: e.target.value }))
                }
                className="w-full rounded-xl border border-gray-200 bg-[#F7F9FC] px-4 py-3 text-sm text-[#111827] placeholder:text-[#64748B]/50 focus:border-[#1769FF] focus:outline-none focus:ring-2 focus:ring-[#1769FF]/10 transition-all"
              />
            </div>

            {/* Amount */}
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#64748B]">
                Amount
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-[#64748B]">
                  {form.fromCurrency === Currency.KES ? "KSh" : "$"}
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
              {form.fromCurrency !== form.toCurrency && amount > 0 && (
                <p className="mt-1.5 text-xs text-[#64748B]">
                  ≈ {form.toCurrency === Currency.KES ? "KSh" : "$"}{" "}
                  {convertedAmount.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}{" "}
                  at 1 USD = KSh {exchangeRate}
                </p>
              )}
            </div>

            {/* Note */}
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#64748B]">
                Note (optional)
              </label>
              <input
                type="text"
                placeholder="What's this for?"
                value={form.note}
                onChange={(e) =>
                  setForm((f) => ({ ...f, note: e.target.value }))
                }
                className="w-full rounded-xl border border-gray-200 bg-[#F7F9FC] px-4 py-2.5 text-sm text-[#111827] placeholder:text-[#64748B]/50 focus:border-[#1769FF] focus:outline-none focus:ring-2 focus:ring-[#1769FF]/10 transition-all"
              />
            </div>
          </motion.div>
        )}

        {step === "review" && (
          <motion.div
            key="review"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
            className="space-y-3"
          >
            <h3 className="text-sm font-semibold text-[#111827]">
              Review Transaction
            </h3>
            <div className="rounded-xl bg-[#F7F9FC] p-4 space-y-2.5">
              <div className="flex justify-between text-sm">
                <span className="text-[#64748B]">Recipient</span>
                <span className="font-medium text-[#111827]">
                  {form.recipient}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#64748B]">Amount</span>
                <span className="font-bold text-[#111827]">
                  {form.fromCurrency === Currency.KES ? "KSh" : "$"}{" "}
                  {amount.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </span>
              </div>
              {form.fromCurrency !== form.toCurrency && (
                <div className="flex justify-between text-sm">
                  <span className="text-[#64748B]">Recipient Gets</span>
                  <span className="font-medium text-[#12B8A6]">
                    {form.toCurrency === Currency.KES ? "KSh" : "$"}{" "}
                    {convertedAmount.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-[#64748B]">Fee</span>
                <span className="font-medium text-[#111827]">
                  {form.fromCurrency === Currency.KES ? "KSh" : "$"}{" "}
                  {feeAmount.toFixed(2)}
                </span>
              </div>
              <div className="border-t border-gray-200 pt-2.5 flex justify-between text-sm">
                <span className="font-semibold text-[#111827]">Total</span>
                <span className="font-bold text-[#1769FF]">
                  {form.fromCurrency === Currency.KES ? "KSh" : "$"}{" "}
                  {total.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </span>
              </div>
            </div>
            {form.note && (
              <p className="text-xs text-[#64748B]">
                Note: {form.note}
              </p>
            )}
          </motion.div>
        )}

        {step === "confirm" && (
          <motion.div
            key="confirm"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-2 text-[#64748B]">
              <Lock className="h-4 w-4" />
              <span className="text-xs font-medium">Enter your 4-digit PIN to confirm</span>
            </div>
            <input
              type="password"
              inputMode="numeric"
              maxLength={4}
              placeholder="••••"
              value={form.pin}
              onChange={(e) =>
                setForm((f) => ({
                  ...f,
                  pin: e.target.value.replace(/\D/g, "").slice(0, 4),
                }))
              }
              className="w-full rounded-xl border border-gray-200 bg-[#F7F9FC] px-4 py-3 text-center text-2xl font-bold tracking-[0.5em] text-[#111827] placeholder:text-[#64748B]/30 focus:border-[#1769FF] focus:outline-none focus:ring-2 focus:ring-[#1769FF]/10 transition-all"
            />
            <div className="flex items-start gap-2 rounded-lg bg-amber-50 p-3">
              <AlertCircle className="h-4 w-4 flex-shrink-0 text-[#F59E0B] mt-0.5" />
              <p className="text-xs text-[#64748B]">
                Never share your PIN with anyone. MJ Wallet will never ask for your PIN via phone or email.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation buttons */}
      <div className="mt-6 flex gap-3">
        {step !== "details" && (
          <button
            onClick={() =>
              setStep(step === "confirm" ? "review" : "details")
            }
            className="flex items-center gap-1 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-medium text-[#64748B] transition-all hover:bg-gray-50 active:scale-95"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>
        )}
        <button
          disabled={!isValid || sending}
          onClick={() => {
            if (step === "details") setStep("review");
            else if (step === "review") setStep("confirm");
            else handleSend();
          }}
          className={cn(
            "flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold text-white transition-all active:scale-95",
            isValid && !sending
              ? "bg-[#1769FF] hover:bg-[#1769FF]/90"
              : "bg-gray-200 text-[#64748B] cursor-not-allowed"
          )}
        >
          {sending ? (
            <>
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              Sending...
            </>
          ) : step === "confirm" ? (
            <>
              <Send className="h-4 w-4" />
              Confirm & Send
            </>
          ) : (
            <>
              Continue
              <ChevronRight className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
