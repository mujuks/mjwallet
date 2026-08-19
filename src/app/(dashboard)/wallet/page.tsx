"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Download, Plus, ArrowDownToLine, Wallet, Landmark, Globe } from "lucide-react";
import { Tabs, TabPanel } from "@/components/ui";
import SendMoney from "@/components/wallet/send-money";
import ReceiveMoney from "@/components/wallet/receive-money";
import AddMoney from "@/components/wallet/add-money";
import WithdrawMoney from "@/components/wallet/withdraw-money";

const walletTabs = [
  { value: "send", label: "Send", icon: <Send className="h-4 w-4" /> },
  { value: "receive", label: "Receive", icon: <Download className="h-4 w-4" /> },
  { value: "add", label: "Add Money", icon: <Plus className="h-4 w-4" /> },
  { value: "withdraw", label: "Withdraw", icon: <ArrowDownToLine className="h-4 w-4" /> },
];

export default function WalletPage() {
  const [activeTab, setActiveTab] = useState("send");

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-bold text-[#111827]">My Wallet</h2>
        <p className="text-sm text-[#64748B]">Manage your money across currencies</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl bg-gradient-to-br from-[#1769FF]/10 to-[#1769FF]/5 border border-[#1769FF]/20 p-5"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1769FF]/20">
              <Landmark className="h-5 w-5 text-[#1769FF]" />
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#64748B]">KES WALLET</p>
              <p className="text-xs text-[#94A3B8]">Kenyan Shilling</p>
            </div>
          </div>
          <p className="text-3xl font-bold text-[#111827]">KSh 125,450.00</p>
          <p className="text-xs text-[#64748B] mt-1">Available: KSh 98,200.00 · Pending: KSh 27,250.00</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl bg-gradient-to-br from-[#12B8A6]/10 to-[#12B8A6]/5 border border-[#12B8A6]/20 p-5"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#12B8A6]/20">
              <Globe className="h-5 w-5 text-[#12B8A6]" />
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#64748B]">USD WALLET</p>
              <p className="text-xs text-[#94A3B8]">US Dollar</p>
            </div>
          </div>
          <p className="text-3xl font-bold text-[#111827]">$850.75</p>
          <p className="text-xs text-[#64748B] mt-1">Available: $850.75 · Pending: $0.00</p>
        </motion.div>
      </div>

      <div className="rounded-2xl bg-white border border-gray-100 shadow-sm p-6">
        <Tabs tabs={walletTabs} value={activeTab} onValueChange={setActiveTab} variant="pills" />
        <div className="mt-6">
          <TabPanel value="send" activeValue={activeTab}><SendMoney /></TabPanel>
          <TabPanel value="receive" activeValue={activeTab}><ReceiveMoney /></TabPanel>
          <TabPanel value="add" activeValue={activeTab}><AddMoney /></TabPanel>
          <TabPanel value="withdraw" activeValue={activeTab}><WithdrawMoney /></TabPanel>
        </div>
      </div>
    </div>
  );
}
