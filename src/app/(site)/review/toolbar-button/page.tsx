"use client"

import TextBoldIcon from "@healing-icons/react/outline/text-bold"

import { Toolbar, ToolbarButton } from "@/registry/healing/ui/toolbar"

import spec from "../../../../../scripts/review/toolbar-button.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/toolbar-button.json.
// Mỗi nút trong một Toolbar riêng; selected là nút bật tắt đang bật (defaultPressed).
export default function ToolbarButtonReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <Toolbar key={i} aria-label="Mẫu">
              <ToolbarButton
                icon={<TextBoldIcon />}
                accessibleLabel="In đậm"
                tooltip={false}
                defaultPressed={v.selected === "true"}
              />
            </Toolbar>
          ))}
        </div>
      ))}
    </div>
  )
}
