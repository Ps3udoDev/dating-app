// src/lib/services/storage.ts
"use client"

import { createClient } from "@/utils/supabase/client"

const PRODUCT_BUCKET = "product-media" // nombre del bucket en Supabase

export async function uploadProductImage(opts: {
  file: File
  tenantId: string
}): Promise<{ publicUrl: string | null; error: string | null }> {
  const supabase = createClient()
  const { file, tenantId } = opts

  const ext = file.name.split(".").pop() ?? "jpg"
  const randomId = (crypto as any).randomUUID?.() ?? `${Date.now()}`
  const path = `${tenantId}/products/${randomId}.${ext}`

  const { error: uploadError } = await supabase.storage
    .from(PRODUCT_BUCKET)
    .upload(path, file, {
      cacheControl: "3600",
      upsert: false,
    })

  if (uploadError) {
    return { publicUrl: null, error: uploadError.message }
  }

  const {
    data: { publicUrl },
  } = supabase.storage.from(PRODUCT_BUCKET).getPublicUrl(path)

  return { publicUrl, error: null }
}
