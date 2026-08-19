"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

export interface SwitchProps {
  checked?: boolean
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean) => void
  disabled?: boolean
  label?: string
  id?: string
  className?: string
}

function Switch({
  checked: controlledChecked,
  defaultChecked = false,
  onCheckedChange,
  disabled = false,
  label,
  id,
  className,
}: SwitchProps) {
  const [internalChecked, setInternalChecked] = React.useState(defaultChecked)
  const isControlled = controlledChecked !== undefined
  const checked = isControlled ? controlledChecked : internalChecked
  const switchId = id || React.useId()

  const handleToggle = () => {
    if (disabled) return
    const newValue = !checked
    if (!isControlled) setInternalChecked(newValue)
    onCheckedChange?.(newValue)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault()
      handleToggle()
    }
  }

  const switchElement = (
    <button
      id={switchId}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={handleToggle}
      onKeyDown={handleKeyDown}
      className={cn(
        "relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric focus-visible:ring-offset-2",
        checked ? "bg-electric" : "bg-gray-300",
        disabled && "opacity-50 cursor-not-allowed"
      )}
    >
      <motion.span
        className="block h-5 w-5 rounded-full bg-white shadow-sm ring-0"
        animate={{ x: checked ? 20 : 2 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      />
    </button>
  )

  if (label) {
    return (
      <label
        htmlFor={switchId}
        className={cn(
          "inline-flex items-center gap-3 cursor-pointer",
          disabled && "opacity-50 cursor-not-allowed",
          className
        )}
      >
        {switchElement}
        <span className="text-sm font-medium text-text-primary">{label}</span>
      </label>
    )
  }

  return switchElement
}

export { Switch }
