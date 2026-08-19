"use client"

import { useState, useMemo } from "react"
import { motion } from "framer-motion"
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  ShoppingCart,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  CreditCard,
  Wallet,
  Target,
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
import { Badge } from "@/components/ui/badge"
import { cn, formatCurrency } from "@/lib/utils"
import { Currency } from "@/types"

const REVENUE_BY_CURRENCY = {
  [Currency.KES]: {
    total: 14490000,
    monthly: [2100000, 2400000, 1980000, 2650000, 2890000, 2470000],
    trend: 12.3,
  },
  [Currency.USD]: {
    total: 109100,
    monthly: [15800, 18200, 14900, 20100, 21800, 18300],
    trend: 8.7,
  },
}

const SALES_TREND_DATA = [
  { month: "Jan", revenue: 2115800 },
  { month: "Feb", revenue: 2418200 },
  { month: "Mar", revenue: 1994900 },
  { month: "Apr", revenue: 2670100 },
  { month: "May", revenue: 2911800 },
  { month: "Jun", revenue: 2488300 },
]

const PAYMENT_METHODS = [
  { name: "M-Pesa", count: 1245, amount: 8900000, color: "#12B8A6", percentage: 52 },
  { name: "Card (Visa/MC)", count: 456, amount: 3200000, color: "#1769FF", percentage: 28 },
  { name: "Wallet Transfer", count: 234, amount: 1450000, color: "#F59E0B", percentage: 12 },
  { name: "Bank Transfer", count: 89, amount: 780000, color: "#64748B", percentage: 8 },
]

const TOP_PRODUCTS = [
  { name: "Product A", sales: 342, revenue: 2052000 },
  { name: "Product B", sales: 256, revenue: 1792000 },
  { name: "Product C", sales: 198, revenue: 1386000 },
  { name: "Product D", sales: 167, revenue: 1169000 },
  { name: "Product E", sales: 145, revenue: 1015000 },
]

const DAILY_PATTERN = [
  { hour: "6am", transactions: 5 },
  { hour: "8am", transactions: 22 },
  { hour: "10am", transactions: 45 },
  { hour: "12pm", transactions: 68 },
  { hour: "2pm", transactions: 52 },
  { hour: "4pm", transactions: 41 },
  { hour: "6pm", transactions: 35 },
  { hour: "8pm", transactions: 28 },
  { hour: "10pm", transactions: 12 },
]

