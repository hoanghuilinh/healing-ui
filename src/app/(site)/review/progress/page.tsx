import { Progress } from "@/registry/healing/ui/progress"

import spec from "../../../../../scripts/review/progress.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/progress.json.
// Figma: rộng 320, giá trị 60%, chữ nhãn "Label"; label=false là labelPosition none.
type Pos = "none" | "right" | "top" | "bottom" | "top-floating" | "bottom-floating"
type Tone = "brand" | "neutral" | "success" | "warning" | "error"

export default function ProgressReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <div key={i} className="w-80">
              <Progress
                value={60}
                size={v.size as "sm" | "md"}
                tone={v.tone as Tone}
                label="Label"
                labelPosition={(v.label === "false" ? "none" : v.label) as Pos}
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
