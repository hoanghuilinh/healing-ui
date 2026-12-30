"use client"

import * as React from "react"
import CircleCheckIcon from "@healing-icons/react/outline/circle-check"
import CircleInfoIcon from "@healing-icons/react/outline/circle-info"
import CircleWarningIcon from "@healing-icons/react/outline/circle-warning"
import CircleCheckFillIcon from "@healing-icons/react/fill/circle-check"
import CircleInfoFillIcon from "@healing-icons/react/fill/circle-info"
import CircleWarningFillIcon from "@healing-icons/react/fill/circle-warning"
import Sparkle2FillIcon from "@healing-icons/react/fill/sparkle-2"
import TriangleWarningFillIcon from "@healing-icons/react/fill/triangle-warning"

import { asWritten } from "@/registry/healing/lib/inline-text"
import { useLabels } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"
import { CloseButton } from "@/registry/healing/ui/close-button"
import { FeaturedIcon, type FeaturedIconColor } from "@/registry/healing/ui/featured-icon"

// Alert theo Figma Alert 1130:81134 (docs/mapping/alert.md).
// floating: khung bo 12, padding 16, icon cách chữ 12; dưới 768 px icon và nút X một hàng, chữ xuống dưới.
// full-width: dải sát mép, không bo, nội dung giữa rộng tối đa 1280, padding 12 / 20; tiêu đề và mô tả cùng dòng.
// Figma: full-width stroke icon cách chữ 16 (lighter 8).
// stroke: nền bg-primary_alt, viền border-primary, shadow-xs, Featured icon outline md; lighter: nền nhạt theo intent, icon fill 20.

const LABELS = { close: "Close alert" }

type AlertIntent = "neutral" | "information" | "error" | "warning" | "success"
type AlertVariant = "stroke" | "lighter" | "light" | "filled" | "dark"
type AlertLayout = "floating" | "full-width" | "banner"
type AlertSize = "sm" | "md"

// layout="banner" theo Figma System banner (13776:57442): dải trạng thái cả ứng dụng ngay dưới header.
// Nội dung canh giữa, đệm ngang 48; md cao 44 (đệm dọc 12, icon 20, nút X sm), sm cao 32 (đệm dọc 6, icon 16, nút X 2xs).
// Tiêu đề, mô tả cùng Text sm Medium, ngăn bằng dấu ∙; dưới 768 px xếp dọc (sm chỉ còn tiêu đề một dòng).
// Màu theo variant: filled nền *-solid chữ trắng · dark nền bg-primary-solid chữ trắng, icon *-secondary ·
// light nền *-secondary · lighter nền *-primary · stroke nền bg-primary viền dưới border-secondary.
const BANNER: Record<AlertVariant, Record<AlertIntent, { bg: string; icon: string }>> = {
  filled: {
    neutral: { bg: "bg-secondary-solid", icon: "text-fg-white" },
    information: { bg: "bg-info-solid", icon: "text-fg-white" },
    error: { bg: "bg-error-solid", icon: "text-fg-white" },
    warning: { bg: "bg-warning-solid", icon: "text-fg-white" },
    success: { bg: "bg-success-solid", icon: "text-fg-white" },
  },
  dark: {
    neutral: { bg: "bg-primary-solid", icon: "text-fg-quaternary" },
    information: { bg: "bg-primary-solid", icon: "text-fg-info-secondary" },
    error: { bg: "bg-primary-solid", icon: "text-fg-error-secondary" },
    warning: { bg: "bg-primary-solid", icon: "text-fg-warning-secondary" },
    success: { bg: "bg-primary-solid", icon: "text-fg-success-secondary" },
  },
  light: {
    neutral: { bg: "bg-quaternary", icon: "text-fg-secondary" },
    information: { bg: "bg-info-secondary", icon: "text-fg-info-secondary" },
    error: { bg: "bg-error-secondary", icon: "text-fg-error-secondary" },
    warning: { bg: "bg-warning-secondary", icon: "text-fg-warning-secondary" },
    success: { bg: "bg-success-secondary", icon: "text-fg-success-secondary" },
  },
  lighter: {
    neutral: { bg: "bg-tertiary", icon: "text-fg-tertiary" },
    information: { bg: "bg-info-primary", icon: "text-fg-info-primary" },
    error: { bg: "bg-error-primary", icon: "text-fg-error-primary" },
    warning: { bg: "bg-warning-primary", icon: "text-fg-warning-primary" },
    success: { bg: "bg-success-primary", icon: "text-fg-success-primary" },
  },
  stroke: {
    neutral: { bg: "bg-primary after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-(--color-border-secondary)", icon: "text-fg-secondary" },
    information: { bg: "bg-primary after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-(--color-border-secondary)", icon: "text-fg-info-primary" },
    error: { bg: "bg-primary after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-(--color-border-secondary)", icon: "text-fg-error-primary" },
    warning: { bg: "bg-primary after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-(--color-border-secondary)", icon: "text-fg-warning-primary" },
    success: { bg: "bg-primary after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-(--color-border-secondary)", icon: "text-fg-success-primary" },
  },
}

