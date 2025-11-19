import { Card, CardContent } from "@/components/ui/card"
import { Clock } from "lucide-react"

export type ActivityItem = {
  id: string
  title: string
  description: string
  metaLeft?: string
  metaRight?: string
  color?: "green" | "blue" | "yellow"
}

interface RecentActivityProps {
  items: ActivityItem[]
}

export function RecentActivity({ items }: RecentActivityProps) {
  return (
    <section className="space-y-2 px-1 pt-6 pb-10">
      <h2 className="px-3 text-[22px] font-bold tracking-tight">
        Actividad reciente
      </h2>

      <Card className="border-muted-foreground/15 bg-background shadow-sm">
        <CardContent className="p-0">
          {items.length === 0 ? (
            <div className="flex items-center gap-3 px-4 py-6 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>
                Aún no hay actividad registrada. Aquí verás las ventas, citas y
                alertas más recientes.
              </span>
            </div>
          ) : (
            <ul className="divide-y divide-muted">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between px-4 py-4 text-sm hover:bg-muted/40"
                >
                  <div className="flex items-center gap-3">
                    {/* Podrías mapear color a un fondo de ícono en el futuro */}
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-muted">
                      <span className="text-[10px] font-semibold">ES</span>
                    </div>
                    <div>
                      <p className="font-medium">{item.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    {item.metaLeft && (
                      <p className="text-xs font-semibold">
                        {item.metaLeft}
                      </p>
                    )}
                    {item.metaRight && (
                      <p className="text-[11px] text-muted-foreground">
                        {item.metaRight}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </section>
  )
}
