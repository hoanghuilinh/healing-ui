import PlusIcon from "@healing-icons/react/outline/plus"

import {
  IconButton,
  type IconButtonProps,
} from "@/registry/healing/ui/icon-button"

import spec from "../../../../../scripts/review/icon-button.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/icon-button.json.
// Icon plus ở cả hai bên (Figma đổi bằng swap). showBadge ra count={3} như số mặc định của Count badge.
type Variant = { size: string; hierarchy: string; state: string; tone: string }
type Row = {
  id: string
  variants: Variant[]
  props?: { showDot?: boolean; showBadge?: boolean }
}

export default function IconButtonReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {(spec.rows as Row[]).map((r) => (
        <div
          key={r.id}
          id={r.id}
          data-review-row
          className="inline-flex w-fit items-center gap-md bg-primary p-xl"
        >
          {r.variants.map((v, i) => {
            const props = {
              size: v.size,
              hierarchy: v.hierarchy,
              tone: v.tone,
            } as {
              // Giá trị đọc từ JSON (khớp trục Figma); ép kiểu để khỏi ràng buộc hierarchy với tone.
              size?: IconButtonProps["size"]
              hierarchy?: "primary"
              tone?: "default" | "danger"
            }
            return (
              <IconButton
                key={i}
                {...props}
                icon={<PlusIcon />}
                accessibleLabel="Add"
                dot={r.props?.showDot}
                count={r.props?.showBadge ? 3 : undefined}
                disabled={v.state === "disabled"}
                loading={v.state === "loading"}
              />
            )
          })}
        </div>
      ))}
    </div>
  )
}