const INTENT: Record<
  AlertIntent,
  { color: FeaturedIconColor; outline: React.ReactNode; fill: React.ReactNode; bg: string; fg: string }
> = {
  neutral: { color: "gray", outline: <CircleInfoIcon />, fill: <CircleInfoFillIcon />, bg: "bg-secondary", fg: "text-fg-secondary" },
  information: {
    color: "brand",
    outline: <CircleInfoIcon />,
    fill: <CircleInfoFillIcon />,
    bg: "bg-info-primary",
    fg: "text-fg-info-primary",
  },
  error: {
    color: "error",
    outline: <CircleWarningIcon />,
    fill: <CircleWarningFillIcon />,
    bg: "bg-error-primary",
    fg: "text-fg-error-primary",
  },
  warning: {
    color: "warning",
    outline: <CircleWarningIcon />,
    fill: <TriangleWarningFillIcon />,
    bg: "bg-warning-primary",
    fg: "text-fg-warning-primary",
  },
  success: {
    color: "success",
    outline: <CircleCheckIcon />,
    fill: <CircleCheckFillIcon />,
    bg: "bg-success-primary",
    fg: "text-fg-success-primary",
  },
}

const LayoutContext = React.createContext<AlertLayout>("floating")
const BannerContext = React.createContext<{ size: AlertSize; onDark: boolean }>({ size: "md", onDark: false })

type AlertProps = Omit<React.ComponentProps<"div">, "role"> & {
  /** neutral (mặc định) · information · error · warning · success: màu và icon. */
  intent?: AlertIntent
  /**
   * stroke: nền trắng có viền, bóng (mặc định) · lighter: nền nhạt theo intent, không viền.
   * Chỉ layout banner: light (nền đậm hơn lighter) · filled (nền màu intent, chữ trắng) · dark (nền đảo, chữ trắng).
   */
  variant?: AlertVariant
  /**
   * floating: khung bo trong luồng trang (mặc định) · full-width: dải sát mép đầu một vùng ·
   * banner: dải trạng thái cả ứng dụng ngay dưới header (Figma System banner).
   */
  layout?: AlertLayout
  /** Chỉ layout banner: md cao 44 (mặc định) · sm dải mảnh cao 32, mobile chỉ hiện tiêu đề. */
  size?: AlertSize
  /** Đổi icon (chỉ nên dùng với neutral); false để ẩn icon, khi đó tiêu đề phải nói rõ loại. */
  icon?: React.ReactNode | false
  /** Có hàm là hiện nút X (Close button sm). */
  onClose?: (event: React.MouseEvent<HTMLButtonElement>) => void
  /** Tên đọc nút X. Mặc định "Close alert". */
  closeLabel?: string
  /** Mặc định: error, warning là "alert" (đọc ngay); còn lại "status". */
  role?: "alert" | "status" | "none"
}

