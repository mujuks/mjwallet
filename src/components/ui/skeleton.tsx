import * as React from "react"
import { cn } from "@/lib/utils"

const skeletonVariants = {
  text: "h-4 w-full rounded-md",
  "text-sm": "h-3 w-3/4 rounded-md",
  circle: "h-10 w-10 rounded-full",
  "circle-sm": "h-6 w-6 rounded-full",
  "circle-lg": "h-16 w-16 rounded-full",
  card: "h-40 w-full rounded-2xl",
  "transaction-row": "h-16 w-full rounded-xl",
}

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: keyof typeof skeletonVariants
}

function Skeleton({ className, variant = "text", style, ...props }: SkeletonProps) {
  return (
    <div
      className={cn(
        "animate-shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200",
        skeletonVariants[variant],
        className
      )}
      style={style}
      aria-hidden="true"
      {...props}
    />
  )
}

export { Skeleton }
