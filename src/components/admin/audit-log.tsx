"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Search,
  Download,
  ChevronDown,
  ChevronUp,
  Clock,
  User,
  Shield,
  Settings,
  CreditCard,
  ArrowUpRight,
  ArrowDownRight,
  Edit3,
  Trash2,
  Eye,
  LogIn,
  LogOut,
  Key,
  RefreshCw,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { cn, formatDateTime, timeAgo } from "@/lib/utils"

interface AuditLogEntry {
  id: string
  userId: string
  userName: string
  action: string
  actionType: "auth" | "transaction" | "admin" | "security" | "system" | "user"
  resource: string
  resourceId: string
  details: string
  ipAddress: string
  userAgent: string
  status: "success" | "failure" | "warning"
  oldValue?: string
  newValue?: string
  createdAt: Date
}

const MOCK_AUDIT_LOGS: AuditLogEntry[] = [
  { id: "AL001", userId: "U005", userName: "David Omondi", action: "USER_SUSPEND", actionType: "admin", resource: "User", resourceId: "U004", details: "Suspended user Grace Wanjiku for suspicious activity", ipAddress: "196.216.45.12", userAgent: "Chrome/120.0", status: "success", createdAt: new Date(Date.now() - 300000) },
  { id: "AL002", userId: "U001", userName: "James Mwangi", action: "LOGIN", actionType: "auth", resource: "Session", resourceId: "S042", details: "Successful login from Nairobi, Kenya", ipAddress: "196.216.78.55", userAgent: "Safari/17.0", status: "success", createdAt: new Date(Date.now() - 600000) },
  { id: "AL003", userId: "U002", userName: "Sarah Ochieng", action: "TRANSFER_CREATE", actionType: "transaction", resource: "Transaction", resourceId: "TXN-002", details: "Created USD to KES conversion for $250", ipAddress: "197.248.34.12", userAgent: "Chrome/120.0", status: "success", createdAt: new Date(Date.now() - 900000) },
  { id: "AL004", userId: "U014", userName: "Diana Auma", action: "LOGIN_FAILED", actionType: "auth", resource: "Session", resourceId: "S045", details: "Failed login attempt - invalid credentials (3rd attempt)", ipAddress: "197.248.12.88", userAgent: "Firefox/121.0", status: "failure", createdAt: new Date(Date.now() - 1200000) },
  { id: "AL005", userId: "U005", userName: "David Omondi", action: "FEE_UPDATE", actionType: "admin", resource: "Fee Rule", resourceId: "F001", details: "Updated KES Transfer Fee amount from 15 to 20", ipAddress: "196.216.45.12", userAgent: "Chrome/120.0", status: "success", oldValue: "15", newValue: "20", createdAt: new Date(Date.now() - 1800000) },
  { id: "AL006", userId: "U006", userName: "Faith Njeri", action: "2FA_ENABLE", actionType: "security", resource: "Security Settings", resourceId: "SEC006", details: "Enabled two-factor authentication via SMS", ipAddress: "102.89.23.44", userAgent: "Mobile App/2.1", status: "success", createdAt: new Date(Date.now() - 2400000) },
  { id: "AL007", userId: "U009", userName: "Brian Kipchoge", action: "TRANSFER_CREATE", actionType: "transaction", resource: "Transaction", resourceId: "TXN-007", details: "Bill payment - KPLC KSh 8,500", ipAddress: "196.216.90.12", userAgent: "Mobile App/2.1", status: "success", createdAt: new Date(Date.now() - 3600000) },
  { id: "AL008", userId: "SYSTEM", userName: "System", action: "EXCHANGE_RATE_UPDATE", actionType: "system", resource: "Exchange Rate", resourceId: "ER001", details: "Auto-updated USD/KES rate from 129.90 to 130.15", ipAddress: "internal", userAgent: "MJ-Wallet-Service/1.0", status: "success", oldValue: "129.90", newValue: "130.15", createdAt: new Date(Date.now() - 4200000) },
  { id: "AL009", userId: "U003", userName: "Michael Kamau", action: "PASSWORD_RESET", actionType: "security", resource: "User", resourceId: "U003", details: "Password reset requested via email", ipAddress: "197.248.56.33", userAgent: "Chrome/120.0", status: "success", createdAt: new Date(Date.now() - 5400000) },
  { id: "AL010", userId: "U011", userName: "Robert Kiptoo", action: "WALLET_CREATE", actionType: "user", resource: "Wallet", resourceId: "W023", details: "Created new USD wallet", ipAddress: "102.89.23.44", userAgent: "Mobile App/2.1", status: "success", createdAt: new Date(Date.now() - 7200000) },
  { id: "AL011", userId: "U005", userName: "David Omondi", action: "RATE_OVERRIDE", actionType: "admin", resource: "Exchange Rate", resourceId: "ER002", details: "Manual rate override: USD/KES set to 130.45", ipAddress: "196.216.45.12", userAgent: "Chrome/120.0", status: "warning", oldValue: "130.15", newValue: "130.45", createdAt: new Date(Date.now() - 8400000) },
  { id: "AL012", userId: "U007", userName: "Peter Otieno", action: "TRANSFER_FAILED", actionType: "transaction", resource: "Transaction", resourceId: "TXN-014", details: "Transfer to unknown recipient cancelled by system", ipAddress: "196.216.56.33", userAgent: "Mobile App/2.1", status: "failure", createdAt: new Date(Date.now() - 9600000) },
  { id: "AL013", userId: "U001", userName: "James Mwangi", action: "KYC_SUBMIT", actionType: "user", resource: "KYC", resourceId: "KYC001", details: "Submitted ID document for verification", ipAddress: "196.216.78.55", userAgent: "Mobile App/2.1", status: "success", createdAt: new Date(Date.now() - 10800000) },
  { id: "AL014", userId: "SYSTEM", userName: "System", action: "FRAUD_ALERT", actionType: "system", resource: "Fraud Event", resourceId: "FRD-001", details: "Auto-flagged transaction TXN-003: large amount exceeds daily limit", ipAddress: "internal", userAgent: "MJ-Fraud-Engine/1.0", status: "warning", createdAt: new Date(Date.now() - 12000000) },
  { id: "AL015", userId: "U005", userName: "David Omondi", action: "USER_UNFREEZE", actionType: "admin", resource: "User", resourceId: "U008", details: "Unfroze user Lucy Akinyi after investigation", ipAddress: "196.216.45.12", userAgent: "Chrome/120.0", status: "success", createdAt: new Date(Date.now() - 14400000) },
  { id: "AL016", userId: "U012", userName: "Nancy Chebet", action: "BENEFICIARY_ADD", actionType: "user", resource: "Beneficiary", resourceId: "B015", details: "Added new beneficiary: St. Mary's Academy", ipAddress: "196.216.90.12", userAgent: "Mobile App/2.1", status: "success", createdAt: new Date(Date.now() - 18000000) },
  { id: "AL017", userId: "U014", userName: "Diana Auma", action: "LOGIN_FAILED", actionType: "auth", resource: "Session", resourceId: "S048", details: "Failed login - account locked after 5 failed attempts", ipAddress: "197.248.12.88", userAgent: "Chrome/120.0", status: "failure", createdAt: new Date(Date.now() - 21600000) },
  { id: "AL018", userId: "U005", userName: "David Omondi", action: "MERCHANT_VERIFY", actionType: "admin", resource: "Merchant", resourceId: "M003", details: "Verified merchant account for Peter Otieno", ipAddress: "196.216.45.12", userAgent: "Chrome/120.0", status: "success", createdAt: new Date(Date.now() - 25200000) },
  { id: "AL019", userId: "SYSTEM", userName: "System", action: "BACKUP_COMPLETE", actionType: "system", resource: "Database", resourceId: "DB001", details: "Daily backup completed successfully. Size: 2.3GB", ipAddress: "internal", userAgent: "MJ-Backup-Service/1.0", status: "success", createdAt: new Date(Date.now() - 28800000) },
  { id: "AL020", userId: "U010", userName: "Alice Wambui", action: "ACCOUNT_CREATE", actionType: "user", resource: "User", resourceId: "U010", details: "New user account created via web registration", ipAddress: "45.33.101.77", userAgent: "Chrome/120.0", status: "success", createdAt: new Date(Date.now() - 36000000) },
]

