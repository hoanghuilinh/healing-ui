import MagnifierIcon from "@healing-icons/react/outline/magnifier"
import PlusIcon from "@healing-icons/react/outline/plus"

import { Button } from "@/registry/healing/ui/button"
import {
  EmptyState,
  EmptyStateContent,
  EmptyStateDescription,
  EmptyStateHeader,
  EmptyStateMedia,
  EmptyStatePattern,
  EmptyStateTitle,
  type EmptyStateAlign,
  type EmptyStateSize,
} from "@/registry/healing/ui/empty-state"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"

import spec from "../../../../../scripts/review/empty-state.json"

// Cỡ Featured icon theo cỡ Empty state (Figma).
const ICON = { xs: "sm", sm: "lg", md: "lg", lg: "xl" } as const

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/empty-state.json.
// Figma rộng 512 (cỡ xs 320), icon=featured-icon (magnifier), nút "Clear search" và "New project" (icon plus).
// Hàng cuối: icon=pattern ở ba cỡ.
export default function EmptyStateReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-start gap-md bg-primary p-xl">
          {r.variants.map((v, i) => {
            const size = v.size as EmptyStateSize
            const error = v.tone === "error"
            return (
              <div key={i} className={size === "xs" ? "w-80" : "w-128"}>
                <EmptyState size={size} align={v.align as EmptyStateAlign}>
                  <EmptyStateHeader>
                    <EmptyStateMedia>
                      <FeaturedIcon size={ICON[size]} color={error ? "error" : "gray"} type={error ? "soft" : "modern"}>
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
      <div id="pattern" data-review-row className="inline-flex w-fit items-start gap-md bg-primary p-xl">
        {(["sm", "md", "lg"] as const).map((size) => (
          <div key={size} className="w-128">
            <EmptyState size={size}>
              <EmptyStateHeader>
                <EmptyStateMedia>
                  <EmptyStatePattern>
                    <FeaturedIcon size={ICON[size]} color="gray" type="modern">
                      <MagnifierIcon />
                    </FeaturedIcon>
                  </EmptyStatePattern>
                </EmptyStateMedia>
                <EmptyStateTitle>Title</EmptyStateTitle>
                <EmptyStateDescription>Description text goes here. It can wrap to a second line when needed.</EmptyStateDescription>
              </EmptyStateHeader>
            </EmptyState>
          </div>
        ))}
      </div>
    </div>
  )
}
