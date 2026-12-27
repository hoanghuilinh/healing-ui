import { Label } from "@/registry/healing/ui/label"

import spec from "../../../../../scripts/review/label.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/label.json.
// Lỗi, khoá đọc từ chỗ đặt: bọc data-invalid, data-disabled như Field. Figma rộng cố định 320 (w-80).
export default function LabelReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => {
            const size = v.size as "sm" | "md" | "lg"
            const props = r.props as { showRequired?: boolean; showSubtext?: boolean } | undefined
            const label = props?.showRequired ? (
              <Label size={size} required>
                Label
              </Label>
            ) : (
              <Label size={size} subtext={props?.showSubtext ? "(Optional)" : undefined}>
                Label
              </Label>
            )
            return (
              <div
                key={i}
                className="flex w-80"
                data-invalid={v.invalid === "true" ? "" : undefined}
                data-disabled={v.state === "disabled" ? "" : undefined}
              >
                {label}
              </div>
            )
          })}
        </div>
      ))}
    </div>
  )
}
