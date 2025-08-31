import * as React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

export interface BenefitCardProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode
  title?: string
  description?: string
  highlight?: boolean
}

const BenefitCard = React.forwardRef<HTMLDivElement, BenefitCardProps>(
  ({ className, icon, title, description, highlight = false, children, ...props }, ref) => {
    return (
      <Card
        ref={ref}
        className={cn(
          "benefit-card transition-all duration-300 hover:shadow-lg hover:scale-105",
          highlight && "ring-2 ring-primary/20 bg-primary/5",
          className
        )}
        {...props}
      >
        <CardContent className="p-6 text-center">
          {icon && (
            <div className="flex justify-center mb-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                {icon}
              </div>
            </div>
          )}
          {title && (
            <h3 className="font-semibold text-lg mb-2 text-foreground">
              {title}
            </h3>
          )}
          {description && (
            <p className="text-muted-foreground text-sm">
              {description}
            </p>
          )}
          {children}
        </CardContent>
      </Card>
    )
  }
)
BenefitCard.displayName = "BenefitCard"

export { BenefitCard }