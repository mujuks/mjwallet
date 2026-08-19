"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowDownLeft,
  ArrowLeftRight,
  CreditCard,
  Download,
  Upload,
  Receipt,
  TrendingDown,
  Wallet,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Transaction, TransactionType, TransactionStatus, Currency } from "@/types";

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
    label: "Conversion",
  },
  [TransactionType.PAYMENT]: {
    icon: CreditCard,
    color: "text-purple-500",
    bgColor: "bg-purple-50",
    label: "Payment",
  },
  [TransactionType.WITHDRAWAL]: {
    icon: Download,
    color: "text-orange-500",
    bgColor: "bg-orange-50",
    label: "Withdrawal",
  },
  [TransactionType.DEPOSIT]: {
    icon: Upload,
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
  { color: string; bgColor: string; label: string }
> = {
  [TransactionStatus.COMPLETED]: {
    color: "text-green-600",
    bgColor: "bg-green-50",
    label: "Completed",
  },
  [TransactionStatus.PENDING]: {
    color: "text-amber-600",
    bgColor: "bg-amber-50",
    label: "Pending",
  },
  [TransactionStatus.FAILED]: {
    color: "text-red-600",
    bgColor: "bg-red-50",
    label: "Failed",
  },
  [TransactionStatus.CANCELLED]: {
    color: "text-gray-600",
    bgColor: "bg-gray-50",
    label: "Cancelled",
  },
  [TransactionStatus.REVERSED]: {
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    label: "Reversed",
  },
};

interface TransactionItemProps {
  transaction: Transaction;
  onClick?: (transaction: Transaction) => void;
  index?: number;
}

export default function TransactionItem({
  transaction,
  onClick,
  index = 0,
}: TransactionItemProps) {
  const typeCfg = typeConfig[transaction.type] || typeConfig[TransactionType.SEND];
  const statusCfg =
    statusConfig[transaction.status] || statusConfig[TransactionStatus.COMPLETED];
  const Icon = typeCfg.icon;

  const isPositive = transaction.type === TransactionType.RECEIVE || transaction.type === TransactionType.DEPOSIT;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.04 }}
      whileHover={{ backgroundColor: "rgba(105, 117, 131, 0.04)" }}
      onClick={() => onClick?.(transaction)}
      className="flex items-center gap-4 px-4 py-3.5 cursor-pointer border-b border-gray-100 last:border-0 transition-colors rounded-lg"
    >
      <div
        className={cn(
          "flex items-center justify-center w-11 h-11 rounded-full shrink-0",
          typeCfg.bgColor
        )}
      >
        <Icon className={cn("w-5 h-5", typeCfg.color)} />
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-gray-900 truncate">
          {transaction.description}
        </p>
        <p className="text-xs text-gray-500 truncate mt-0.5">
          {transaction.counterpartyName || typeCfg.label}
        </p>
      </div>

      <div className="flex flex-col items-end shrink-0">
        <p
          className={cn(
            "text-sm font-bold tabular-nums",
            isPositive ? "text-emerald-600" : "text-gray-900"
          )}
        >
          {isPositive ? "+" : ""}
          {transaction.currency === Currency.KES ? "KSh " : "$"}
          {transaction.amount.toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </p>
        <div className="flex items-center gap-1.5 mt-0.5">
          <span className="text-[11px] text-gray-400">
            {transaction.createdAt.toLocaleDateString("en-US", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </span>
          <span
            className={cn(
              "inline-block w-1.5 h-1.5 rounded-full",
              transaction.status === TransactionStatus.COMPLETED && "bg-green-500",
              transaction.status === TransactionStatus.PENDING && "bg-amber-500",
              transaction.status === TransactionStatus.FAILED && "bg-red-500",
              transaction.status === TransactionStatus.CANCELLED && "bg-gray-400",
              transaction.status === TransactionStatus.REVERSED && "bg-blue-500"
            )}
          />
        </div>
      </div>
    </motion.div>
  );
}
