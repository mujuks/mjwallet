"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Smartphone,
  Laptop,
  Monitor,
  MapPin,
  Clock,
  ShieldAlert,
  CheckCircle2,
} from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { DevicePlatform } from "@/types"

interface Device {
  id: string
  name: string
  platform: DevicePlatform
  lastActiveAt: string
  ip: string
  isCurrentDevice: boolean
  isTrusted: boolean
}

const MOCK_DEVICES: Device[] = [
  {
    id: "dev-1",
    name: "iPhone 15 Pro",
    platform: DevicePlatform.IOS,
    lastActiveAt: "Now",
    ip: "41.89.xxx.xxx",
    isCurrentDevice: true,
    isTrusted: true,
  },
  {
    id: "dev-2",
    name: "MacBook Pro",
    platform: DevicePlatform.WEB,
    lastActiveAt: "2 hours ago",
    ip: "41.89.xxx.xxx",
    isCurrentDevice: false,
    isTrusted: true,
  },
  {
    id: "dev-3",
    name: "Samsung Galaxy S24",
    platform: DevicePlatform.ANDROID,
    lastActiveAt: "3 days ago",
    ip: "197.237.xxx.xxx",
    isCurrentDevice: false,
    isTrusted: false,
  },
  {
    id: "dev-4",
    name: "Windows Desktop",
    platform: DevicePlatform.WEB,
    lastActiveAt: "1 week ago",
    ip: "102.89.xxx.xxx",
    isCurrentDevice: false,
    isTrusted: false,
  },
]

function getDeviceIcon(platform: DevicePlatform) {
  switch (platform) {
    case DevicePlatform.IOS:
    case DevicePlatform.ANDROID:
      return Smartphone
    case DevicePlatform.WEB:
      return Monitor
    default:
      return Laptop
  }
}

function getDeviceColor(platform: DevicePlatform) {
  switch (platform) {
    case DevicePlatform.IOS:
      return "bg-electric/10 text-electric"
    case DevicePlatform.ANDROID:
      return "bg-success/10 text-success"
    case DevicePlatform.WEB:
      return "bg-teal/10 text-teal"
    default:
      return "bg-bg text-text-muted"
  }
}

export function DeviceList() {
  const [devices, setDevices] = useState<Device[]>(MOCK_DEVICES)
  const [revokingId, setRevokingId] = useState<string | null>(null)

  const handleRevoke = (deviceId: string) => {
    setRevokingId(deviceId)
    setTimeout(() => {
      setDevices((prev) => prev.filter((d) => d.id !== deviceId))
      setRevokingId(null)
    }, 1000)
  }

  const handleRevokeAll = () => {
    setDevices((prev) => prev.filter((d) => d.isCurrentDevice))
  }

  const otherDevices = devices.filter((d) => !d.isCurrentDevice)

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-base">
            <ShieldAlert className="h-5 w-5 text-electric" />
            Active Devices
            <span className="rounded-full bg-bg px-2 py-0.5 text-xs font-normal text-text-muted">
              {devices.length}
            </span>
          </CardTitle>
          {otherDevices.length > 0 && (
            <Button variant="danger" size="sm" onClick={handleRevokeAll}>
              Revoke All Others
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {devices.map((device, i) => {
            const Icon = getDeviceIcon(device.platform)
            const colorClass = getDeviceColor(device.platform)

            return (
              <motion.div
                key={device.id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12, height: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className={cn(
                  "flex items-center gap-4 rounded-xl border p-4 transition-all",
                  device.isCurrentDevice
                    ? "border-electric/20 bg-electric/5"
                    : "border-gray-100 hover:border-gray-200"
                )}
              >
                <div className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-xl", colorClass)}>
                  <Icon className="h-5 w-5" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-text-primary">{device.name}</p>
                    {device.isCurrentDevice && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-electric/10 px-2 py-0.5 text-[10px] font-semibold text-electric">
                        <CheckCircle2 className="h-3 w-3" />
                        Current
                      </span>
                    )}
                  </div>
                  <div className="mt-0.5 flex items-center gap-4 text-xs text-text-muted">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {device.lastActiveAt}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {device.ip}
                    </span>
                  </div>
                </div>

                {!device.isCurrentDevice && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-error hover:bg-error/10 hover:text-error"
                    onClick={() => handleRevoke(device.id)}
                    loading={revokingId === device.id}
                  >
                    Revoke
                  </Button>
                )}
              </motion.div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
