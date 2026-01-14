import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-black text-white hover:bg-gray-800",
        secondary:
          "border-transparent bg-gray-200 text-black hover:bg-gray-300",
        outline:
          "border-gray-300 text-black hover:bg-gray-100",
        success:
          "border-transparent bg-gray-700 text-white hover:bg-gray-800",
        warning:
          "border-transparent bg-gray-500 text-white hover:bg-gray-600",
        danger:
          "border-transparent bg-gray-800 text-white hover:bg-black",
        info:
          "border-transparent bg-gray-400 text-white hover:bg-gray-500",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
