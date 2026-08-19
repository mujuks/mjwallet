"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  Download,
  Calendar,
  Wallet,
  CreditCard,
  PiggyBank,
  Receipt,
} from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { formatCurrency, cn } from "@/lib/utils"
import { Currency } from "@/types"
import { SpendingChart } from "./spending-chart"
import { IncomeExpenseChart } from "./income-expense-chart"
import { CurrencyOverview } from "./currency-overview"

type Period = "week" | "month" | "year" | "custom"

const PERIODS: { key: Period; label: string }[] = [
  { key: "week", label: "This Week" },
  { key: "month", label: "This Month" },
  { key: "year", label: "This Year" },
  { key: "custom", label: "Custom" },
]

interface MetricCardProps {
  title: string
  value: number
  currency: Currency
  trend: number
  icon: React.ReactNode
  iconBg: string
}

function MetricCard({ title, value, currency, trend, icon, iconBg }: MetricCardProps) {
  const isPositive = trend >= 0
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="p-5">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <p className="text-sm text-text-muted">{title}</p>
            <p className="text-2xl font-bold text-text-primary">
              {formatCurrency(value, currency)}
            </p>
            <div className={cn("flex items-center gap-1 text-xs font-medium", isPositive ? "text-success" : "text-error")}>
              {isPositive ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
              <span>{Math.abs(trend)}% from last period</span>
            </div>
          </div>
          <div className={cn("rounded-xl p-3", iconBg)}>
            {icon}
          </div>
        </div>
      </Card>
    </motion.div>
  )
}

const MOCK_MONTHLY_COMPARISON = [
  { month: "Jan", income: 145000, expenses: 98000, savings: 47000 },
  { month: "Feb", income: 152000, expenses: 105000, savings: 47000 },
  { month: "Mar", income: 138000, expenses: 112000, savings: 26000 },
  { month: "Apr", income: 168000, expenses: 95000, savings: 73000 },
  { month: "May", income: 155000, expenses: 108000, savings: 47000 },
  { month: "Jun", income: 172000, expenses: 115000, savings: 57000 },
]

const METRICS_BY_PERIOD = {
  week: {
    income: 38500,
    expenses: 24200,
    savings: 14300,
    fees: 485,
    incomeTrend: 12.5,
    expensesTrend: -8.3,
    savingsTrend: 28.1,
  },
  month: {
    income: 172000,
    expenses: 115000,
    savings: 57000,
    fees: 2340,
    incomeTrend: 8.2,
    expensesTrend: -5.1,
    savingsTrend: 18.6,
  },
  year: {
    income: 1850000,
    expenses: 1280000,
    savings: 570000,
    fees: 28500,
    incomeTrend: 15.3,
    expensesTrend: -3.2,
    savingsTrend: 32.4,
  },
  custom: {
    income: 172000,
    expenses: 115000,
    savings: 57000,
    fees: 2340,
    incomeTrend: 8.2,
    expensesTrend: -5.1,
    savingsTrend: 18.6,
  },
}

