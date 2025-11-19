"use client"

import { useRouter } from "next/navigation"
import { Bell, LogOut, User2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

import { signOut } from "@/lib/services/auth"
import { useAuthStore } from "@/store/auth-store"
import Image from "next/image"

export default function AppHeader() {
  const router = useRouter()
  const resetAuth = useAuthStore((s) => s.reset)

  const handleLogout = async () => {
    await signOut()
    resetAuth()
    router.push("/sign-in")
  }

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b bg-background/80 px-4 py-3 backdrop-blur-sm sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        {/* Logo simple */}
        
        <Image
          src="/images/logo-2.png"
          alt="Logo"
          width={48}
          height={48}
        />
        <h1 className="text-lg font-bold tracking-tight">
          Elvis Mendez – Studio
        </h1>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="icon"
          className="h-9 w-9 rounded-lg border-muted-foreground/10"
        >
          <Bell className="h-4 w-4" />
          <span className="sr-only">Notificaciones</span>
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              className="flex items-center gap-2 rounded-lg border-muted-foreground/10 px-2.5"
            >
              <Avatar className="h-7 w-7">
                <AvatarFallback className="text-[10px]">VM</AvatarFallback>
              </Avatar>
              <span className="hidden text-sm font-medium sm:inline">
                Admin
              </span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-44">
            <DropdownMenuLabel className="text-xs">
              Administrador
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="gap-2 text-xs">
              <User2 className="h-4 w-4" />
              Perfil
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="gap-2 text-xs text-red-600 focus:bg-red-50"
              onClick={handleLogout}
            >
              <LogOut className="h-4 w-4" />
              Cerrar sesión
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
