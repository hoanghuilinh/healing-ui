"use client"

import * as React from "react"
import {
  CircleCheckIcon as CircleCheckFillIcon,
  CircleInfoIcon as CircleInfoFillIcon,
  CircleWarningIcon as CircleWarningFillIcon,
  Sparkle2Icon as Sparkle2FillIcon,
  TriangleWarningIcon as TriangleWarningFillIcon,
} from "@healing-icons/react/fill"
import { Toaster as Sonner, toast as sonnerToast, type ExternalToast, type ToasterProps as SonnerProps } from "sonner"

import { cn } from "@/registry/healing/lib/utils"
import { CloseButton } from "@/registry/healing/ui/close-button"
import { Link } from "@/registry/healing/ui/link"

// Figma: Toast (13766:2045), 5 intent × 4 style × 3 size. Bảng ánh xạ: docs/mapping/toast.md.
// Hàng đợi, vị trí, vuốt, dừng khi rê chuột hoặc focus, phím Alt+T: sonner (A3). Giao diện: ToastView dựng theo Figma.

type ToastIntent = "neutral" | "information" | "error" | "warning" | "success"
type ToastVariant = "filled" | "dark" | "light" | "stroke"
type ToastSize = "sm" | "md" | "lg"

type ToastAction = { label: React.ReactNode; onClick?: (event: React.MouseEvent<HTMLElement>) => void; href?: string }

const ICON: Record<ToastIntent, React.ReactNode> = {
  neutral: <Sparkle2FillIcon />,
  information: <CircleInfoFillIcon />,
  error: <CircleWarningFillIcon />,
  warning: <TriangleWarningFillIcon />,
  success: <CircleCheckFillIcon />,
}

const SOLID: Record<ToastIntent, string> = {
  neutral: "bg-(--color-bg-secondary-solid)",
  information: "bg-(--color-bg-info-solid)",
  error: "bg-(--color-bg-error-solid)",
  warning: "bg-(--color-bg-warning-solid)",
  success: "bg-(--color-bg-success-solid)",
}
const SOFT_BG: Record<ToastIntent, string> = {
  neutral: "bg-(--color-bg-quaternary)",
  information: "bg-(--color-bg-info-secondary)",
  error: "bg-(--color-bg-error-secondary)",
  warning: "bg-(--color-bg-warning-secondary)",
  success: "bg-(--color-bg-success-secondary)",
}
// Icon trên nền tối (dark) và nền nhạt (light): *-secondary; trên nền trắng (stroke): *-primary.
const ICON_SECONDARY: Record<ToastIntent, string> = {
  neutral: "text-fg-secondary",
  information: "text-(--color-fg-info-secondary)",
  error: "text-(--color-fg-error-secondary)",
  warning: "text-(--color-fg-warning-secondary)",
  success: "text-(--color-fg-success-secondary)",
}
const ICON_PRIMARY: Record<ToastIntent, string> = {
  neutral: "text-fg-secondary",
  information: "text-(--color-fg-info-primary)",
  error: "text-(--color-fg-error-primary)",
  warning: "text-(--color-fg-warning-primary)",
  success: "text-(--color-fg-success-primary)",
}

function look(intent: ToastIntent, variant: ToastVariant) {
  switch (variant) {
    case "filled":
      return { box: SOLID[intent], text: "text-white", desc: "text-white", icon: "text-(--color-fg-white)", onDark: true }
    case "dark":
      return {
        box: "bg-(--color-bg-primary-solid)",
        text: "text-white",
        // Figma: mô tả text-white độ mờ 72% (dịu hơn tiêu đề trên nền tối).
        desc: "text-white opacity-72",
        icon: intent === "neutral" ? "text-fg-quaternary" : ICON_SECONDARY[intent],
        onDark: true,
      }
    case "light":
      return { box: SOFT_BG[intent], text: "text-primary", desc: "text-primary", icon: ICON_SECONDARY[intent], onDark: false }
    case "stroke":
      // Viền vẽ phía trong (inset-ring) như stroke inside của Figma: cao bằng các kiểu khác (32, 36).
      return { box: "bg-primary inset-ring inset-ring-(--color-border-secondary)", text: "text-primary", desc: "text-tertiary", icon: ICON_PRIMARY[intent], onDark: false }
  }
}

