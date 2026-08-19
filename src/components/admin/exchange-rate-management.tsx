"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Plus,
  AlertTriangle,
  Clock,
  Globe,
  ArrowRightLeft,
  Edit3,
  Save,
  Bell,
  CheckCircle2,
  Zap,
} from "lucide-react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Modal, ModalHeader, ModalBody, ModalFooter } from "@/components/ui/modal"
import { cn, formatCurrency, formatDateTime } from "@/lib/utils"
import { Currency } from "@/types"

interface RateHistoryEntry {
  id: string
  fromCurrency: Currency
  toCurrency: Currency
  rate: number
  inverseRate: number
  provider: string
  timestamp: Date
  isManual: boolean
}

const RATE_HISTORY: RateHistoryEntry[] = [
  { id: "R001", fromCurrency: Currency.USD, toCurrency: Currency.KES, rate: 130.25, inverseRate: 0.007677, provider: "Central Bank of Kenya", timestamp: new Date(Date.now() - 300000), isManual: false },
  { id: "R002", fromCurrency: Currency.USD, toCurrency: Currency.KES, rate: 130.10, inverseRate: 0.007686, provider: "Central Bank of Kenya", timestamp: new Date(Date.now() - 900000), isManual: false },
  { id: "R003", fromCurrency: Currency.USD, toCurrency: Currency.KES, rate: 130.45, inverseRate: 0.007665, provider: "Manual Override", timestamp: new Date(Date.now() - 3600000), isManual: true },
  { id: "R004", fromCurrency: Currency.USD, toCurrency: Currency.KES, rate: 130.15, inverseRate: 0.007683, provider: "Central Bank of Kenya", timestamp: new Date(Date.now() - 7200000), isManual: false },
  { id: "R005", fromCurrency: Currency.USD, toCurrency: Currency.KES, rate: 129.90, inverseRate: 0.007698, provider: "Central Bank of Kenya", timestamp: new Date(Date.now() - 14400000), isManual: false },
  { id: "R006", fromCurrency: Currency.USD, toCurrency: Currency.KES, rate: 130.00, inverseRate: 0.007692, provider: "Central Bank of Kenya", timestamp: new Date(Date.now() - 28800000), isManual: false },
  { id: "R007", fromCurrency: Currency.USD, toCurrency: Currency.KES, rate: 129.85, inverseRate: 0.007701, provider: "Central Bank of Kenya", timestamp: new Date(Date.now() - 43200000), isManual: false },
  { id: "R008", fromCurrency: Currency.USD, toCurrency: Currency.KES, rate: 130.30, inverseRate: 0.007674, provider: "Manual Override", timestamp: new Date(Date.now() - 57600000), isManual: true },
]

const RATE_CHART_DATA = [
  { time: "00:00", rate: 129.85 },
  { time: "04:00", rate: 129.90 },
  { time: "08:00", rate: 130.00 },
  { time: "10:00", rate: 130.15 },
  { time: "12:00", rate: 130.45 },
  { time: "14:00", rate: 130.10 },
  { time: "16:00", rate: 130.25 },
  { time: "18:00", rate: 130.30 },
]

const PROVIDERS = [
  { name: "Central Bank of Kenya", status: "active", lastSync: new Date(Date.now() - 300000), refreshInterval: "5 min" },
  { name: "MJ Wallet Internal", status: "active", lastSync: new Date(Date.now() - 60000), refreshInterval: "1 min" },
]

