"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

export interface Tab {
  value: string
  label: string
  icon?: React.ReactNode
  disabled?: boolean
}

export interface TabsProps {
  tabs: Tab[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  variant?: "default" | "pills"
  className?: string
}

function Tabs({ tabs, value, defaultValue, onValueChange, variant = "default", className }: TabsProps) {
  const [activeTab, setActiveTab] = React.useState(value || defaultValue || tabs[0]?.value || "")
  const controlled = value !== undefined
  const currentTab = controlled ? value : activeTab

  const handleTabChange = (tabValue: string) => {
    if (!controlled) setActiveTab(tabValue)
    onValueChange?.(tabValue)
  }

  return (
    <div className={cn("w-full", className)}>
      <div
        role="tablist"
        className={cn(
          "flex gap-1",
          variant === "default" && "border-b border-gray-200",
          variant === "pills" && "bg-surface rounded-xl p-1"
        )}
      >
        {tabs.map((tab) => {
          const isActive = currentTab === tab.value
          return (
            <button
              key={tab.value}
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${tab.value}`}
              disabled={tab.disabled}
              onClick={() => handleTabChange(tab.value)}
              className={cn(
                "relative flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer",
                variant === "default" && "text-text-muted hover:text-text-primary",
                variant === "pills" && "rounded-lg text-text-muted hover:text-text-primary",
                isActive && variant === "default" && "text-electric",
                isActive && variant === "pills" && "bg-white text-text-primary shadow-sm",
                tab.disabled && "opacity-50 cursor-not-allowed"
              )}
            >
              {tab.icon}
              {tab.label}
              {isActive && variant === "default" && (
                <motion.div
                  layoutId="tab-underline"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-electric rounded-full"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export interface TabPanelProps {
  value: string
  activeValue: string
  children: React.ReactNode
  className?: string
}

function TabPanel({ value, activeValue, children, className }: TabPanelProps) {
  if (value !== activeValue) return null
  return (
    <div
      role="tabpanel"
      id={`panel-${value}`}
      className={cn("mt-4", className)}
    >
      {children}
    </div>
  )
}

export { Tabs, TabPanel }
