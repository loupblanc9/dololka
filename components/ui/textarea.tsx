import * as React from "react"

import { cn } from "@/lib/utils"

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "flex min-h-[120px] w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-black",
          "placeholder:text-gray-500",
          "focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2",
          "hover:border-gray-400",
          "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-gray-100",
          "resize-y",
          "transition-colors duration-200",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Textarea.displayName = "Textarea"

export { Textarea }
