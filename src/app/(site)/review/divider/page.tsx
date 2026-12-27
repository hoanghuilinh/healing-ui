"use client"

import PlusIcon from "@healing-icons/react/outline/plus"

import { Button } from "@/registry/healing/ui/button"
import { IconButton } from "@/registry/healing/ui/icon-button"
import { Separator } from "@/registry/healing/ui/separator"

import spec from "../../../../../scripts/review/divider.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/divider.json.
// Divider là Separator có children (phương án A); rộng 1216 như set. dual-line không có trong code (ghép hai Separator).
function Content({ type }: { type: string }) {
  switch (type) {
    case "heading":
      return <h4 className="text-md font-semibold text-primary">Label</h4>
    case "button":
      return (
        <Button size="sm" hierarchy="secondary">
          Button
        </Button>
      )
    case "button-icon":
      return <IconButton size="sm" hierarchy="secondary" icon={<PlusIcon />} accessibleLabel="Add" />
    default:
      return "Label"
  }
}

export default function DividerReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => {
        const { type, style } = r.variants[0]
        return (
          <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
            {type === "solid-text-divider" ? (
              <Separator variant="band" align="start" className="w-[1216px]">
                Label
              </Separator>
            ) : (
              <Separator variant={style === "background-fill" ? "band" : "line"} className="w-[1216px]">
                <Content type={type} />
              </Separator>
            )}
          </div>
        )
      })}
    </div>
  )
}
