"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Search,
  Download,
  Filter,
  TrendingUp,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  RefreshCw,
  DollarSign,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
} from "lucide-react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { formatCurrency, cn, formatDate, timeAgo } from "@/lib/utils"
import { Currency, TransactionType, TransactionStatus } from "@/types"

interface MockTransaction {
  id: string
  type: TransactionType
  status: TransactionStatus
  amount: number
  fee: number
  currency: Currency
  description: string
  senderName: string
  receiverName: string
  createdAt: Date
  flagged: boolean
  flagReason?: string
}

const MOCK_TRANSACTIONS: MockTransaction[] = [
  { id: "TXN-001", type: TransactionType.SEND, status: TransactionStatus.COMPLETED, amount: 45000, fee: 15, currency: Currency.KES, description: "Rent payment", senderName: "James Mwangi", receiverName: "Landlord Peter", createdAt: new Date(Date.now() - 300000), flagged: false },
  { id: "TXN-002", type: TransactionType.CONVERSION, status: TransactionStatus.COMPLETED, amount: 250, fee: 2, currency: Currency.USD, description: "KES to USD conversion", senderName: "Sarah Ochieng", receiverName: "Self", createdAt: new Date(Date.now() - 600000), flagged: false },
  { id: "TXN-003", type: TransactionType.SEND, status: TransactionStatus.COMPLETED, amount: 1500000, fee: 50, currency: Currency.KES, description: "Business payment", senderName: "Robert Kiptoo", receiverName: "Supplier Ltd", createdAt: new Date(Date.now() - 900000), flagged: true, flagReason: "Large transaction exceeds daily limit" },
  { id: "TXN-004", type: TransactionType.WITHDRAWAL, status: TransactionStatus.PENDING, amount: 50000, fee: 25, currency: Currency.KES, description: "Bank withdrawal", senderName: "Grace Wanjiku", receiverName: "KCB Bank", createdAt: new Date(Date.now() - 1200000), flagged: false },
  { id: "TXN-005", type: TransactionType.DEPOSIT, status: TransactionStatus.COMPLETED, amount: 1200, fee: 0, currency: Currency.USD, description: "M-Pesa deposit", senderName: "Faith Njeri", receiverName: "Self", createdAt: new Date(Date.now() - 1800000), flagged: true, flagReason: "Unusual deposit pattern detected" },
  { id: "TXN-006", type: TransactionType.SEND, status: TransactionStatus.FAILED, amount: 25000, fee: 15, currency: Currency.KES, description: "Failed transfer", senderName: "David Omondi", receiverName: "Lucy Akinyi", createdAt: new Date(Date.now() - 2400000), flagged: false },
  { id: "TXN-007", type: TransactionType.PAYMENT, status: TransactionStatus.COMPLETED, amount: 8500, fee: 10, currency: Currency.KES, description: "KPLC bill payment", senderName: "Brian Kipchoge", receiverName: "Kenya Power", createdAt: new Date(Date.now() - 3600000), flagged: false },
  { id: "TXN-008", type: TransactionType.SEND, status: TransactionStatus.COMPLETED, amount: 3200000, fee: 100, currency: Currency.KES, description: "Corporate transfer", senderName: "Alice Wambui", receiverName: "MultiChoice EA", createdAt: new Date(Date.now() - 4200000), flagged: true, flagReason: "Suspicious recipient pattern" },
  { id: "TXN-009", type: TransactionType.WITHDRAWAL, status: TransactionStatus.COMPLETED, amount: 800, fee: 1, currency: Currency.USD, description: "ATM withdrawal", senderName: "Samuel Karanja", receiverName: "ATM 0042", createdAt: new Date(Date.now() - 5400000), flagged: false },
  { id: "TXN-010", type: TransactionType.RECEIVE, status: TransactionStatus.COMPLETED, amount: 125000, fee: 0, currency: Currency.KES, description: "Salary deposit", senderName: "Safaricom PLC", receiverName: "Nancy Chebet", createdAt: new Date(Date.now() - 7200000), flagged: false },
  { id: "TXN-011", type: TransactionType.SEND, status: TransactionStatus.COMPLETED, amount: 78000, fee: 25, currency: Currency.KES, description: "School fees", senderName: "Kevin Mutua", receiverName: "St. Mary's Academy", createdAt: new Date(Date.now() - 9000000), flagged: false },
  { id: "TXN-012", type: TransactionType.CONVERSION, status: TransactionStatus.COMPLETED, amount: 500, fee: 2, currency: Currency.USD, description: "USD to KES conversion", senderName: "Robert Kiptoo", receiverName: "Self", createdAt: new Date(Date.now() - 10800000), flagged: true, flagReason: "Multiple conversions in short period" },
  { id: "TXN-013", type: TransactionType.PAYMENT, status: TransactionStatus.COMPLETED, amount: 3500, fee: 10, currency: Currency.KES, description: "Water bill", senderName: "Diana Auma", receiverName: "Nairobi Water", createdAt: new Date(Date.now() - 14400000), flagged: false },
  { id: "TXN-014", type: TransactionType.SEND, status: TransactionStatus.CANCELLED, amount: 200000, fee: 0, currency: Currency.KES, description: "Cancelled transfer", senderName: "Peter Otieno", receiverName: "Unknown Recipient", createdAt: new Date(Date.now() - 18000000), flagged: true, flagReason: "Recipient not in beneficiary list" },
  { id: "TXN-015", type: TransactionType.DEPOSIT, status: TransactionStatus.COMPLETED, amount: 450000, fee: 0, currency: Currency.KES, description: "Large cash deposit", senderName: "Michael Kamau", receiverName: "Self", createdAt: new Date(Date.now() - 21600000), flagged: true, flagReason: "Amount requires enhanced due diligence" },
]

