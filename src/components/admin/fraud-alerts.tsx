"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Shield,
  AlertTriangle,
  AlertOctagon,
  Eye,
  CheckCircle2,
  Ban,
  MapPin,
  Smartphone,
  User,
  DollarSign,
  Clock,
  TrendingUp,
  Filter,
} from "lucide-react"
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn, formatDate, timeAgo, formatCurrency } from "@/lib/utils"
import { Currency, FraudSeverity } from "@/types"

interface FraudEvent {
  id: string
  userId: string
  userName: string
  type: string
  severity: FraudSeverity
  description: string
  amount?: number
  currency?: Currency
  device: string
  location: string
  ipAddress: string
  isResolved: boolean
  createdAt: Date
}

const MOCK_FRAUD_EVENTS: FraudEvent[] = [
  {
    id: "FRD-001",
    userId: "U004",
    userName: "Grace Wanjiku",
    type: "Unusual Transaction Pattern",
    severity: FraudSeverity.CRITICAL,
    description: "Multiple large transfers to new recipients within 30 minutes. Total of KSh 2,300,000 sent to 5 different accounts.",
    amount: 2300000,
    currency: Currency.KES,
    device: "iPhone 15 Pro",
    location: "Nairobi, Kenya",
    ipAddress: "196.216.45.12",
    isResolved: false,
    createdAt: new Date(Date.now() - 1800000),
  },
  {
    id: "FRD-002",
    userId: "U008",
    userName: "Lucy Akinyi",
    type: "Impossible Travel",
    severity: FraudSeverity.HIGH,
    description: "Login from Nairobi followed by login from London within 45 minutes. Physical travel impossible.",
    device: "Samsung Galaxy S24",
    location: "London, UK",
    ipAddress: "82.132.225.41",
    isResolved: false,
    createdAt: new Date(Date.now() - 3600000),
  },
  {
    id: "FRD-003",
    userId: "U014",
    userName: "Diana Auma",
    type: "Suspicious Withdrawal",
    severity: FraudSeverity.HIGH,
    description: "ATM withdrawal immediately followed by another at different location. Multiple failed PIN attempts before success.",
    amount: 80000,
    currency: Currency.KES,
    device: "Unknown Android",
    location: "Mombasa, Kenya",
    ipAddress: "197.248.12.88",
    isResolved: true,
    createdAt: new Date(Date.now() - 7200000),
  },
  {
    id: "FRD-004",
    userId: "U006",
    userName: "Faith Njeri",
    type: "Velocity Check Failed",
    severity: FraudSeverity.MEDIUM,
    description: "8 transactions in 10 minutes from same device. Typical usage is 2-3 per day.",
    amount: 156000,
    currency: Currency.KES,
    device: "iPhone 14",
    location: "Nairobi, Kenya",
    ipAddress: "196.216.78.55",
    isResolved: false,
    createdAt: new Date(Date.now() - 5400000),
  },
  {
    id: "FRD-005",
    userId: "U009",
    userName: "Brian Kipchoge",
    type: "New Device Login",
    severity: FraudSeverity.LOW,
    description: "Login from a new device that has not been registered. User has confirmed it is their new phone.",
    device: "Pixel 8 Pro",
    location: "Kisumu, Kenya",
    ipAddress: "197.248.34.12",
    isResolved: true,
    createdAt: new Date(Date.now() - 14400000),
  },
  {
    id: "FRD-006",
    userId: "U011",
    userName: "Robert Kiptoo",
    type: "Large USD Transaction",
    severity: FraudSeverity.CRITICAL,
    description: "USD 5,000 conversion and immediate transfer to unverified international account. Flagged for enhanced review.",
    amount: 5000,
    currency: Currency.USD,
    device: "MacBook Pro",
    location: "Nairobi, Kenya",
    ipAddress: "102.89.23.44",
    isResolved: false,
    createdAt: new Date(Date.now() - 900000),
  },
  {
    id: "FRD-007",
    userId: "U002",
    userName: "Sarah Ochieng",
    type: "Card Testing Pattern",
    severity: FraudSeverity.MEDIUM,
    description: "Series of small transactions ($0.01, $0.01, $1.00) followed by large $400 payment attempt.",
    amount: 400,
    currency: Currency.USD,
    device: "Chrome Browser",
    location: "Unknown",
    ipAddress: "45.33.101.77",
    isResolved: false,
    createdAt: new Date(Date.now() - 10800000),
  },
  {
    id: "FRD-008",
    userId: "U012",
    userName: "Nancy Chebet",
    type: "Account Takeover Attempt",
    severity: FraudSeverity.HIGH,
    description: "Multiple failed 2FA attempts followed by password reset request from unrecognized email.",
    device: "Firefox Browser",
    location: "Lagos, Nigeria",
    ipAddress: "105.112.45.89",
    isResolved: false,
    createdAt: new Date(Date.now() - 2400000),
  },
  {
    id: "FRD-009",
    userId: "U003",
    userName: "Michael Kamau",
    type: "Geolocation Anomaly",
    severity: FraudSeverity.LOW,
    description: "GPS location shows rural area but IP resolves to urban datacenter. Possible VPN usage.",
    device: "Huawei P60",
    location: "Nakuru (VPN: Nairobi)",
    ipAddress: "196.216.90.12",
    isResolved: true,
    createdAt: new Date(Date.now() - 28800000),
  },
  {
    id: "FRD-010",
    userId: "U015",
    userName: "Kevin Mutua",
    type: "Structuring Alert",
    severity: FraudSeverity.MEDIUM,
    description: "Multiple deposits just below KSh 100,000 reporting threshold within 24 hours.",
    amount: 480000,
    currency: Currency.KES,
    device: "iPhone 13",
    location: "Thika, Kenya",
    ipAddress: "196.216.56.33",
    isResolved: false,
    createdAt: new Date(Date.now() - 1200000),
  },
]

