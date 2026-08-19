"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Users,
  ArrowLeftRight,
  DollarSign,
  TrendingUp,
  Shield,
  Activity,
  AlertTriangle,
  Clock,
  CreditCard,
  Banknote,
  Globe,
  Server,
  Database,
  Wifi,
  Zap,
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
} from "recharts"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { formatCurrency, cn, timeAgo } from "@/lib/utils"
import { Currency } from "@/types"

const STATS = [
  {
    label: "Total Users",
    value: "24,891",
    change: "+12.5%",
    positive: true,
    icon: Users,
    color: "bg-electric/10 text-electric",
  },
  {
    label: "Total Transactions",
    value: "189,432",
    change: "+8.3%",
    positive: true,
    icon: ArrowLeftRight,
    color: "bg-teal/10 text-teal",
  },
  {
    label: "Total Volume",
    value: "KSh 458.2M",
    subvalue: "$3.52M",
    change: "+15.7%",
    positive: true,
    icon: DollarSign,
    color: "bg-success/10 text-success",
  },
  {
    label: "Revenue",
    value: "KSh 12.4M",
    change: "+22.1%",
    positive: true,
    icon: TrendingUp,
    color: "bg-warning/10 text-amber-700",
  },
]

const VOLUME_DATA = [
  { month: "Jan", kes: 42000000, usd: 320000 },
  { month: "Feb", kes: 38000000, usd: 290000 },
  { month: "Mar", kes: 55000000, usd: 420000 },
  { month: "Apr", kes: 47000000, usd: 360000 },
  { month: "May", kes: 62000000, usd: 480000 },
  { month: "Jun", ks: 58000000, usd: 445000 },
  { month: "Jul", kes: 71000000, usd: 540000 },
  { month: "Aug", kes: 68000000, usd: 520000 },
]

const USER_GROWTH_DATA = [
  { month: "Jan", users: 18200 },
  { month: "Feb", users: 19400 },
  { month: "Mar", users: 20100 },
  { month: "Apr", users: 21500 },
  { month: "May", users: 22800 },
  { month: "Jun", users: 23600 },
  { month: "Jul", users: 24200 },
  { month: "Aug", users: 24891 },
]

const RECENT_ACTIVITY = [
  {
    id: "1",
    user: "James Mwangi",
    action: "Completed KES transfer",
    amount: "KSh 45,000",
    time: new Date(Date.now() - 300000),
    type: "transfer",
  },
  {
    id: "2",
    user: "Sarah Ochieng",
    action: "USD to KES conversion",
    amount: "$250 → KSh 32,500",
    time: new Date(Date.now() - 900000),
    type: "conversion",
  },
  {
    id: "3",
    user: "Michael Kamau",
    action: "New merchant registration",
    amount: "",
    time: new Date(Date.now() - 1800000),
    type: "registration",
  },
  {
    id: "4",
    user: "Grace Wanjiku",
    action: "Bill payment processed",
    amount: "KSh 8,500",
    time: new Date(Date.now() - 3600000),
    type: "payment",
  },
  {
    id: "5",
    user: "David Omondi",
    action: "Account verification completed",
    amount: "",
    time: new Date(Date.now() - 7200000),
    type: "verification",
  },
  {
    id: "6",
    user: "Faith Njeri",
    action: "Large USD deposit",
    amount: "$1,200",
    time: new Date(Date.now() - 10800000),
    type: "deposit",
  },
]

const FRAUD_ALERTS_SUMMARY = {
  critical: 2,
  high: 5,
  medium: 12,
  low: 8,
  total: 27,
  resolvedToday: 15,
}

const SYSTEM_HEALTH = [
  { name: "API Gateway", status: "healthy", latency: "42ms", uptime: "99.99%", icon: Globe },
  { name: "Payment Processing", status: "healthy", latency: "128ms", uptime: "99.97%", icon: CreditCard },
  { name: "Database Cluster", status: "healthy", latency: "15ms", uptime: "100%", icon: Database },
  { name: "M-Pesa Integration", status: "degraded", latency: "340ms", uptime: "99.85%", icon: Banknote },
  { name: "Auth Service", status: "healthy", latency: "28ms", uptime: "100%", icon: Shield },
  { name: "Notification Service", status: "healthy", latency: "95ms", uptime: "99.98%", icon: Zap },
]

