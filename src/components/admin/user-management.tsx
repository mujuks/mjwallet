"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Search,
  MoreHorizontal,
  Eye,
  Ban,
  Snowflake,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Filter,
  Download,
  UserCheck,
  UserX,
  Clock,
  Shield,
} from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, type DropdownMenuItem } from "@/components/ui/dropdown-menu"
import { cn, formatDate, timeAgo } from "@/lib/utils"
import { Currency, UserRole } from "@/types"

interface MockUser {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  role: UserRole
  status: "active" | "suspended" | "frozen" | "pending"
  joinedAt: Date
  lastActiveAt: Date
  totalTransactions: number
  totalVolume: number
  currency: Currency
}

const MOCK_USERS: MockUser[] = [
  { id: "U001", firstName: "James", lastName: "Mwangi", email: "james.mwangi@gmail.com", phone: "+254 712 345 678", role: UserRole.CUSTOMER, status: "active", joinedAt: new Date("2024-01-15"), lastActiveAt: new Date(Date.now() - 300000), totalTransactions: 245, totalVolume: 2340000, currency: Currency.KES },
  { id: "U002", firstName: "Sarah", lastName: "Ochieng", email: "sarah.o@outlook.com", phone: "+254 723 456 789", role: UserRole.MERCHANT, status: "active", joinedAt: new Date("2024-02-20"), lastActiveAt: new Date(Date.now() - 600000), totalTransactions: 1823, totalVolume: 15600000, currency: Currency.KES },
  { id: "U003", firstName: "Michael", lastName: "Kamau", email: "michael.k@yahoo.com", phone: "+254 734 567 890", role: UserRole.CUSTOMER, status: "active", joinedAt: new Date("2024-03-10"), lastActiveAt: new Date(Date.now() - 1800000), totalTransactions: 89, totalVolume: 456000, currency: Currency.KES },
  { id: "U004", firstName: "Grace", lastName: "Wanjiku", email: "grace.w@gmail.com", phone: "+254 745 678 901", role: UserRole.CUSTOMER, status: "suspended", joinedAt: new Date("2024-01-28"), lastActiveAt: new Date("2025-06-15"), totalTransactions: 12, totalVolume: 89000, currency: Currency.KES },
  { id: "U005", firstName: "David", lastName: "Omondi", email: "david.o@company.co.ke", phone: "+254 756 789 012", role: UserRole.ADMIN, status: "active", joinedAt: new Date("2023-12-01"), lastActiveAt: new Date(Date.now() - 120000), totalTransactions: 0, totalVolume: 0, currency: Currency.KES },
  { id: "U006", firstName: "Faith", lastName: "Njeri", email: "faith.n@gmail.com", phone: "+254 767 890 123", role: UserRole.CUSTOMER, status: "active", joinedAt: new Date("2024-04-05"), lastActiveAt: new Date(Date.now() - 7200000), totalTransactions: 312, totalVolume: 5670000, currency: Currency.USD },
  { id: "U007", firstName: "Peter", lastName: "Otieno", email: "peter.o@business.com", phone: "+254 778 901 234", role: UserRole.MERCHANT, status: "active", joinedAt: new Date("2024-02-14"), lastActiveAt: new Date(Date.now() - 3600000), totalTransactions: 956, totalVolume: 8900000, currency: Currency.KES },
  { id: "U008", firstName: "Lucy", lastName: "Akinyi", email: "lucy.a@proton.me", phone: "+254 789 012 345", role: UserRole.CUSTOMER, status: "frozen", joinedAt: new Date("2024-05-20"), lastActiveAt: new Date("2025-07-01"), totalTransactions: 45, totalVolume: 234000, currency: Currency.KES },
  { id: "U009", firstName: "Brian", lastName: "Kipchoge", email: "brian.k@gmail.com", phone: "+254 790 123 456", role: UserRole.CUSTOMER, status: "active", joinedAt: new Date("2024-06-01"), lastActiveAt: new Date(Date.now() - 600000), totalTransactions: 178, totalVolume: 1230000, currency: Currency.KES },
  { id: "U010", firstName: "Alice", lastName: "Wambui", email: "alice.w@outlook.com", phone: "+254 701 234 567", role: UserRole.CUSTOMER, status: "pending", joinedAt: new Date(Date.now() - 86400000), lastActiveAt: new Date(Date.now() - 86400000), totalTransactions: 0, totalVolume: 0, currency: Currency.KES },
  { id: "U011", firstName: "Robert", lastName: "Kiptoo", email: "robert.k@gmail.com", phone: "+254 712 876 543", role: UserRole.MERCHANT, status: "active", joinedAt: new Date("2024-01-10"), lastActiveAt: new Date(Date.now() - 1800000), totalTransactions: 2340, totalVolume: 23400000, currency: Currency.USD },
  { id: "U012", firstName: "Nancy", lastName: "Chebet", email: "nancy.c@yahoo.com", phone: "+254 723 987 654", role: UserRole.CUSTOMER, status: "active", joinedAt: new Date("2024-07-15"), lastActiveAt: new Date(Date.now() - 14400000), totalTransactions: 34, totalVolume: 178000, currency: Currency.KES },
  { id: "U013", firstName: "Samuel", lastName: "Karanja", email: "samuel.k@gmail.com", phone: "+254 734 098 765", role: UserRole.CUSTOMER, status: "active", joinedAt: new Date("2024-03-22"), lastActiveAt: new Date(Date.now() - 2400000), totalTransactions: 567, totalVolume: 7890000, currency: Currency.KES },
  { id: "U014", firstName: "Diana", lastName: "Auma", email: "diana.a@company.co.ke", phone: "+254 745 109 876", role: UserRole.MERCHANT, status: "suspended", joinedAt: new Date("2024-02-28"), lastActiveAt: new Date("2025-05-20"), totalTransactions: 123, totalVolume: 3450000, currency: Currency.KES },
  { id: "U015", firstName: "Kevin", lastName: "Mutua", email: "kevin.m@gmail.com", phone: "+254 756 210 987", role: UserRole.CUSTOMER, status: "active", joinedAt: new Date("2024-08-01"), lastActiveAt: new Date(Date.now() - 4800000), totalTransactions: 21, totalVolume: 98000, currency: Currency.USD },
]

