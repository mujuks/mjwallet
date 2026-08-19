"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Download,
  Share2,
  Copy,
  Check,
  ArrowUpRight,
  ArrowDownLeft,
  ArrowLeftRight,
  CreditCard,
  Upload,
  Receipt,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ExternalLink,
} from "lucide-react";
import { cn, formatDateTime, formatCurrency } from "@/lib/utils";
import { Transaction, TransactionStatus, TransactionType } from "@/types";

const typeConfig: Record<
  TransactionType,
  { icon: React.ElementType; color: string; bgColor: string; label: string }
> = {
  [TransactionType.SEND]: {
    icon: ArrowUpRight,
    color: "text-red-500",
    bgColor: "bg-red-50",
    label: "Sent",
  },
  [TransactionType.RECEIVE]: {
    icon: ArrowDownLeft,
    color: "text-emerald-500",
    bgColor: "bg-emerald-50",
    label: "Received",
  },
  [TransactionType.CONVERSION]: {
    icon: ArrowLeftRight,
    color: "text-blue-500",
    bgColor: "bg-blue-50",
    label: "Currency Conversion",
  },
  [TransactionType.PAYMENT]: {
    icon: CreditCard,
    color: "text-purple-500",
    bgColor: "bg-purple-50",
    label: "Payment",
  },
  [TransactionType.WITHDRAWAL]: {
    icon: Upload,
    color: "text-orange-500",
    bgColor: "bg-orange-50",
    label: "Withdrawal",
  },
  [TransactionType.DEPOSIT]: {
    icon: ArrowDownLeft,
    color: "text-teal-500",
    bgColor: "bg-teal-50",
    label: "Deposit",
  },
  [TransactionType.FEE]: {
    icon: Receipt,
    color: "text-gray-500",
    bgColor: "bg-gray-50",
    label: "Fee",
  },
};

const statusConfig: Record<
  TransactionStatus,
  { color: string; bgColor: string; label: string; icon: React.ElementType }
> = {
  [TransactionStatus.COMPLETED]: {
    color: "text-green-600",
    bgColor: "bg-green-50 border-green-200",
    label: "Completed",
    icon: CheckCircle2,
  },
  [TransactionStatus.PENDING]: {
    color: "text-amber-600",
    bgColor: "bg-amber-50 border-amber-200",
    label: "Pending",
    icon: Clock,
  },
  [TransactionStatus.FAILED]: {
    color: "text-red-600",
    bgColor: "bg-red-50 border-red-200",
    label: "Failed",
    icon: XCircle,
  },
  [TransactionStatus.CANCELLED]: {
    color: "text-gray-600",
    bgColor: "bg-gray-50 border-gray-200",
    label: "Cancelled",
    icon: XCircle,
  },
  [TransactionStatus.REVERSED]: {
    color: "text-blue-600",
    bgColor: "bg-blue-50 border-blue-200",
    label: "Reversed",
    icon: AlertCircle,
  },
};

interface TransactionDetailProps {
  transaction: Transaction;
  isOpen: boolean;
  onClose: () => void;
}

const timelineSteps = [
  { label: "Transaction Initiated", time: "Just now" },
  { label: "Verification Complete", time: "In progress" },
  { label: "Processing", time: "Pending" },
  { label: "Completed", time: "Pending" },
];