const SIZE: Record<ToastSize, { box: string; icon: string; title: string; link: "xs" | "sm" }> = {
  sm: { box: "min-h-8 items-center gap-md rounded-md px-md py-xs", icon: "[&>svg]:size-4", title: "text-xs", link: "xs" },
  md: { box: "min-h-9 items-center gap-md rounded-md px-md py-sm", icon: "[&>svg]:size-5", title: "text-sm", link: "sm" },
  lg: { box: "items-start gap-xl rounded-xl px-xl pt-xl pb-2xl", icon: "[&>svg]:size-5", title: "text-sm font-medium", link: "sm" },
}

type ToastViewProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode
  /** Mô tả, chỉ hiện ở size lg. */
  description?: React.ReactNode
  /** neutral (mặc định) · information · error · warning · success. */
  intent?: ToastIntent
  /** filled (nền đặc theo intent, mặc định) · dark (nền tối) · light (nền nhạt) · stroke (nền trắng có viền). */
  variant?: ToastVariant
  /** sm (cao 32) · md (cao 36, thường dùng) · lg (có mô tả, hai hành động). Mặc định md. */
  size?: ToastSize
  /** Đổi icon (chỉ nên dùng với neutral); false để ẩn. */
  icon?: React.ReactNode | false
  /** Hành động chính (Link): label, onClick hoặc href. */
  action?: ToastAction
  /** Hành động phụ, chỉ ở lg (thường "Bỏ qua"). */
  secondaryAction?: ToastAction
  /** Có hàm là hiện nút X. */
  onClose?: () => void
  /** Tên đọc nút X. Mặc định "Close notification". */
  closeLabel?: string
}

function ActionLink({ action, size, onDark, soft }: { action: ToastAction; size: "xs" | "sm"; onDark: boolean; soft: boolean }) {
  return (
    <Link
      size={size}
      hierarchy={onDark ? "white" : "gray"}
      href={action.href}
      onClick={action.onClick}
      // Nền nhạt (light): Link gray đổi sang text-secondary để đạt 4,5:1 ở chế độ tối (khác Figma có lý do).
      className={cn("shrink-0", soft && "text-secondary hover:text-primary")}
    >
      {action.label}
    </Link>
  )
}

/** Hình một toast theo Figma. Gọi bằng toast(); dùng trực tiếp chỉ khi cần vẽ tĩnh (tài liệu, ảnh mẫu). */
function ToastView({
  title,
  description,
  intent = "neutral",
  variant = "filled",
  size = "md",
  icon,
  action,
  secondaryAction,
  onClose,
  closeLabel = "Close notification",
  className,
  ...props
}: ToastViewProps) {
  const l = look(intent, variant)
  const s = SIZE[size]
  const iconNode = icon === false ? null : (icon ?? ICON[intent])
  const close = onClose ? (
    <CloseButton
      size="3xs"
      variant={l.onDark ? "dark-background" : "base"}
      accessibleLabel={closeLabel}
      onClick={onClose}
      // Nền nhạt (light): Figma đổi icon X sang fg-primary cho rõ trên nền màu.
      className={cn("shrink-0", variant === "light" && "text-fg-primary hover:text-fg-primary active:text-fg-primary")}
    />
  ) : null

  return (
    <div
      data-slot="toast"
      data-intent={intent}
      data-variant={variant}
      data-size={size}
      // Vùng của Toaster đã là aria-live polite; lỗi cần đọc ngay nên role alert.
      role={intent === "error" ? "alert" : undefined}
      className={cn("pointer-events-auto flex w-full shadow-xl", l.box, s.box, className)}
      {...props}
    >
      {iconNode ? (
        <span aria-hidden className={cn("flex shrink-0", size === "lg" && "py-0", l.icon, s.icon)}>
          {iconNode}
        </span>
      ) : null}
      {size === "lg" ? (
        <div className="flex min-w-0 flex-1 flex-col gap-lg">
          <div className="flex flex-col gap-xs">
            <p data-slot="toast-title" className={cn(s.title, l.text)}>
              {title}
            </p>
            {description ? (
              <p data-slot="toast-description" className={cn("text-sm", l.desc)}>
                {description}
              </p>
            ) : null}
          </div>
          {action || secondaryAction ? (
            <div className="flex items-center gap-md">
              {action ? <ActionLink action={action} size="sm" onDark={l.onDark} soft={variant === "light"} /> : null}
              {action && secondaryAction ? (
                <span aria-hidden className={cn("text-sm font-medium", l.text)}>
                  ∙
                </span>
              ) : null}
              {secondaryAction ? <ActionLink action={secondaryAction} size="sm" onDark={l.onDark} soft={variant === "light"} /> : null}
            </div>
          ) : null}
        </div>
      ) : (
        <>
          <p data-slot="toast-title" className={cn("min-w-0 flex-1", s.title, l.text)}>
            {title}
          </p>
          {action ? <ActionLink action={action} size={s.link} onDark={l.onDark} soft={variant === "light"} /> : null}
        </>
      )}
      {close}
    </div>
  )
}

