"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

const progressColors = {
  default: "bg-electric",
  success: "bg-success",
  warning: "bg-warning",
  error: "bg-error",
  teal: "bg-teal",
  navy: "bg-navy",
}

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number
  max?: number
  color?: keyof typeof progressColors
  showLabel?: boolean
  size?: "sm" | "md" | "lg"
}

const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  ({ className, value = 0, max = 100, color = "default", showLabel = false, size = "md", ...props }, ref) => {
    const percentage = Math.min(Math.max((value / max) * 100, 0), 100)
    const barHeight = { sm: "h-1.5", md: "h-2.5", lg: "h-4" }

    return (
      <div className={cn("w-full", className)} ref={ref} {...props}>
        {showLabel && (
          <div className="mb-1 flex items-center justify-between">
            <span className="text-xs font-medium text-text-muted">Progress</span>
            <span className="text-xs font-semibold text-text-primary">{Math.round(percentage)}%</span>
          </div>
        )}
        <div
          role="progressbar"
          aria-valuenow={value}
          aria-valuemin={0}
          aria-valuemax={max}
          className={cn("w-full overflow-hidden rounded-full bg-gray-200", barHeight[size])}
        >
          <motion.div
            className={cn("h-full rounded-full", progressColors[color])}
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
        </div>
      </div>
    )
  }
)
Progress.displayName = "Progress"

export { Progress }
