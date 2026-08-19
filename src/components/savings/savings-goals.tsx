"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Plus,
  Target,
  Calendar,
  Pencil,
  Wallet,
  DollarSign,
  Trophy,
  TrendingUp,
} from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { formatCurrency, cn } from "@/lib/utils"
import { Currency, type SavingsGoal } from "@/types"
import { CreateGoalModal } from "./create-goal-modal"

const MOCK_GOALS: SavingsGoal[] = [
  {
    id: "goal-1",
    userId: "user-1",
    walletId: "wallet-1",
    name: "Emergency Fund",
    description: "6 months of living expenses",
    targetAmount: 500000,
    currentAmount: 325000,
    currency: Currency.KES,
    deadline: new Date("2026-12-31"),
    isActive: true,
    isCompleted: false,
    autoSaveEnabled: true,
    autoSaveAmount: 25000,
    autoSaveFrequency: "MONTHLY" as any,
    icon: "🛡️",
    color: "#1769FF",
    createdAt: new Date("2026-01-15"),
    updatedAt: new Date("2026-08-18"),
  },
  {
    id: "goal-2",
    userId: "user-1",
    walletId: "wallet-2",
    name: "Laptop Fund",
    description: "MacBook Pro M4",
    targetAmount: 1500,
    currentAmount: 850,
    currency: Currency.USD,
    deadline: new Date("2026-10-15"),
    isActive: true,
    isCompleted: false,
    autoSaveEnabled: false,
    icon: "💻",
    color: "#12B8A6",
    createdAt: new Date("2026-03-01"),
    updatedAt: new Date("2026-08-16"),
  },
  {
    id: "goal-3",
    userId: "user-1",
    walletId: "wallet-1",
    name: "Holiday Trip",
    description: "Zanzibar vacation",
    targetAmount: 200000,
    currentAmount: 180000,
    currency: Currency.KES,
    deadline: new Date("2026-09-20"),
    isActive: true,
    isCompleted: false,
    autoSaveEnabled: true,
    autoSaveAmount: 10000,
    autoSaveFrequency: "WEEKLY" as any,
    icon: "✈️",
    color: "#F59E0B",
    createdAt: new Date("2026-05-10"),
    updatedAt: new Date("2026-08-17"),
  },
  {
    id: "goal-4",
    userId: "user-1",
    walletId: "wallet-2",
    name: "Investment Reserve",
    description: "Trading capital",
    targetAmount: 2000,
    currentAmount: 2000,
    currency: Currency.USD,
    deadline: new Date("2026-06-01"),
    isActive: false,
    isCompleted: true,
    autoSaveEnabled: false,
    icon: "📈",
    color: "#16A34A",
    createdAt: new Date("2025-12-01"),
    updatedAt: new Date("2026-06-01"),
  },
]

