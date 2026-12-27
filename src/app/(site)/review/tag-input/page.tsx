"use client"

import { TagInput } from "@/registry/healing/ui/tag-input"

import spec from "../../../../../scripts/review/tag-input.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/tag-input.json.
// Ô rộng 400 như Figma (tắt nhãn, gợi ý, bộ đếm); filled, hover, focused, lỗi có hai thẻ "Label".
export default function TagInputReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <div key={i} className={v.size === "md" || v.size === "lg" ? "flex w-[400px] flex-col gap-md" : "flex w-[400px] flex-col gap-sm"}>
              <TagInput
                aria-label="Thẻ"
                size={v.size as "xs" | "sm" | "md" | "lg"}
                variant={v.style as "inner" | "outer"}
                defaultValue={v.state === "placeholder" ? [] : ["Label", "Label"]}
                allowDuplicates
                placeholder={r.props.placeholder}
                invalid={v.invalid === "true"}
                disabled={v.state === "disabled"}
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
