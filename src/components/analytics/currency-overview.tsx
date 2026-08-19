"use client"

import { motion } from "framer-motion"
import { ArrowRightLeft, TrendingUp, TrendingDown } from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { formatCurrency, cn } from "@/lib/utils"
import { Currency } from "@/types"

const KES_SPARKLINE = [98, 112, 105, 128, 119, 135, 125]
const USD_SPARKLINE = [620, 710, 675, 805, 752, 830, 850]

function MiniSparkline({ data, color }: { data: number[]; color: string }) {
  const min = Math.min(...data)
  const max = Math.max(...data)
  const range = max - min || 1
  const height = 40
  const width = 120
  const step = width / (data.length - 1)

  const points = data
    .map((v, i) => `${i * step},${height - ((v - min) / range) * height}`)
    .join(" ")

  return (
    <svg width={width} height={height} className="overflow-visible">
      <defs>
        <linearGradient id={`spark-${color}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.3} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      <polyline
        fill="none"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  )
}

interface CurrencySectionProps {
  currency: Currency
  balance: number
  income: number
  expenses: number
  trend: number
  sparkline: number[]
  color: string
}

function CurrencySection({ currency, balance, income, expenses, trend, sparkline, color }: CurrencySectionProps) {
  const isPositive = trend >= 0
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={cn("flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold text-white", `bg-${color}`)}>
            {currency === Currency.KES ? "KSh" : "$"}
          </div>
          <div>
            <p className="text-sm font-medium text-text-muted">{currency} Balance</p>
            <p className="text-xl font-bold text-text-primary">{formatCurrency(balance, currency)}</p>
          </div>
        </div>
        <MiniSparkline data={sparkline} color={color === "electric" ? "#1769FF" : "#12B8A6"} />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-lg bg-success/5 p-3">
          <div className="flex items-center gap-1.5 text-xs text-success">
            <TrendingUp className="h-3 w-3" />
            <span>Income</span>
          </div>
          <p className="mt-1 text-sm font-semibold text-text-primary">{formatCurrency(income, currency)}</p>
        </div>
        <div className="rounded-lg bg-error/5 p-3">
          <div className="flex items-center gap-1.5 text-xs text-error">
            <TrendingDown className="h-3 w-3" />
            <span>Expenses</span>
          </div>
          <p className="mt-1 text-sm font-semibold text-text-primary">{formatCurrency(expenses, currency)}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 rounded-lg bg-bg p-3 text-xs text-text-muted">
        <span className={cn("font-medium", isPositive ? "text-success" : "text-error")}>
          {isPositive ? "+" : ""}{trend}%
        </span>
        <span>net flow this month</span>
      </div>
    </div>
  )
}

export function CurrencyOverview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
    >
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">Currency Overview</CardTitle>
            <div className="flex items-center gap-2 rounded-lg bg-teal/10 px-3 py-1.5">
              <ArrowRightLeft className="h-4 w-4 text-teal" />
              <span className="text-xs font-medium text-teal">
                KSh 250,000 converted this month
              </span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <CurrencySection
              currency={Currency.KES}
              balance={125450}
              income={172000}
              expenses={115000}
              trend={8.2}
              sparkline={KES_SPARKLINE}
              color="electric"
            />
            <div className="relative">
              <div className="absolute left-0 top-0 hidden h-full w-px bg-gray-100 md:block" />
              <div className="md:pl-6">
                <CurrencySection
                  currency={Currency.USD}
                  balance={850.75}
                  income={1200}
                  expenses={780}
                  trend={12.5}
                  sparkline={USD_SPARKLINE}
                  color="teal"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
