"use client"

import { Alert, AlertActions, AlertDescription, AlertText, AlertTitle, type AlertIntent, type AlertVariant } from "@/registry/healing/ui/alert"
import { Link } from "@/registry/healing/ui/link"

import spec from "../../../../../scripts/review/system-banner.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/system-banner.json.
// Dải rộng 1440, nội dung mặc định của set (tiêu đề, mô tả, Learn more, nút X).
// Chỉ so breakpoint desktop: bố cục mobile theo media query nên không đặt cạnh nhau trên cùng trang được.
function noop() {}

export default function SystemBannerReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => {
        const v = r.variants[0]
        const onDark = v.style === "filled" || v.style === "dark"
        return (
          <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
            <Alert
              layout="banner"
              size={v.size as "sm" | "md"}
              intent={v.intent as AlertIntent}
              variant={v.style as AlertVariant}
              onClose={noop}
              className="w-[1440px]"
            >
              <AlertText>
                <AlertTitle>Scheduled maintenance</AlertTitle>
                <AlertDescription>Healing UI will be offline on Oct 8, 2026, from 10:00 PM.</AlertDescription>
              </AlertText>
              <AlertActions>
                <Link hierarchy={onDark ? "white" : "gray"} href="#">
                  Learn more
                </Link>
              </AlertActions>
            </Alert>
          </div>
        )
      })}
    </div>
  )
}
