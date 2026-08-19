"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  BarChart3,
  Link,
  Settings,
} from "lucide-react";
import { Tabs, TabPanel } from "@/components/ui";
import { MerchantDashboard } from "@/components/merchant";
import { MerchantAnalytics } from "@/components/merchant";
import PaymentLinkCreator from "@/components/payments/payment-link-creator";

const merchantTabs = [
  { value: "dashboard", label: "Dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
  { value: "analytics", label: "Analytics", icon: <BarChart3 className="h-4 w-4" /> },
  { value: "links", label: "Payment Links", icon: <Link className="h-4 w-4" /> },
  { value: "settings", label: "Settings", icon: <Settings className="h-4 w-4" /> },
];

function MerchantSettings() {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white border border-gray-100 shadow-sm p-6">
        <h3 className="text-lg font-semibold text-[#111827] mb-4">Business Settings</h3>
        <div className="space-y-4 max-w-lg">
          <div>
            <label className="text-sm font-medium text-[#111827]">Business Name</label>
            <input
              type="text"
              defaultValue="MJ Electronics"
              className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1769FF]"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-[#111827]">Business Email</label>
            <input
              type="email"
              defaultValue="business@mjelectronics.co.ke"
              className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1769FF]"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-[#111827]">Settlement Cycle</label>
            <select className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1769FF]">
              <option>Daily</option>
              <option>Weekly</option>
              <option>Monthly</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-[#111827]">Notification Email</label>
            <input
              type="email"
              defaultValue="alerts@mjelectronics.co.ke"
              className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1769FF]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MerchantPage() {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <div className="rounded-2xl bg-white border border-gray-100 shadow-sm p-6">
          <Tabs tabs={merchantTabs} value={activeTab} onValueChange={setActiveTab} />
        </div>
      </motion.div>

      <TabPanel value="dashboard" activeValue={activeTab}><MerchantDashboard /></TabPanel>
      <TabPanel value="analytics" activeValue={activeTab}><MerchantAnalytics /></TabPanel>
      <TabPanel value="links" activeValue={activeTab}>
        <div className="max-w-2xl mx-auto"><PaymentLinkCreator /></div>
      </TabPanel>
      <TabPanel value="settings" activeValue={activeTab}><MerchantSettings /></TabPanel>
    </div>
  );
}