const VOLUME_BY_CURRENCY_DATA = [
  { name: "Mon", kes: 4200000, usd: 32000 },
  { name: "Tue", kes: 3800000, usd: 29000 },
  { name: "Wed", kes: 5500000, usd: 42000 },
  { name: "Thu", kes: 4700000, usd: 36000 },
  { name: "Fri", kes: 6200000, usd: 48000 },
  { name: "Sat", kes: 5800000, usd: 44500 },
  { name: "Sun", kes: 3100000, usd: 24000 },
]

const SUMMARY_STATS = {
  [Currency.KES]: { volume: 33300000, count: 12845, avg: 2592, fees: 425670 },
  [Currency.USD]: { volume: 255500, count: 1823, avg: 140, fees: 3245 },
}

const STATUS_ICON: Record<string, typeof CheckCircle2> = {
  COMPLETED: CheckCircle2,
  PENDING: Clock,
  FAILED: XCircle,
  CANCELLED: AlertCircle,
}

export function TransactionMonitor() {
  const [search, setSearch] = useState("")
  const [currencyFilter, setCurrencyFilter] = useState<string>("all")
  const [typeFilter, setTypeFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [showFlaggedOnly, setShowFlaggedOnly] = useState(false)

  const filteredTransactions = useMemo(() => {
    return MOCK_TRANSACTIONS.filter((tx) => {
      const matchesSearch =
        search === "" ||
        tx.id.toLowerCase().includes(search.toLowerCase()) ||
        tx.senderName.toLowerCase().includes(search.toLowerCase()) ||
        tx.receiverName.toLowerCase().includes(search.toLowerCase())
      const matchesCurrency = currencyFilter === "all" || tx.currency === currencyFilter
      const matchesType = typeFilter === "all" || tx.type === typeFilter
      const matchesStatus = statusFilter === "all" || tx.status === statusFilter
      const matchesFlagged = !showFlaggedOnly || tx.flagged
      return matchesSearch && matchesCurrency && matchesType && matchesStatus && matchesFlagged
    })
  }, [search, currencyFilter, typeFilter, statusFilter, showFlaggedOnly])

  const flaggedCount = MOCK_TRANSACTIONS.filter((tx) => tx.flagged).length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Transaction Monitor</h1>
          <p className="text-sm text-text-muted">
            Real-time transaction monitoring and analysis
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4" />
            Refresh
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {([Currency.KES, Currency.USD] as const).map((cur) => {
          const stats = SUMMARY_STATS[cur]
          return (
            <Card key={cur} className="p-5">
              <div className="flex items-center gap-2 mb-3">
                <div className={cn(
                  "rounded-lg px-2 py-1 text-xs font-bold",
                  cur === Currency.KES ? "bg-electric/10 text-electric" : "bg-success/10 text-success"
                )}>
                  {cur}
                </div>
                <span className="text-sm font-medium text-text-primary">Summary</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-text-muted">Volume</p>
                  <p className="text-lg font-bold text-text-primary">{formatCurrency(stats.volume, cur)}</p>
                </div>
                <div>
                  <p className="text-xs text-text-muted">Transactions</p>
                  <p className="text-lg font-bold text-text-primary">{stats.count.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-xs text-text-muted">Avg. Value</p>
                  <p className="text-lg font-bold text-text-primary">{formatCurrency(stats.avg, cur)}</p>
                </div>
                <div>
                  <p className="text-xs text-text-muted">Fees Collected</p>
                  <p className="text-lg font-bold text-text-primary">{formatCurrency(stats.fees, cur)}</p>
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Volume Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Transaction Volume by Currency (This Week)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={VOLUME_BY_CURRENCY_DATA} barGap={2}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `${(v / 1000000).toFixed(0)}M`} />
                <Tooltip
                  contentStyle={{ backgroundColor: "white", border: "1px solid #E2E8F0", borderRadius: "12px" }}
                  formatter={((value: any, name: any) => [
                    name === "kes" ? formatCurrency(Number(value), Currency.KES) : formatCurrency(Number(value), Currency.USD),
                    name === "kes" ? "KES" : "USD",
                  ]) as any}
                />
                <Bar dataKey="kes" fill="#1769FF" radius={[4, 4, 0, 0]} name="kes" />
                <Bar dataKey="usd" fill="#12B8A6" radius={[4, 4, 0, 0]} name="usd" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Filters & Alert Banner */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-3">
            {flaggedCount > 0 && (
              <button
                onClick={() => setShowFlaggedOnly(!showFlaggedOnly)}
                className={cn(
                  "flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors",
                  showFlaggedOnly
                    ? "bg-error/10 text-error border border-error/20"
                    : "bg-warning/5 text-amber-700 border border-warning/20 hover:bg-warning/10"
                )}
              >
                <AlertTriangle className="h-4 w-4" />
                {flaggedCount} flagged transactions
                <span className="text-xs opacity-75">
                  ({showFlaggedOnly ? "showing flagged" : "click to filter"})
                </span>
              </button>
            )}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex-1">
                <Input
                  placeholder="Search transactions..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  leftIcon={<Search className="h-4 w-4" />}
                />
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <select
                  value={currencyFilter}
                  onChange={(e) => setCurrencyFilter(e.target.value)}
                  className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm"
                >
                  <option value="all">All Currencies</option>
                  <option value="KES">KES</option>
                  <option value="USD">USD</option>
                </select>
                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm"
                >
                  <option value="all">All Types</option>
                  {Object.values(TransactionType).map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm"
                >
                  <option value="all">All Status</option>
                  {Object.values(TransactionStatus).map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Transactions Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="px-6 py-4 text-left font-medium text-text-muted">ID</th>
                <th className="px-6 py-4 text-left font-medium text-text-muted">Type</th>
                <th className="px-6 py-4 text-left font-medium text-text-muted">From / To</th>
                <th className="px-6 py-4 text-right font-medium text-text-muted">Amount</th>
                <th className="px-6 py-4 text-right font-medium text-text-muted">Fee</th>
                <th className="px-6 py-4 text-left font-medium text-text-muted">Status</th>
                <th className="px-6 py-4 text-left font-medium text-text-muted">Time</th>
                <th className="px-6 py-4 text-left font-medium text-text-muted">Flag</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((tx) => {
                const StatusIcon = STATUS_ICON[tx.status] || Clock
                return (
                  <tr key={tx.id} className={cn(
                    "border-b border-gray-50 hover:bg-bg transition-colors",
                    tx.flagged && "bg-warning/5"
                  )}>
                    <td className="px-6 py-3 font-mono text-xs text-text-muted">{tx.id}</td>
                    <td className="px-6 py-3">
                      <Badge variant={tx.type === TransactionType.SEND || tx.type === TransactionType.WITHDRAWAL ? "error" : "success"} size="sm">
                        {tx.type}
                      </Badge>
                    </td>
                    <td className="px-6 py-3">
                      <p className="text-text-primary">{tx.senderName}</p>
                      <p className="text-xs text-text-muted">→ {tx.receiverName}</p>
                    </td>
                    <td className="px-6 py-3 text-right font-semibold text-text-primary">
                      {formatCurrency(tx.amount, tx.currency)}
                    </td>
                    <td className="px-6 py-3 text-right text-text-muted">
                      {tx.fee > 0 ? formatCurrency(tx.fee, tx.currency) : "—"}
                    </td>
                    <td className="px-6 py-3">
                      <div className="flex items-center gap-1.5">
                        <StatusIcon className={cn(
                          "h-3.5 w-3.5",
                          tx.status === "COMPLETED" && "text-success",
                          tx.status === "PENDING" && "text-warning",
                          tx.status === "FAILED" && "text-error",
                          tx.status === "CANCELLED" && "text-text-muted"
                        )} />
                        <span className="text-xs font-medium">{tx.status}</span>
                      </div>
                    </td>
                    <td className="px-6 py-3 text-text-muted text-xs">{timeAgo(tx.createdAt)}</td>
                    <td className="px-6 py-3">
                      {tx.flagged && (
                        <div className="flex items-center gap-1">
                          <AlertTriangle className="h-3.5 w-3.5 text-warning" />
                          <span className="text-xs text-warning max-w-[160px] truncate block">{tx.flagReason}</span>
                        </div>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        {filteredTransactions.length === 0 && (
          <div className="py-12 text-center text-sm text-text-muted">
            No transactions match your filters.
          </div>
        )}
      </Card>
    </div>
  )
}
