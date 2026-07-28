import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        // Base layout
        "h-11 w-full min-w-0 rounded-xl border transition-all outline-none",
        // Sizing + type
        "px-4 py-2.5 text-[13px] font-medium",
        // Colors — dark themed by default
        "bg-white/[0.04] border-white/[0.08] text-white placeholder:text-white/25",
        // Focus ring
        "focus-visible:border-white/20 focus-visible:bg-white/[0.06] focus-visible:ring-0",
        // Hover
        "hover:border-white/12 hover:bg-white/[0.05]",
        // File input
        "file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-white",
        // Disabled
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-40",
        // Invalid
        "aria-invalid:border-red-500/50 aria-invalid:ring-0",
        className
      )}
      {...props}
    />
  )
}

export { Input }
