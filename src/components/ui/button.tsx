"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 cursor-pointer",
  {
    variants: {
      variant: {
        primary: "bg-electric text-white hover:bg-electric-dark shadow-sm shadow-electric/20 hover:shadow-md hover:shadow-electric/30 active:scale-[0.98]",
        secondary: "bg-navy text-white hover:bg-navy-light shadow-sm hover:shadow-md active:scale-[0.98]",
        outline: "border border-gray-200 bg-transparent text-text-primary hover:bg-surface hover:border-gray-300 active:scale-[0.98]",
        ghost: "bg-transparent text-text-muted hover:bg-surface hover:text-text-primary active:scale-[0.98]",
        danger: "bg-error text-white hover:bg-red-700 shadow-sm shadow-error/20 hover:shadow-md hover:shadow-error/30 active:scale-[0.98]",
        success: "bg-success text-white hover:bg-green-700 shadow-sm shadow-success/20 hover:shadow-md hover:shadow-success/30 active:scale-[0.98]",
        gradient: "bg-gradient-to-r from-navy to-electric text-white hover:from-navy-light hover:to-electric-light shadow-sm shadow-electric/20 hover:shadow-md hover:shadow-electric/30 active:scale-[0.98]",
      },
      size: {
        sm: "h-8 px-3 text-xs rounded-md",
        md: "h-10 px-4 text-sm",
        lg: "h-12 px-6 text-base",
        xl: "h-14 px-8 text-lg",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean
  fullWidth?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, loading, fullWidth, disabled, children, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }), fullWidth && "w-full")}
        ref={ref}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        {...props}
      >
        {loading && <Loader2 className="animate-spin" />}
        {children}
      </button>
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
