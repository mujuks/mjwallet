"use client";

import { motion } from "framer-motion";
import TransactionList from "@/components/transactions/transaction-list";

export default function TransactionsPage() {
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-bold text-[#111827]">Transaction History</h2>
        <p className="text-sm text-[#64748B]">View and filter all your transactions</p>
      </motion.div>
      <TransactionList />
    </div>
  );
}