const ITEMS_PER_PAGE = 8

const STATUS_CONFIG = {
  active: { label: "Active", variant: "success" as const, icon: UserCheck },
  suspended: { label: "Suspended", variant: "error" as const, icon: UserX },
  frozen: { label: "Frozen", variant: "info" as const, icon: Snowflake },
  pending: { label: "Pending", variant: "pending" as const, icon: Clock },
}

const ROLE_OPTIONS = [
  { value: "all", label: "All Roles" },
  { value: UserRole.CUSTOMER, label: "Customer" },
  { value: UserRole.MERCHANT, label: "Merchant" },
  { value: UserRole.ADMIN, label: "Admin" },
]

export function UserManagement() {
  const [search, setSearch] = useState("")
  const [roleFilter, setRoleFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedUser, setSelectedUser] = useState<MockUser | null>(null)

  const filteredUsers = useMemo(() => {
    return MOCK_USERS.filter((user) => {
      const matchesSearch =
        search === "" ||
        `${user.firstName} ${user.lastName}`.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase()) ||
        user.phone.includes(search)
      const matchesRole = roleFilter === "all" || user.role === roleFilter
      const matchesStatus = statusFilter === "all" || user.status === statusFilter
      return matchesSearch && matchesRole && matchesStatus
    })
  }, [search, roleFilter, statusFilter])

  const totalPages = Math.ceil(filteredUsers.length / ITEMS_PER_PAGE)
  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">User Management</h1>
          <p className="text-sm text-text-muted">
            {MOCK_USERS.length} total users · {filteredUsers.length} matching
          </p>
        </div>
        <Button variant="outline" size="sm">
          <Download className="h-4 w-4" />
          Export CSV
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex-1">
              <Input
                placeholder="Search by name, email, or phone..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setCurrentPage(1) }}
                leftIcon={<Search className="h-4 w-4" />}
              />
            </div>
            <div className="flex items-center gap-2">
              <select
                value={roleFilter}
                onChange={(e) => { setRoleFilter(e.target.value); setCurrentPage(1) }}
                className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-electric"
              >
                {ROLE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
              <select
                value={statusFilter}
                onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1) }}
                className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-electric"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="suspended">Suspended</option>
                <option value="frozen">Frozen</option>
                <option value="pending">Pending</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="px-6 py-4 text-left font-medium text-text-muted">Name</th>
                <th className="px-6 py-4 text-left font-medium text-text-muted">Email</th>
                <th className="px-6 py-4 text-left font-medium text-text-muted">Phone</th>
                <th className="px-6 py-4 text-left font-medium text-text-muted">Role</th>
                <th className="px-6 py-4 text-left font-medium text-text-muted">Status</th>
                <th className="px-6 py-4 text-left font-medium text-text-muted">Joined</th>
                <th className="px-6 py-4 text-left font-medium text-text-muted">Last Active</th>
                <th className="px-6 py-4 text-right font-medium text-text-muted">Actions</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence mode="popLayout">
                {paginatedUsers.map((user) => {
                  const statusConfig = STATUS_CONFIG[user.status]
                  const userActions: (DropdownMenuItem | "divider")[] = [
                    { label: "View Details", icon: <Eye className="h-4 w-4" />, onClick: () => setSelectedUser(user) },
                    "divider",
                    ...(user.status === "active"
                      ? ([
                          { label: "Suspend", icon: <Ban className="h-4 w-4" />, onClick: () => {} },
                          { label: "Freeze", icon: <Snowflake className="h-4 w-4" />, onClick: () => {} },
                        ] as (DropdownMenuItem | "divider")[])
                      : []),
                    ...(user.status === "suspended" || user.status === "frozen"
                      ? ([{ label: "Reactivate", icon: <UserCheck className="h-4 w-4" />, onClick: () => {} }] as (DropdownMenuItem | "divider")[])
                      : []),
                    "divider",
                    { label: "Delete User", icon: <Trash2 className="h-4 w-4" />, onClick: () => {}, danger: true },
                  ]

                  return (
                    <motion.tr
                      key={user.id}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="border-b border-gray-50 hover:bg-bg transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-electric/10 text-xs font-bold text-electric">
                            {user.firstName[0]}{user.lastName[0]}
                          </div>
                          <div>
                            <p className="font-medium text-text-primary">
                              {user.firstName} {user.lastName}
                            </p>
                            <p className="text-xs text-text-muted">ID: {user.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-text-muted">{user.email}</td>
                      <td className="px-6 py-4 text-text-muted">{user.phone}</td>
                      <td className="px-6 py-4">
                        <Badge variant={user.role === UserRole.ADMIN ? "info" : user.role === UserRole.MERCHANT ? "warning" : "neutral"}>
                          {user.role}
                        </Badge>
                      </td>
                      <td className="px-6 py-4">
                        <Badge variant={statusConfig.variant}>
                          {statusConfig.label}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-text-muted">{formatDate(user.joinedAt)}</td>
                      <td className="px-6 py-4 text-text-muted">{timeAgo(user.lastActiveAt)}</td>
                      <td className="px-6 py-4 text-right">
                        <DropdownMenu
                          trigger={
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          }
                          items={userActions}
                          align="right"
                        />
                      </td>
                    </motion.tr>
                  )
                })}
              </AnimatePresence>
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between border-t border-gray-100 px-6 py-4">
          <p className="text-sm text-text-muted">
            Showing {(currentPage - 1) * ITEMS_PER_PAGE + 1}–
            {Math.min(currentPage * ITEMS_PER_PAGE, filteredUsers.length)} of{" "}
            {filteredUsers.length}
          </p>
          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={cn(
                  "h-8 w-8 rounded-lg text-sm font-medium transition-colors",
                  currentPage === page
                    ? "bg-navy text-white"
                    : "text-text-muted hover:bg-gray-100"
                )}
              >
                {page}
              </button>
            ))}
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Card>

      {/* User Detail Modal Placeholder */}
      <AnimatePresence>
        {selectedUser && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={() => setSelectedUser(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-electric/10 text-lg font-bold text-electric">
                  {selectedUser.firstName[0]}{selectedUser.lastName[0]}
                </div>
                <div>
                  <h2 className="text-lg font-bold text-text-primary">
                    {selectedUser.firstName} {selectedUser.lastName}
                  </h2>
                  <p className="text-sm text-text-muted">{selectedUser.email}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><span className="text-text-muted">Phone:</span> <span className="font-medium">{selectedUser.phone}</span></div>
                <div><span className="text-text-muted">Role:</span> <span className="font-medium">{selectedUser.role}</span></div>
                <div><span className="text-text-muted">Status:</span> <Badge variant={STATUS_CONFIG[selectedUser.status].variant} size="sm">{STATUS_CONFIG[selectedUser.status].label}</Badge></div>
                <div><span className="text-text-muted">Joined:</span> <span className="font-medium">{formatDate(selectedUser.joinedAt)}</span></div>
                <div><span className="text-text-muted">Transactions:</span> <span className="font-medium">{selectedUser.totalTransactions}</span></div>
                <div><span className="text-text-muted">Total Volume:</span> <span className="font-medium">{selectedUser.currency === Currency.KES ? "KSh" : "$"} {selectedUser.totalVolume.toLocaleString()}</span></div>
              </div>
              <div className="mt-6 flex justify-end gap-2">
                <Button variant="outline" onClick={() => setSelectedUser(null)}>Close</Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
