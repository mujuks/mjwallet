"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Link2,
  QrCode,
  Copy,
  Check,
  Share2,
  MessageCircle,
  Mail,
  Smartphone,
  Calendar,
  Users,
  Eye,
  MousePointerClick,
  X,
  ExternalLink,
} from "lucide-react";
import { cn, generateTransactionId } from "@/lib/utils";
import { Currency } from "@/types";

interface PaymentLinkData {
  amount: number;
  currency: Currency;
  description: string;
  recipientName: string;
  isMultiUse: boolean;
  expiryDate: string;
}

interface GeneratedLink {
  id: string;
  url: string;
  amount: number;
  currency: Currency;
  description: string;
  views: number;
  uses: number;
  createdAt: string;
}

const MOCK_LINKS: GeneratedLink[] = [
  {
    id: "PL-847291",
    url: "https://pay.mjwallet.com/link/847291",
    amount: 2500,
    currency: Currency.KES,
    description: "Consulting fee payment",
    views: 45,
    uses: 3,
    createdAt: "17 Aug 2026",
  },
  {
    id: "PL-847290",
    url: "https://pay.mjwallet.com/link/847290",
    amount: 50,
    currency: Currency.USD,
    description: "Design assets",
    views: 12,
    uses: 1,
    createdAt: "15 Aug 2026",
  },
];

