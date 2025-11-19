import AuthShell from "@/components/auth/AuthShell"
import AuthForm from "@/components/auth/AuthForm"

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      title="Recover your account"
      subtitle="Ingresa tu correo para recibir un enlace de recuperación."
    >
      <AuthForm initialView="forgot" />
    </AuthShell>
  )
}
