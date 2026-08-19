"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Copy,
  Check,
  Share2,
  MessageCircle,
  Mail,
  Smartphone,
  QrCode,
  Wallet,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Currency } from "@/types";

const walletAddresses = {
  [Currency.KES]: "MJW-KES-7829-4561-0012",
  [Currency.USD]: "MJW-USD-3456-7890-0034",
};

const phoneNumbers = {
  [Currency.KES]: "+254 712 345 678",
  [Currency.USD]: "+1 (555) 123-4567",
};

function QRCodePlaceholder({ value, size = 180 }: { value: string; size?: number }) {
  return (
    <div
      className="flex items-center justify-center rounded-xl bg-white border-2 border-dashed border-gray-200"
      style={{ width: size, height: size }}
    >
      <div className="text-center">
        <QrCode className="mx-auto h-16 w-16 text-[#0B1736]" />
        <p className="mt-2 text-[10px] text-[#64748B] max-w-[140px] break-all">
          {value}
        </p>
      </div>
    </div>
  );
}

export default function ReceiveMoney() {
  const [selectedCurrency, setSelectedCurrency] = useState<Currency>(Currency.KES);
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  const address = walletAddresses[selectedCurrency];
  const phone = phoneNumbers[selectedCurrency];

  const handleCopy = () => {
    navigator.clipboard.writeText(address).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareOptions = [
    {
      label: "WhatsApp",
      icon: MessageCircle,
      color: "bg-green-500",
      action: () =>
        window.open(
          `https://wa.me/?text=${encodeURIComponent(
            `Pay me via MJ Wallet:\nCurrency: ${selectedCurrency}\nAddress: ${address}\nPhone: ${phone}`
          )}`,
          "_blank"
        ),
    },
    {
      label: "SMS",
      icon: Smartphone,
      color: "bg-[#1769FF]",
      action: () =>
        window.open(
          `sms:?body=${encodeURIComponent(
            `Pay me via MJ Wallet:\nCurrency: ${selectedCurrency}\nAddress: ${address}`
          )}`,
          "_blank"
        ),
    },
    {
      label: "Email",
      icon: Mail,
      color: "bg-[#0B1736]",
      action: () =>
        window.open(
          `mailto:?subject=${encodeURIComponent(
            "My MJ Wallet Payment Details"
          )}&body=${encodeURIComponent(
            `Currency: ${selectedCurrency}\nAddress: ${address}\nPhone: ${phone}`
          )}`,
          "_blank"
        ),
    },
    {
      label: "Share",
      icon: Share2,
      color: "bg-[#12B8A6]",
      action: () => {
        if (navigator.share) {
          navigator.share({
            title: "MJ Wallet Payment Details",
            text: `Currency: ${selectedCurrency}\nAddress: ${address}\nPhone: ${phone}`,
          });
        }
      },
    },
  ];

  return (
    <div className="space-y-4">
      {/* Currency selector */}
      <div className="flex gap-2">
        {[Currency.KES, Currency.USD].map((c) => (
          <button
            key={c}
            onClick={() => setSelectedCurrency(c)}
            className={cn(
              "flex-1 rounded-xl border-2 py-2.5 text-sm font-medium transition-all",
              selectedCurrency === c
                ? "border-[#1769FF] bg-[#1769FF]/5 text-[#1769FF]"
                : "border-gray-100 text-[#64748B] hover:border-gray-200"
            )}
          >
            {c === Currency.KES ? "🇰🇪 KES" : "🇺🇸 USD"}
          </button>
        ))}
      </div>

      {/* QR Code */}
      <motion.div
        key={selectedCurrency}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col items-center rounded-2xl bg-white p-6 shadow-sm border border-gray-100"
      >
        <div className="mb-3 flex items-center gap-2 text-[#0B1736]">
          <Wallet className="h-4 w-4" />
          <span className="text-xs font-semibold tracking-wider">
            MJ WALLET
          </span>
        </div>

        <QRCodePlaceholder
          value={`MJW-PAY:${selectedCurrency}:${address}`}
          size={180}
        />

        <p className="mt-3 text-xs text-[#64748B]">
          Scan to send {selectedCurrency} to this wallet
        </p>
      </motion.div>

      {/* Wallet Address */}
      <div className="rounded-2xl bg-white p-5 shadow-sm border border-gray-100">
        <label className="mb-2 block text-xs font-medium text-[#64748B]">
          Wallet Address
        </label>
        <div className="flex items-center gap-2">
          <div className="flex-1 rounded-xl bg-[#F7F9FC] px-4 py-3">
            <p className="font-mono text-sm font-medium text-[#111827] break-all">
              {address}
            </p>
          </div>
          <button
            onClick={handleCopy}
            className={cn(
              "flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl transition-all active:scale-95",
              copied
                ? "bg-[#16A34A]/10 text-[#16A34A]"
                : "bg-[#1769FF]/10 text-[#1769FF] hover:bg-[#1769FF]/20"
            )}
          >
            {copied ? (
              <Check className="h-4.5 w-4.5" />
            ) : (
              <Copy className="h-4.5 w-4.5" />
            )}
          </button>
        </div>

        <div className="mt-3">
          <label className="mb-1.5 block text-xs font-medium text-[#64748B]">
            {selectedCurrency === Currency.KES ? "M-Pesa Number" : "Account Number"}
          </label>
          <p className="text-sm font-semibold text-[#111827]">{phone}</p>
        </div>
      </div>

      {/* Share Options */}
      <div className="rounded-2xl bg-white p-5 shadow-sm border border-gray-100">
        <p className="mb-3 text-xs font-medium text-[#64748B]">
          Share Payment Details
        </p>
        <div className="grid grid-cols-4 gap-3">
          {shareOptions.map((opt) => {
            const Icon = opt.icon;
            return (
              <button
                key={opt.label}
                onClick={opt.action}
                className="flex flex-col items-center gap-1.5 rounded-xl p-3 transition-all hover:bg-gray-50 active:scale-95"
              >
                <div
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-full text-white",
                    opt.color
                  )}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <span className="text-[10px] font-medium text-[#64748B]">
                  {opt.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
