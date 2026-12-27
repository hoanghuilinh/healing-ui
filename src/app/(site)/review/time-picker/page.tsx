"use client"

import { TimePicker } from "@/registry/healing/ui/time-picker"

import spec from "../../../../../scripts/review/time-picker.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/time-picker.json.
// Ô rộng 320 như Figma (showLabel tắt). open mở menu thật (hàng cuối, menu nằm ngoài khung chụp).
export default function TimePickerReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl pb-[400px]">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <div key={i} className="w-[320px]">
              <TimePicker
                aria-label="Giờ"
                className="w-full"
                size={v.size as "xs" | "sm" | "md"}
                defaultValue={v.state === "placeholder" ? null : "09:30"}
                placeholder={r.props.placeholder}
                invalid={v.invalid === "true"}
                disabled={v.state === "disabled"}
                readOnly={v.state === "read-only"}
                defaultOpen={v.state === "open"}
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
