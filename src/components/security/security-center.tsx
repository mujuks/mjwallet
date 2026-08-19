"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Shield,
  ShieldCheck,
  ShieldAlert,
  KeyRound,
  Fingerprint,
  Bell,
  Lock,
  Smartphone,
  Monitor,
  Laptop,
  AlertTriangle,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  LogOut,
  Snowflake,
} from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { DeviceList } from "./device-list"
import { WalletFreeze } from "./wallet-freeze"

function Toggle({
  enabled,
  onToggle,
  label,
  description,
}: {
  enabled: boolean
  onToggle: () => void
  label: string
  description: string
}) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-gray-100 p-4">
      <div className="flex-1">
        <p className="text-sm font-medium text-text-primary">{label}</p>
        <p className="text-xs text-text-muted">{description}</p>
      </div>
      <button
        onClick={onToggle}
        className={cn(
          "relative h-6 w-11 shrink-0 rounded-full transition-colors",
          enabled ? "bg-success" : "bg-gray-200"
        )}
      >
        <motion.div
          className="absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm"
          animate={{ left: enabled ? "22px" : "2px" }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />
      </button>
    </div>
  )
}

function SecurityScore({ score }: { score: number }) {
  const level =
    score >= 80
      ? { label: "Strong", color: "text-success", bg: "bg-success", icon: ShieldCheck }
      : score >= 50
      ? { label: "Moderate", color: "text-warning", bg: "bg-warning", icon: ShieldAlert }
      : { label: "Weak", color: "text-error", bg: "bg-error", icon: ShieldAlert }

  const Icon = level.icon

  return (
    <Card className="bg-gradient-to-br from-navy to-electric text-white">
      <CardContent className="p-6">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15">
            <Icon className="h-8 w-8" />
          </div>
          <div className="flex-1">
            <p className="text-sm text-white/70">Account Security</p>
            <p className="text-3xl font-bold">{score}/100</p>
            <div className="mt-2 flex items-center gap-2">
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/20">
                <motion.div
                  className="h-full rounded-full bg-teal"
                  initial={{ width: 0 }}
                  animate={{ width: `${score}%` }}
                  transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
                />
              </div>
              <span className={cn("text-sm font-semibold", level.color)}>{level.label}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

interface SecurityEvent {
  id: string
  type: string
  description: string
  timestamp: string
  ip: string
  status: "success" | "warning" | "error"
}

const MOCK_EVENTS: SecurityEvent[] = [
  {
    id: "evt-1",
    type: "login",
    description: "Successful login from Nairobi, Kenya",
    timestamp: "2 minutes ago",
    ip: "41.89.xxx.xxx",
    status: "success",
  },
  {
    id: "evt-2",
    type: "password_change",
    description: "Password changed successfully",
    timestamp: "3 days ago",
    ip: "41.89.xxx.xxx",
    status: "success",
  },
  {
    id: "evt-3",
    type: "login",
    description: "Login attempt from Mombasa, Kenya",
    timestamp: "5 days ago",
    ip: "197.237.xxx.xxx",
    status: "warning",
  },
  {
    id: "evt-4",
    type: "pin_change",
    description: "Transaction PIN updated",
    timestamp: "1 week ago",
    ip: "41.89.xxx.xxx",
    status: "success",
  },
  {
    id: "evt-5",
    type: "2fa_enable",
    description: "Two-factor authentication enabled via SMS",
    timestamp: "2 weeks ago",
    ip: "41.89.xxx.xxx",
    status: "success",
  },
]

export function SecurityCenter() {
  const [securityScore] = useState(82)
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true)
  const [pinEnabled, setPinEnabled] = useState(true)
  const [biometricEnabled, setBiometricEnabled] = useState(false)
  const [loginAlerts, setLoginAlerts] = useState(true)

  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)

  const getEventIcon = (type: string) => {
    switch (type) {
      case "login":
        return <LogOut className="h-4 w-4" />
      case "password_change":
        return <KeyRound className="h-4 w-4" />
      case "pin_change":
        return <Lock className="h-4 w-4" />
      case "2fa_enable":
        return <ShieldCheck className="h-4 w-4" />
      default:
        return <Shield className="h-4 w-4" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "success":
        return "bg-success/10 text-success"
      case "warning":
        return "bg-warning/10 text-warning"
      case "error":
        return "bg-error/10 text-error"
      default:
        return "bg-bg text-text-muted"
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Security Center</h1>
        <p className="text-sm text-text-muted">Manage your account security and privacy settings</p>
      </div>

      {/* Security Score */}
      <SecurityScore score={securityScore} />

      {/* Security Controls Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Authentication Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <KeyRound className="h-5 w-5 text-electric" />
              Authentication
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Toggle
              enabled={twoFactorEnabled}
              onToggle={() => setTwoFactorEnabled(!twoFactorEnabled)}
              label="Two-Factor Authentication"
              description="Add an extra layer of security with 2FA"
            />
            <Toggle
              enabled={pinEnabled}
              onToggle={() => setPinEnabled(!pinEnabled)}
              label="Transaction PIN"
              description="Require PIN for all transactions"
            />
            <Toggle
              enabled={biometricEnabled}
              onToggle={() => setBiometricEnabled(!biometricEnabled)}
              label="Biometric Login"
              description="Use fingerprint or face ID to sign in"
            />
            <Toggle
              enabled={loginAlerts}
              onToggle={() => setLoginAlerts(!loginAlerts)}
              label="Login Alerts"
              description="Get notified of new sign-ins to your account"
            />
          </CardContent>
        </Card>

        {/* Password Change */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Lock className="h-5 w-5 text-electric" />
              Change Password
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                alert("Password changed successfully!")
                setCurrentPassword("")
                setNewPassword("")
                setConfirmPassword("")
              }}
              className="space-y-4"
            >
              <div>
                <label className="mb-1.5 block text-sm font-medium text-text-primary">
                  Current Password
                </label>
                <div className="relative">
                  <input
                    type={showCurrentPassword ? "text" : "password"}
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    required
                    className="w-full rounded-xl border border-gray-200 py-2.5 px-4 pr-10 text-sm outline-none transition-colors focus:border-electric focus:ring-1 focus:ring-electric/20"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted"
                  >
                    {showCurrentPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-text-primary">
                  New Password
                </label>
                <div className="relative">
                  <input
                    type={showNewPassword ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                    className="w-full rounded-xl border border-gray-200 py-2.5 px-4 pr-10 text-sm outline-none transition-colors focus:border-electric focus:ring-1 focus:ring-electric/20"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted"
                  >
                    {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-text-primary">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="w-full rounded-xl border border-gray-200 py-2.5 px-4 text-sm outline-none transition-colors focus:border-electric focus:ring-1 focus:ring-electric/20"
                />
                {confirmPassword && newPassword !== confirmPassword && (
                  <p className="mt-1 text-xs text-error">Passwords do not match</p>
                )}
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={!currentPassword || !newPassword || newPassword !== confirmPassword}
              >
                Update Password
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Active Devices */}
      <DeviceList />

      {/* Recent Security Events */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Bell className="h-5 w-5 text-electric" />
            Recent Security Events
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {MOCK_EVENTS.map((event, i) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="flex items-center gap-3 rounded-xl border border-gray-50 p-3 transition-colors hover:bg-bg"
              >
                <div className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-lg", getStatusColor(event.status))}>
                  {getEventIcon(event.type)}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-text-primary">{event.description}</p>
                  <div className="flex items-center gap-3 text-xs text-text-muted">
                    <span>{event.timestamp}</span>
                    <span>IP: {event.ip}</span>
                  </div>
                </div>
                {event.status === "success" && <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />}
                {event.status === "warning" && <AlertTriangle className="h-4 w-4 shrink-0 text-warning" />}
                {event.status === "error" && <XCircle className="h-4 w-4 shrink-0 text-error" />}
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Wallet Freeze */}
      <WalletFreeze />
    </div>
  )
}