const CURRENCY_VOLUMES = [
  { currency: Currency.KES, totalVolume: 458200000, transactions: 167320, avgTransaction: 2738 },
  { currency: Currency.USD, totalVolume: 3520000, transactions: 22112, avgTransaction: 159 },
]

const staggerChildren = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

export function AdminDashboard() {
  const [timeframe, setTimeframe] = useState<"daily" | "weekly" | "monthly">("monthly")

  return (
    <motion.div
      className="space-y-6"
      variants={staggerChildren}
      initial="hidden"
      animate="show"
    >
      {/* Header */}
      <motion.div variants={fadeUp} className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Admin Dashboard</h1>
          <p className="text-sm text-text-muted">Platform overview and key metrics</p>
        </div>
        <div className="flex items-center gap-2">
          {(["daily", "weekly", "monthly"] as const).map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={cn(
                "rounded-lg px-4 py-2 text-sm font-medium transition-all",
                timeframe === tf
                  ? "bg-navy text-white"
                  : "bg-bg text-text-muted hover:bg-gray-100"
              )}
            >
              {tf.charAt(0).toUpperCase() + tf.slice(1)}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Stats Cards */}
      <motion.div variants={fadeUp} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="p-5">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <p className="text-sm text-text-muted">{stat.label}</p>
                  <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
                  {stat.subvalue && (
                    <p className="text-xs text-text-muted">{stat.subvalue}</p>
                  )}
                  <span className={cn(
                    "inline-flex items-center gap-1 text-xs font-medium",
                    stat.positive ? "text-success" : "text-error"
                  )}>
                    {stat.positive ? "↑" : "↓"} {stat.change}
                  </span>
                </div>
                <div className={cn("rounded-xl p-3", stat.color)}>
                  <stat.icon className="h-5 w-5" />
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Currency Volumes & Chart Row */}
      <motion.div variants={fadeUp} className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* KES vs USD Volume Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">KES vs USD Transaction Volume</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={VOLUME_DATA} barGap={4}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} />
                  <YAxis
                    yAxisId="kes"
                    tick={{ fontSize: 12, fill: "#64748B" }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v: number) => `${(v / 1000000).toFixed(0)}M`}
                  />
                  <YAxis
                    yAxisId="usd"
                    orientation="right"
                    tick={{ fontSize: 12, fill: "#64748B" }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}K`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "white",
                      border: "1px solid #E2E8F0",
                      borderRadius: "12px",
                      boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)",
                    }}
                    formatter={((value: any, name: any) => [
                      name === "kes" ? formatCurrency(Number(value), Currency.KES) : formatCurrency(Number(value), Currency.USD),
                      name === "kes" ? "KES Volume" : "USD Volume",
                    ]) as any}
                  />
                  <Bar yAxisId="kes" dataKey="kes" fill="#1769FF" radius={[6, 6, 0, 0]} name="kes" />
                  <Bar yAxisId="usd" dataKey="usd" fill="#12B8A6" radius={[6, 6, 0, 0]} name="usd" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Currency Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Currency Breakdown</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {CURRENCY_VOLUMES.map((cv) => (
              <div key={cv.currency} className="rounded-xl border border-gray-100 p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className={cn(
                    "rounded-lg px-2 py-1 text-xs font-bold",
                    cv.currency === Currency.KES ? "bg-electric/10 text-electric" : "bg-success/10 text-success"
                  )}>
                    {cv.currency}
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-muted">Volume</span>
                    <span className="font-semibold text-text-primary">
                      {formatCurrency(cv.totalVolume, cv.currency)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-text-muted">Transactions</span>
                    <span className="font-semibold text-text-primary">
                      {cv.transactions.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-text-muted">Avg. Value</span>
                    <span className="font-semibold text-text-primary">
                      {formatCurrency(cv.avgTransaction, cv.currency)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </motion.div>

      {/* Activity, Fraud, Growth Row */}
      <motion.div variants={fadeUp} className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {RECENT_ACTIVITY.map((item) => (
                <div key={item.id} className="flex items-start gap-3 rounded-xl p-2 hover:bg-bg transition-colors">
                  <div className={cn(
                    "mt-0.5 rounded-lg p-1.5",
                    item.type === "transfer" && "bg-electric/10",
                    item.type === "conversion" && "bg-teal/10",
                    item.type === "registration" && "bg-success/10",
                    item.type === "payment" && "bg-warning/10",
                    item.type === "verification" && "bg-navy/10",
                    item.type === "deposit" && "bg-success/10"
                  )}>
                    <ArrowLeftRight className="h-3.5 w-3.5 text-text-muted" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-text-primary truncate">{item.user}</p>
                    <p className="text-xs text-text-muted truncate">{item.action}</p>
                  </div>
                  <div className="text-right shrink-0">
                    {item.amount && (
                      <p className="text-xs font-medium text-text-primary">{item.amount}</p>
                    )}
                    <p className="text-[11px] text-text-muted">{timeAgo(item.time)}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Fraud Alerts Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Shield className="h-4 w-4 text-error" />
              Fraud Alerts
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-error/5 p-3 text-center">
                <p className="text-2xl font-bold text-error">{FRAUD_ALERTS_SUMMARY.critical}</p>
                <p className="text-xs text-text-muted">Critical</p>
              </div>
              <div className="rounded-xl bg-warning/5 p-3 text-center">
                <p className="text-2xl font-bold text-amber-700">{FRAUD_ALERTS_SUMMARY.high}</p>
                <p className="text-xs text-text-muted">High</p>
              </div>
              <div className="rounded-xl bg-electric/5 p-3 text-center">
                <p className="text-2xl font-bold text-electric">{FRAUD_ALERTS_SUMMARY.medium}</p>
                <p className="text-xs text-text-muted">Medium</p>
              </div>
              <div className="rounded-xl bg-gray-50 p-3 text-center">
                <p className="text-2xl font-bold text-text-muted">{FRAUD_ALERTS_SUMMARY.low}</p>
                <p className="text-xs text-text-muted">Low</p>
              </div>
            </div>
            <div className="rounded-xl bg-success/5 p-3">
              <div className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-success" />
                <span className="text-sm font-medium text-success">
                  {FRAUD_ALERTS_SUMMARY.resolvedToday} resolved today
                </span>
              </div>
            </div>
            <div className="text-center">
              <p className="text-xs text-text-muted">
                {FRAUD_ALERTS_SUMMARY.total} total alerts this month
              </p>
            </div>
          </CardContent>
        </Card>

        {/* User Growth Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">User Growth</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <p className="text-3xl font-bold text-text-primary">24,891</p>
              <p className="text-xs text-success font-medium">+12.5% this month</p>
            </div>
            <div className="h-40">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={USER_GROWTH_DATA}>
                  <defs>
                    <linearGradient id="userGrowth" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1769FF" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#1769FF" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#64748B" }} axisLine={false} tickLine={false} />
                  <YAxis hide />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "white",
                      border: "1px solid #E2E8F0",
                      borderRadius: "12px",
                      boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)",
                    }}
                    formatter={((value: any) => [Number(value).toLocaleString(), "Users"]) as any}
                  />
                  <Area
                    type="monotone"
                    dataKey="users"
                    stroke="#1769FF"
                    strokeWidth={2}
                    fill="url(#userGrowth)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* System Health */}
      <motion.div variants={fadeUp}>
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Server className="h-4 w-4 text-teal" />
              System Health
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {SYSTEM_HEALTH.map((svc) => (
                <div
                  key={svc.name}
                  className="flex items-center gap-3 rounded-xl border border-gray-100 p-3"
                >
                  <div className={cn(
                    "rounded-lg p-2",
                    svc.status === "healthy" ? "bg-success/10" : "bg-warning/10"
                  )}>
                    <svc.icon className="h-4 w-4 text-text-muted" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-text-primary truncate">{svc.name}</p>
                      <div className={cn(
                        "h-2 w-2 rounded-full",
                        svc.status === "healthy" ? "bg-success" : "bg-warning"
                      )} />
                    </div>
                    <div className="flex items-center gap-3 text-xs text-text-muted">
                      <span>{svc.latency}</span>
                      <span>{svc.uptime}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