function Alert({
  intent = "neutral",
  variant = "stroke",
  layout = "floating",
  size = "md",
  icon,
  onClose,
  closeLabel: closeLabelProp,
  role,
  className,
  children,
  ...props
}: AlertProps) {
  const labels = useLabels("alert", LABELS)
  const closeLabel = closeLabelProp ?? labels.close
  const t = INTENT[intent]
  if (layout === "banner") {
    const b = BANNER[variant][intent]
    const onDark = variant === "filled" || variant === "dark"
    return (
      <LayoutContext.Provider value={layout}>
        <BannerContext.Provider value={{ size, onDark }}>
          <div
            data-slot="alert"
            data-intent={intent}
            data-variant={variant}
            data-layout={layout}
            data-size={size}
            role={role === "none" ? undefined : (role ?? (intent === "error" || intent === "warning" ? "alert" : "status"))}
            className={cn(
              "relative flex w-full gap-xl text-sm font-medium print:break-inside-avoid",
              onDark ? "text-white" : "text-primary",
              variant !== "stroke" && "forced-edge",
              size === "md" ? "py-xl" : "py-sm",
              "pe-5xl ps-2xl tablet:items-center tablet:justify-center tablet:px-5xl",
              size === "sm" ? "items-center" : "items-start",
              // light: Link gray (text-tertiary) trên nền *-secondary ở chế độ tối dưới 4.5:1: Link trong dải dùng text-secondary.
              variant === "light" && "[&_[data-slot=alert-actions]_a]:text-secondary",
              b.bg,
              className
            )}
            {...props}
          >
            {icon === false ? null : (
              <span
                className={cn(
                  "flex shrink-0",
                  size === "md" ? "size-5 [&_svg]:size-5" : "size-4 [&_svg]:size-4",
                  size === "md" && "max-tablet:mt-0",
                  b.icon
                )}
                aria-hidden
              >
                {/* Figma System banner: neutral dùng sparkle-2 (fill), các intent khác như Alert. */}
                {icon ?? (intent === "neutral" ? <Sparkle2FillIcon /> : t.fill)}
              </span>
            )}
            <div
              data-slot="alert-content"
              className="flex min-w-0 flex-col gap-md max-tablet:flex-1 tablet:flex-row tablet:items-center tablet:gap-xl"
            >
              {children}
            </div>
            {onClose ? (
              <CloseButton
                data-slot="alert-close"
                size={size === "md" ? "sm" : "2xs"}
                variant={onDark ? "dark-background" : "base"}
                accessibleLabel={closeLabel}
                onClick={onClose}
                className={cn(
                  "absolute end-xs",
                  variant === "light" && "text-fg-tertiary hover:text-fg-tertiary-hover active:text-fg-tertiary-hover",
                  size === "md" ? "top-xs tablet:top-1/2 tablet:-translate-y-1/2" : "top-1/2 -translate-y-1/2"
                )}
              />
            ) : null}
          </div>
        </BannerContext.Provider>
      </LayoutContext.Provider>
    )
  }
  const full = layout === "full-width"
  const stroke = variant === "stroke"
  // Icon: stroke dùng Featured icon outline md (full-width mobile 20 px như lighter); lighter dùng icon fill 20.
  const glyph = icon === false ? null : icon
  const iconNode =
    icon === false ? null : stroke ? (
      <>
        <FeaturedIcon type="outline" color={t.color} className={cn(full && "max-tablet:hidden tablet:me-md")}>
          {glyph ?? t.outline}
        </FeaturedIcon>
        {full ? (
          <span className={cn("flex size-5 shrink-0 tablet:hidden [&_svg]:size-5", INTENT[intent].fg)} aria-hidden>
            {glyph ?? t.fill}
          </span>
        ) : null}
      </>
    ) : (
      <span className={cn("flex size-5 shrink-0 [&_svg]:size-5", t.fg)} aria-hidden>
        {glyph ?? t.fill}
      </span>
    )
  const close = onClose ? (
    <CloseButton data-slot="alert-close" size="sm" accessibleLabel={closeLabel} onClick={onClose} className="shrink-0" />
  ) : null

  return (
    <LayoutContext.Provider value={layout}>
      <div
        data-slot="alert"
        data-intent={intent}
        data-variant={variant}
        data-layout={layout}
        role={role === "none" ? undefined : (role ?? (intent === "error" || intent === "warning" ? "alert" : "status"))}
        className={cn(
          "text-sm print:break-inside-avoid",
          stroke ? (full ? "bg-primary" : "border border-primary bg-primary-alt shadow-xs") : cn(t.bg, "forced-edge"),
          // Figma vẽ viền phía trong (cao 108, 64, 60): full-width kẻ đường 1 px bằng ::after, floating stroke bớt 1 px đệm bù viền.
          full
            ? cn(
                "relative w-full",
                // lighter full-width: Figma không có viền.
                stroke &&
                  "after:pointer-events-none after:absolute after:inset-x-0 after:top-0 after:h-px after:bg-(--color-border-primary) tablet:after:top-auto tablet:after:bottom-0"
              )
            : cn("rounded-xl", stroke ? "p-[calc(var(--spacing-2xl)-1px)]" : "p-2xl"),
          !full && "grid grid-cols-[minmax(0,1fr)_auto] gap-xl tablet:grid-cols-[auto_minmax(0,1fr)_auto]",
          className
        )}
        {...props}
      >
        {full ? (
          <div className="mx-auto flex max-w-(--container-max-width-desktop) items-start gap-md px-3xl py-xl tablet:items-center">
            {iconNode}
            <div data-slot="alert-content" className="flex min-w-0 flex-1 flex-col gap-xl tablet:flex-row tablet:flex-wrap tablet:items-center tablet:gap-x-sm tablet:gap-y-xs">
              {children}
            </div>
            {close}
          </div>
        ) : (
          <>
            {iconNode ? <div className="col-start-1 row-start-1 flex">{iconNode}</div> : null}
            <div
              data-slot="alert-content"
              className={cn(
                "col-span-2 flex min-w-0 flex-col gap-xl tablet:col-span-1 tablet:row-start-1",
                iconNode ? "tablet:col-start-2" : "row-start-1 tablet:col-start-1 tablet:col-span-2",
                !iconNode && !close && "col-span-2 tablet:col-span-3"
              )}
            >
              {children}
            </div>
            {close ? <div className="col-start-2 row-start-1 flex justify-end tablet:col-start-3">{close}</div> : null}
          </>
        )}
      </div>
    </LayoutContext.Provider>
  )
}

