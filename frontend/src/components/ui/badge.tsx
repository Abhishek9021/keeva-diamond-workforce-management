import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-sm",
        secondary:
          "border-indigo-100 bg-gradient-to-r from-indigo-50 to-blue-50 text-indigo-700",
        destructive:
          "border-transparent bg-gradient-to-r from-red-100 to-rose-100 text-red-700 border-red-200",
        outline:
          "text-indigo-700 border-indigo-200 bg-white",
        success:
          "border-emerald-200 bg-gradient-to-r from-emerald-50 to-teal-50 text-emerald-700",
        warning:
          "border-amber-200 bg-gradient-to-r from-amber-50 to-yellow-50 text-amber-700",
        info:
          "border-blue-200 bg-gradient-to-r from-blue-50 to-sky-50 text-blue-700",
        // Department variants
        cutting:
          "border-teal-200 bg-gradient-to-r from-teal-50 to-cyan-50 text-teal-700",
        polishing:
          "border-violet-200 bg-gradient-to-r from-violet-50 to-purple-50 text-violet-700",
        grading:
          "border-amber-200 bg-gradient-to-r from-amber-50 to-yellow-50 text-amber-700",
        management:
          "border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700",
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
