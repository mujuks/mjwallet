"use client";

import { motion } from "framer-motion";
import { SavingsGoals } from "@/components/savings/savings-goals";

export default function SavingsPage() {
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-bold text-[#111827]">Savings Goals</h2>
        <p className="text-sm text-[#64748B]">Track and manage your savings targets</p>
      </motion.div>
      <SavingsGoals />
    </div>
  );
}