export function ExchangeRateManagement() {
  const [currentRate] = useState(130.25)
  const [inverseRate] = useState(0.007677)
  const [lastUpdated] = useState(new Date(Date.now() - 300000))
  const [showOverrideModal, setShowOverrideModal] = useState(false)
  const [overrideRate, setOverrideRate] = useState("131.00")
  const [alertHigh, setAlertHigh] = useState("132.00")
  const [alertLow, setAlertLow] = useState("128.00")
  const [alertsEnabled, setAlertsEnabled] = useState(true)

  const rateChange = currentRate - 129.90
  const rateChangePercent = ((rateChange / 129.90) * 100).toFixed(2)
  const isUp = rateChange >= 0

  const freshnessMinutes = Math.floor((Date.now() - lastUpdated.getTime()) / 60000)
  const freshnessColor = freshnessMinutes < 5 ? "text-success" : freshnessMinutes < 15 ? "text-warning" : "text-error"

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Exchange Rate Management</h1>
          <p className="text-sm text-text-muted">USD / KES rate configuration and monitoring</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4" /> Refresh
          </Button>
          <Button size="sm" onClick={() => setShowOverrideModal(true)}>
            <Edit3 className="h-4 w-4" /> Manual Override
          </Button>
        </div>
      </div>

      {/* Current Rate Display */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card variant="gradient" className="p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="flex items-center gap-1">
                  <span className="text-2xl font-bold">🇺🇸</span>
                  <ArrowRightLeft className="h-5 w-5 text-white/70" />
                  <span className="text-2xl font-bold">🇰🇪</span>
                </div>
                <span className="text-sm font-medium text-white/70">USD / KES</span>
              </div>
              <p className="text-4xl font-bold text-white">KSh {currentRate.toFixed(2)}</p>
              <div className="flex items-center gap-2 mt-2">
                <div className={cn("flex items-center gap-1 text-sm font-medium", isUp ? "text-teal" : "text-error")}>
                  {isUp ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                  <span>{isUp ? "+" : ""}{rateChange.toFixed(2)} ({isUp ? "+" : ""}{rateChangePercent}%)</span>
                </div>
                <span className="text-sm text-white/50">today</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-white/70">Inverse Rate</p>
              <p className="text-2xl font-bold text-white">${inverseRate.toFixed(6)}</p>
              <div className="flex items-center justify-end gap-1 mt-2">
                <div className={cn("h-2 w-2 rounded-full", freshnessColor === "text-success" ? "bg-success" : freshnessColor === "text-warning" ? "bg-warning" : "bg-error")} />
                <span className={cn("text-xs font-medium", freshnessColor)}>
                  Updated {freshnessMinutes < 1 ? "just now" : `${freshnessMinutes}m ago`}
                </span>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Rate Chart & Alerts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Rate History Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Rate History (Today)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={RATE_CHART_DATA}>
                  <defs>
                    <linearGradient id="rateGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1769FF" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#1769FF" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                  <XAxis dataKey="time" tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} />
                  <YAxis domain={[129.5, 131]} tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "white", border: "1px solid #E2E8F0", borderRadius: "12px", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)" }}
                    formatter={((value: any) => [`KSh ${Number(value).toFixed(2)}`, "Rate"]) as any}
                  />
                  <Area type="monotone" dataKey="rate" stroke="#1769FF" strokeWidth={2.5} fill="url(#rateGradient)" dot={false} activeDot={{ r: 5, fill: "#1769FF", stroke: "white", strokeWidth: 2 }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Rate Alerts Configuration */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Bell className="h-4 w-4" />
              Rate Alerts
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Switch
              label="Enable rate alerts"
              checked={alertsEnabled}
              onCheckedChange={setAlertsEnabled}
            />
            <div className="space-y-3">
              <Input
                label="Upper Threshold"
                type="number"
                value={alertHigh}
                onChange={(e) => setAlertHigh(e.target.value)}
                prefix="KSh"
                disabled={!alertsEnabled}
              />
              <Input
                label="Lower Threshold"
                type="number"
                value={alertLow}
                onChange={(e) => setAlertLow(e.target.value)}
                prefix="KSh"
                disabled={!alertsEnabled}
              />
              <Button variant="outline" size="sm" fullWidth disabled={!alertsEnabled}>
                <Save className="h-4 w-4" /> Save Thresholds
              </Button>
            </div>
            <div className="rounded-xl bg-bg p-3">
              <p className="text-xs text-text-muted">
                Alerts will trigger when the USD/KES rate moves above <strong>KSh {alertHigh}</strong> or below <strong>KSh {alertLow}</strong>.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Providers */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Rate Providers</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {PROVIDERS.map((provider) => (
              <div key={provider.name} className="flex items-center justify-between rounded-xl border border-gray-100 p-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-electric/10 p-2">
                    <Globe className="h-4 w-4 text-electric" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text-primary">{provider.name}</p>
                    <p className="text-xs text-text-muted">Refresh: {provider.refreshInterval}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="success" size="sm">Active</Badge>
                  <span className="text-xs text-text-muted">{formatDateTime(provider.lastSync)}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Rate History Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Rate History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="px-4 py-3 text-left font-medium text-text-muted">Timestamp</th>
                  <th className="px-4 py-3 text-right font-medium text-text-muted">Rate</th>
                  <th className="px-4 py-3 text-right font-medium text-text-muted">Inverse</th>
                  <th className="px-4 py-3 text-left font-medium text-text-muted">Provider</th>
                  <th className="px-4 py-3 text-center font-medium text-text-muted">Type</th>
                </tr>
              </thead>
              <tbody>
                {RATE_HISTORY.map((entry) => (
                  <tr key={entry.id} className="border-b border-gray-50 hover:bg-bg transition-colors">
                    <td className="px-4 py-3 text-text-muted">{formatDateTime(entry.timestamp)}</td>
                    <td className="px-4 py-3 text-right font-semibold text-text-primary">KSh {entry.rate.toFixed(2)}</td>
                    <td className="px-4 py-3 text-right text-text-muted">${entry.inverseRate.toFixed(6)}</td>
                    <td className="px-4 py-3 text-text-muted">{entry.provider}</td>
                    <td className="px-4 py-3 text-center">
                      {entry.isManual ? (
                        <Badge variant="warning" size="sm">Manual</Badge>
                      ) : (
                        <Badge variant="success" size="sm">Auto</Badge>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Manual Override Modal */}
      <Modal open={showOverrideModal} onClose={() => setShowOverrideModal(false)} size="md">
        <ModalHeader onClose={() => setShowOverrideModal(false)}>
          Manual Rate Override
        </ModalHeader>
        <ModalBody>
          <div className="space-y-4">
            <div className="rounded-xl bg-warning/5 border border-warning/20 p-4">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-warning" />
                <p className="text-sm font-medium text-amber-700">Manual Override Warning</p>
              </div>
              <p className="text-xs text-text-muted mt-1">
                This will override the current market rate. The override will be active until the next auto-sync.
              </p>
            </div>
            <Input
              label="Override Rate (USD → KES)"
              type="number"
              value={overrideRate}
              onChange={(e) => setOverrideRate(e.target.value)}
              prefix="KSh"
            />
            <div className="rounded-xl bg-bg p-3 text-sm">
              <p className="text-text-muted">
                Current: <span className="font-medium text-text-primary">KSh {currentRate.toFixed(2)}</span>
              </p>
              <p className="text-text-muted">
                Override: <span className="font-bold text-electric">KSh {parseFloat(overrideRate).toFixed(2)}</span>
              </p>
              <p className="text-text-muted">
                Difference: <span className={cn("font-medium", parseFloat(overrideRate) > currentRate ? "text-success" : "text-error")}>
                  {parseFloat(overrideRate) > currentRate ? "+" : ""}{(parseFloat(overrideRate) - currentRate).toFixed(2)}
                </span>
              </p>
            </div>
          </div>
        </ModalBody>
        <ModalFooter>
          <Button variant="outline" onClick={() => setShowOverrideModal(false)}>Cancel</Button>
          <Button onClick={() => setShowOverrideModal(false)}>
            <Zap className="h-4 w-4" /> Apply Override
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  )
}
