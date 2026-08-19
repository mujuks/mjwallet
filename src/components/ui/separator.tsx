import * as React from "react"
import { cn } from "@/lib/utils"

export interface SeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical"
  label?: string
}

const Separator = React.forwardRef<HTMLDivElement, SeparatorProps>(
  ({ className, orientation = "horizontal", label, ...props }, ref) => {
    if (label) {
      return (
        <div
          ref={ref}
          className={cn(
            "flex items-center gap-3",
            orientation === "horizontal" ? "w-full" : "flex-col h-full",
            className
          )}
          role="separator"
          aria-orientation={orientation}
          {...props}
        >
          <div className={cn("flex-1 bg-gray-200", orientation === "horizontal" ? "h-px" : "w-px")} />
          <span className="text-xs font-medium text-text-muted">{label}</span>
          <div className={cn("flex-1 bg-gray-200", orientation === "horizontal" ? "h-px" : "w-px")} />
        </div>
      )
    }

    return (
      <div
        ref={ref}
        role="separator"
        aria-orientation={orientation}
        className={cn(
          "shrink-0 bg-gray-200",
          orientation === "horizontal" ? "h-px w-full" : "h-full w-px",
          className
        )}
        {...props}
      />
    )
  }
)
Separator.displayName = "Separator"

export { Separator }