export function AnalyticsDashboard() {
  const [activeCurrency, setActiveCurrency] = useState<Currency>(Currency.KES)
  const [activePeriod, setActivePeriod] = useState<Period>("month")

  const metrics = useMemo(() => METRICS_BY_PERIOD[activePeriod], [activePeriod])

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Analytics</h1>
          <p className="text-sm text-text-muted">Track your financial activity across currencies</p>
        </div>
        <Button variant="outline" size="sm">
          <Download className="h-4 w-4" />
          Export Report
        </Button>
      </div>

      {/* Currency Tabs */}
      <div className="flex items-center gap-1 rounded-xl bg-bg p-1">
        {([Currency.KES, Currency.USD] as const).map((cur) => (
          <button
            key={cur}
            onClick={() => setActiveCurrency(cur)}
            className={cn(
              "relative flex-1 rounded-lg px-4 py-2.5 text-sm font-medium transition-all",
              activeCurrency === cur
                ? "text-white"
                : "text-text-muted hover:text-text-primary"
            )}
          >
            {activeCurrency === cur && (
              <motion.div
                layoutId="currencyTab"
                className="absolute inset-0 rounded-lg bg-electric"
                transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
              />
            )}
            <span className="relative z-10">{cur === Currency.KES ? "KES" : "USD"}</span>
          </button>
        ))}
      </div>

      {/* Period Selector */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {PERIODS.map((p) => (
          <button
            key={p.key}
            onClick={() => setActivePeriod(p.key)}
            className={cn(
              "whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-all",
              activePeriod === p.key
                ? "bg-navy text-white"
                : "bg-bg text-text-muted hover:bg-gray-100"
            )}
          >
            <Calendar className="mr-1.5 inline h-3.5 w-3.5" />
            {p.label}
          </button>
        ))}
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Total Income"
          value={metrics.income}
          currency={activeCurrency}
          trend={metrics.incomeTrend}
          icon={<ArrowUpRight className="h-5 w-5 text-success" />}
          iconBg="bg-success/10"
        />
        <MetricCard
          title="Total Spending"
          value={metrics.expenses}
          currency={activeCurrency}
          trend={metrics.expensesTrend}
          icon={<CreditCard className="h-5 w-5 text-error" />}
          iconBg="bg-error/10"
        />
        <MetricCard
          title="Net Savings"
          value={metrics.savings}
          currency={activeCurrency}
          trend={metrics.savingsTrend}
          icon={<PiggyBank className="h-5 w-5 text-teal" />}
          iconBg="bg-teal/10"
        />
        <MetricCard
          title="Total Fees Paid"
          value={metrics.fees}
          currency={activeCurrency}
          trend={-4.7}
          icon={<Receipt className="h-5 w-5 text-warning" />}
          iconBg="bg-warning/10"
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <IncomeExpenseChart currency={activeCurrency} />
        <SpendingChart currency={activeCurrency} />
      </div>

      {/* Balance Trend */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Balance Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-72">
            <BalanceTrendChart currency={activeCurrency} />
          </div>
        </CardContent>
      </Card>

      {/* Currency Overview */}
      <CurrencyOverview />

      {/* Monthly Comparison Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Monthly Comparison</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="pb-3 text-left font-medium text-text-muted">Month</th>
                  <th className="pb-3 text-right font-medium text-text-muted">Income</th>
                  <th className="pb-3 text-right font-medium text-text-muted">Expenses</th>
                  <th className="pb-3 text-right font-medium text-text-muted">Savings</th>
                  <th className="pb-3 text-right font-medium text-text-muted">Savings Rate</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_MONTHLY_COMPARISON.map((row) => {
                  const rate = ((row.savings / row.income) * 100).toFixed(1)
                  return (
                    <tr key={row.month} className="border-b border-gray-50 last:border-0">
                      <td className="py-3 font-medium text-text-primary">{row.month}</td>
                      <td className="py-3 text-right text-success">{formatCurrency(row.income, Currency.KES)}</td>
                      <td className="py-3 text-right text-error">{formatCurrency(row.expenses, Currency.KES)}</td>
                      <td className="py-3 text-right text-electric">{formatCurrency(row.savings, Currency.KES)}</td>
                      <td className="py-3 text-right">
                        <span className="inline-flex items-center rounded-full bg-success/10 px-2 py-0.5 text-xs font-medium text-success">
                          {rate}%
                        </span>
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

function BalanceTrendChart({ currency }: { currency: Currency }) {
  const { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } = require("recharts")

  const data = [
    { date: "01", balance: currency === Currency.KES ? 98000 : 620 },
    { date: "05", balance: currency === Currency.KES ? 112000 : 710 },
    { date: "10", balance: currency === Currency.KES ? 105000 : 675 },
    { date: "15", balance: currency === Currency.KES ? 128000 : 805 },
    { date: "20", balance: currency === Currency.KES ? 119000 : 752 },
    { date: "25", balance: currency === Currency.KES ? 135000 : 830 },
    { date: "30", balance: currency === Currency.KES ? 125450 : 850 },
  ]

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
        <XAxis dataKey="date" tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} />
        <YAxis
          tick={{ fontSize: 12, fill: "#64748B" }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v: number) =>
            currency === Currency.KES ? `${(v / 1000).toFixed(0)}K` : `$${v}`
          }
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "white",
            border: "1px solid #E2E8F0",
            borderRadius: "12px",
            boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)",
          }}
          formatter={(value: number) => [formatCurrency(value, currency), "Balance"]}
        />
        <Line
          type="monotone"
          dataKey="balance"
          stroke="#1769FF"
          strokeWidth={2.5}
          dot={false}
          activeDot={{ r: 5, fill: "#1769FF", stroke: "white", strokeWidth: 2 }}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
