import { Heart } from "lucide-react"

import { Toggle } from "@/components/ui/toggle"

export function ToggleFavorite() {
  return (
    <Toggle aria-label="Favoritar" size="sm" variant="default">
      <Heart className="group-aria-pressed/toggle:fill-primary group-aria-pressed/toggle:text-primary" />
    </Toggle>
  )
}