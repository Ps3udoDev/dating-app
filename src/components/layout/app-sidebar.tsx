"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Boxes,
  CalendarDays,
  Users,
  BarChart2,
  Settings,
} from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Inventario", href: "/inventory", icon: Boxes },
  { label: "Citas", href: "/appointments", icon: CalendarDays },
  { label: "Personal", href: "/staff", icon: Users },
  { label: "Reportes", href: "/reports", icon: BarChart2 },
  { label: "Configuración", href: "/settings", icon: Settings },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <aside className="hidden w-56 border-r bg-background/60 md:block">
      <div className="flex h-full flex-col gap-4 px-3 py-5">
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const active = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors",
                  "hover:bg-muted",
                  active
                    ? "bg-muted text-foreground font-semibold"
                    : "text-muted-foreground",
                )}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>
      </div>
    </aside>
  )
}
