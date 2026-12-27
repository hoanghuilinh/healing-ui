import { Progress } from "@/registry/healing/ui/progress"

import spec from "../../../../../scripts/review/progress-circle.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/progress-circle.json.
// Figma Progress (circle): giá trị 40%, nhãn "Storage used".
type CircleSize = "3xs" | "2xs" | "xs" | "sm" | "md" | "lg"
type Tone = "brand" | "neutral" | "success" | "warning" | "error"

export default function ProgressCircleReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <Progress
              key={i}
              value={40}
              shape={v.shape as "circle" | "half-circle"}
              size={v.size as CircleSize}
              tone={v.tone as Tone}
              label="Storage used"
            />
          ))}
        </div>
      ))}
    </div>
  )
}
