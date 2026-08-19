"use client"

import { useState, useMemo } from "react"
import { motion } from "framer-motion"
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  ArrowUpRight,
  Clock,
  CreditCard,
  Link2,
  QrCode,
  Wallet,
  ShoppingBag,
  Calendar,
  BarChart3,
  ChevronRight,
  Store,
  Banknote,
} from "lucide-react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn, formatCurrency, timeAgo } from "@/lib/utils"
import { Currency } from "@/types"

const DAILY_CHART_DATA = [
  { label: "Mon", kes: 65000, usd: 480 },
  { label: "Tue", kes: 72000, usd: 520 },
  { label: "Wed", kes: 58000, usd: 410 },
  { label: "Thu", kes: 83000, usd: 630 },
  { label: "Fri", kes: 91000, usd: 700 },
  { label: "Sat", kes: 85400, usd: 640 },
  { label: "Sun", kes: 45000, usd: 320 },
]

const WEEKLY_CHART_DATA = [
  { label: "W1", kes: 520000, usd: 3800 },
  { label: "W2", kes: 610000, usd: 4500 },
  { label: "W3", kes: 480000, usd: 3600 },
  { label: "W4", kes: 720000, usd: 5400 },
]

const MONTHLY_CHART_DATA = [
  { label: "Jan", kes: 2100000, usd: 15800 },
  { label: "Feb", kes: 2400000, usd: 18200 },
  { label: "Mar", kes: 1980000, usd: 14900 },
  { label: "Apr", kes: 2650000, usd: 20100 },
  { label: "May", kes: 2890000, usd: 21800 },
  { label: "Jun", kes: 2450000, usd: 18600 },
]

const RECENT_PAYMENTS = [
  { id: "P001", customer: "James Mwangi", amount: 4500, currency: Currency.KES, method: "M-Pesa", time: new Date(Date.now() - 300000), status: "completed" },
  { id: "P002", customer: "Sarah Ochieng", amount: 120, currency: Currency.USD, method: "Card", time: new Date(Date.now() - 900000), status: "completed" },
  { id: "P003", customer: "Michael Kamau", amount: 2800, currency: Currency.KES, method: "M-Pesa", time: new Date(Date.now() - 1800000), status: "completed" },
  { id: "P004", customer: "Grace Wanjiku", amount: 85, currency: Currency.USD, method: "Wallet", time: new Date(Date.now() - 3600000), status: "completed" },
  { id: "P005", customer: "David Omondi", amount: 6200, currency: Currency.KES, method: "M-Pesa", time: new Date(Date.now() - 7200000), status: "pending" },
  { id: "P006", customer: "Faith Njeri", amount: 250, currency: Currency.USD, method: "Card", time: new Date(Date.now() - 10800000), status: "completed" },
]

const PENDING_SETTLEMENTS = [
  { id: "ST001", amount: 342000, currency: Currency.KES, transactions: 45, expectedDate: new Date(Date.now() + 86400000) },
  { id: "ST002", amount: 2580, currency: Currency.USD, transactions: 18, expectedDate: new Date(Date.now() + 86400000) },
]

const TRANSACTION_BY_METHOD = [
  { name: "M-Pesa", value: 68, color: "#12B8A6" },
  { name: "Card", value: 22, color: "#1769FF" },
  { name: "Wallet", value: 10, color: "#F59E0B" },
]

const PIE_COLORS = ["#12B8A6", "#1769FF", "#F59E0B"]

