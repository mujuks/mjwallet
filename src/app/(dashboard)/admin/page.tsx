"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Users,
  ArrowLeftRight,
  ShieldAlert,
  DollarSign,
  TrendingUp,
  ScrollText,
} from "lucide-react";
import { Tabs, TabPanel } from "@/components/ui";
import { AdminDashboard } from "@/components/admin";
import { UserManagement } from "@/components/admin";
import { TransactionMonitor } from "@/components/admin";
import { FraudAlerts } from "@/components/admin";
import { FeeManagement } from "@/components/admin";
import { ExchangeRateManagement } from "@/components/admin";
import { AuditLog } from "@/components/admin";

const adminTabs = [
  { value: "overview", label: "Overview", icon: <TrendingUp className="h-4 w-4" /> },
  { value: "users", label: "Users", icon: <Users className="h-4 w-4" /> },
  { value: "transactions", label: "Transactions", icon: <ArrowLeftRight className="h-4 w-4" /> },
  { value: "fraud", label: "Fraud Alerts", icon: <ShieldAlert className="h-4 w-4" /> },
  { value: "fees", label: "Fees", icon: <DollarSign className="h-4 w-4" /> },
  { value: "exchange", label: "Exchange Rates", icon: <TrendingUp className="h-4 w-4" /> },
  { value: "audit", label: "Audit Log", icon: <ScrollText className="h-4 w-4" /> },
];

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <div className="rounded-2xl bg-white border border-gray-100 shadow-sm p-6">
          <Tabs tabs={adminTabs} value={activeTab} onValueChange={setActiveTab} />
        </div>
      </motion.div>

      <TabPanel value="overview" activeValue={activeTab}><AdminDashboard /></TabPanel>
      <TabPanel value="users" activeValue={activeTab}><UserManagement /></TabPanel>
      <TabPanel value="transactions" activeValue={activeTab}><TransactionMonitor /></TabPanel>
      <TabPanel value="fraud" activeValue={activeTab}><FraudAlerts /></TabPanel>
      <TabPanel value="fees" activeValue={activeTab}><FeeManagement /></TabPanel>
      <TabPanel value="exchange" activeValue={activeTab}><ExchangeRateManagement /></TabPanel>
      <TabPanel value="audit" activeValue={activeTab}><AuditLog /></TabPanel>
    </div>
  );
}
