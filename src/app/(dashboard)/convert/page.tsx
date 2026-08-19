"use client";

import { motion } from "framer-motion";
import CurrencyConverter from "@/components/payments/currency-converter";

export default function ConvertPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-bold text-[#111827]">Currency Converter</h2>
        <p className="text-sm text-[#64748B]">Convert between KES and USD at real-time rates</p>
      </motion.div>
      <CurrencyConverter />
    </div>
  );
}
