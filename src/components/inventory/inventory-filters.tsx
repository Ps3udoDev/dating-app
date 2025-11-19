// src/components/inventory/inventory-filters.tsx
"use client"

import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import type { Category } from "@/lib/services/inventory"

export type StockFilter = "all" | "in" | "low" | "out"

interface InventoryFiltersProps {
  search: string
  onSearchChange: (value: string) => void
  categoryId: string | "all"
  onCategoryChange: (value: string | "all") => void
  stockFilter: StockFilter
  onStockFilterChange: (value: StockFilter) => void
  categories: Category[]
}

export function InventoryFilters({
  search,
  onSearchChange,
  categoryId,
  onCategoryChange,
  stockFilter,
  onStockFilterChange,
  categories,
}: InventoryFiltersProps) {
  return (
    <div className="space-y-4 mb-4">
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <Label className="sr-only">Buscar</Label>
          <div className="flex h-11 items-center overflow-hidden rounded-lg bg-muted/70">
            <div className="flex h-full items-center justify-center px-3 text-muted-foreground">
              <Search className="h-4 w-4" />
            </div>
            <Input
              className="h-full border-0 bg-transparent text-sm focus-visible:ring-0"
              placeholder="Buscar por nombre, SKU..."
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>
        </div>
        <div>
          <Label className="sr-only">Categoría</Label>
          <Select
            value={categoryId}
            onValueChange={(value) => onCategoryChange(value as any)}
          >
            <SelectTrigger className="h-11 rounded-lg bg-background">
              <SelectValue placeholder="Todas las categorías" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas las categorías</SelectItem>
              {categories.map((cat) => (
                <SelectItem key={cat.id} value={cat.id}>
                  {cat.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex flex-wrap gap-3">
          <Button
            size="sm"
            variant={stockFilter === "all" ? "default" : "outline"}
            className="rounded-full"
            onClick={() => onStockFilterChange("all")}
          >
            Todas
          </Button>
          <Button
            size="sm"
            variant={stockFilter === "in" ? "default" : "outline"}
            className="rounded-full"
            onClick={() => onStockFilterChange("in")}
          >
            En stock
          </Button>
          <Button
            size="sm"
            variant={stockFilter === "low" ? "default" : "outline"}
            className="rounded-full"
            onClick={() => onStockFilterChange("low")}
          >
            Bajo stock
          </Button>
          <Button
            size="sm"
            variant={stockFilter === "out" ? "default" : "outline"}
            className="rounded-full"
            onClick={() => onStockFilterChange("out")}
          >
            Sin stock
          </Button>
        </div>
      </div>
    </div>
  )
}
