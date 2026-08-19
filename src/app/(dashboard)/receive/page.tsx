"use client";

import { motion } from "framer-motion";
import ReceiveMoney from "@/components/wallet/receive-money";

export default function ReceivePage() {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-bold text-[#111827]">Receive Money</h2>
        <p className="text-sm text-[#64748B]">Share your details to receive funds</p>
      </motion.div>
      <ReceiveMoney />
    </div>
  );
}
