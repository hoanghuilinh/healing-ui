import CircleDashedIcon from "@healing-icons/react/outline/circle-dashed"

import { cn } from "@/registry/healing/lib/utils"
import { Button, type ButtonProps } from "@/registry/healing/ui/button"

import spec from "../../../../../scripts/review/button.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/button.json.
type Variant = { size: string; hierarchy: string; state: string; tone: string }
type Row = { id: string; variants: Variant[] }

export default function ButtonReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {(spec.rows as Row[]).map((r) => (
        <div
          key={r.id}
          id={r.id}
          data-review-row
          className={cn(
            "inline-flex w-fit items-center gap-md p-xl",
            r.id === "overlay" ? "bg-inverse-solid" : "bg-primary"
          )}
        >
          {r.variants.map((v, i) => {
            const props = {
              size: v.size,
              hierarchy: v.hierarchy,
              tone: v.tone,
            } as {
              // Giá trị đọc từ JSON (khớp trục Figma); ép kiểu để khỏi ràng buộc hierarchy với tone.
              size?: ButtonProps["size"]
              hierarchy?: "primary"
              tone?: "default" | "danger"
            }
            return (
              <Button
                key={i}
                {...props}
                iconLeading={<CircleDashedIcon />}
                iconTrailing={<CircleDashedIcon />}
                disabled={v.state === "disabled"}
                loading={v.state === "loading"}
              >
                Button
              </Button>
            )
          })}
        </div>
      ))}
    </div>
  )
}
