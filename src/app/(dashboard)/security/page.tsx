"use client";

import { motion } from "framer-motion";
import { SecurityCenter } from "@/components/security/security-center";

export default function SecurityPage() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-bold text-[#111827]">Security Center</h2>
        <p className="text-sm text-[#64748B]">Protect your account and manage security settings</p>
      </motion.div>
      <SecurityCenter />
    </div>
  );
}
