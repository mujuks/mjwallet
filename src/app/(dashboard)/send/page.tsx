"use client";

import { motion } from "framer-motion";
import SendMoney from "@/components/wallet/send-money";

export default function SendPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-bold text-[#111827]">Send Money</h2>
        <p className="text-sm text-[#64748B]">Transfer funds to anyone, anywhere</p>
      </motion.div>
      <SendMoney />
    </div>
  );
}
