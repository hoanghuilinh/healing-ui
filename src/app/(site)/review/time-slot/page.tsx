"use client"

import { TimeSlot, TimeSlotGroup } from "@/registry/healing/ui/time-slot"

import spec from "../../../../../scripts/review/time-slot.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/time-slot.json. Ô rộng 96 như Figma.
export default function TimeSlotReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-start gap-md bg-primary p-xl">
          {r.variants.map((v) => (
            <TimeSlotGroup
              key={v.size}
              type="column"
              size={v.size as "2xs" | "xs"}
              aria-label={`${r.id} ${v.size}`}
              defaultValue={v.selected === "true" ? "a" : undefined}
              className="w-24"
            >
              <TimeSlot value="a" disabled={v.state === "disabled"}>
                9:00 AM
              </TimeSlot>
            </TimeSlotGroup>
          ))}
        </div>
      ))}
    </div>
  )
}