export function MerchantDashboard() {
  const [timeframe, setTimeframe] = useState<"daily" | "weekly" | "monthly">("daily")
  const chartData = timeframe === "daily" ? DAILY_CHART_DATA : timeframe === "weekly" ? WEEKLY_CHART_DATA : MONTHLY_CHART_DATA

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Merchant Dashboard</h1>
          <p className="text-sm text-text-muted">Welcome back, Sarah&apos;s Shop</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Link2 className="h-4 w-4" /> Payment Link
          </Button>
          <Button size="sm">
            <QrCode className="h-4 w-4" /> Generate QR
          </Button>
        </div>
      </div>

      {/* Today's Sales */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card variant="gradient" className="p-6">
            <div className="flex items-center gap-2 mb-2">
              <div className="rounded-lg bg-white/20 p-2">
                <Banknote className="h-4 w-4 text-white" />
              </div>
              <span className="text-sm font-medium text-white/80">Today&apos;s KES Sales</span>
            </div>
            <p className="text-3xl font-bold text-white">KSh 85,400</p>
            <div className="flex items-center gap-1 mt-2">
              <TrendingUp className="h-3.5 w-3.5 text-teal" />
              <span className="text-xs text-white/70">+12.3% from yesterday</span>
            </div>
            <div className="mt-4 flex items-center gap-4 text-xs text-white/60">
              <span>48 transactions</span>
              <span>Avg: KSh 1,779</span>
            </div>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card variant="gradient" className="p-6 bg-gradient-to-br from-teal-600 to-teal-500">
            <div className="flex items-center gap-2 mb-2">
              <div className="rounded-lg bg-white/20 p-2">
                <DollarSign className="h-4 w-4 text-white" />
              </div>
              <span className="text-sm font-medium text-white/80">Today&apos;s USD Sales</span>
            </div>
            <p className="text-3xl font-bold text-white">$640</p>
            <div className="flex items-center gap-1 mt-2">
              <TrendingUp className="h-3.5 w-3.5 text-white" />
              <span className="text-xs text-white/70">+8.7% from yesterday</span>
            </div>
            <div className="mt-4 flex items-center gap-4 text-xs text-white/60">
              <span>12 transactions</span>
              <span>Avg: $53.33</span>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Revenue Chart */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">Revenue Overview</CardTitle>
            <div className="flex items-center gap-1 rounded-xl bg-bg p-1">
              {(["daily", "weekly", "monthly"] as const).map((tf) => (
                <button
                  key={tf}
                  onClick={() => setTimeframe(tf)}
                  className={cn(
                    "rounded-lg px-3 py-1.5 text-xs font-medium transition-all",
                    timeframe === tf
                      ? "bg-navy text-white"
                      : "text-text-muted hover:bg-gray-100"
                  )}
                >
                  {tf.charAt(0).toUpperCase() + tf.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} barGap={2}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="label" tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} />
                <YAxis yAxisId="kes" tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `${(v / 1000).toFixed(0)}K`} />
                <YAxis yAxisId="usd" orientation="right" tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `$${v}`} />
                <Tooltip
                  contentStyle={{ backgroundColor: "white", border: "1px solid #E2E8F0", borderRadius: "12px" }}
                  formatter={((value: any, name: any) => [
                    name === "kes" ? formatCurrency(Number(value), Currency.KES) : formatCurrency(Number(value), Currency.USD),
                    name === "kes" ? "KES Revenue" : "USD Revenue",
                  ]) as any}
                />
                <Bar yAxisId="kes" dataKey="kes" fill="#1769FF" radius={[4, 4, 0, 0]} name="kes" />
                <Bar yAxisId="usd" dataKey="usd" fill="#12B8A6" radius={[4, 4, 0, 0]} name="usd" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Recent Payments, Settlements, Payment Methods */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Recent Payments */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Recent Payments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {RECENT_PAYMENTS.map((payment) => (
                <div key={payment.id} className="flex items-center justify-between rounded-xl p-3 hover:bg-bg transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-electric/10 text-xs font-bold text-electric">
                      {payment.customer.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-text-primary">{payment.customer}</p>
                      <p className="text-xs text-text-muted">{payment.method} · {timeAgo(payment.time)}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={cn("text-sm font-bold", payment.currency === Currency.KES ? "text-electric" : "text-success")}>
                      {formatCurrency(payment.amount, payment.currency)}
                    </p>
                    <Badge variant={payment.status === "completed" ? "success" : "pending"} size="sm">
                      {payment.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Settlements & Methods */}
        <div className="space-y-6">
          {/* Pending Settlements */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Pending Settlements</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {PENDING_SETTLEMENTS.map((s) => (
                <div key={s.id} className="rounded-xl border border-gray-100 p-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold text-text-primary">
                        {formatCurrency(s.amount, s.currency)}
                      </p>
                      <p className="text-xs text-text-muted">{s.transactions} transactions</p>
                    </div>
                    <Badge variant="pending" size="sm">
                      <Clock className="h-3 w-3" /> Pending
                    </Badge>
                  </div>
                  <p className="mt-1 text-xs text-text-muted">
                    Expected: {new Date(s.expectedDate).toLocaleDateString("en-KE")}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Payment Methods */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Payment Methods</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={TRANSACTION_BY_METHOD}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={65}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {TRANSACTION_BY_METHOD.map((entry, i) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ backgroundColor: "white", border: "1px solid #E2E8F0", borderRadius: "12px" }}
                      formatter={((value: any) => [`${value}%`, "Share"]) as any}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                {TRANSACTION_BY_METHOD.map((m) => (
                  <div key={m.name} className="flex items-center gap-1.5 text-xs">
                    <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: m.color }} />
                    <span className="text-text-muted">{m.name}</span>
                    <span className="font-semibold">{m.value}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