const ACTION_TYPE_CONFIG: Record<string, { label: string; icon: typeof Shield; color: string }> = {
  auth: { label: "Auth", icon: Key, color: "bg-electric/10 text-electric" },
  transaction: { label: "Transaction", icon: CreditCard, color: "bg-teal/10 text-teal" },
  admin: { label: "Admin", icon: Settings, color: "bg-warning/10 text-amber-700" },
  security: { label: "Security", icon: Shield, color: "bg-error/10 text-error" },
  system: { label: "System", icon: RefreshCw, color: "bg-gray-100 text-text-muted" },
  user: { label: "User", icon: User, color: "bg-success/10 text-success" },
}

const STATUS_CONFIG = {
  success: { label: "Success", icon: CheckCircle2, color: "text-success" },
  failure: { label: "Failed", icon: AlertTriangle, color: "text-error" },
  warning: { label: "Warning", icon: AlertTriangle, color: "text-warning" },
}

const ACTION_TYPE_FILTERS = [
  { value: "all", label: "All Actions" },
  { value: "auth", label: "Authentication" },
  { value: "transaction", label: "Transactions" },
  { value: "admin", label: "Admin" },
  { value: "security", label: "Security" },
  { value: "system", label: "System" },
  { value: "user", label: "User" },
]

export function AuditLog() {
  const [search, setSearch] = useState("")
  const [actionFilter, setActionFilter] = useState("all")
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set())

  const filteredLogs = useMemo(() => {
    return MOCK_AUDIT_LOGS.filter((log) => {
      const matchesSearch =
        search === "" ||
        log.userName.toLowerCase().includes(search.toLowerCase()) ||
        log.action.toLowerCase().includes(search.toLowerCase()) ||
        log.resource.toLowerCase().includes(search.toLowerCase()) ||
        log.details.toLowerCase().includes(search.toLowerCase())
      const matchesType = actionFilter === "all" || log.actionType === actionFilter
      return matchesSearch && matchesType
    })
  }, [search, actionFilter])

  const toggleRow = (id: string) => {
    setExpandedRows((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Audit Log</h1>
          <p className="text-sm text-text-muted">{MOCK_AUDIT_LOGS.length} entries recorded</p>
        </div>
        <Button variant="outline" size="sm">
          <Download className="h-4 w-4" /> Export Log
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex-1">
              <Input
                placeholder="Search by user, action, or resource..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                leftIcon={<Search className="h-4 w-4" />}
              />
            </div>
            <select
              value={actionFilter}
              onChange={(e) => setActionFilter(e.target.value)}
              className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-electric"
            >
              {ACTION_TYPE_FILTERS.map((f) => (
                <option key={f.value} value={f.value}>{f.label}</option>
              ))}
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Log Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="px-6 py-4 text-left font-medium text-text-muted w-8"></th>
                <th className="px-6 py-4 text-left font-medium text-text-muted">Timestamp</th>
                <th className="px-6 py-4 text-left font-medium text-text-muted">User</th>
                <th className="px-6 py-4 text-left font-medium text-text-muted">Action</th>
                <th className="px-6 py-4 text-left font-medium text-text-muted">Resource</th>
                <th className="px-6 py-4 text-left font-medium text-text-muted">Details</th>
                <th className="px-6 py-4 text-left font-medium text-text-muted">IP</th>
                <th className="px-6 py-4 text-center font-medium text-text-muted">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.map((log) => {
                const typeConfig = ACTION_TYPE_CONFIG[log.actionType]
                const statusConfig = STATUS_CONFIG[log.status]
                const isExpanded = expandedRows.has(log.id)
                const TypeIcon = typeConfig.icon
                const StatusIcon = statusConfig.icon

                return (
                  <motion.tr
                    key={log.id}
                    layout
                    className="border-b border-gray-50 hover:bg-bg transition-colors"
                  >
                    <td className="px-6 py-3">
                      <button
                        onClick={() => toggleRow(log.id)}
                        className="text-text-muted hover:text-text-primary"
                      >
                        {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                      </button>
                    </td>
                    <td className="px-6 py-3 text-xs text-text-muted whitespace-nowrap">
                      <div>{formatDateTime(log.createdAt)}</div>
                      <div className="text-[11px] opacity-70">{timeAgo(log.createdAt)}</div>
                    </td>
                    <td className="px-6 py-3">
                      <span className="font-medium text-text-primary">{log.userName}</span>
                    </td>
                    <td className="px-6 py-3">
                      <div className="flex items-center gap-2">
                        <div className={cn("rounded-md p-1", typeConfig.color)}>
                          <TypeIcon className="h-3 w-3" />
                        </div>
                        <span className="font-mono text-xs font-medium">{log.action}</span>
                      </div>
                    </td>
                    <td className="px-6 py-3 text-text-muted">{log.resource}</td>
                    <td className="px-6 py-3 text-text-muted max-w-[200px] truncate">{log.details}</td>
                    <td className="px-6 py-3 font-mono text-xs text-text-muted">{log.ipAddress}</td>
                    <td className="px-6 py-3 text-center">
                      <div className={cn("flex items-center justify-center gap-1", statusConfig.color)}>
                        <StatusIcon className="h-3.5 w-3.5" />
                        <span className="text-xs font-medium">{statusConfig.label}</span>
                      </div>
                    </td>
                  </motion.tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {/* Expanded Details */}
        <AnimatePresence>
          {filteredLogs.map((log) => {
            if (!expandedRows.has(log.id)) return null
            return (
              <motion.div
                key={`detail-${log.id}`}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="border-t border-gray-100 overflow-hidden"
              >
                <div className="px-6 py-4 bg-bg/50">
                  <div className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
                    <div>
                      <span className="text-text-muted">Log ID:</span>
                      <p className="font-mono text-xs font-medium">{log.id}</p>
                    </div>
                    <div>
                      <span className="text-text-muted">User Agent:</span>
                      <p className="font-mono text-xs font-medium">{log.userAgent}</p>
                    </div>
                    <div>
                      <span className="text-text-muted">Resource ID:</span>
                      <p className="font-mono text-xs font-medium">{log.resourceId}</p>
                    </div>
                    <div>
                      <span className="text-text-muted">IP Address:</span>
                      <p className="font-mono text-xs font-medium">{log.ipAddress}</p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-text-muted">{log.details}</p>
                  {(log.oldValue || log.newValue) && (
                    <div className="mt-2 flex items-center gap-2 text-xs">
                      {log.oldValue && (
                        <span className="rounded bg-error/10 px-2 py-1 text-error line-through">{log.oldValue}</span>
                      )}
                      {log.oldValue && log.newValue && <span className="text-text-muted">→</span>}
                      {log.newValue && (
                        <span className="rounded bg-success/10 px-2 py-1 text-success">{log.newValue}</span>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </Card>
    </div>
  )
}
