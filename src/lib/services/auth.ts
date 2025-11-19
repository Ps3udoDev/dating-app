"use client"

import { createClient } from "@/utils/supabase/client"
import { getSiteUrl } from "@/lib/utils"
import type { AuthError, Session } from "@supabase/supabase-js"

const supabase = createClient()

export type AuthResult<T = Session | null> = {
  data: T | null
  error: AuthError | null
}

export async function signInWithPassword(params: {
  email: string
  password: string
}): Promise<AuthResult<Session>> {
  const { email, password } = params

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    return { data: null, error }
  }

  return { data: data.session, error: null }
}

export async function signInWithMagicLink(email: string): Promise<AuthResult<null>> {
  const siteUrl = getSiteUrl()
  const next = "/dashboard"

  const { data, error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: `${siteUrl}/auth/callback?next=${encodeURIComponent(
        next,
      )}`,
    },
  })

  if (error) {
    return { data: null, error }
  }

  return { data: null, error: null }
}

export async function sendPasswordReset(email: string): Promise<AuthResult<null>> {
  const siteUrl = getSiteUrl()

  // Más adelante puedes crear una página /update-password y usarla aquí
  const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${siteUrl}/auth/callback?next=/dashboard`,
  })

  if (error) {
    return { data: null, error }
  }

  return { data: null, error: null }
}

export async function signOut(): Promise<AuthResult<null>> {
  const { error } = await supabase.auth.signOut()
  if (error) {
    return { data: null, error }
  }
  return { data: null, error: null }
}
