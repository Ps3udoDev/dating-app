import { BranchesFilter } from "@/components/dashboard/branches-filter"
import { StatsGrid, type StatItem } from "@/components/dashboard/stats-grid"
import {
  QuickActionsGrid,
  type QuickAction,
} from "@/components/dashboard/quick-actions-grid"
import {
  RecentActivity,
  type ActivityItem,
} from "@/components/dashboard/recent-activity"

import {
  PackageSearch,
  DollarSign,
  CalendarDays,
  Users,
  BarChart2,
  BadgeDollarSign,
} from "lucide-react"

export default function DashboardPage() {
  const branches = [
    { id: "sc", name: "Suc. San Cristóbal" },
    { id: "me", name: "Suc. Mérida" },
  ]

  const stats: StatItem[] = [
    {
      id: "today-income",
      label: "Ingresos de hoy",
      value: "$0.00",
      trendLabel: "Sin datos aún",
      trendType: "neutral",
    },
    {
      id: "active-appointments",
      label: "Citas activas",
      value: "0",
      trendLabel: "Sin movimientos",
      trendType: "neutral",
    },
    {
      id: "inventory-alerts",
      label: "Alertas de inventario",
      value: "0",
      trendLabel: "Sin alertas",
      trendType: "neutral",
    },
    {
      id: "active-staff",
      label: "Personal activo",
      value: "0",
      trendLabel: "Sin registros",
      trendType: "neutral",
    },
  ]

  const quickActions: QuickAction[] = [
    {
      id: "inventory",
      label: "Gestión de inventario",
      icon: <PackageSearch className="h-5 w-5" />,
    },
    {
      id: "cash",
      label: "Caja y cierres",
      icon: <BadgeDollarSign className="h-5 w-5" />,
    },
    {
      id: "appointments",
      label: "Agendar citas",
      icon: <CalendarDays className="h-5 w-5" />,
    },
    {
      id: "staff",
      label: "Gestión de personal",
      icon: <Users className="h-5 w-5" />,
    },
    {
      id: "reports",
      label: "Reportes y análisis",
      icon: <BarChart2 className="h-5 w-5" />,
    },
    {
      id: "update-prices",
      label: "Actualizar precios",
      icon: <DollarSign className="h-5 w-5" />,
    },
  ]

  const recentActivity: ActivityItem[] = [] // por ahora vacío

  return (
    <div className="flex flex-col">
      <section className="px-1 pt-4">
        <h1 className="px-3 pb-2 text-3xl font-bold tracking-tight">
          ¡Bienvenido, Administrador!
        </h1>
        <p className="px-3 text-sm text-muted-foreground">
          Aquí podrás ver un resumen rápido de tu estudio, gestionar citas,
          inventario y personal.
        </p>
      </section>

      <BranchesFilter branches={branches} selectedId={null} />
      <StatsGrid items={stats} />
      <QuickActionsGrid actions={quickActions} />
      <RecentActivity items={recentActivity} />
    </div>
  )
}
