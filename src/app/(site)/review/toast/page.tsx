"use client"

import { ToastView, type ToastIntent, type ToastSize, type ToastVariant } from "@/registry/healing/ui/toast"

import spec from "../../../../../scripts/review/toast.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/toast.json.
// Figma: toast rộng 390, chữ Title, mô tả mặc định, hành động "View details" (lg thêm "Dismiss"), có nút X.

const DESC = "Description text goes here. It can wrap to a second line when needed."
const noop = () => {}

export default function ToastReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-start gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <ToastView
              key={i}
              className="w-[390px] shrink-0"
              title="Title"
              description={DESC}
              intent={v.intent as ToastIntent}
              variant={v.style as ToastVariant}
              size={v.size as ToastSize}
              action={{ label: "View details", onClick: noop }}
              secondaryAction={{ label: "Dismiss", onClick: noop }}
              onClose={noop}
            />
          ))}
        </div>
      ))}
    </div>
  )
}
