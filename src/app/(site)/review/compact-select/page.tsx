"use client"

import PlusIcon from "@healing-icons/react/outline/plus"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, type SelectSize } from "@/registry/healing/ui/select"

import spec from "../../../../../scripts/review/compact-select.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/compact-select.json.
// Figma: placeholder, disabled, lỗi là ô chưa chọn; filled, hover, focused đã chọn.
// type icon: icon (đổi sang plus) và giá trị ẩn cho trình đọc; type basic: chữ "Label" (placeholder hoặc giá trị).
const ITEMS = { label: "Label", other: "Other" }
type V = { type: string; invalid: string; state: string; size: string }

function Compact({ v }: { v: V }) {
  const filled = ["filled", "hover", "focused"].includes(v.state)
  return (
    <Select size={v.size as SelectSize} items={ITEMS} defaultValue={filled ? "label" : null} disabled={v.state === "disabled"}>
      <SelectTrigger variant="compact" aria-label="Label" aria-invalid={v.invalid === "true" || undefined}>
        {v.type === "icon" ? (
          <>
            <PlusIcon aria-hidden="true" />
            <SelectValue className="sr-only" />
          </>
        ) : (
          <SelectValue placeholder="Label" />
        )}
      </SelectTrigger>
      <SelectContent>
        {Object.entries(ITEMS).map(([k, l]) => (
          <SelectItem key={k} value={k}>
            {l}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

export default function CompactSelectReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <Compact key={i} v={v} />
          ))}
        </div>
      ))}
    </div>
  )
}
