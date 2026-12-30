import type * as React from "react"
import AsteriskIcon from "@healing-icons/react/outline/asterisk"
import EnvelopeIcon from "@healing-icons/react/outline/envelope"

import { cn } from "@/registry/healing/lib/utils"

// Khung dùng chung của các trang nhiều bước có cột tiến trình (Figma Sign up page type sidebar-progress-01, 02 và Forgot
// password page step sidebar-version): cột trái 384 từ 1024 px, các chấm phân trang, logo.

export function Logomark() {
  return (
    <span
      aria-hidden
      className="flex size-8 shrink-0 items-center justify-center rounded-md bg-brand-solid text-fg-white"
    >
      <AsteriskIcon className="size-5" />
    </span>
  )
}

// Nền brand: chữ trắng, mô tả tertiary-on-brand, đường nối chấm trắng mờ.
const ON_BRAND_STEPS = cn(
  "[&_[data-slot=step-title]]:text-primary-on-brand",
  "[&_[data-slot=step-description]]:text-tertiary-on-brand",
  "[&_[data-slot=step-connector]]:border-s-2 [&_[data-slot=step-connector]]:border-dotted",
  "[&_[data-slot=step-connector]]:border-(--color-white)/50 [&_[data-slot=step-connector]]:bg-transparent"
)

/** Cột trái: logo, Steps dọc (children), chân trang. Dưới 1024 px ẩn cả cột, tiến độ còn ở các chấm. */
export function ProgressSidebar({
  label,
  onBrand = false,
  children,
}: {
  /** Tên vùng cho trình đọc màn hình, vd "Sign up progress". */
  label: string
  /** Nền brand thay cho nền xám. */
  onBrand?: boolean
  children: React.ReactNode
}) {
  return (
    <aside
      aria-label={label}
      className={cn(
        "hidden w-[384px] shrink-0 flex-col justify-between gap-5xl p-5xl desktop:flex",
        onBrand ? "bg-brand-section" : "bg-secondary"
      )}
    >
      <div className={cn("flex flex-col gap-8xl", onBrand && ON_BRAND_STEPS)}>
        <a
          href="#home"
          className="flex items-center gap-md self-start rounded-xs outline-none focus-visible:shadow-focus-ring"
        >
          <Logomark />
          <span
            className={cn(
              "text-lg font-semibold",
              onBrand ? "text-primary-on-brand" : "text-primary"
            )}
          >
            Healing UI
          </span>
        </a>
        {children}
      </div>
      <div
        className={cn(
          "flex items-center justify-between text-sm",
          onBrand ? "text-tertiary-on-brand" : "text-tertiary"
        )}
      >
        <p>© Healing UI 2077</p>
        <a
          href="mailto:help@company.com"
          className={cn(
            "flex items-center gap-md rounded-xs outline-none focus-visible:shadow-focus-ring",
            onBrand ? "hover:text-primary-on-brand" : "hover:text-secondary"
          )}
        >
          <EnvelopeIcon
            aria-hidden
            className={cn("size-4", !onBrand && "text-fg-quaternary")}
          />
          help@company.com
        </a>
      </div>
    </aside>
  )
}

/** Các chấm phân trang: chấm 8 cách 16 (mục mở dài 16) hoặc thanh 40 × 8 cách 12. Trình đọc màn hình nghe "Step 3 of 6". */
export function PageDots({
  count,
  current,
  style = "dot",
}: {
  count: number
  /** Bước đang mở, tính từ 1. */
  current: number
  style?: "dot" | "line"
}) {
  return (
    <div>
      <p className="sr-only">
        Step {current} of {count}
      </p>
      <div
        aria-hidden
        className={cn(
          "flex items-center",
          style === "dot" ? "gap-2xl" : "gap-xl"
        )}
      >
        {Array.from({ length: count }, (_, i) => (
          <span
            key={i}
            className={cn(
              "h-2 rounded-full",
              style === "dot" ? (i === current - 1 ? "w-4" : "w-2") : "w-10",
              i === current - 1
                ? "forced-highlight bg-brand-solid"
                : "bg-quaternary forced-edge"
            )}
          />
        ))}
      </div>
    </div>
  )
}
