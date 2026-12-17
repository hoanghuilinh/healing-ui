import { MagnifierIcon, PlusIcon } from "@healing-icons/react"

import { Button } from "@/registry/healing/ui/button"
import {
  EmptyState,
  EmptyStateContent,
  EmptyStateDescription,
  EmptyStateHeader,
  EmptyStateMedia,
  EmptyStateTitle,
  type EmptyStateAlign,
  type EmptyStateSize,
} from "@/registry/healing/ui/empty-state"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"

import spec from "../../../../scripts/review/empty-state.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/empty-state.json.
// Figma rộng 512, icon=featured-icon (magnifier), nút "Clear search" và "New project" (icon plus).
export default function EmptyStateReview() {
  return (
    <main className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-start gap-md bg-primary p-xl">
          {r.variants.map((v, i) => {
            const size = v.size as EmptyStateSize
            const error = v.tone === "error"
            return (
              <div key={i} className="w-128">
                <EmptyState size={size} align={v.align as EmptyStateAlign}>
                  <EmptyStateHeader>
                    <EmptyStateMedia>
                      <FeaturedIcon size={size === "lg" ? "xl" : "lg"} color={error ? "error" : "gray"} type={error ? "soft" : "modern"}>
                        <MagnifierIcon />
                      </FeaturedIcon>
                    </EmptyStateMedia>
                    <EmptyStateTitle>Title</EmptyStateTitle>
                    <EmptyStateDescription>Description text goes here. It can wrap to a second line when needed.</EmptyStateDescription>
                  </EmptyStateHeader>
                  <EmptyStateContent>
                    <Button hierarchy="secondary" size={size}>
                      Clear search
                    </Button>
                    <Button size={size} iconLeading={<PlusIcon />}>
                      New project
                    </Button>
                  </EmptyStateContent>
                </EmptyState>
              </div>
            )
          })}
        </div>
      ))}
    </main>
  )
}