export default function TransactionDetail({
  transaction,
  isOpen,
  onClose,
}: TransactionDetailProps) {
  const [copied, setCopied] = useState(false);

  const typeCfg = typeConfig[transaction.type] || typeConfig[TransactionType.SEND];
  const statusCfg = statusConfig[transaction.status] || statusConfig[TransactionStatus.COMPLETED];
  const StatusIcon = statusCfg.icon;
  const Icon = typeCfg.icon;

  const isPositive =
    transaction.type === TransactionType.RECEIVE || transaction.type === TransactionType.DEPOSIT;

  const completedSteps =
    transaction.status === TransactionStatus.COMPLETED
      ? 4
      : transaction.status === TransactionStatus.PENDING
        ? 1
        : transaction.status === TransactionStatus.FAILED
          ? 2
          : 0;

  const copyId = () => {
    navigator.clipboard.writeText(transaction.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white z-50 shadow-2xl overflow-y-auto"
          >
            <div className="sticky top-0 bg-white z-10 border-b border-gray-100">
              <div className="flex items-center justify-between p-4">
                <h2 className="text-lg font-bold text-gray-900">
                  Transaction Details
                </h2>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>
            </div>

            <div className="p-4 space-y-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="text-center py-6"
              >
                <div
                  className={cn(
                    "inline-flex items-center justify-center w-16 h-16 rounded-full mb-4",
                    typeCfg.bgColor
                  )}
                >
                  <Icon className={cn("w-8 h-8", typeCfg.color)} />
                </div>
                <p
                  className={cn(
                    "text-3xl font-bold tabular-nums",
                    isPositive ? "text-emerald-600" : "text-gray-900"
                  )}
                >
                  {isPositive ? "+" : ""}
                  {formatCurrency(transaction.amount, transaction.currency)}
                </p>
                <p className="text-sm text-gray-500 mt-1">{typeCfg.label}</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className={cn(
                  "flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border",
                  statusCfg.bgColor
                )}
              >
                <StatusIcon className={cn("w-5 h-5", statusCfg.color)} />
                <span className={cn("font-semibold", statusCfg.color)}>
                  {statusCfg.label}
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-gray-50 rounded-xl p-4"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Transaction ID
                  </span>
                  <button
                    onClick={copyId}
                    className="flex items-center gap-1.5 text-xs text-blue-600 hover:text-blue-700"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
                <p className="font-mono text-sm text-gray-900 font-medium">
                  {transaction.id}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="space-y-4"
              >
                <h3 className="text-sm font-semibold text-gray-900">
                  Details
                </h3>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Date & Time</span>
                    <span className="text-sm text-gray-900 font-medium">
                      {formatDateTime(transaction.createdAt)}
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Type</span>
                    <span className="text-sm text-gray-900 font-medium">
                      {typeCfg.label}
                    </span>
                  </div>

                  {transaction.counterpartyName && (
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">
                        {isPositive ? "From" : "To"}
                      </span>
                      <span className="text-sm text-gray-900 font-medium">
                        {transaction.counterpartyName}
                      </span>
                    </div>
                  )}

                  {transaction.description && (
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">Reference</span>
                      <span className="text-sm text-gray-900 font-medium text-right max-w-[60%] truncate">
                        {transaction.description}
                      </span>
                    </div>
                  )}

                  {transaction.fee !== undefined && transaction.fee > 0 && (
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">Fee</span>
                      <span className="text-sm text-gray-900 font-medium">
                        {formatCurrency(transaction.fee, transaction.currency)}
                      </span>
                    </div>
                  )}

                  {transaction.exchangeRate !== undefined && (
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">Exchange Rate</span>
                      <span className="text-sm text-gray-900 font-medium">
                        {transaction.exchangeRate}
                      </span>
                    </div>
                  )}
                </div>
              </motion.div>

              {transaction.type === TransactionType.CONVERSION && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="bg-blue-50 rounded-xl p-4"
                >
                  <h3 className="text-sm font-semibold text-blue-900 mb-3">
                    Ledger Entries
                  </h3>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-blue-700">Debit (USD)</span>
                      <span className="font-medium text-blue-900">
                        -$25.00
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-blue-700">Credit (KES)</span>
                      <span className="font-medium text-blue-900">
                        +KSh 3,256.25
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="space-y-3"
              >
                <h3 className="text-sm font-semibold text-gray-900">Timeline</h3>
                <div className="relative pl-6">
                  <div className="absolute left-[9px] top-2 bottom-2 w-0.5 bg-gray-200" />
                  {timelineSteps.map((step, i) => {
                    const isCompleted = i < completedSteps;
                    const isCurrent = i === completedSteps - 1;
                    return (
                      <div key={step.label} className="relative mb-4 last:mb-0">
                        <div
                          className={cn(
                            "absolute -left-6 top-0.5 w-[18px] h-[18px] rounded-full border-2 flex items-center justify-center bg-white",
                            isCompleted
                              ? "border-green-500"
                              : "border-gray-300"
                          )}
                        >
                          {isCompleted && (
                            <Check className="w-3 h-3 text-green-500" />
                          )}
                        </div>
                        <div>
                          <p
                            className={cn(
                              "text-sm font-medium",
                              isCompleted ? "text-gray-900" : "text-gray-400"
                            )}
                          >
                            {step.label}
                          </p>
                          <p className="text-xs text-gray-400 mt-0.5">
                            {isCompleted ? step.time : "Pending"}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex gap-3 pt-2"
              >
                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-[#0B1736] text-white rounded-xl font-semibold text-sm hover:bg-[#0B1736]/90 transition-colors">
                  <Download className="w-4 h-4" />
                  Download Receipt
                </button>
                <button className="flex items-center justify-center gap-2 px-4 py-3 border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
                  <Share2 className="w-4 h-4" />
                  Share
                </button>
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
