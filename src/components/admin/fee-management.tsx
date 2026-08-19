"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Plus,
  Edit3,
  ToggleLeft,
  ToggleRight,
  DollarSign,
  Percent,
  TrendingUp,
  Save,
  X,
  CreditCard,
  ArrowUpRight,
  ArrowDownRight,
  ArrowLeftRight,
  Wallet,
  RefreshCw,
  Receipt,
} from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Modal, ModalHeader, ModalBody, ModalFooter } from "@/components/ui/modal"
import { Switch } from "@/components/ui/switch"
import { cn, formatCurrency } from "@/lib/utils"
import { Currency, TransactionType, FeeType } from "@/types"

interface FeeRule {
  id: string
  name: string
  description: string
  currency: Currency
  transactionType: TransactionType
  feeType: FeeType
  amount: number
  minAmount?: number
  maxAmount?: number
  isActive: boolean
}

const MOCK_FEES: FeeRule[] = [
  { id: "F001", name: "KES Transfer Fee", description: "Standard fee for KES transfers between wallets", currency: Currency.KES, transactionType: TransactionType.SEND, feeType: FeeType.FLAT, amount: 15, minAmount: 100, maxAmount: 500000, isActive: true },
  { id: "F002", name: "USD Transfer Fee", description: "Standard fee for USD transfers between wallets", currency: Currency.USD, transactionType: TransactionType.SEND, feeType: FeeType.FLAT, amount: 0.5, minAmount: 1, maxAmount: 5000, isActive: true },
  { id: "F003", name: "KES Withdrawal Fee", description: "Fee for withdrawing KES to bank account", currency: Currency.KES, transactionType: TransactionType.WITHDRAWAL, feeType: FeeType.PERCENTAGE, amount: 0.5, minAmount: 25, maxAmount: 150000, isActive: true },
  { id: "F004", name: "USD Withdrawal Fee", description: "Fee for withdrawing USD to bank account", currency: Currency.USD, transactionType: TransactionType.WITHDRAWAL, feeType: FeeType.PERCENTAGE, amount: 1.0, minAmount: 1, maxAmount: 2000, isActive: true },
  { id: "F005", name: "KES Bill Payment", description: "Fee for KES bill payments", currency: Currency.KES, transactionType: TransactionType.PAYMENT, feeType: FeeType.FLAT, amount: 10, minAmount: 100, maxAmount: 100000, isActive: true },
  { id: "F006", name: "USD Bill Payment", description: "Fee for USD bill payments", currency: Currency.USD, transactionType: TransactionType.PAYMENT, feeType: FeeType.FLAT, amount: 0.25, minAmount: 1, maxAmount: 1000, isActive: true },
  { id: "F007", name: "KES Conversion Fee", description: "Fee for currency conversion (KES side)", currency: Currency.KES, transactionType: TransactionType.CONVERSION, feeType: FeeType.FLAT, amount: 50, minAmount: 1000, maxAmount: 5000000, isActive: true },
  { id: "F008", name: "USD Conversion Fee", description: "Fee for currency conversion (USD side)", currency: Currency.USD, transactionType: TransactionType.CONVERSION, feeType: FeeType.FLAT, amount: 2, minAmount: 10, maxAmount: 50000, isActive: false },
  { id: "F009", name: "KES Deposit (Mobile)", description: "Fee for mobile money deposits", currency: Currency.KES, transactionType: TransactionType.DEPOSIT, feeType: FeeType.PERCENTAGE, amount: 0.5, minAmount: 10, maxAmount: 150000, isActive: true },
  { id: "F010", name: "Premium Transfer Fee", description: "Reduced fee for premium merchant accounts", currency: Currency.KES, transactionType: TransactionType.SEND, feeType: FeeType.PERCENTAGE, amount: 0.1, minAmount: 1000, maxAmount: 1000000, isActive: true },
]

const TX_TYPE_ICONS: Record<string, typeof ArrowUpRight> = {
  SEND: ArrowUpRight,
  WITHDRAWAL: ArrowDownRight,
  PAYMENT: Receipt,
  CONVERSION: RefreshCw,
  DEPOSIT: ArrowDownRight,
  RECEIVE: ArrowUpRight,
  FEE: DollarSign,
}

