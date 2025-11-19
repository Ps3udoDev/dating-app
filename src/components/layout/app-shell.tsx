"use client"

import type { ReactNode } from "react"
import { cn } from "@/lib/utils"
import AppHeader from "./app-header"
import { AppSidebar } from "./app-sidebar"

export default function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className={cn("flex min-h-screen flex-col bg-muted/10")}>
      <AppHeader />
      <div className="flex flex-1">
        <AppSidebar />
        <main className="flex-1 px-4 py-5 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  )
}
