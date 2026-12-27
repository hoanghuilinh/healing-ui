import { Separator, type SeparatorTone } from "@/registry/healing/ui/separator"

import spec from "../../../../../scripts/review/separator.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/separator.json.
// Figma: ngang 320 × 1, dọc 1 × 20; code co giãn nên đặt trong khung cùng cỡ.
export default function SeparatorReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) =>
            v.orientation === "horizontal" ? (
              <div key={i} className="flex w-80">
                <Separator tone={v.tone as SeparatorTone} />
              </div>
            ) : (
              <div key={i} className="flex h-5">
                <Separator orientation="vertical" tone={v.tone as SeparatorTone} />
              </div>
            ),
          )}
        </div>
      ))}
    </div>
  )
}
