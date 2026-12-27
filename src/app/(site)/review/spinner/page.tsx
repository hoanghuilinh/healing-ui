import { Spinner } from "@/registry/healing/ui/spinner"

import spec from "../../../../../scripts/review/spinner.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/spinner.json.
// Nhãn "Loading..." như property label mặc định của Figma. Ảnh chụp tắt animation nên cung đứng ở góc bắt đầu.
type Variant = { style: string; size: string }

export default function SpinnerReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl [&_svg]:animate-none!">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {(r.variants as Variant[]).map((v, i) => (
            <Spinner
              key={i}
              variant={v.style as "line-simple" | "line-spinner" | "dot-circle"}
              size={v.size as "sm" | "md" | "lg" | "xl"}
            >
              Loading...
            </Spinner>
          ))}
        </div>
      ))}
    </div>
  )
}
