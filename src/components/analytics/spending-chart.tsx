"use client"

import { useMemo } from "react"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { formatCurrency } from "@/lib/utils"
import { Currency } from "@/types"

interface SpendingCategory {
  name: string
  amount: number
  color: string
  icon: string
}

const KES_CATEGORIES: SpendingCategory[] = [
  { name: "Food & Dining", amount: 32500, color: "#1769FF", icon: "🍔" },
  { name: "Transport", amount: 18200, color: "#12B8A6", icon: "🚗" },
  { name: "Shopping", amount: 24800, color: "#F59E0B", icon: "🛍️" },
  { name: "Bills & Utilities", amount: 15600, color: "#DC2626", icon: "💡" },
  { name: "Entertainment", amount: 8400, color: "#8B5CF6", icon: "🎬" },
  { name: "Education", amount: 7200, color: "#06B6D4", icon: "📚" },
  { name: "Health", amount: 4500, color: "#EC4899", icon: "🏥" },
  { name: "Other", amount: 3800, color: "#94A3B8", icon: "📦" },
]

const USD_CATEGORIES: SpendingCategory[] = [
  { name: "Food & Dining", amount: 215, color: "#1769FF", icon: "🍔" },
  { name: "Transport", amount: 120, color: "#12B8A6", icon: "🚗" },
  { name: "Shopping", amount: 168, color: "#F59E0B", icon: "🛍️" },
  { name: "Bills & Utilities", amount: 95, color: "#DC2626", icon: "💡" },
  { name: "Entertainment", amount: 58, color: "#8B5CF6", icon: "🎬" },
  { name: "Education", amount: 45, color: "#06B6D4", icon: "📚" },
  { name: "Health", amount: 32, color: "#EC4899", icon: "🏥" },
  { name: "Other", amount: 47, color: "#94A3B8", icon: "📦" },
]

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload
    return (
      <div className="rounded-xl border border-gray-100 bg-white p-3 shadow-lg">
        <div className="flex items-center gap-2">
          <span className="text-lg">{data.icon}</span>
          <span className="font-medium text-text-primary">{data.name}</span>
        </div>
        <p className="mt-1 text-sm font-semibold text-electric">{data.amountFormatted}</p>
        <p className="text-xs text-text-muted">{data.percentage}% of total</p>
      </div>
    )
  }
  return null
}

export function SpendingChart({ currency }: { currency: Currency }) {
  const categories = currency === Currency.KES ? KES_CATEGORIES : USD_CATEGORIES
  const total = useMemo(() => categories.reduce((sum, c) => sum + c.amount, 0), [categories])

  const chartData = useMemo(
    () =>
      categories.map((c) => ({
        ...c,
        amountFormatted: formatCurrency(c.amount, currency),
        percentage: ((c.amount / total) * 100).toFixed(1),
      })),
    [categories, total, currency]
  )

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">Spending by Category</CardTitle>
          <div className="text-right">
            <p className="text-xs text-text-muted">Total</p>
            <p className="text-lg font-bold text-text-primary">{formatCurrency(total, currency)}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center gap-6 lg:flex-row">
          <div className="relative h-56 w-56 shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={3}
                  dataKey="amount"
                  stroke="none"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p className="text-xs text-text-muted">Total</p>
              <p className="text-sm font-bold text-text-primary">
                {total >= 1000 ? `${(total / 1000).toFixed(1)}K` : total}
              </p>
            </div>
          </div>

          <div className="grid flex-1 grid-cols-2 gap-2">
            {chartData.map((cat) => (
              <div key={cat.name} className="flex items-center gap-2.5 rounded-lg p-2 hover:bg-bg transition-colors">
                <div className="h-3 w-3 shrink-0 rounded-full" style={{ backgroundColor: cat.color }} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-medium text-text-primary">{cat.name}</p>
                  <p className="text-xs text-text-muted">{cat.amountFormatted}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
