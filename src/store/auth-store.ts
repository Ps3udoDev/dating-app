"use client"

import { create } from "zustand"
import type { Session, User } from "@supabase/supabase-js"

type AuthState = {
  session: Session | null
  user: User | null
  accessToken: string | null
  loading: boolean
  setSession: (session: Session | null) => void
  setLoading: (loading: boolean) => void
  reset: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  session: null,
  user: null,
  accessToken: null,
  loading: false,
  setSession: (session) =>
    set({
      session,
      user: session?.user ?? null,
      accessToken: session?.access_token ?? null,
    }),
  setLoading: (loading) => set({ loading }),
  reset: () => set({ session: null, user: null, accessToken: null, loading: false }),
}))
