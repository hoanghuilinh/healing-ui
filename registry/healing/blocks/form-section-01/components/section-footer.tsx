import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"

// Hàng nút cuối một khu vực hoặc biểu mẫu (Figma Section footer 3275:372571): vạch trên, bên trái là nhóm nút và link (nếu có),
// bên phải là nút phụ rồi nút chính. Khối hẹp hơn 672: nút chính lên đầu, rộng đầy, rồi nút phụ, nhóm nút, link.
// reading-flow: phím Tab đi theo thứ tự nhìn thấy khi khối hẹp đảo chiều; trình duyệt chưa hỗ trợ thì đi theo thứ tự trong mã.

type SectionFooterProps = React.ComponentProps<"div"> & {
  /** section: cuối một khu vực, không đệm hai bên · card: cuối một thẻ, đệm 24 (hẹp 16). */
  type?: "section" | "card"
  /** Nút phụ trước, nút chính sau. */
  actions: React.ReactNode
  /** Lời báo cạnh các nút, ví dụ "Changes saved"; trình đọc đọc ngay khi hiện. */
  status?: React.ReactNode
  /** Phần bên trái: Button group, Link. */
  children?: React.ReactNode
}

export function SectionFooter({
  type = "section",
  actions,
  status,
  children,
  className,
  ...props
}: SectionFooterProps) {
  const gap = type === "section" ? "@2xl:gap-3xl" : "@2xl:gap-2xl"
  return (
    <div
      data-slot="section-footer"
      data-type={type}
      className={cn("@container w-full border-t border-secondary", className)}
      {...props}
    >
      <div
        className={cn(
          "flex flex-col-reverse gap-xl [reading-flow:flex-visual] @2xl:flex-row @2xl:flex-wrap @2xl:items-center",
          type === "section"
            ? "pt-2xl @2xl:pt-3xl"
            : "px-2xl py-xl @2xl:px-4xl @2xl:py-2xl",
          gap
        )}
      >
        {children != null && (
          <div
            className={cn(
              "flex flex-col items-start gap-xl @2xl:flex-row @2xl:flex-wrap @2xl:items-center",
              gap
            )}
          >
            {children}
          </div>
        )}
        <div className="flex flex-1 flex-col-reverse gap-md [reading-flow:flex-visual] @2xl:flex-row @2xl:flex-wrap @2xl:items-center @2xl:justify-end @2xl:gap-xl">
          {/* Luôn có trong trang: trình đọc chỉ báo chữ mới trong vùng đã có sẵn. */}
          <p role="status" className="text-sm text-tertiary empty:sr-only">
            {status}
          </p>
          {actions}
        </div>
      </div>
    </div>
  )
}
