"use client"

import * as React from "react"
import { CircleCheckIcon, CircleInfoIcon, CircleWarningIcon } from "@healing-icons/react"
import {
  CircleCheckIcon as CircleCheckFillIcon,
  CircleInfoIcon as CircleInfoFillIcon,
  CircleWarningIcon as CircleWarningFillIcon,
  TriangleWarningIcon as TriangleWarningFillIcon,
} from "@healing-icons/react/fill"

import { cn } from "@/registry/healing/lib/utils"
import { CloseButton } from "@/registry/healing/ui/close-button"
import { FeaturedIcon, type FeaturedIconColor } from "@/registry/healing/ui/featured-icon"

// Alert theo Figma Alert 1130:81134 (docs/mapping/alert.md, Claude tự duyệt theo A13, 16/12/2026).
// floating: khung bo 12, padding 16, icon cách chữ 12; dưới 768 px icon và nút X một hàng, chữ xuống dưới.
// full-width: dải sát mép, không bo, nội dung giữa rộng tối đa 1280, padding 12 / 20; tiêu đề và mô tả cùng dòng.
// stroke: nền bg-primary_alt, viền border-primary, shadow-xs, Featured icon outline md; lighter: nền nhạt theo intent, icon fill 20.

type AlertIntent = "neutral" | "information" | "error" | "warning" | "success"
type AlertVariant = "stroke" | "lighter"
type AlertLayout = "floating" | "full-width"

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

type AlertProps = Omit<React.ComponentProps<"div">, "role"> & {
  /** neutral (mặc định) · information · error · warning · success: màu và icon. */
  intent?: AlertIntent
  /** stroke: nền trắng có viền, bóng (mặc định) · lighter: nền nhạt theo intent, không viền. */
  variant?: AlertVariant
  /** floating: khung bo trong luồng trang (mặc định) · full-width: dải sát mép đầu một vùng. */
  layout?: AlertLayout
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
  icon,
  onClose,
  closeLabel = "Close alert",
  role,
  className,
  children,
  ...props
}: AlertProps) {
  const t = INTENT[intent]
  const full = layout === "full-width"
  const stroke = variant === "stroke"
  // Icon: stroke dùng Featured icon outline md (full-width mobile 20 px như lighter); lighter dùng icon fill 20.
  const glyph = icon === false ? null : icon
  const iconNode =
    icon === false ? null : stroke ? (
      <>
        <FeaturedIcon type="outline" color={t.color} className={cn(full && "max-tablet:hidden")}>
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
          "text-sm",
          stroke ? (full ? "bg-primary" : "border border-primary bg-primary-alt shadow-xs") : t.bg,
          full ? "w-full border-t border-primary tablet:border-t-0 tablet:border-b" : "rounded-xl p-2xl",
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
  return (
    <div
      data-slot="alert-text"
      className={cn(
        "flex flex-col gap-xs",
        layout === "full-width" && "tablet:flex-row tablet:flex-wrap tablet:items-baseline tablet:gap-x-sm tablet:gap-y-0",
        className
      )}
      {...props}
    />
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="alert-title" className={cn("text-sm font-semibold text-secondary", className)} {...props} />
}

function AlertDescription({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="alert-description" className={cn("text-sm text-tertiary", className)} {...props} />
}

/** Hàng Link (Link sm gray cho phụ, color cho chính) cách 12. full-width: nằm bên phải. */
function AlertActions({ className, ...props }: React.ComponentProps<"div">) {
  const layout = React.useContext(LayoutContext)
  return (
    <div
      data-slot="alert-actions"
      className={cn("flex flex-wrap items-center gap-xl", layout === "full-width" && "tablet:ml-auto", className)}
      {...props}
    />
  )
}

export { Alert, AlertText, AlertTitle, AlertDescription, AlertActions }
export type { AlertIntent, AlertLayout, AlertProps, AlertVariant }
