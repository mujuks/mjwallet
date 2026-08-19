"use client"

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { formatCurrency } from "@/lib/utils"
import { Currency } from "@/types"

const KES_DATA = [
  { date: "Mon", income: 12000, expense: 8500 },
  { date: "Tue", income: 18000, expense: 12000 },
  { date: "Wed", income: 8000, expense: 15000 },
  { date: "Thu", income: 22000, expense: 9000 },
  { date: "Fri", income: 15000, expense: 18000 },
  { date: "Sat", income: 28000, expense: 22000 },
  { date: "Sun", income: 69000, expense: 30500 },
]

const USD_DATA = [
  { date: "Mon", income: 80, expense: 55 },
  { date: "Tue", income: 120, expense: 78 },
  { date: "Wed", income: 55, expense: 98 },
  { date: "Thu", income: 145, expense: 60 },
  { date: "Fri", income: 100, expense: 118 },
  { date: "Sat", income: 185, expense: 145 },
  { date: "Sun", income: 515, expense: 200 },
]

const CustomTooltip = ({ active, payload, label, currency }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl border border-gray-100 bg-white p-3 shadow-lg">
      <p className="mb-2 text-xs font-medium text-text-muted">{label}</p>
      {payload.map((entry: any) => (
        <div key={entry.name} className="flex items-center gap-2 text-sm">
          <div className="h-2 w-2 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-text-muted capitalize">{entry.name}:</span>
          <span className="font-semibold text-text-primary">
            {formatCurrency(entry.value, currency)}
          </span>
        </div>
      ))}
    </div>
  )
}

const CustomLegend = ({ payload }: any) => {
  return (
    <div className="flex items-center justify-center gap-6 pt-2">
      {payload?.map((entry: any) => (
        <div key={entry.value} className="flex items-center gap-2 text-xs">
          <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-text-muted capitalize">{entry.value}</span>
        </div>
      ))}
    </div>
  )
}

export function IncomeExpenseChart({ currency }: { currency: Currency }) {
  const data = currency === Currency.KES ? KES_DATA : USD_DATA

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Income vs Expenses</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#16A34A" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#16A34A" stopOpacity={0.02} />
                </linearGradient>
                <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#DC2626" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#DC2626" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis
                dataKey="date"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "#64748B" }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "#64748B" }}
                tickFormatter={(v: number) =>
                  currency === Currency.KES ? `${(v / 1000).toFixed(0)}K` : `$${v}`
                }
              />
              <Tooltip content={<CustomTooltip currency={currency} />} />
              <Legend content={<CustomLegend />} />
              <Area
                type="monotone"
                dataKey="income"
                stroke="#16A34A"
                strokeWidth={2.5}
                fill="url(#incomeGrad)"
                dot={false}
                activeDot={{ r: 4, fill: "#16A34A", stroke: "white", strokeWidth: 2 }}
              />
              <Area
                type="monotone"
                dataKey="expense"
                stroke="#DC2626"
                strokeWidth={2.5}
                fill="url(#expenseGrad)"
                dot={false}
                activeDot={{ r: 4, fill: "#DC2626", stroke: "white", strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
