import AuthShell from "@/components/auth/AuthShell"
import AuthForm from "@/components/auth/AuthForm"

export default function SignInPage() {
  return (
    <AuthShell
      title="Hi there 👋"
      subtitle="Inicia sesión para entrar a Elvis Studio."
    >
      <AuthForm initialView="password" />
    </AuthShell>
  )
}