const SEVERITY_CONFIG: Record<FraudSeverity, { label: string; color: string; bgColor: string; icon: typeof AlertOctagon }> = {
  [FraudSeverity.CRITICAL]: { label: "CRITICAL", color: "text-error", bgColor: "bg-error/10 text-error", icon: AlertOctagon },
  [FraudSeverity.HIGH]: { label: "HIGH", color: "text-orange-600", bgColor: "bg-orange-50 text-orange-600", icon: AlertTriangle },
  [FraudSeverity.MEDIUM]: { label: "MEDIUM", color: "text-warning", bgColor: "bg-warning/10 text-amber-700", icon: AlertTriangle },
  [FraudSeverity.LOW]: { label: "LOW", color: "text-electric", bgColor: "bg-electric/10 text-electric", icon: Shield },
}

const PIE_COLORS = ["#DC2626", "#EA580C", "#F59E0B", "#1769FF"]

export function FraudAlerts() {
  const [selectedSeverity, setSelectedSeverity] = useState<string>("all")
  const [selectedEvent, setSelectedEvent] = useState<FraudEvent | null>(null)
  const [events, setEvents] = useState<FraudEvent[]>(MOCK_FRAUD_EVENTS)

  const filteredEvents = useMemo(() => {
    if (selectedSeverity === "all") return events
    return events.filter((e) => e.severity === selectedSeverity)
  }, [events, selectedSeverity])

  const severityCounts = useMemo(() => {
    const counts: Record<string, number> = { LOW: 0, MEDIUM: 0, HIGH: 0, CRITICAL: 0 }
    events.forEach((e) => { if (!e.isResolved) counts[e.severity]++ })
    return counts
  }, [events])

  const pieData = [
    { name: "Critical", value: severityCounts.CRITICAL },
    { name: "High", value: severityCounts.HIGH },
    { name: "Medium", value: severityCounts.MEDIUM },
    { name: "Low", value: severityCounts.LOW },
  ]

  const weeklyData = [
    { day: "Mon", alerts: 4 },
    { day: "Tue", alerts: 3 },
    { day: "Wed", alerts: 7 },
    { day: "Thu", alerts: 2 },
    { day: "Fri", alerts: 5 },
    { day: "Sat", alerts: 8 },
    { day: "Sun", alerts: 3 },
  ]

  const handleMarkSafe = (eventId: string) => {
    setEvents((prev) => prev.map((e) => e.id === eventId ? { ...e, isResolved: true } : e))
    setSelectedEvent(null)
  }

  const handleBlockUser = (eventId: string) => {
    setEvents((prev) => prev.filter((e) => e.id !== eventId))
    setSelectedEvent(null)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary flex items-center gap-2">
            <Shield className="h-6 w-6 text-error" />
            Fraud Detection
          </h1>
          <p className="text-sm text-text-muted">
            {events.filter((e) => !e.isResolved).length} unresolved alerts ·{" "}
            {events.filter((e) => e.severity === FraudSeverity.CRITICAL && !e.isResolved).length} critical
          </p>
        </div>
      </div>

      {/* Severity Stats & Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Severity Distribution Pie */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Risk Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {pieData.map((_, index) => (
                      <Cell key={index} fill={PIE_COLORS[index]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: "white", border: "1px solid #E2E8F0", borderRadius: "12px" }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap justify-center gap-3 mt-2">
              {pieData.map((entry, i) => (
                <div key={entry.name} className="flex items-center gap-1.5 text-xs">
                  <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: PIE_COLORS[i] }} />
                  <span className="text-text-muted">{entry.name}</span>
                  <span className="font-semibold">{entry.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Weekly Alerts Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Weekly Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                  <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "white", border: "1px solid #E2E8F0", borderRadius: "12px" }}
                  />
                  <Bar dataKey="alerts" fill="#DC2626" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Severity Counts */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Alert Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {(Object.values(FraudSeverity) as FraudSeverity[]).map((sev) => {
              const config = SEVERITY_CONFIG[sev]
              const count = events.filter((e) => e.severity === sev && !e.isResolved).length
              return (
                <div
                  key={sev}
                  className={cn(
                    "flex items-center justify-between rounded-xl p-3 cursor-pointer transition-colors",
                    selectedSeverity === sev ? config.bgColor : "hover:bg-bg"
                  )}
                  onClick={() => setSelectedSeverity(selectedSeverity === sev ? "all" : sev)}
                >
                  <div className="flex items-center gap-2">
                    <config.icon className={cn("h-4 w-4", config.color)} />
                    <span className="text-sm font-medium">{config.label}</span>
                  </div>
                  <span className="text-sm font-bold">{count}</span>
                </div>
              )
            })}
          </CardContent>
        </Card>
      </div>

      {/* Alert List */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Flagged Events</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <AnimatePresence mode="popLayout">
              {filteredEvents.map((event) => {
                const config = SEVERITY_CONFIG[event.severity]
                return (
                  <motion.div
                    key={event.id}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className={cn(
                      "rounded-xl border p-4 transition-colors cursor-pointer",
                      event.isResolved ? "border-gray-100 opacity-60" : "border-gray-100 hover:border-gray-200",
                      !event.isResolved && event.severity === FraudSeverity.CRITICAL && "border-error/20 bg-error/5"
                    )}
                    onClick={() => setSelectedEvent(event)}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        <div className={cn("rounded-lg p-2 shrink-0", config.bgColor)}>
                          <config.icon className="h-4 w-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <Badge variant={event.severity === FraudSeverity.CRITICAL ? "error" : event.severity === FraudSeverity.HIGH ? "warning" : event.severity === FraudSeverity.MEDIUM ? "pending" : "info"} size="sm">
                              {config.label}
                            </Badge>
                            <span className="text-xs text-text-muted">{event.id}</span>
                            {event.isResolved && (
                              <Badge variant="success" size="sm">Resolved</Badge>
                            )}
                          </div>
                          <p className="mt-1 text-sm font-medium text-text-primary">{event.type}</p>
                          <p className="mt-0.5 text-xs text-text-muted line-clamp-2">{event.description}</p>
                          <div className="mt-2 flex items-center gap-4 text-xs text-text-muted flex-wrap">
                            <span className="flex items-center gap-1"><User className="h-3 w-3" /> {event.userName}</span>
                            <span className="flex items-center gap-1"><Smartphone className="h-3 w-3" /> {event.device}</span>
                            <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {event.location}</span>
                            {event.amount && (
                              <span className="flex items-center gap-1"><DollarSign className="h-3 w-3" /> {formatCurrency(event.amount, event.currency || Currency.KES)}</span>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-xs text-text-muted">{timeAgo(event.createdAt)}</p>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>
        </CardContent>
      </Card>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={() => setSelectedEvent(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={cn("rounded-lg p-2", SEVERITY_CONFIG[selectedEvent.severity].bgColor)}>
                  {(() => { const Icon = SEVERITY_CONFIG[selectedEvent.severity].icon; return <Icon className="h-5 w-5" /> })()}
                </div>
                <div>
                  <h2 className="text-lg font-bold text-text-primary">{selectedEvent.type}</h2>
                  <p className="text-xs text-text-muted">{selectedEvent.id}</p>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <p className="text-sm text-text-muted">{selectedEvent.description}</p>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div><span className="text-text-muted">User:</span> <span className="font-medium">{selectedEvent.userName}</span></div>
                  <div><span className="text-text-muted">Device:</span> <span className="font-medium">{selectedEvent.device}</span></div>
                  <div><span className="text-text-muted">Location:</span> <span className="font-medium">{selectedEvent.location}</span></div>
                  <div><span className="text-text-muted">IP:</span> <span className="font-medium font-mono text-xs">{selectedEvent.ipAddress}</span></div>
                  {selectedEvent.amount && (
                    <div className="col-span-2"><span className="text-text-muted">Amount:</span> <span className="font-bold">{formatCurrency(selectedEvent.amount, selectedEvent.currency || Currency.KES)}</span></div>
                  )}
                </div>
              </div>

              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setSelectedEvent(null)}>Close</Button>
                {!selectedEvent.isResolved && (
                  <>
                    <Button variant="success" size="sm" onClick={() => handleMarkSafe(selectedEvent.id)}>
                      <CheckCircle2 className="h-4 w-4" /> Mark Safe
                    </Button>
                    <Button variant="danger" size="sm" onClick={() => handleBlockUser(selectedEvent.id)}>
                      <Ban className="h-4 w-4" /> Block User
                    </Button>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
