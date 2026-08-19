"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Target, Calendar, DollarSign, Wallet } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Currency, type SavingsGoal } from "@/types"
import { cn } from "@/lib/utils"

interface CreateGoalModalProps {
  isOpen: boolean
  onClose: () => void
  onCreate: (goal: Partial<SavingsGoal>) => void
}

const overlay = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
}

const modal = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring" as const, bounce: 0.2, duration: 0.4 } },
  exit: { opacity: 0, scale: 0.95, y: 20, transition: { duration: 0.2 } },
}

export function CreateGoalModal({ isOpen, onClose, onCreate }: CreateGoalModalProps) {
  const [name, setName] = useState("")
  const [currency, setCurrency] = useState<Currency>(Currency.KES)
  const [targetAmount, setTargetAmount] = useState("")
  const [currentAmount, setCurrentAmount] = useState("")
  const [deadline, setDeadline] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !targetAmount) return

    onCreate({
      name,
      currency,
      targetAmount: parseFloat(targetAmount),
      currentAmount: currentAmount ? parseFloat(currentAmount) : 0,
      deadline: deadline ? new Date(deadline) : undefined,
    })

    setName("")
    setTargetAmount("")
    setCurrentAmount("")
    setDeadline("")
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm"
            variants={overlay}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
          />

          <motion.div
            className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
            variants={modal}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-electric/10">
                  <Target className="h-5 w-5 text-electric" />
                </div>
                <h2 className="text-lg font-bold text-text-primary">Create Savings Goal</h2>
              </div>
              <button
                onClick={onClose}
                className="rounded-lg p-1.5 text-text-muted transition-colors hover:bg-bg hover:text-text-primary"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-text-primary">
                  Goal Name
                </label>
                <div className="relative">
                  <Target className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Emergency Fund"
                    required
                    className="w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none transition-colors focus:border-electric focus:ring-1 focus:ring-electric/20"
                  />
                </div>
              </div>

              {/* Currency */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-text-primary">
                  Currency
                </label>
                <div className="flex gap-2">
                  {([Currency.KES, Currency.USD] as const).map((cur) => (
                    <button
                      key={cur}
                      type="button"
                      onClick={() => setCurrency(cur)}
                      className={cn(
                        "flex flex-1 items-center justify-center gap-2 rounded-xl border-2 py-2.5 text-sm font-medium transition-all",
                        currency === cur
                          ? "border-electric bg-electric/5 text-electric"
                          : "border-gray-200 text-text-muted hover:border-gray-300"
                      )}
                    >
                      {cur === Currency.KES ? (
                        <Wallet className="h-4 w-4" />
                      ) : (
                        <DollarSign className="h-4 w-4" />
                      )}
                      {cur}
                    </button>
                  ))}
                </div>
              </div>

              {/* Target Amount */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-text-primary">
                  Target Amount
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-medium text-text-muted">
                    {currency === Currency.KES ? "KSh" : "$"}
                  </span>
                  <input
                    type="number"
                    value={targetAmount}
                    onChange={(e) => setTargetAmount(e.target.value)}
                    placeholder="0.00"
                    min="0"
                    step="0.01"
                    required
                    className="w-full rounded-xl border border-gray-200 py-2.5 pl-14 pr-4 text-sm outline-none transition-colors focus:border-electric focus:ring-1 focus:ring-electric/20"
                  />
                </div>
              </div>

              {/* Starting Amount */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-text-primary">
                  Starting Amount <span className="text-text-muted">(optional)</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-medium text-text-muted">
                    {currency === Currency.KES ? "KSh" : "$"}
                  </span>
                  <input
                    type="number"
                    value={currentAmount}
                    onChange={(e) => setCurrentAmount(e.target.value)}
                    placeholder="0.00"
                    min="0"
                    step="0.01"
                    className="w-full rounded-xl border border-gray-200 py-2.5 pl-14 pr-4 text-sm outline-none transition-colors focus:border-electric focus:ring-1 focus:ring-electric/20"
                  />
                </div>
              </div>

              {/* Deadline */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-text-primary">
                  Deadline <span className="text-text-muted">(optional)</span>
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
                  <input
                    type="date"
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                    min={new Date().toISOString().split("T")[0]}
                    className="w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none transition-colors focus:border-electric focus:ring-1 focus:ring-electric/20"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <Button type="button" variant="outline" className="flex-1" onClick={onClose}>
                  Cancel
                </Button>
                <Button type="submit" className="flex-1" disabled={!name || !targetAmount}>
                  Create Goal
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
