"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowDownLeft,
  ArrowRightLeft,
  CreditCard,
  Smartphone,
  ChevronRight,
  Clock,
} from "lucide-react";
import { formatCurrency, timeAgo, cn } from "@/lib/utils";
import { Transaction, TransactionType, TransactionStatus, Currency } from "@/types";
import Link from "next/link";

const mockTransactions: Transaction[] = [
  {
    id: "1",
    walletId: "w1",
    userId: "u1",
    type: TransactionType.SEND,
    status: TransactionStatus.COMPLETED,
    amount: 5000,
    fee: 25,
    totalAmount: 5025,
    currency: Currency.KES,
    description: "Rent Payment",
    reference: "REF-001",
    counterpartyName: "John Kamau",
    createdAt: new Date(Date.now() - 1000 * 60 * 30),
    updatedAt: new Date(Date.now() - 1000 * 60 * 30),
  },
  {
    id: "2",
    walletId: "w1",
    userId: "u1",
    type: TransactionType.RECEIVE,
    status: TransactionStatus.COMPLETED,
    amount: 25000,
    fee: 0,
    totalAmount: 25000,
    currency: Currency.KES,
    description: "Freelance Payment",
    reference: "REF-002",
    counterpartyName: "Sarah Odhiambo",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
  },
  {
    id: "3",
    walletId: "w1",
    userId: "u1",
    type: TransactionType.CONVERSION,
    status: TransactionStatus.COMPLETED,
    amount: 13025,
    fee: 100,
    totalAmount: 13125,
    currency: Currency.KES,
    description: "KES to USD Conversion",
    reference: "REF-003",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 5),
  },
  {
    id: "4",
    walletId: "w1",
    userId: "u1",
    type: TransactionType.SEND,
    status: TransactionStatus.COMPLETED,
    amount: 250,
    fee: 2.5,
    totalAmount: 252.5,
    currency: Currency.USD,
    description: "Freelance Payout",
    reference: "REF-004",
    counterpartyName: "Alice Wanjiku",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
  },
  {
    id: "5",
    walletId: "w1",
    userId: "u1",
    type: TransactionType.DEPOSIT,
    status: TransactionStatus.PENDING,
    amount: 10000,
    fee: 0,
    totalAmount: 10000,
    currency: Currency.KES,
    description: "M-Pesa Deposit",
    reference: "REF-005",
    counterpartyName: "M-Pesa",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 26),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 26),
  },
];

const typeConfig: Record<
  TransactionType,
  {
    icon: typeof ArrowUpRight;
    color: string;
    bg: string;
    label: string;
  }
> = {
  [TransactionType.SEND]: {
    icon: ArrowUpRight,
    color: "text-[#DC2626]",
    bg: "bg-red-50",
    label: "Sent",
  },
  [TransactionType.RECEIVE]: {
    icon: ArrowDownLeft,
    color: "text-[#16A34A]",
    bg: "bg-green-50",
    label: "Received",
  },
  [TransactionType.CONVERSION]: {
    icon: ArrowRightLeft,
    color: "text-[#1769FF]",
    bg: "bg-blue-50",
    label: "Converted",
  },
  [TransactionType.WITHDRAWAL]: {
    icon: CreditCard,
    color: "text-[#F59E0B]",
    bg: "bg-amber-50",
    label: "Withdrawal",
  },
  [TransactionType.DEPOSIT]: {
    icon: Smartphone,
    color: "text-[#16A34A]",
    bg: "bg-green-50",
    label: "Deposit",
  },
  [TransactionType.PAYMENT]: {
    icon: CreditCard,
    color: "text-[#9333EA]",
    bg: "bg-purple-50",
    label: "Payment",
  },
  [TransactionType.FEE]: {
    icon: CreditCard,
    color: "text-[#6B7280]",
    bg: "bg-gray-50",
    label: "Fee",
  },
};

const statusConfig: Record<
  TransactionStatus,
  { label: string; className: string }
> = {
  [TransactionStatus.COMPLETED]: {
    label: "Completed",
    className: "bg-emerald-50 text-emerald-600",
  },
  [TransactionStatus.PENDING]: {
    label: "Pending",
    className: "bg-amber-50 text-amber-600",
  },
  [TransactionStatus.FAILED]: {
    label: "Failed",
    className: "bg-red-50 text-red-600",
  },
  [TransactionStatus.CANCELLED]: {
    label: "Cancelled",
    className: "bg-gray-50 text-gray-600",
  },
  [TransactionStatus.REVERSED]: {
    label: "Reversed",
    className: "bg-blue-50 text-blue-600",
  },
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

const itemVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
};

export default function RecentTransactions() {
  const transactions = mockTransactions;

  return (
    <div className="rounded-2xl bg-white p-5 sm:p-6 shadow-sm border border-gray-100">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-[#111827]">
          Recent Transactions
        </h3>
        <Link
          href="/transactions"
          className="flex items-center gap-0.5 text-xs font-medium text-[#1769FF] hover:underline"
        >
          View All <ChevronRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {transactions.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <Clock className="mb-3 h-10 w-10 text-[#64748B]/30" />
          <p className="text-sm font-medium text-[#64748B]">
            No transactions yet
          </p>
          <p className="mt-1 text-xs text-[#64748B]/60">
            Your recent transactions will appear here
          </p>
        </div>
      ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-1"
        >
          {transactions.map((tx) => {
            const type = typeConfig[tx.type];
            const status = statusConfig[tx.status];
            const Icon = type.icon;
            const isCredit =
              tx.type === TransactionType.RECEIVE ||
              tx.type === TransactionType.DEPOSIT;
            const prefix = tx.currency === Currency.KES ? "KSh" : "$";

            return (
              <motion.div
                key={tx.id}
                variants={itemVariants}
                className="group flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-gray-50"
              >
                <div
                  className={cn(
                    "flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full",
                    type.bg
                  )}
                >
                  <Icon className={cn("h-4.5 w-4.5", type.color)} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-[#111827]">
                    {tx.description}
                  </p>
                  <p className="text-xs text-[#64748B]">
                    {tx.counterpartyName || type.label} · {timeAgo(tx.createdAt)}
                  </p>
                </div>

                <div className="flex flex-col items-end gap-1">
                  <span
                    className={cn(
                      "text-sm font-semibold tabular-nums",
                      isCredit ? "text-[#16A34A]" : "text-[#111827]"
                    )}
                  >
                    {isCredit ? "+" : "-"}
                    {prefix}{" "}
                    {tx.amount.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </span>
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[10px] font-medium",
                      status.className
                    )}
                  >
                    {status.label}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      )}
    </div>
  );
}
