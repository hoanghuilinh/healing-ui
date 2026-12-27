import { InputOTP, type InputOTPSize } from "@/registry/healing/ui/input-otp"

import spec from "../../../../../scripts/review/input-otp.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/input-otp.json.
// Figma tắt showLabel để chỉ so ô; ô trống như biến thể Figma.
export default function InputOTPReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-4xl bg-primary p-4xl">
          {r.variants.map((v, i) => (
            <InputOTP
              key={i}
              length={Number(v.digits)}
              size={v.size as InputOTPSize}
              invalid={v.invalid === "true"}
              aria-label={`Code ${v.size}`}
            />
          ))}
        </div>
      ))}
    </div>
  )
}
