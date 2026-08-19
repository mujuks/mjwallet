import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const avatarSizes = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-14 w-14 text-base",
  xl: "h-20 w-20 text-lg",
}

const statusColors = {
  online: "bg-success",
  offline: "bg-gray-400",
  away: "bg-warning",
}

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string | null
  alt?: string
  fallback?: string
  size?: keyof typeof avatarSizes
  status?: keyof typeof statusColors
}

const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  ({ className, src, alt, fallback, size = "md", status, ...props }, ref) => {
    const [imageError, setImageError] = React.useState(false)
    const initials = fallback
      ? fallback
          .split(" ")
          .map((n) => n[0])
          .join("")
          .slice(0, 2)
          .toUpperCase()
      : "?"

    return (
      <div
        ref={ref}
        className={cn("relative inline-flex shrink-0 items-center justify-center", className)}
        {...props}
      >
        {src && !imageError ? (
          <img
            src={src}
            alt={alt || "Avatar"}
            className={cn("rounded-full object-cover", avatarSizes[size])}
            onError={() => setImageError(true)}
          />
        ) : (
          <div
            className={cn(
              "flex items-center justify-center rounded-full bg-gradient-to-br from-navy to-electric font-medium text-white",
              avatarSizes[size]
            )}
            aria-label={alt || "User avatar"}
          >
            {initials}
          </div>
        )}
        {status && (
          <span
            className={cn(
              "absolute bottom-0 right-0 block rounded-full ring-2 ring-white",
              statusColors[status],
              size === "sm" && "h-2 w-2",
              size === "md" && "h-2.5 w-2.5",
              size === "lg" && "h-3.5 w-3.5",
              size === "xl" && "h-4 w-4"
            )}
            aria-label={`Status: ${status}`}
          />
        )}
      </div>
    )
  }
)
Avatar.displayName = "Avatar"

export { Avatar }
