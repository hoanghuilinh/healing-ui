"use client"

import { Alert, AlertActions, AlertDescription, AlertText, AlertTitle, type AlertIntent, type AlertVariant } from "@/registry/healing/ui/alert"
import { Link } from "@/registry/healing/ui/link"

import spec from "../../../../../scripts/review/alert.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/alert.json.
// Figma floating rộng 1216, full-width rộng 1440; nội dung mặc định của set (Title, mô tả, Dismiss, View details, nút X).
// Chỉ so breakpoint desktop: bố cục mobile theo media query nên không đặt cạnh nhau trên cùng trang được.
function noop() {}

export default function AlertReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <Alert
              key={i}
              intent={v.intent as AlertIntent}
              variant={v.style as AlertVariant}
              layout={v.layout === "full-width" ? "full-width" : "floating"}
              onClose={noop}
              className={v.layout === "full-width" ? "w-[1440px]" : "w-[1216px]"}
            >
              <AlertText>
                <AlertTitle>Title</AlertTitle>
                <AlertDescription>Description text goes here. It can wrap to a second line when needed.</AlertDescription>
              </AlertText>
              <AlertActions>
                <Link href="#" hierarchy="gray">
                  Dismiss
                </Link>
                <Link href="#">View details</Link>
              </AlertActions>
            </Alert>
          ))}
        </div>
      ))}
    </div>
  )
}
