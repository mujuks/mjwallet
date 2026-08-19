"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  Bell,
  Globe,
  Smartphone,
  Shield,
  Trash2,
  Camera,
  Mail,
  Phone,
  Link as LinkIcon,
  Check,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent, Button, Input, Switch, Separator } from "@/components/ui";

export default function SettingsPage() {
  const [notifications, setNotifications] = useState({
    transactions: true,
    security: true,
    promotions: false,
    email: true,
    sms: true,
    push: true,
  });

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-bold text-[#111827]">Settings</h2>
        <p className="text-sm text-[#64748B]">Manage your account preferences</p>
      </motion.div>

      {/* Profile */}
      <Card className="p-6">
        <CardHeader className="p-0 mb-4">
          <CardTitle className="flex items-center gap-2 text-base">
            <User className="h-4 w-4 text-[#1769FF]" /> Profile
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="flex items-center gap-4 mb-6">
            <div className="relative">
              <div className="h-20 w-20 rounded-full bg-gradient-to-br from-[#1769FF] to-[#0B1736] flex items-center justify-center text-white text-2xl font-bold">
                MO
              </div>
              <button className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-white border border-gray-200 shadow-sm hover:bg-gray-50 transition-colors">
                <Camera className="h-3.5 w-3.5 text-[#64748B]" />
              </button>
            </div>
            <div>
              <p className="font-semibold text-[#111827]">Maxwell Ochieng</p>
              <p className="text-sm text-[#64748B]">maxwell@email.com</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="First Name" defaultValue="Maxwell" />
            <Input label="Last Name" defaultValue="Ochieng" />
            <Input label="Email" defaultValue="maxwell@email.com" leftIcon={<Mail className="h-4 w-4" />} type="email" />
            <Input label="Phone" defaultValue="+254 712 345 678" leftIcon={<Phone className="h-4 w-4" />} type="tel" />
          </div>
          <Button className="mt-4">Save Changes</Button>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card className="p-6">
        <CardHeader className="p-0 mb-4">
          <CardTitle className="flex items-center gap-2 text-base">
            <Bell className="h-4 w-4 text-[#F59E0B]" /> Notification Preferences
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0 space-y-4">
          {[
            { key: "transactions" as const, label: "Transaction alerts", desc: "Get notified for every transaction" },
            { key: "security" as const, label: "Security alerts", desc: "Login attempts and suspicious activity" },
            { key: "promotions" as const, label: "Promotions", desc: "Deals and offers from MJ Wallet" },
          ].map((item) => (
            <div key={item.key} className="flex items-center justify-between rounded-xl bg-[#F7F9FC] p-4">
              <div>
                <p className="text-sm font-medium text-[#111827]">{item.label}</p>
                <p className="text-xs text-[#64748B]">{item.desc}</p>
              </div>
              <Switch
                checked={notifications[item.key]}
                onCheckedChange={(checked) =>
                  setNotifications((prev) => ({ ...prev, [item.key]: checked }))
                }
              />
            </div>
          ))}
          <Separator className="my-4" />
          <p className="text-sm font-medium text-[#111827] mb-3">Delivery Channels</p>
          {[
            { key: "email" as const, label: "Email" },
            { key: "sms" as const, label: "SMS" },
            { key: "push" as const, label: "Push Notifications" },
          ].map((item) => (
            <div key={item.key} className="flex items-center justify-between rounded-xl bg-[#F7F9FC] p-4">
              <p className="text-sm font-medium text-[#111827]">{item.label}</p>
              <Switch
                checked={notifications[item.key]}
                onCheckedChange={(checked) =>
                  setNotifications((prev) => ({ ...prev, [item.key]: checked }))
                }
              />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Language & Currency */}
      <Card className="p-6">
        <CardHeader className="p-0 mb-4">
          <CardTitle className="flex items-center gap-2 text-base">
            <Globe className="h-4 w-4 text-[#12B8A6]" /> Language & Currency
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-[#111827]">Language</label>
              <select className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1769FF]">
                <option>English</option>
                <option>Swahili</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-[#111827]">Default Currency</label>
              <select className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1769FF]">
                <option>KES - Kenyan Shilling</option>
                <option>USD - US Dollar</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-[#111827]">Timezone</label>
              <select className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1769FF]">
                <option>EAT (UTC+3)</option>
                <option>UTC</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-[#111827]">Date Format</label>
              <select className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1769FF]">
                <option>DD/MM/YYYY</option>
                <option>MM/DD/YYYY</option>
                <option>YYYY-MM-DD</option>
              </select>
            </div>
          </div>
          <Button className="mt-4">Save Preferences</Button>
        </CardContent>
      </Card>

      {/* Connected Accounts */}
      <Card className="p-6">
        <CardHeader className="p-0 mb-4">
          <CardTitle className="flex items-center gap-2 text-base">
            <LinkIcon className="h-4 w-4 text-[#8B5CF6]" /> Connected Accounts
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0 space-y-3">
          {[
            { name: "M-Pesa", number: "+254 712 ***678", connected: true },
            { name: "KCB Bank", number: "****4523", connected: true },
            { name: "Google", number: "maxwell@gmail.com", connected: false },
          ].map((account) => (
            <div key={account.name} className="flex items-center justify-between rounded-xl bg-[#F7F9FC] p-4">
              <div>
                <p className="text-sm font-medium text-[#111827]">{account.name}</p>
                <p className="text-xs text-[#64748B]">{account.number}</p>
              </div>
              {account.connected ? (
                <span className="flex items-center gap-1 text-xs font-medium text-[#16A34A]">
                  <Check className="h-3.5 w-3.5" /> Connected
                </span>
              ) : (
                <Button variant="outline" size="sm">Connect</Button>
              )}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Danger Zone */}
      <Card className="p-6 border-red-200">
        <CardHeader className="p-0 mb-4">
          <CardTitle className="flex items-center gap-2 text-base text-[#DC2626]">
            <Shield className="h-4 w-4" /> Account Deletion
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <p className="text-sm text-[#64748B] mb-4">
            Permanently delete your account and all associated data. This action cannot be undone.
          </p>
          <Button variant="danger" size="sm">
            <Trash2 className="h-3.5 w-3.5" /> Delete Account
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
