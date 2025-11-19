import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

export type QuickAction = {
  id: string
  label: string
  icon: React.ReactNode
  onClick?: () => void
}

interface QuickActionsGridProps {
  actions: QuickAction[]
}

export function QuickActionsGrid({ actions }: QuickActionsGridProps) {
  return (
    <div className="space-y-2 px-1 pt-6">
      <h2 className="px-3 text-[22px] font-bold tracking-tight">
        Acciones rápidas
      </h2>
      <div className="grid gap-4 p-3 sm:grid-cols-2 md:grid-cols-3">
        {actions.map((action) => (
          <button
            key={action.id}
            type="button"
            onClick={action.onClick}
            className={cn(
              "text-left transition-shadow",
              "hover:shadow-md focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary",
            )}
          >
            <Card className="h-full border-muted-foreground/15 bg-background shadow-sm">
              <CardContent className="flex h-full flex-col items-center justify-center gap-3 p-5 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  {action.icon}
                </div>
                <p className="text-sm font-semibold">{action.label}</p>
              </CardContent>
            </Card>
          </button>
        ))}
      </div>
    </div>
  )
}
