// src/components/inventory/product-card.tsx
"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Product } from "@/lib/services/inventory"

interface ProductCardProps {
  product: Product
}

function getStockStatus(product: Product) {
  if (product.current_stock === 0) return { label: "Out of stock", color: "destructive" as const }
  if (
    product.minimum_stock !== null &&
    Number(product.current_stock) <= Number(product.minimum_stock)
  ) {
    return { label: "Low stock", color: "warning" as const }
  }
  return { label: "In stock", color: "success" as const }
}

export function ProductCard({ product }: ProductCardProps) {
  const status = getStockStatus(product)

  return (
    <Card className="overflow-hidden border-muted-foreground/15 bg-background shadow-sm hover:shadow-lg transition-shadow duration-200 cursor-pointer">
      <div className="relative">
        <div className="aspect-square w-full bg-muted">
          {product.image_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={product.image_url}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-xs text-muted-foreground">
              Sin imagen
            </div>
          )}
        </div>
        <div className="absolute right-2 top-2">
          <Badge
            className={
              status.color === "success"
                ? "bg-emerald-500/90 text-white"
                : status.color === "warning"
                  ? "bg-amber-500/90 text-white"
                  : "bg-red-500/90 text-white"
            }
          >
            {status.label}
          </Badge>
        </div>
      </div>
      <CardContent className="p-4">
        {product.sku && (
          <p className="text-xs text-muted-foreground mb-1">SKU: {product.sku}</p>
        )}
        <h4 className="truncate text-sm font-semibold">{product.name}</h4>
        <div className="mt-2 flex items-center justify-between">
          <p className="text-lg font-bold text-primary">
            {Number(product.sale_price).toLocaleString("es-ES", {
              style: "currency",
              currency: "USD",
              minimumFractionDigits: 2,
            })}
          </p>
          <p className="text-xs font-medium text-muted-foreground">
            Qty: {Number(product.current_stock ?? 0)}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