export function MerchantAnalytics() {
  const [period, setPeriod] = useState<"week" | "month" | "quarter" | "year">("month")

  const kesMonthlyData = REVENUE_BY_CURRENCY[Currency.KES].monthly.map((val, i) => ({
    month: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"][i],
    kes: val,
  }))

  const usdMonthlyData = REVENUE_BY_CURRENCY[Currency.USD].monthly.map((val, i) => ({
    month: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"][i],
    usd: val,
  }))

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Analytics</h1>
          <p className="text-sm text-text-muted">Detailed insights for your business</p>
        </div>
        <div className="flex items-center gap-1 rounded-xl bg-bg p-1">
          {(["week", "month", "quarter", "year"] as const).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-medium transition-all",
                period === p ? "bg-navy text-white" : "text-text-muted hover:bg-gray-100"
              )}
            >
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Revenue by Currency */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-electric/10 p-2"><DollarSign className="h-4 w-4 text-electric" /></div>
              <span className="text-sm font-medium">KES Revenue</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-success font-medium">
              <TrendingUp className="h-3 w-3" /> +{REVENUE_BY_CURRENCY[Currency.KES].trend}%
            </div>
          </div>
          <p className="text-2xl font-bold text-text-primary">{formatCurrency(REVENUE_BY_CURRENCY[Currency.KES].total, Currency.KES)}</p>
          <p className="text-xs text-text-muted mt-1">Total 6-month revenue</p>
          <div className="h-40 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={kesMonthlyData}>
                <defs>
                  <linearGradient id="kesGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1769FF" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#1769FF" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#64748B" }} axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip
                  contentStyle={{ backgroundColor: "white", border: "1px solid #E2E8F0", borderRadius: "12px" }}
                    formatter={((value: any) => [formatCurrency(Number(value), Currency.KES), "Revenue"]) as any}
                />
                <Area type="monotone" dataKey="kes" stroke="#1769FF" strokeWidth={2} fill="url(#kesGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-success/10 p-2"><DollarSign className="h-4 w-4 text-success" /></div>
              <span className="text-sm font-medium">USD Revenue</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-success font-medium">
              <TrendingUp className="h-3 w-3" /> +{REVENUE_BY_CURRENCY[Currency.USD].trend}%
            </div>
          </div>
          <p className="text-2xl font-bold text-text-primary">{formatCurrency(REVENUE_BY_CURRENCY[Currency.USD].total, Currency.USD)}</p>
          <p className="text-xs text-text-muted mt-1">Total 6-month revenue</p>
          <div className="h-40 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={usdMonthlyData}>
                <defs>
                  <linearGradient id="usdGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#12B8A6" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#12B8A6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#64748B" }} axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip
                  contentStyle={{ backgroundColor: "white", border: "1px solid #E2E8F0", borderRadius: "12px" }}
                  formatter={((value: any) => [formatCurrency(Number(value), Currency.USD), "Revenue"]) as any}
                />
                <Area type="monotone" dataKey="usd" stroke="#12B8A6" strokeWidth={2} fill="url(#usdGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Sales Trend & Daily Pattern */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Sales Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={SALES_TREND_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `${(v / 1000000).toFixed(1)}M`} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "white", border: "1px solid #E2E8F0", borderRadius: "12px" }}
                  formatter={((value: any) => [formatCurrency(Number(value), Currency.KES), "Revenue"]) as any}
                  />
                  <Line type="monotone" dataKey="revenue" stroke="#1769FF" strokeWidth={2.5} dot={false} activeDot={{ r: 5, fill: "#1769FF", stroke: "white", strokeWidth: 2 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Transactions by Hour</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={DAILY_PATTERN}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                  <XAxis dataKey="hour" tick={{ fontSize: 11, fill: "#64748B" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "white", border: "1px solid #E2E8F0", borderRadius: "12px" }}
                  />
                  <Bar dataKey="transactions" fill="#1769FF" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Key Metrics & Payment Methods */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Key Metrics */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Key Metrics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between rounded-xl bg-bg p-3">
              <div className="flex items-center gap-2">
                <ShoppingCart className="h-4 w-4 text-text-muted" />
                <span className="text-sm text-text-muted">Avg. Transaction</span>
              </div>
              <span className="text-sm font-bold text-text-primary">KSh 1,892</span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-bg p-3">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-text-muted" />
                <span className="text-sm text-text-muted">Unique Customers</span>
              </div>
              <span className="text-sm font-bold text-text-primary">1,847</span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-bg p-3">
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4 text-text-muted" />
                <span className="text-sm text-text-muted">Return Rate</span>
              </div>
              <span className="text-sm font-bold text-success">68.4%</span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-bg p-3">
              <div className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-text-muted" />
                <span className="text-sm text-text-muted">Total Orders</span>
              </div>
              <span className="text-sm font-bold text-text-primary">2,223</span>
            </div>
          </CardContent>
        </Card>

        {/* Top Payment Methods */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Payment Methods</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {PAYMENT_METHODS.map((method) => (
                <div key={method.name} className="flex items-center gap-4">
                  <div className="w-28 shrink-0">
                    <p className="text-sm font-medium text-text-primary">{method.name}</p>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-text-muted">{method.count} transactions</span>
                      <span className="text-xs font-semibold text-text-primary">{method.percentage}%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: method.color }}
                        initial={{ width: 0 }}
                        animate={{ width: `${method.percentage}%` }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                  <div className="w-24 text-right shrink-0">
                    <p className="text-sm font-bold text-text-primary">{formatCurrency(method.amount, Currency.KES)}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Products */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Top Products</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="px-4 py-3 text-left font-medium text-text-muted">Rank</th>
                  <th className="px-4 py-3 text-left font-medium text-text-muted">Product</th>
                  <th className="px-4 py-3 text-right font-medium text-text-muted">Sales</th>
                  <th className="px-4 py-3 text-right font-medium text-text-muted">Revenue</th>
                  <th className="px-4 py-3 text-right font-medium text-text-muted">Share</th>
                </tr>
              </thead>
              <tbody>
                {TOP_PRODUCTS.map((product, i) => {
                  const totalRevenue = TOP_PRODUCTS.reduce((sum, p) => sum + p.revenue, 0)
                  const share = ((product.revenue / totalRevenue) * 100).toFixed(1)
                  return (
                    <tr key={product.name} className="border-b border-gray-50 last:border-0">
                      <td className="px-4 py-3">
                        <span className={cn(
                          "flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold",
                          i === 0 ? "bg-warning/10 text-amber-700" : i === 1 ? "bg-gray-200 text-gray-600" : i === 2 ? "bg-orange-50 text-orange-600" : "bg-bg text-text-muted"
                        )}>
                          {i + 1}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-medium text-text-primary">{product.name}</td>
                      <td className="px-4 py-3 text-right text-text-muted">{product.sales}</td>
                      <td className="px-4 py-3 text-right font-semibold text-text-primary">{formatCurrency(product.revenue, Currency.KES)}</td>
                      <td className="px-4 py-3 text-right">
                        <span className="rounded-full bg-electric/10 px-2 py-0.5 text-xs font-medium text-electric">{share}%</span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
