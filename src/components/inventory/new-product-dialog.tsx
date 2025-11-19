"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

import {
  createProduct,
  listBranches,
  listProductCategories,
  newProductSchema,
  type NewProductFormValues,
  type Branch,
  type Category,
} from "@/lib/services/inventory"

interface NewProductDialogProps {
  onCreated?: () => void
}

export function NewProductDialog({ onCreated }: NewProductDialogProps) {
  const [open, setOpen] = useState(false)
  const [branches, setBranches] = useState<Branch[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loadingChoices, setLoadingChoices] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const form = useForm<NewProductFormValues>({
    resolver: zodResolver(newProductSchema) as any,
    defaultValues: {
      name: "",
      description: "",
      sku: "",
      sale_price: 0,
      cost_price: 0,
      current_stock: 0,
      minimum_stock: 0,
      branch_id: null,
      category_id: null,
    },
  })

  const loadChoices = async () => {
    try {
      setLoadingChoices(true)
      const [b, c] = await Promise.all([listBranches(), listProductCategories()])
      setBranches(b)
      setCategories(c)
    } catch (e: any) {
      console.error(e)
    } finally {
      setLoadingChoices(false)
    }
  }

  const handleOpenChange = (value: boolean) => {
    setOpen(value)
    setError(null)
    if (value && branches.length === 0 && categories.length === 0) {
      void loadChoices()
    }
  }

  const onSubmit = async (values: NewProductFormValues) => {
    setSubmitting(true)
    setError(null)
    try {
      await createProduct(values)
      setOpen(false)
      form.reset()
      onCreated?.()
    } catch (e: any) {
      setError(e?.message ?? "No se pudo crear el producto")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button className="gap-2 rounded-lg">
          <Plus className="h-4 w-4" />
          Nuevo producto
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Crear producto</DialogTitle>
        </DialogHeader>

        <form
          className="mt-2 space-y-4"
          onSubmit={form.handleSubmit(onSubmit)}
        >
          {error && (
            <p className="rounded-md bg-destructive/10 px-3 py-2 text-xs text-destructive">
              {error}
            </p>
          )}

          <div className="space-y-2">
            <Label htmlFor="name">Nombre</Label>
            <Input id="name" {...form.register("name")} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Descripción</Label>
            <Textarea
              id="description"
              rows={3}
              {...form.register("description")}
            />
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="sku">SKU</Label>
              <Input id="sku" {...form.register("sku")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sale_price">Precio venta</Label>
              <Input
                id="sale_price"
                type="number"
                step="0.01"
                {...form.register("sale_price")}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cost_price">Costo</Label>
              <Input
                id="cost_price"
                type="number"
                step="0.01"
                {...form.register("cost_price")}
              />
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="current_stock">Stock actual</Label>
              <Input
                id="current_stock"
                type="number"
                step="0.001"
                {...form.register("current_stock")}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="minimum_stock">Stock mínimo</Label>
              <Input
                id="minimum_stock"
                type="number"
                step="0.001"
                {...form.register("minimum_stock")}
              />
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <div className="space-y-2">
              <Label>Sucursal</Label>
              <Select
                value={form.watch("branch_id") ?? "all"}
                onValueChange={(value) =>
                  form.setValue(
                    "branch_id",
                    value === "all" ? null : (value as any),
                  )
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Todas las sucursales" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas las sucursales</SelectItem>
                  {branches.map((b) => (
                    <SelectItem key={b.id} value={b.id as any}>
                      {b.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Categoría</Label>
              <Select
                value={form.watch("category_id") ?? "none"}
                onValueChange={(value) =>
                  form.setValue(
                    "category_id",
                    value === "none" ? null : (value as any),
                  )
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Sin categoría" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">Sin categoría</SelectItem>
                  {categories.map((c) => (
                    <SelectItem key={c.id} value={c.id as any}>
                      {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="image_file">Imagen</Label>
            <Input
              id="image_file"
              type="file"
              accept="image/*"
              onChange={(e) =>
                form.setValue("image_file", e.target.files ?? undefined)
              }
            />
            <p className="text-[11px] text-muted-foreground">
              Se almacenará en el bucket de medios del tenant.
            </p>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={submitting || loadingChoices}>
              {submitting ? "Guardando..." : "Guardar producto"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
