"use client"

import PlusIcon from "@healing-icons/react/outline/plus"

import { REVIEW_PICKER } from "@/lib/color-samples"
import { ColorPicker } from "@/registry/healing/ui/color-picker"
import { Link } from "@/registry/healing/ui/link"

import spec from "../../../../../scripts/review/color-picker.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/color-picker.json.
export default function ColorPickerReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.id === "minimal" ? (
            <ColorPicker variant="minimal" defaultValue={REVIEW_PICKER.value} aria-label="Màu" />
          ) : (
            <ColorPicker defaultValue={REVIEW_PICKER.value} swatches={REVIEW_PICKER.swatches} swatchesAction={
                <Link size="xs" hierarchy="gray">
                  <PlusIcon aria-hidden />
                  Add
                </Link>
              } />
          )}
        </div>
      ))}
    </div>
  )
}
