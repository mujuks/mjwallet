"use client";

import { motion } from "framer-motion";
import { AnalyticsDashboard } from "@/components/analytics/analytics-dashboard";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-bold text-[#111827]">Analytics</h2>
        <p className="text-sm text-[#64748B]">Insights into your financial activity</p>
      </motion.div>
      <AnalyticsDashboard />
    </div>
  );
}
