import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"

type Branch = {
  id: string
  name: string
}

interface BranchesFilterProps {
  branches: Branch[]
  selectedId?: string | null
}

export function BranchesFilter({
  branches,
  selectedId = null,
}: BranchesFilterProps) {
  return (
    <div className="flex flex-wrap gap-3 px-1 pb-2 pt-4">
      <Button
        size="sm"
        className="gap-1 rounded-full bg-primary text-primary-foreground shadow-sm"
      >
        Todas las sucursales
        <ChevronDown className="h-3.5 w-3.5" />
      </Button>

      {branches.map((branch) => {
        const isActive = branch.id === selectedId
        return (
          <Button
            key={branch.id}
            size="sm"
            variant="outline"
            className="gap-1 rounded-full border-muted-foreground/20 bg-background"
          >
            <span className="text-xs font-medium">{branch.name}</span>
            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
          </Button>
        )
      })}
    </div>
  )
}
