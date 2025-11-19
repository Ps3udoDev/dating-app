"use client"

import { motion } from "motion/react"
import { cn } from "@/lib/utils"

export default function AuthShell({
  children,
  title,
  subtitle,
}: {
  children: React.ReactNode
  title: string
  subtitle?: string
}) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-white">
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 bg-[url('/images/bg-login.jpg')] bg-no-repeat bg-left"
style={{
  backgroundSize: "contain",
  clipPath: "polygon(0 0, 60% 0, 50% 100%, 0 100%)",
}}

        />
      </div>

      <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-10">
        <div className="w-full max-w-[1080px]">
          {/* 
            Card transparente con borde blanco → deja ver el fondo en la parte izquierda.
            Se divide en 2 columnas.
          */}
          <div className="grid overflow-hidden rounded-[32px] border-8 border-white bg-transparent shadow-[0_30px_80px_rgba(0,0,0,0.45)] md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            {/* Columna izquierda: VACÍA. 
                No lleva fondo → se ve el fondo de la página (imagen + diagonal). */}
            <div className="hidden min-h-[520px] md:block" />

            {/* Columna derecha: panel blanco con el login */}
            <div className="flex items-center justify-center bg-white px-6 py-8 md:px-10 md:py-12">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className={cn("w-full max-w-sm")}
              >
                <h2 className="text-2xl font-bold text-zinc-900">{title}</h2>
                {subtitle && (
                  <p className="mt-1 text-sm text-zinc-500">{subtitle}</p>
                )}

                <div className="mt-6">{children}</div>

                <p className="mt-8 text-center text-[11px] text-zinc-400">
                  © {new Date().getFullYear()} Elvis Studio · Dating App
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
