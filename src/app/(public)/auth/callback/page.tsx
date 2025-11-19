import { redirect } from "next/navigation"
import { createServerSB } from "@/utils/supabase/server"

type SearchParams = {
  [key: string]: string | string[] | undefined
}

export default async function AuthCallbackPage({
  searchParams,
}: {
  searchParams: SearchParams
}) {
  const codeParam = searchParams.code
  const code = typeof codeParam === "string" ? codeParam : undefined

  // A dónde redirigir después de loguear
  const nextParam = searchParams.next
  const next = typeof nextParam === "string" ? nextParam : "/dashboard"

  if (!code) {
    // Si no hay código, lo mandamos al login
    redirect("/sign-in")
  }

  const supabase = await createServerSB()
  const { error } = await supabase.auth.exchangeCodeForSession(code)

  if (error) {
    // Puedes mejorar esto con un redirect + querystring para mostrar el error en /sign-in
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-sm text-destructive">
          Ocurrió un error al procesar el enlace de acceso. Intenta nuevamente desde tu correo.
        </p>
      </div>
    )
  }

  redirect(next)
}
