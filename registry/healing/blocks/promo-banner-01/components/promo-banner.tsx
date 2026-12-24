"use client"

import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import { CloseButton } from "@/registry/healing/ui/close-button"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"

// Khung chung của bốn block promo-banner (Figma Promo banner 1130:89371): khối quảng bá ngang, cùng nội dung cho mọi người.
// Trạng thái hệ thống, lỗi, cảnh báo thì dùng Alert (layout banner), không dùng khối này.
// text-field, action cao 64: icon, chữ, hành động, nút đóng trên một hàng. slim, countdown cao 48: chữ giữa, nút đóng ở mép phải.
// Khối hẹp hơn 672 xếp dọc như bản mobile: đệm 16, nút đóng ở góc phải, hành động rộng đầy.
// Muốn dính đầu trang: thêm className "sticky top-0 z-30". Nhớ lựa chọn đóng (cookie, localStorage) thì dùng onClose.

type PromoBannerType = "text-field" | "action" | "slim" | "countdown"

// Cách xếp tiêu đề và mô tả khi khối đủ rộng.
const TEXT: Record<PromoBannerType, string> = {
  // Luôn hai dòng, chừa chỗ cho ô nhập.
  "text-field": "flex-col @2xl:flex-1",
  // Một hàng, thiếu chỗ thì mô tả xuống dòng dưới.
  action: "flex-wrap @2xl:flex-1",
  slim: "flex-wrap @2xl:justify-center @2xl:text-center",
  // Từ 896: một hàng ở giữa, có vạch ngăn; hẹp hơn: chữ hai dòng bên trái, đồng hồ bên phải.
  countdown:
    "flex-col @2xl:flex-1 @4xl:flex-initial @4xl:flex-row @4xl:items-center @4xl:gap-x-md",
}

type PromoBannerProps = Omit<
  React.ComponentProps<"section">,
  "title" | "children"
> & {
  /** text-field: ô nhập email · action: một hoặc hai nút · slim: chỉ có chữ · countdown: đếm ngược. */
  type?: PromoBannerType
  /** default: nền bg-secondary · brand: nền màu thương hiệu. */
  theme?: "default" | "brand"
  /** floating: thẻ bo góc có bóng, đặt trong trang · full-width: dải tràn ngang ở mép trên trang. */
  layout?: "floating" | "full-width"
  /** Icon trong Featured icon, chỉ dùng với text-field và action; text-field ẩn icon khi khối hẹp. */
  icon?: React.ReactNode
  title: React.ReactNode
  description: React.ReactNode
  /** false: không có nút đóng, ví dụ hỏi cookie bắt buộc phải chọn. Khối đếm ngược luôn cần nút đóng (WCAG 2.2.2). */
  dismissible?: boolean
  onClose?: () => void
  /**
   * Nút, ô nhập email, đếm ngược. Trên nền brand: nút phụ secondary, nút chính primary-neutral. Nút cũng đóng khối thì truyền
   * hàm nhận close và gắn vào onClick.
   */
  children?:
    | React.ReactNode
    | ((close: React.MouseEventHandler<HTMLElement>) => React.ReactNode)
}

/** Nút đang focus biến mất cùng khối: chuyển focus sang phần ngay sau, để đi tiếp từ đúng chỗ thay vì về đầu trang. */
function focusAfter(banner: HTMLElement | null) {
  let node = banner
  while (node && !node.nextElementSibling) node = node.parentElement
  const next = node?.nextElementSibling
  if (!(next instanceof HTMLElement)) return
  if (!next.hasAttribute("tabindex")) next.tabIndex = -1
  next.focus({ preventScroll: true })
}

export function PromoBanner({
  type = "text-field",
  theme = "default",
  layout = "floating",
  icon,
  title,
  description,
  dismissible = true,
  onClose,
  children,
  className,
  ...props
}: PromoBannerProps) {
  const titleId = React.useId()
  const [open, setOpen] = React.useState(true)
  const brand = theme === "brand"
  const floating = layout === "floating"
  const center = type === "slim" || type === "countdown"
  const topIcon = type === "action" && icon != null

  function close(event: React.MouseEvent<HTMLElement>) {
    focusAfter(event.currentTarget.closest("section"))
    setOpen(false)
    onClose?.()
  }

  if (!open) return null
  const actions = typeof children === "function" ? children(close) : children

  return (
    <section
      data-slot="promo-banner"
      data-type={type}
      data-theme={theme}
      data-layout={layout}
      aria-labelledby={props["aria-label"] ? undefined : titleId}
      className={cn(
        "@container relative w-full text-sm",
        brand
          ? "bg-brand-section-subtle text-primary-on-brand"
          : "bg-secondary text-secondary",
        floating
          ? "rounded-xl shadow-lg inset-ring-1"
          : "shadow-[inset_0_-1px_0_var(--banner-line)] forced-colors:border-b",
        floating &&
          (brand
            ? "inset-ring-(--color-border-brand-alt)"
            : "inset-ring-(--color-border-secondary-alt)"),
        brand
          ? "[--banner-line:var(--color-border-brand-alt)]"
          : "[--banner-line:var(--color-border-primary)]",
        className
      )}
      {...props}
    >
      <div
        className={cn(
          "flex flex-col gap-xl p-2xl @2xl:flex-row @2xl:items-center @2xl:p-xl",
          !floating && "mx-auto max-w-[1280px] @2xl:px-3xl",
          center && "@2xl:min-h-12 @2xl:justify-center @2xl:px-7xl",
          type === "countdown" && "@max-4xl:@2xl:ps-3xl"
        )}
      >
        {icon != null && (
          <FeaturedIcon
            size="md"
            color={brand ? "brand" : "gray"}
            type={brand ? "solid" : "modern"}
            className={cn(!topIcon && "hidden @2xl:flex")}
          >
            {icon}
          </FeaturedIcon>
        )}
        <div
          className={cn(
            "flex min-w-0 gap-x-sm gap-y-xxs @2xl:gap-y-0",
            TEXT[type]
          )}
        >
          <p
            id={titleId}
            className={cn(
              "font-semibold",
              dismissible && !topIcon && "pe-5xl @2xl:pe-0",
              type === "countdown" && "@4xl:shrink-0"
            )}
          >
            {title}
          </p>
          {type === "countdown" && (
            <span
              aria-hidden="true"
              className="hidden h-4 w-px shrink-0 bg-(--banner-line) @4xl:block"
            />
          )}
          <p
            className={cn(
              "text-pretty",
              brand ? "text-tertiary-on-brand" : "text-tertiary"
            )}
          >
            {description}
          </p>
        </div>
        {actions && (
          <div className="flex shrink-0 flex-col gap-xl @2xl:flex-row @2xl:items-center @2xl:gap-md">
            {actions}
          </div>
        )}
        {dismissible && (
          <CloseButton
            size="sm"
            variant={brand ? "dark-background" : "base"}
            accessibleLabel="Close notification"
            onClick={close}
            className={cn(
              "absolute top-md right-md",
              center ? "@2xl:inset-y-0 @2xl:my-auto" : "@2xl:static @2xl:-ms-xs"
            )}
          />
        )}
      </div>
    </section>
  )
}