/** Tiêu đề và mô tả cách 4 (floating); full-width cùng một dòng cách 6. */
function AlertText({ className, ...props }: React.ComponentProps<"div">) {
  const layout = React.useContext(LayoutContext)
  const { size } = React.useContext(BannerContext)
  return (
    <div
      data-slot="alert-text"
      className={cn(
        "flex flex-col gap-xs",
        layout === "full-width" && "tablet:flex-row tablet:flex-wrap tablet:items-baseline tablet:gap-x-sm tablet:gap-y-0",
        // banner: mobile tiêu đề trên mô tả cách 2; desktop một dòng, ngăn bằng ∙ (trình đọc bỏ qua dấu này).
        layout === "banner" &&
          "min-w-0 gap-xxs tablet:flex-row tablet:items-center tablet:gap-md tablet:[&>[data-slot=alert-description]]:before:me-md tablet:[&>[data-slot=alert-description]]:before:content-['∙'_/_'']",
        layout === "banner" && size === "sm" && "max-tablet:[&>[data-slot=alert-description]]:hidden",
        className
      )}
      {...props}
    />
  )
}

function AlertTitle({ className, children, ...props }: React.ComponentProps<"p">) {
  const banner = React.useContext(LayoutContext) === "banner"
  return (
    <p
      data-slot="alert-title"
      className={cn("text-sm", banner ? "font-medium" : "font-semibold text-secondary", className)}
      {...props}
    >
      {asWritten(children)}
    </p>
  )
}

function AlertDescription({ className, children, ...props }: React.ComponentProps<"div">) {
  const banner = React.useContext(LayoutContext) === "banner"
  return (
    <div data-slot="alert-description" className={cn("text-sm", !banner && "text-tertiary", className)} {...props}>
      {asWritten(children)}
    </div>
  )
}

/** Hàng Link (Link sm gray cho phụ, color cho chính) cách 12. full-width: nằm bên phải. */
function AlertActions({ className, ...props }: React.ComponentProps<"div">) {
  const layout = React.useContext(LayoutContext)
  return (
    <div
      data-slot="alert-actions"
      className={cn("flex flex-wrap items-center gap-xl", layout === "full-width" && "tablet:ms-auto", className)}
      {...props}
    />
  )
}

export { Alert, AlertText, AlertTitle, AlertDescription, AlertActions }
export type { AlertIntent, AlertLayout, AlertProps, AlertSize, AlertVariant }
