import { CloseButton, type CloseButtonSize, type CloseButtonVariant } from "@/registry/healing/ui/close-button"

import spec from "../../../../../scripts/review/close-button.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/close-button.json.
// style của Figma là prop variant; state disabled là prop disabled, hover do review:shots ép.
type Variant = { size: string; style: string; state: string }

export default function CloseButtonReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {(r.variants as Variant[]).map((v, i) => (
            <CloseButton
              key={i}
              size={v.size as CloseButtonSize}
              variant={v.style as CloseButtonVariant}
              disabled={v.state === "disabled"}
              accessibleLabel={`Close ${r.id} ${i}`}
            />
          ))}
        </div>
      ))}
    </div>
  )
}
