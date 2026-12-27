"use client"

import PlusIcon from "@healing-icons/react/outline/plus"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, type SelectSize } from "@/registry/healing/ui/select"

import spec from "../../../../../scripts/review/inline-select.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/inline-select.json.
// Figma type=icon: icon đầu (đổi sang plus), chữ "Label", chevron. Hàng "open": menu mở nhưng ẩn để chỉ so ô bấm.
const ITEMS = { label: "Label", other: "Other" }
type V = { size: string; state: string }

function Inline({ v }: { v: V }) {
  const open = v.state === "open"
  return (
    <Select size={v.size as SelectSize} items={ITEMS} defaultValue="label" open={open || undefined} modal={false} disabled={v.state === "disabled"}>
      <SelectTrigger variant="inline" aria-label="Label">
        <PlusIcon aria-hidden="true" />
        <SelectValue />
      </SelectTrigger>
      <SelectContent className={open ? "hidden" : undefined}>
        {Object.entries(ITEMS).map(([k, l]) => (
          <SelectItem key={k} value={k}>
            {l}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

export default function InlineSelectReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <Inline key={i} v={v} />
          ))}
        </div>
      ))}
    </div>
  )
}
