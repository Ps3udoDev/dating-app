"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"

import { signInWithPassword, signInWithMagicLink, sendPasswordReset } from "@/lib/services/auth"
import { useAuthStore } from "@/store/auth-store"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type AuthView = "password" | "magic" | "forgot"

const passwordSchema = z.object({
  email: z.string().email("Correo inválido"),
  password: z.string().min(6, "Mínimo 6 caracteres"),
})

const emailSchema = z.object({
  email: z.string().email("Correo inválido"),
})

type PasswordFormValues = z.infer<typeof passwordSchema>
type EmailFormValues = z.infer<typeof emailSchema>

export default function AuthForm({ initialView = "password" }: { initialView?: AuthView }) {
  const router = useRouter()
  const [view, setView] = useState<AuthView>(initialView)
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const setSession = useAuthStore((s) => s.setSession)
  const setLoading = useAuthStore((s) => s.setLoading)

  const passwordForm = useForm<PasswordFormValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  const emailForm = useForm<EmailFormValues>({
    resolver: zodResolver(emailSchema),
    defaultValues: {
      email: "",
    },
  })

  const handlePasswordSubmit = passwordForm.handleSubmit(async (values) => {
    setError(null)
    setMessage(null)
    setSubmitting(true)
    setLoading(true)

    try {
      const { data, error } = await signInWithPassword(values)
      if (error || !data) {
        setError(error?.message ?? "No se pudo iniciar sesión.")
        return
      }

      setSession(data)
      router.push("/dashboard")
    } catch (e: any) {
      setError(e?.message ?? "Ocurrió un error inesperado.")
    } finally {
      setSubmitting(false)
      setLoading(false)
    }
  })

  const handleMagicSubmit = emailForm.handleSubmit(async (values) => {
    setError(null)
    setMessage(null)
    setSubmitting(true)

    try {
      const { error } = await signInWithMagicLink(values.email)
      if (error) {
        setError(error.message)
        return
      }

      setMessage("Te enviamos un enlace mágico a tu correo. Revisa tu bandeja de entrada.")
    } catch (e: any) {
      setError(e?.message ?? "Ocurrió un error inesperado.")
    } finally {
      setSubmitting(false)
    }
  })

  const handleForgotSubmit = emailForm.handleSubmit(async (values) => {
    setError(null)
    setMessage(null)
    setSubmitting(true)

    try {
      const { error } = await sendPasswordReset(values.email)
      if (error) {
        setError(error.message)
        return
      }

      setMessage(
        "Si el correo existe en el sistema, te hemos enviado un enlace para restablecer tu contraseña.",
      )
    } catch (e: any) {
      setError(e?.message ?? "Ocurrió un error inesperado.")
    } finally {
      setSubmitting(false)
    }
  })

  const renderContent = () => {
    switch (view) {
      case "password":
        return (
          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="tucorreo@ejemplo.com"
                {...passwordForm.register("email")}
              />
              {passwordForm.formState.errors.email && (
                <p className="text-xs text-destructive">
                  {passwordForm.formState.errors.email.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="********"
                {...passwordForm.register("password")}
              />
              {passwordForm.formState.errors.password && (
                <p className="text-xs text-destructive">
                  {passwordForm.formState.errors.password.message}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between text-xs">
              <button
                type="button"
                className="text-zinc-500 hover:text-zinc-900 underline-offset-2 hover:underline"
                onClick={() => setView("forgot")}
              >
                Forgot password?
              </button>

              <button
                type="button"
                className="text-zinc-500 hover:text-zinc-900 underline-offset-2 hover:underline"
                onClick={() => setView("magic")}
              >
                Use magic link
              </button>
            </div>

            <Button type="submit" className="mt-2 w-full" disabled={submitting}>
              {submitting ? "Logging in..." : "Login"}
            </Button>
          </form>
        )

      case "magic":
        return (
          <form onSubmit={handleMagicSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="magic-email">Email</Label>
              <Input
                id="magic-email"
                type="email"
                placeholder="tucorreo@ejemplo.com"
                {...emailForm.register("email")}
              />
              {emailForm.formState.errors.email && (
                <p className="text-xs text-destructive">
                  {emailForm.formState.errors.email.message}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between text-xs">
              <button
                type="button"
                className="text-zinc-500 hover:text-zinc-900 underline-offset-2 hover:underline"
                onClick={() => setView("password")}
              >
                Use password
              </button>

              <button
                type="button"
                className="text-zinc-500 hover:text-zinc-900 underline-offset-2 hover:underline"
                onClick={() => setView("forgot")}
              >
                Forgot password?
              </button>
            </div>

            <Button type="submit" className="mt-2 w-full" disabled={submitting}>
              {submitting ? "Sending link..." : "Send magic link"}
            </Button>
          </form>
        )

      case "forgot":
        return (
          <form onSubmit={handleForgotSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="forgot-email">Email</Label>
              <Input
                id="forgot-email"
                type="email"
                placeholder="tucorreo@ejemplo.com"
                {...emailForm.register("email")}
              />
              {emailForm.formState.errors.email && (
                <p className="text-xs text-destructive">
                  {emailForm.formState.errors.email.message}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between text-xs">
              <button
                type="button"
                className="text-zinc-500 hover:text-zinc-900 underline-offset-2 hover:underline"
                onClick={() => setView("password")}
              >
                Back to login
              </button>

              <button
                type="button"
                className="text-zinc-500 hover:text-zinc-900 underline-offset-2 hover:underline"
                onClick={() => setView("magic")}
              >
                Use magic link
              </button>
            </div>

            <Button type="submit" className="mt-2 w-full" disabled={submitting}>
              {submitting ? "Sending email..." : "Send reset email"}
            </Button>
          </form>
        )
      default:
        return null
    }
  }

  return (
    <div className="space-y-4">
      {error && (
        <div className="rounded-md border border-destructive/40 bg-destructive/5 px-3 py-2 text-xs text-destructive">
          {error}
        </div>
      )}

      {message && (
        <div className="rounded-md border border-emerald-400/40 bg-emerald-50 px-3 py-2 text-xs text-emerald-800">
          {message}
        </div>
      )}

      {renderContent()}
    </div>
  )
}
