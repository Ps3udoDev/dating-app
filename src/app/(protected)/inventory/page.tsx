// src/app/(protected)/inventory/page.tsx
"use client"

import { useEffect, useMemo, useState } from "react"
import { InventoryFilters, type StockFilter } from "@/components/inventory/inventory-filters"
import { NewProductDialog } from "@/components/inventory/new-product-dialog"
import { ProductCard } from "@/components/inventory/product-card"
import {
  listProducts,
  listProductCategories,
  type Product,
  type Category,
} from "@/lib/services/inventory"

export default function InventoryPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [search, setSearch] = useState("")
  const [categoryId, setCategoryId] = useState<string | "all">("all")
  const [stockFilter, setStockFilter] = useState<StockFilter>("all")
  const [loading, setLoading] = useState(true)

  const loadData = async () => {
    try {
      setLoading(true)
      const [prods, cats] = await Promise.all([
        listProducts(),
        listProductCategories(),
      ])
      setProducts(prods)
      setCategories(cats)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadData()
  }, [])

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      if (search) {
        const term = search.toLowerCase()
        const inName =
          p.name.toLowerCase().includes(term) ||
          (p.sku ?? "").toLowerCase().includes(term)
        if (!inName) return false
      }

      if (categoryId !== "all") {
        if (p.category_id !== categoryId) return false
      }

      if (stockFilter === "in") {
        if (Number(p.current_stock ?? 0) <= 0) return false
      } else if (stockFilter === "low") {
        if (
          !(
            Number(p.current_stock ?? 0) > 0 &&
            p.minimum_stock !== null &&
            Number(p.current_stock) <= Number(p.minimum_stock)
          )
        ) {
          return false
        }
      } else if (stockFilter === "out") {
        if (Number(p.current_stock ?? 0) !== 0) return false
      }

      return true
    })
  }, [products, search, categoryId, stockFilter])

  return (
    <div className="flex flex-col">
      {/* Heading */}
      <section className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Inventory management
          </h1>
          <p className="text-sm text-muted-foreground">
            Controla tus productos, stock y alertas por sucursal.
          </p>
        </div>
        <NewProductDialog onCreated={loadData} />
      </section>

      {/* Filtros */}
      <InventoryFilters
        search={search}
        onSearchChange={setSearch}
        categoryId={categoryId}
        onCategoryChange={setCategoryId}
        stockFilter={stockFilter}
        onStockFilterChange={setStockFilter}
        categories={categories}
      />

      {/* Alertita simple cuando no hay data */}
      <section className="mb-6">
        {products.length === 0 ? (
          <div className="rounded-xl border border-dashed border-muted-foreground/40 bg-muted/40 px-4 py-6 text-sm text-muted-foreground">
            Aún no has creado productos. Usa el botón{" "}
            <span className="font-semibold">“Nuevo producto”</span> para
            registrar tu primer ítem de inventario.
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="rounded-xl border border-muted-foreground/20 bg-muted/30 px-4 py-4 text-sm text-muted-foreground">
            No se encontraron productos con los filtros actuales.
          </div>
        ) : null}
      </section>

      {/* Grid de productos */}
      {!loading && filteredProducts.length > 0 && (
        <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 pb-10">
          {filteredProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </section>
      )}
    </div>
  )
}
