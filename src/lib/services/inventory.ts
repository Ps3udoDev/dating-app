// src/lib/services/inventory.ts
"use client"

import { z } from "zod"
import { createClient } from "@/utils/supabase/client"
import type { Tables } from "@/lib/types"
import { uploadProductImage } from "./storage"

export type Product = Tables["products"]["Row"]
export type ProductInsert = Tables["products"]["Insert"]
export type Branch = Tables["branches"]["Row"]
export type Category = Tables["categories"]["Row"]

export const newProductSchema = z.object({
  name: z.string().min(2, "Requerido"),
  description: z.string().optional(),
  sku: z.string().optional(),
  sale_price: z.coerce.number().nonnegative("Debe ser mayor o igual a 0"),
  cost_price: z.coerce.number().min(0).optional(),
  current_stock: z.coerce.number().min(0).default(0),
  minimum_stock: z.coerce.number().min(0).default(0),
  branch_id: z.string().nullable().optional(),
  category_id: z.string().nullable().optional(),
  image_file: z
    .any()
    .refine(
      (files) =>
        !files ||
        files instanceof FileList ||
        files instanceof File ||
        Array.isArray(files),
      "Archivo inválido",
    )
    .optional(),
})

export type NewProductFormValues = z.infer<typeof newProductSchema>

export async function getCurrentTenantId(): Promise<string> {
  const supabase = createClient()
  const { data, error } = await supabase.rpc("get_user_tenant_id")
  if (error || !data) {
    throw new Error(error?.message ?? "No se pudo obtener tenant actual")
  }
  return data as string
}

export async function listBranches(): Promise<Branch[]> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("branches")
    .select("*")
    .order("created_at", { ascending: true })

  if (error) {
    console.error("Error fetching branches", error)
    throw error
  }
  return data ?? []
}

export async function listProductCategories(): Promise<Category[]> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .eq("type", "product")
    .order("name", { ascending: true })

  if (error) {
    console.error("Error fetching categories", error)
    throw error
  }
  return data ?? []
}

export async function listProducts(): Promise<Product[]> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching products", error)
    throw error
  }
  return data ?? []
}

export async function createProduct(
  values: NewProductFormValues,
): Promise<Product> {
  const supabase = createClient()
  const tenantId = await getCurrentTenantId()

  let imageUrl: string | undefined = undefined

  const file =
    values.image_file instanceof File
      ? values.image_file
      : values.image_file instanceof FileList
        ? values.image_file[0]
        : undefined

  if (file) {
    const { publicUrl, error } = await uploadProductImage({
      file,
      tenantId,
    })
    if (error) {
      console.error("Error uploading product image", error)
      throw new Error(error)
    }
    imageUrl = publicUrl ?? undefined
  }

  const payload: ProductInsert = {
    tenant_id: tenantId,
    name: values.name,
    description: values.description ?? null,
    sku: values.sku ?? null,
    sale_price: values.sale_price,
    cost_price: values.cost_price ?? 0,
    current_stock: values.current_stock ?? 0,
    minimum_stock: values.minimum_stock ?? 0,
    branch_id: values.branch_id ? (values.branch_id as any) : null,
    category_id: values.category_id ? (values.category_id as any) : null,
    image_url: imageUrl ?? null,
    // los demás campos quedan con defaults
  }

  const { data, error } = await supabase
    .from("products")
    .insert(payload)
    .select("*")
    .single()

  if (error || !data) {
    console.error("Error creating product", error)
    throw new Error(error?.message ?? "No se pudo crear el producto")
  }

  return data as Product
}
