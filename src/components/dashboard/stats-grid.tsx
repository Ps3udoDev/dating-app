import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"
import { cn } from "@/lib/utils"

export type TrendType = "up" | "down" | "neutral"

export type StatItem = {
  id: string
  label: string
  value: string
  trendLabel?: string
  trendType?: TrendType
}

interface StatsGridProps {
  items: StatItem[]
}

export function StatsGrid({ items }: StatsGridProps) {
  const TrendIcon = ({ type }: { type?: TrendType }) => {
    if (type === "up") return <TrendingUp className="h-4 w-4" />
    if (type === "down") return <TrendingDown className="h-4 w-4" />
    return <Minus className="h-4 w-4" />
  }

  return (
    <div className="grid gap-4 px-1 py-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <Card
          key={item.id}
          className="min-w-[160px] border-muted-foreground/15 bg-background shadow-sm"
        >
          <CardContent className="space-y-2 p-5">
            <p className="text-xs font-medium text-muted-foreground">
              {item.label}
            </p>
            <p className="text-2xl font-bold tracking-tight">{item.value}</p>
            {item.trendLabel && (
              <p
                className={cn(
                  "flex items-center gap-1 text-xs font-medium",
                  item.trendType === "up" && "text-emerald-600",
                  item.trendType === "down" && "text-red-500",
                  (!item.trendType || item.trendType === "neutral") &&
                    "text-muted-foreground",
                )}
              >
                <TrendIcon type={item.trendType} />
                <span>{item.trendLabel}</span>
              </p>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