function GoalCard({
  goal,
  onAddFunds,
}: {
  goal: SavingsGoal
  onAddFunds: (id: string, amount: number) => void
}) {
  const [addAmount, setAddAmount] = useState("")
  const [showAddFunds, setShowAddFunds] = useState(false)

  const percentage = Math.min((goal.currentAmount / goal.targetAmount) * 100, 100)
  const remaining = Math.max(goal.targetAmount - goal.currentAmount, 0)
  const daysLeft = goal.deadline
    ? Math.max(0, Math.ceil((new Date(goal.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24)))
    : null

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <Card hover className="relative overflow-hidden">
        <div
          className="absolute left-0 top-0 h-1 w-full"
          style={{ backgroundColor: goal.color || "#1769FF" }}
        />
        <CardContent className="p-5 pt-6">
          <div className="mb-4 flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div
                className="flex h-11 w-11 items-center justify-center rounded-xl text-lg"
                style={{ backgroundColor: `${goal.color || "#1769FF"}15` }}
              >
                {goal.icon || "🎯"}
              </div>
              <div>
                <h3 className="font-semibold text-text-primary">{goal.name}</h3>
                {goal.description && (
                  <p className="text-xs text-text-muted">{goal.description}</p>
                )}
              </div>
            </div>
            <div className="flex items-center gap-1">
              {goal.autoSaveEnabled && (
                <span className="rounded-full bg-electric/10 px-2 py-0.5 text-[10px] font-medium text-electric">
                  Auto-save
                </span>
              )}
              {goal.isCompleted && (
                <span className="rounded-full bg-success/10 px-2 py-0.5 text-[10px] font-medium text-success">
                  Completed
                </span>
              )}
            </div>
          </div>

          <div className="mb-3 flex items-end justify-between">
            <div>
              <p className="text-2xl font-bold text-text-primary">
                {formatCurrency(goal.currentAmount, goal.currency)}
              </p>
              <p className="text-xs text-text-muted">
                of {formatCurrency(goal.targetAmount, goal.currency)}
              </p>
            </div>
            <span className="text-sm font-semibold" style={{ color: goal.color || "#1769FF" }}>
              {percentage.toFixed(1)}%
            </span>
          </div>

          <div className="mb-4 h-2.5 w-full overflow-hidden rounded-full bg-gray-100">
            <motion.div
              className="h-full rounded-full"
              style={{ backgroundColor: goal.color || "#1769FF" }}
              initial={{ width: 0 }}
              animate={{ width: `${percentage}%` }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            />
          </div>

          <div className="mb-4 flex items-center justify-between text-xs text-text-muted">
            {daysLeft !== null && (
              <div className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                <span>{daysLeft} days left</span>
              </div>
            )}
            <span>
              {formatCurrency(remaining, goal.currency)} remaining
            </span>
          </div>

          <AnimatePresence>
            {showAddFunds && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="mb-3 overflow-hidden"
              >
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={addAmount}
                    onChange={(e) => setAddAmount(e.target.value)}
                    placeholder={`Amount (${goal.currency})`}
                    className="flex-1 rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-electric focus:ring-1 focus:ring-electric/20"
                  />
                  <Button
                    size="sm"
                    onClick={() => {
                      if (addAmount) {
                        onAddFunds(goal.id, parseFloat(addAmount))
                        setAddAmount("")
                        setShowAddFunds(false)
                      }
                    }}
                  >
                    Add
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex gap-2">
            {!goal.isCompleted && (
              <Button
                variant="outline"
                size="sm"
                className="flex-1"
                onClick={() => setShowAddFunds(!showAddFunds)}
              >
                <Wallet className="h-3.5 w-3.5" />
                Add Funds
              </Button>
            )}
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Pencil className="h-3.5 w-3.5" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

export function SavingsGoals() {
  const [goals, setGoals] = useState<SavingsGoal[]>(MOCK_GOALS)
  const [showCreateModal, setShowCreateModal] = useState(false)

  const activeGoals = goals.filter((g) => g.isActive && !g.isCompleted)
  const completedGoals = goals.filter((g) => g.isCompleted)

  const totalSaved = goals.reduce((sum, g) => sum + g.currentAmount, 0)
  const totalTarget = goals.reduce((sum, g) => sum + g.targetAmount, 0)
  const overallProgress = totalTarget > 0 ? (totalSaved / totalTarget) * 100 : 0

  const handleAddFunds = (id: string, amount: number) => {
    setGoals((prev) =>
      prev.map((g) =>
        g.id === id
          ? {
              ...g,
              currentAmount: Math.min(g.currentAmount + amount, g.targetAmount),
              isCompleted: g.currentAmount + amount >= g.targetAmount,
            }
          : g
      )
    )
  }

  const handleCreateGoal = (newGoal: Partial<SavingsGoal>) => {
    const goal: SavingsGoal = {
      id: `goal-${Date.now()}`,
      userId: "user-1",
      walletId: "wallet-1",
      name: newGoal.name || "",
      description: newGoal.description,
      targetAmount: newGoal.targetAmount || 0,
      currentAmount: newGoal.currentAmount || 0,
      currency: newGoal.currency || Currency.KES,
      deadline: newGoal.deadline,
      isActive: true,
      isCompleted: false,
      autoSaveEnabled: false,
      icon: "🎯",
      color: "#1769FF",
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    setGoals((prev) => [...prev, goal])
    setShowCreateModal(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Savings Goals</h1>
          <p className="text-sm text-text-muted">Track and grow your savings targets</p>
        </div>
        <Button onClick={() => setShowCreateModal(true)}>
          <Plus className="h-4 w-4" />
          New Goal
        </Button>
      </div>

      {/* Summary Card */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <Card className="bg-gradient-to-br from-navy to-electric text-white">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
                <Trophy className="h-7 w-7" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-white/70">Overall Savings</p>
                <p className="text-3xl font-bold">{formatCurrency(totalSaved, Currency.KES)}</p>
                <p className="mt-1 text-xs text-white/60">
                  {overallProgress.toFixed(1)}% of total targets reached
                </p>
              </div>
              <div className="hidden text-right sm:block">
                <p className="text-sm text-white/70">Goals</p>
                <p className="text-2xl font-bold">{activeGoals.length}</p>
                <p className="text-xs text-white/60">active</p>
              </div>
            </div>
            <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/20">
              <motion.div
                className="h-full rounded-full bg-teal"
                initial={{ width: 0 }}
                animate={{ width: `${overallProgress}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Active Goals */}
      {activeGoals.length > 0 && (
        <div>
          <h2 className="mb-4 text-lg font-semibold text-text-primary">Active Goals</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {activeGoals.map((goal) => (
              <GoalCard key={goal.id} goal={goal} onAddFunds={handleAddFunds} />
            ))}
          </div>
        </div>
      )}

      {/* Completed Goals */}
      {completedGoals.length > 0 && (
        <div>
          <h2 className="mb-4 text-lg font-semibold text-text-primary">Completed Goals</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {completedGoals.map((goal) => (
              <GoalCard key={goal.id} goal={goal} onAddFunds={handleAddFunds} />
            ))}
          </div>
        </div>
      )}

      <CreateGoalModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onCreate={handleCreateGoal}
      />
    </div>
  )
}
