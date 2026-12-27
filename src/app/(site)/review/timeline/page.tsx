"use client"

import { Timeline, TimelineItem } from "@/registry/healing/ui/timeline"

import spec from "../../../../../scripts/review/timeline.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/timeline.json.
// Mỗi Timeline 4 mốc chữ Title, Time, Description như Figma; vertical rộng 400, horizontal 880.
// Hàng status-*: khung tạm Figma đổi status 4 mốc thành complete, complete, current, incomplete.
type Size = "sm" | "md"
type Orientation = "vertical" | "horizontal"
const STATUS = ["complete", "complete", "current", "incomplete"] as const

export default function TimelineReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <div key={i} className={v.orientation === "vertical" ? "w-100" : "w-220"}>
              <Timeline orientation={v.orientation as Orientation} size={v.size as Size} aria-label={`Timeline ${r.id}`}>
                {STATUS.map((s, k) => (
                  <TimelineItem
                    key={k}
                    title="Title"
                    time="Time"
                    description="Description"
                    status={r.id.startsWith("status") ? s : "default"}
                  />
                ))}
              </Timeline>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
