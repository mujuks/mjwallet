"use client";

import { motion } from "framer-motion";
import PaymentLinkCreator from "@/components/payments/payment-link-creator";

export default function PaymentLinksPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-bold text-[#111827]">Payment Links</h2>
        <p className="text-sm text-[#64748B]">Create shareable payment links for customers</p>
      </motion.div>
      <PaymentLinkCreator />
    </div>
  );
}
