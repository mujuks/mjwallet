"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Snowflake, AlertTriangle, X, Lock, ShieldAlert } from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function WalletFreeze() {
  const [isFrozen, setIsFrozen] = useState(false)
  const [showConfirmModal, setShowConfirmModal] = useState(false)
  const [pin, setPin] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)

  const handleFreeze = () => {
    setIsProcessing(true)
    setTimeout(() => {
      setIsFrozen(true)
      setIsProcessing(false)
      setShowConfirmModal(false)
      setPin("")
    }, 1500)
  }

  const handleUnfreeze = () => {
    setIsProcessing(true)
    setTimeout(() => {
      setIsFrozen(false)
      setIsProcessing(false)
      setShowConfirmModal(false)
      setPin("")
    }, 1500)
  }

  const handleConfirm = () => {
    if (pin.length !== 4) return
    if (isFrozen) {
      handleUnfreeze()
    } else {
      handleFreeze()
    }
  }

  return (
    <>
      <Card className={cn("border-2 transition-all", isFrozen ? "border-error/30 bg-error/5" : "border-gray-100")}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Snowflake className={cn("h-5 w-5", isFrozen ? "text-error" : "text-electric")} />
            Wallet Freeze
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
            <div className="flex flex-col items-center gap-4 sm:items-start">
              {/* Status Indicator */}
              <div className="flex items-center gap-3">
                <motion.div
                  className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-2xl",
                    isFrozen ? "bg-error/15" : "bg-bg"
                  )}
                  animate={
                    isFrozen
                      ? { scale: [1, 1.05, 1], rotate: [0, -5, 5, 0] }
                      : {}
                  }
                  transition={{ duration: 2, repeat: isFrozen ? Infinity : 0, repeatDelay: 3 }}
                >
                  <Snowflake
                    className={cn("h-6 w-6", isFrozen ? "text-error" : "text-text-muted")}
                  />
                </motion.div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className={cn(
                      "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold",
                      isFrozen ? "bg-error/10 text-error" : "bg-success/10 text-success"
                    )}>
                      {isFrozen ? (
                        <>
                          <Lock className="h-3 w-3" />
                          Frozen
                        </>
                      ) : (
                        <>
                          <ShieldAlert className="h-3 w-3" />
                          Active
                        </>
                      )}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-text-muted">
                    {isFrozen
                      ? "All transactions are currently blocked"
                      : "Your wallet is operating normally"}
                  </p>
                </div>
              </div>

              <p className="max-w-md text-xs text-text-muted">
                Freezing your wallet will immediately prevent all transactions, including sends,
                receives, and conversions. You can unfreeze at any time with your PIN.
              </p>
            </div>

            <div className="shrink-0">
              {isFrozen ? (
                <Button
                  variant="success"
                  onClick={() => setShowConfirmModal(true)}
                  className="w-full sm:w-auto"
                >
                  <Snowflake className="h-4 w-4" />
                  Unfreeze Wallet
                </Button>
              ) : (
                <Button
                  variant="danger"
                  onClick={() => setShowConfirmModal(true)}
                  className="w-full sm:w-auto"
                >
                  <Snowflake className="h-4 w-4" />
                  Freeze Wallet
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {showConfirmModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              className="fixed inset-0 bg-black/40 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setShowConfirmModal(false)
                setPin("")
              }}
            />

            <motion.div
              className="relative w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0, transition: { type: "spring", bounce: 0.2 } }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
            >
              <button
                onClick={() => {
                  setShowConfirmModal(false)
                  setPin("")
                }}
                className="absolute right-4 top-4 rounded-lg p-1 text-text-muted transition-colors hover:bg-bg"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="mb-6 flex flex-col items-center text-center">
                <motion.div
                  className={cn(
                    "mb-4 flex h-16 w-16 items-center justify-center rounded-2xl",
                    isFrozen ? "bg-success/10" : "bg-error/10"
                  )}
                  animate={{
                    scale: [1, 1.1, 1],
                  }}
                  transition={{ duration: 0.5, repeat: 2 }}
                >
                  {isFrozen ? (
                    <Snowflake className="h-8 w-8 text-success" />
                  ) : (
                    <AlertTriangle className="h-8 w-8 text-error" />
                  )}
                </motion.div>

                <h3 className="text-lg font-bold text-text-primary">
                  {isFrozen ? "Unfreeze Wallet?" : "Freeze Wallet?"}
                </h3>
                <p className="mt-2 text-sm text-text-muted">
                  {isFrozen
                    ? "This will restore full access to your wallet and allow all transactions."
                    : "This will immediately block all transactions. Are you sure?"}
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-center text-sm font-medium text-text-primary">
                    Enter your 4-digit PIN to confirm
                  </label>
                  <div className="flex justify-center gap-3">
                    {[0, 1, 2, 3].map((i) => (
                      <motion.div
                        key={i}
                        className={cn(
                          "h-12 w-12 rounded-xl border-2 transition-colors",
                          pin.length > i
                            ? "border-electric bg-electric/5"
                            : "border-gray-200"
                        )}
                        animate={
                          pin.length === i
                            ? { scale: [1, 1.05, 1] }
                            : {}
                        }
                        transition={{ duration: 0.2 }}
                      >
                        <input
                          type="password"
                          maxLength={1}
                          value={pin[i] || ""}
                          onChange={(e) => {
                            const val = e.target.value.replace(/\D/g, "")
                            const newPin = pin.split("")
                            newPin[i] = val
                            setPin(newPin.join("").slice(0, 4))
                            if (val && e.target.nextElementSibling) {
                              const next = (e.target as HTMLElement).parentElement?.nextElementSibling?.querySelector("input")
                              next?.focus()
                            }
                          }}
                          onKeyDown={(e) => {
                            if (e.key === "Backspace" && !pin[i] && i > 0) {
                              const prev = (e.target as HTMLElement).parentElement?.previousElementSibling?.querySelector("input")
                              prev?.focus()
                            }
                          }}
                          className="h-full w-full bg-transparent text-center text-lg font-bold text-text-primary outline-none"
                        />
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => {
                      setShowConfirmModal(false)
                      setPin("")
                    }}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant={isFrozen ? "success" : "danger"}
                    className="flex-1"
                    onClick={handleConfirm}
                    loading={isProcessing}
                    disabled={pin.length !== 4}
                  >
                    {isFrozen ? "Unfreeze" : "Freeze Now"}
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
