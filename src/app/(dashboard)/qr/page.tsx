"use client";

import { motion } from "framer-motion";
import QRScanner from "@/components/payments/qr-scanner";

export default function QRPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-bold text-[#111827]">QR Pay</h2>
        <p className="text-sm text-[#64748B]">Scan QR codes to make instant payments</p>
      </motion.div>
      <QRScanner />
    </div>
  );
}