type ToastOptions = Omit<ToastViewProps, "title" | "onClose" | keyof React.HTMLAttributes<HTMLDivElement>> &
  Pick<ExternalToast, "id" | "duration" | "onDismiss" | "onAutoClose"> & {
    description?: React.ReactNode
    /** Hiện nút X (mặc định true). */
    closable?: boolean
  }

/**
 * Hiện một toast. Mặc định tự ẩn sau 5 giây (dừng khi rê chuột hoặc focus);
 * có hành động thì không tự ẩn (WCAG 2.2.1), trừ khi đặt duration. Trả về id để toast.dismiss(id).
 */
function toast(title: React.ReactNode, options: ToastOptions = {}) {
  const { id, duration, onDismiss, onAutoClose, closable = true, ...view } = options
  return sonnerToast.custom(
    (toastId) => {
      // Bấm hành động xong thì đóng toast.
      const wrap = (a?: ToastAction): ToastAction | undefined =>
        a && {
          ...a,
          onClick: (event) => {
            a.onClick?.(event)
            sonnerToast.dismiss(toastId)
          },
        }
      return (
        <ToastView
          title={title}
          {...view}
          action={wrap(view.action)}
          secondaryAction={wrap(view.secondaryAction)}
          onClose={closable ? () => sonnerToast.dismiss(toastId) : undefined}
        />
      )
    },
    {
      id,
      duration: duration ?? (view.action || view.secondaryAction ? Infinity : 5000),
      onDismiss,
      onAutoClose,
    },
  )
}

type IntentShortcut = (title: React.ReactNode, options?: Omit<ToastOptions, "intent">) => string | number
toast.info = ((title, options) => toast(title, { ...options, intent: "information" })) as IntentShortcut
toast.success = ((title, options) => toast(title, { ...options, intent: "success" })) as IntentShortcut
toast.warning = ((title, options) => toast(title, { ...options, intent: "warning" })) as IntentShortcut
toast.error = ((title, options) => toast(title, { ...options, intent: "error" })) as IntentShortcut
toast.dismiss = sonnerToast.dismiss

type ToasterProps = Omit<SonnerProps, "toastOptions" | "richColors" | "closeButton" | "icons" | "theme" | "invert">

/** Đặt một lần ở layout gốc. Mặc định góc dưới phải, rộng 390, cách nhau 8, tối đa 3 toast hiện cùng lúc. */
function Toaster({ position = "bottom-right", gap = 8, visibleToasts = 3, style, ...props }: ToasterProps) {
  return (
    <Sonner
      position={position}
      gap={gap}
      visibleToasts={visibleToasts}
      containerAriaLabel="Notifications"
      toastOptions={{ unstyled: true, className: "w-full" }}
      style={{ "--width": "390px", ...style } as React.CSSProperties}
      {...props}
    />
  )
}

export { Toaster, toast, ToastView }
export type { ToasterProps, ToastOptions, ToastViewProps, ToastIntent, ToastVariant, ToastSize, ToastAction }