export function FeeManagement() {
  const [fees, setFees] = useState<FeeRule[]>(MOCK_FEES)
  const [editingFee, setEditingFee] = useState<FeeRule | null>(null)
  const [editAmount, setEditAmount] = useState("")
  const [editActive, setEditActive] = useState(false)
  const [showAddModal, setShowAddModal] = useState(false)
  const [newFee, setNewFee] = useState({
    name: "",
    description: "",
    currency: Currency.KES,
    transactionType: TransactionType.SEND,
    feeType: FeeType.FLAT,
    amount: "",
  })

  const handleToggle = (id: string) => {
    setFees((prev) =>
      prev.map((f) => (f.id === id ? { ...f, isActive: !f.isActive } : f))
    )
  }

  const handleEdit = (fee: FeeRule) => {
    setEditingFee(fee)
    setEditAmount(String(fee.amount))
    setEditActive(fee.isActive)
  }

  const handleSaveEdit = () => {
    if (!editingFee) return
    setFees((prev) =>
      prev.map((f) =>
        f.id === editingFee.id
          ? { ...f, amount: parseFloat(editAmount) || f.amount, isActive: editActive }
          : f
      )
    )
    setEditingFee(null)
  }

  const handleAddFee = () => {
    const fee: FeeRule = {
      id: `F${String(fees.length + 1).padStart(3, "0")}`,
      name: newFee.name || "New Fee",
      description: newFee.description || "New fee rule",
      currency: newFee.currency,
      transactionType: newFee.transactionType,
      feeType: newFee.feeType,
      amount: parseFloat(newFee.amount) || 0,
      isActive: true,
    }
    setFees((prev) => [...prev, fee])
    setShowAddModal(false)
    setNewFee({ name: "", description: "", currency: Currency.KES, transactionType: TransactionType.SEND, feeType: FeeType.FLAT, amount: "" })
  }

  const kesFees = fees.filter((f) => f.currency === Currency.KES)
  const usdFees = fees.filter((f) => f.currency === Currency.USD)
  const activeFees = fees.filter((f) => f.isActive).length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Fee Management</h1>
          <p className="text-sm text-text-muted">
            {fees.length} fee rules · {activeFees} active
          </p>
        </div>
        <Button size="sm" onClick={() => setShowAddModal(true)}>
          <Plus className="h-4 w-4" /> Add Fee Rule
        </Button>
      </div>

      {/* Fee Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Card className="p-5">
          <div className="flex items-center gap-2 mb-3">
            <div className="rounded-lg bg-electric/10 p-2">
              <DollarSign className="h-4 w-4 text-electric" />
            </div>
            <span className="text-sm font-medium">KES Fee Rules</span>
          </div>
          <p className="text-2xl font-bold text-text-primary">{kesFees.length}</p>
          <p className="text-xs text-text-muted mt-1">{kesFees.filter((f) => f.isActive).length} active</p>
        </Card>
        <Card className="p-5">
          <div className="flex items-center gap-2 mb-3">
            <div className="rounded-lg bg-success/10 p-2">
              <DollarSign className="h-4 w-4 text-success" />
            </div>
            <span className="text-sm font-medium">USD Fee Rules</span>
          </div>
          <p className="text-2xl font-bold text-text-primary">{usdFees.length}</p>
          <p className="text-xs text-text-muted mt-1">{usdFees.filter((f) => f.isActive).length} active</p>
        </Card>
      </div>

      {/* Fee Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="px-6 py-4 text-left font-medium text-text-muted">Name</th>
                <th className="px-6 py-4 text-left font-medium text-text-muted">Currency</th>
                <th className="px-6 py-4 text-left font-medium text-text-muted">Type</th>
                <th className="px-6 py-4 text-left font-medium text-text-muted">Fee Model</th>
                <th className="px-6 py-4 text-right font-medium text-text-muted">Amount</th>
                <th className="px-6 py-4 text-left font-medium text-text-muted">Range</th>
                <th className="px-6 py-4 text-center font-medium text-text-muted">Active</th>
                <th className="px-6 py-4 text-right font-medium text-text-muted">Actions</th>
              </tr>
            </thead>
            <tbody>
              {fees.map((fee) => {
                const TxIcon = TX_TYPE_ICONS[fee.transactionType] || DollarSign
                return (
                  <tr key={fee.id} className="border-b border-gray-50 hover:bg-bg transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <TxIcon className="h-4 w-4 text-text-muted" />
                        <div>
                          <p className="font-medium text-text-primary">{fee.name}</p>
                          <p className="text-xs text-text-muted max-w-[200px] truncate">{fee.description}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant={fee.currency === Currency.KES ? "kes" : "usd"} size="sm">{fee.currency}</Badge>
                    </td>
                    <td className="px-6 py-4 text-text-muted">{fee.transactionType}</td>
                    <td className="px-6 py-4">
                      <Badge variant={fee.feeType === FeeType.PERCENTAGE ? "info" : "neutral"} size="sm">
                        {fee.feeType === FeeType.PERCENTAGE ? "Percentage" : "Flat"}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-right font-semibold text-text-primary">
                      {fee.feeType === FeeType.PERCENTAGE
                        ? `${fee.amount}%`
                        : formatCurrency(fee.amount, fee.currency)}
                    </td>
                    <td className="px-6 py-4 text-xs text-text-muted">
                      {fee.minAmount !== undefined && fee.maxAmount !== undefined
                        ? `${formatCurrency(fee.minAmount, fee.currency)} – ${formatCurrency(fee.maxAmount, fee.currency)}`
                        : "—"}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => handleToggle(fee.id)}
                        className="cursor-pointer"
                      >
                        {fee.isActive ? (
                          <ToggleRight className="h-6 w-6 text-success" />
                        ) : (
                          <ToggleLeft className="h-6 w-6 text-gray-300" />
                        )}
                      </button>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleEdit(fee)}>
                        <Edit3 className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Edit Modal */}
      <Modal open={!!editingFee} onClose={() => setEditingFee(null)} size="md">
        <ModalHeader onClose={() => setEditingFee(null)}>Edit Fee Rule</ModalHeader>
        <ModalBody>
          {editingFee && (
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-text-primary">{editingFee.name}</p>
                <p className="text-xs text-text-muted">{editingFee.description}</p>
              </div>
              <Input
                label="Fee Amount"
                type="number"
                value={editAmount}
                onChange={(e) => setEditAmount(e.target.value)}
                prefix={editingFee.feeType === FeeType.PERCENTAGE ? "%" : (editingFee.currency === Currency.KES ? "KSh" : "$")}
              />
              <Switch
                label="Active"
                checked={editActive}
                onCheckedChange={setEditActive}
              />
            </div>
          )}
        </ModalBody>
        <ModalFooter>
          <Button variant="outline" onClick={() => setEditingFee(null)}>Cancel</Button>
          <Button onClick={handleSaveEdit}>
            <Save className="h-4 w-4" /> Save Changes
          </Button>
        </ModalFooter>
      </Modal>

      {/* Add Fee Modal */}
      <Modal open={showAddModal} onClose={() => setShowAddModal(false)} size="md">
        <ModalHeader onClose={() => setShowAddModal(false)}>Add New Fee Rule</ModalHeader>
        <ModalBody>
          <div className="space-y-4">
            <Input
              label="Name"
              value={newFee.name}
              onChange={(e) => setNewFee((p) => ({ ...p, name: e.target.value }))}
              placeholder="e.g. Premium Transfer Fee"
            />
            <Input
              label="Description"
              value={newFee.description}
              onChange={(e) => setNewFee((p) => ({ ...p, description: e.target.value }))}
              placeholder="Describe the fee rule"
            />
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Currency</label>
                <select
                  value={newFee.currency}
                  onChange={(e) => setNewFee((p) => ({ ...p, currency: e.target.value as Currency }))}
                  className="h-10 w-full rounded-lg border border-gray-200 bg-white px-3 text-sm"
                >
                  <option value="KES">KES</option>
                  <option value="USD">USD</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Transaction Type</label>
                <select
                  value={newFee.transactionType}
                  onChange={(e) => setNewFee((p) => ({ ...p, transactionType: e.target.value as TransactionType }))}
                  className="h-10 w-full rounded-lg border border-gray-200 bg-white px-3 text-sm"
                >
                  {Object.values(TransactionType).map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Fee Model</label>
                <select
                  value={newFee.feeType}
                  onChange={(e) => setNewFee((p) => ({ ...p, feeType: e.target.value as FeeType }))}
                  className="h-10 w-full rounded-lg border border-gray-200 bg-white px-3 text-sm"
                >
                  <option value="FLAT">Flat Amount</option>
                  <option value="PERCENTAGE">Percentage</option>
                </select>
              </div>
              <Input
                label="Amount"
                type="number"
                value={newFee.amount}
                onChange={(e) => setNewFee((p) => ({ ...p, amount: e.target.value }))}
                prefix={newFee.feeType === FeeType.PERCENTAGE ? "%" : (newFee.currency === Currency.KES ? "KSh" : "$")}
              />
            </div>
          </div>
        </ModalBody>
        <ModalFooter>
          <Button variant="outline" onClick={() => setShowAddModal(false)}>Cancel</Button>
          <Button onClick={handleAddFee}>
            <Plus className="h-4 w-4" /> Add Fee
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  )
}