export default function PaymentLinkCreator() {
  const [form, setForm] = useState<PaymentLinkData>({
    amount: 0,
    currency: Currency.KES,
    description: "",
    recipientName: "",
    isMultiUse: false,
    expiryDate: "",
  });
  const [generatedLink, setGeneratedLink] = useState<GeneratedLink | null>(
    null
  );
  const [copied, setCopied] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  const generateLink = () => {
    const id = generateTransactionId().replace("TXN-MJ-", "PL-");
    const link: GeneratedLink = {
      id,
      url: `https://pay.mjwallet.com/link/${id.split("-").pop()}`,
      amount: form.amount,
      currency: form.currency,
      description: form.description,
      views: 0,
      uses: 0,
      createdAt: new Date().toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
    };
    setGeneratedLink(link);
  };

  const copyLink = () => {
    if (generatedLink) {
      navigator.clipboard.writeText(generatedLink.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const shareOptions = [
    {
      icon: MessageCircle,
      label: "WhatsApp",
      color: "text-green-600 bg-green-50 hover:bg-green-100",
    },
    {
      icon: Smartphone,
      label: "SMS",
      color: "text-blue-600 bg-blue-50 hover:bg-blue-100",
    },
    {
      icon: Mail,
      label: "Email",
      color: "text-purple-600 bg-purple-50 hover:bg-purple-100",
    },
    {
      icon: Copy,
      label: "Copy",
      color: "text-gray-600 bg-gray-50 hover:bg-gray-100",
      action: copyLink,
    },
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <h2 className="text-xl font-bold text-gray-900">
          Create Payment Link
        </h2>
        <button
          onClick={() => setShowHistory(!showHistory)}
          className="text-xs font-medium text-[#1769FF] hover:text-[#1769FF]/80 transition-colors"
        >
          {showHistory ? "Create New" : "View History"}
        </button>
      </motion.div>

      {showHistory ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-3"
        >
          {MOCK_LINKS.map((link, i) => (
            <motion.div
              key={link.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white rounded-xl border border-gray-100 p-4 space-y-3"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    {link.description}
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {link.id} · {link.createdAt}
                  </p>
                </div>
                <span className="text-sm font-bold text-gray-900">
                  {link.currency === "KES" ? "KSh " : "$"}
                  {link.amount.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center gap-4 text-xs text-gray-500">
                <span className="flex items-center gap-1">
                  <Eye className="w-3.5 h-3.5" /> {link.views} views
                </span>
                <span className="flex items-center gap-1">
                  <MousePointerClick className="w-3.5 h-3.5" /> {link.uses} uses
                </span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(link.url);
                  }}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-medium text-[#1769FF] bg-[#1769FF]/5 rounded-lg hover:bg-[#1769FF]/10 transition-colors"
                >
                  <Copy className="w-3.5 h-3.5" />
                  Copy Link
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      ) : !generatedLink ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-5"
        >
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-2">
              Amount
            </label>
            <div className="flex items-center gap-3">
              <div className="relative">
                <select
                  value={form.currency}
                  onChange={(e) =>
                    setForm({ ...form, currency: e.target.value as Currency })
                  }
                  className="appearance-none pl-4 pr-8 py-3 text-sm font-bold bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1769FF]/20 focus:border-[#1769FF] cursor-pointer"
                >
                  <option value="KES">KES</option>
                  <option value="USD">USD</option>
                </select>
              </div>
              <input
                type="number"
                value={form.amount || ""}
                onChange={(e) =>
                  setForm({ ...form, amount: parseFloat(e.target.value) || 0 })
                }
                placeholder="0.00"
                className="flex-1 text-right text-xl font-bold text-gray-900 bg-transparent border-none focus:outline-none placeholder:text-gray-300"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-2">
              Description / Note
            </label>
            <input
              type="text"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              placeholder="What is this payment for?"
              className="w-full px-4 py-3 text-sm text-gray-900 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1769FF]/20 focus:border-[#1769FF] placeholder:text-gray-400"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-2">
              Recipient Name (Optional)
            </label>
            <input
              type="text"
              value={form.recipientName}
              onChange={(e) =>
                setForm({ ...form, recipientName: e.target.value })
              }
              placeholder="Who is paying?"
              className="w-full px-4 py-3 text-sm text-gray-900 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1769FF]/20 focus:border-[#1769FF] placeholder:text-gray-400"
            />
          </div>

          <div className="flex items-center justify-between bg-gray-50 rounded-xl p-4">
            <div>
              <p className="text-sm font-semibold text-gray-900">
                Multi-use Link
              </p>
              <p className="text-xs text-gray-500 mt-0.5">
                Allow multiple payments via this link
              </p>
            </div>
            <button
              onClick={() =>
                setForm({ ...form, isMultiUse: !form.isMultiUse })
              }
              className={cn(
                "relative w-12 h-7 rounded-full transition-colors",
                form.isMultiUse ? "bg-[#12B8A6]" : "bg-gray-300"
              )}
            >
              <motion.div
                animate={{ x: form.isMultiUse ? 22 : 2 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className="absolute top-1 w-5 h-5 bg-white rounded-full shadow"
              />
            </button>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-2">
              Expiry Date (Optional)
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="date"
                value={form.expiryDate}
                onChange={(e) =>
                  setForm({ ...form, expiryDate: e.target.value })
                }
                className="w-full pl-10 pr-4 py-3 text-sm text-gray-900 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1769FF]/20 focus:border-[#1769FF]"
              />
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={generateLink}
            disabled={!form.amount || form.amount <= 0}
            className="w-full py-4 bg-[#12B8A6] text-white font-bold text-base rounded-xl hover:bg-[#12B8A6]/90 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-lg shadow-[#12B8A6]/20"
          >
            Generate Payment Link
          </motion.button>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-4"
        >
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 text-center space-y-4">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-green-100 rounded-full">
              <Check className="w-7 h-7 text-green-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-900">
              Link Generated!
            </h3>

            <div className="bg-gray-50 rounded-xl p-3 flex items-center gap-2">
              <Link2 className="w-4 h-4 text-gray-400 shrink-0" />
              <p className="text-sm text-gray-700 truncate flex-1 font-mono">
                {generatedLink.url}
              </p>
              <button
                onClick={copyLink}
                className="p-1.5 hover:bg-gray-200 rounded-lg transition-colors shrink-0"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-green-600" />
                ) : (
                  <Copy className="w-4 h-4 text-gray-500" />
                )}
              </button>
            </div>

            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-xs text-gray-500 mb-2">QR Preview</p>
              <div className="inline-block bg-white p-4 rounded-xl border border-gray-100">
                <div className="w-32 h-32 bg-gray-100 rounded-lg flex items-center justify-center">
                  <QrCode className="w-16 h-16 text-gray-400" />
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                {generatedLink.currency === "KES" ? "KSh " : "$"}
                {generatedLink.amount.toLocaleString()} ·{" "}
                {generatedLink.description}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-3">
            <p className="text-sm font-semibold text-gray-900">Share Link</p>
            <div className="grid grid-cols-4 gap-2">
              {shareOptions.map((opt) => (
                <button
                  key={opt.label}
                  onClick={opt.action}
                  className={cn(
                    "flex flex-col items-center gap-1.5 p-3 rounded-xl transition-colors",
                    opt.color
                  )}
                >
                  <opt.icon className="w-5 h-5" />
                  <span className="text-[10px] font-medium">{opt.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex gap-4">
            <div className="flex-1 text-center">
              <p className="text-2xl font-bold text-gray-900">
                {generatedLink.views}
              </p>
              <p className="text-xs text-gray-500 mt-0.5">Views</p>
            </div>
            <div className="w-px bg-gray-100" />
            <div className="flex-1 text-center">
              <p className="text-2xl font-bold text-gray-900">
                {generatedLink.uses}
              </p>
              <p className="text-xs text-gray-500 mt-0.5">Uses</p>
            </div>
          </div>

          <button
            onClick={() => setGeneratedLink(null)}
            className="w-full py-3 border border-gray-200 text-sm font-semibold text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
          >
            Create Another Link
          </button>
        </motion.div>
      )}
    </div>
  );
}
