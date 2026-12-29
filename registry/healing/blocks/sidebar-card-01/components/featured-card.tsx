"use client"

import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import { CloseButton } from "@/registry/healing/ui/close-button"
import { Link } from "@/registry/healing/ui/link"

// Khung thẻ nổi bật ở chân thanh bên (Figma .Nav featured card 1157:90307): đệm 16, các phần cách 16, bo 12, nút X 36 cách hai mép 4.
// Thẻ thông báo nền bg-secondary; thẻ mời, việc cần làm nền trắng có viền (outline). Đóng thẻ thì nút X biến mất và focus tự sang phần
// tử kế tiếp: Close button, Link lo sẵn việc này. Muốn lần sau không hiện lại thì lưu trong onDismiss.

type Close = (done?: () => void) => void

const CloseContext = React.createContext<Close>(() => undefined)

type FeaturedCardProps = {
  title: string
  description?: React.ReactNode
  /** Trên tiêu đề: Featured icon, vòng tiến độ, avatar, nhãn trạng thái. */
  media?: React.ReactNode
  /** Cạnh tiêu đề, cùng hàng: nhãn, giờ gửi. */
  aside?: React.ReactNode
  outline?: boolean
  /** false: thẻ luôn hiện, không có nút X. */
  dismissible?: boolean
  /** Bấm X, hoặc bấm FeaturedCardClose không có onClose riêng. */
  onDismiss?: () => void
  className?: string
  children?: React.ReactNode
}

export function FeaturedCard({
  title,
  description,
  media,
  aside,
  outline = false,
  dismissible = true,
  onDismiss,
  className,
  children,
}: FeaturedCardProps) {
  const titleId = React.useId()
  const [open, setOpen] = React.useState(true)
  const close: Close = (done = onDismiss) => {
    setOpen(false)
    done?.()
  }
  if (!open) return null
  return (
    <CloseContext.Provider value={close}>
      <div
        role="group"
        aria-labelledby={titleId}
        className={cn(
          "relative flex flex-col gap-2xl rounded-xl p-2xl print:break-inside-avoid",
          outline
            ? "bg-primary inset-ring inset-ring-(--color-border-secondary)"
            : "bg-secondary forced-edge",
          className
        )}
      >
        <div className="flex flex-col gap-xl">
          {media}
          <div className="flex flex-col gap-xs text-sm">
            <div
              className={cn(
                "flex flex-wrap items-center gap-x-sm",
                // Không có gì ở trên thì tiêu đề nằm ngang nút X.
                dismissible && !media && "pe-4xl"
              )}
            >
              <p id={titleId} className="min-w-0 font-semibold text-primary">
                {title}
              </p>
              {aside}
            </div>
            {description ? (
              <p className="text-tertiary">{description}</p>
            ) : null}
          </div>
        </div>
        {children}
        {dismissible ? (
          <CloseButton
            size="sm"
            accessibleLabel="Dismiss"
            onClick={() => close()}
            className="absolute end-xs top-xs"
          />
        ) : null}
      </div>
    </CloseContext.Provider>
  )
}

/** Hàng liên kết ở cuối thẻ. */
export function FeaturedCardActions({
  children,
}: {
  children: React.ReactNode
}) {
  return <div className="flex flex-wrap gap-x-xl gap-y-xs">{children}</div>
}

type FeaturedCardCloseProps = {
  hierarchy?: "gray" | "color"
  /** Việc riêng của nút này, thay cho onDismiss của thẻ, ví dụ "Accept all". */
  onClose?: () => void
  children?: React.ReactNode
}

/** Đóng thẻ, dáng Link. */
export function FeaturedCardClose({
  hierarchy = "gray",
  onClose,
  children = "Dismiss",
}: FeaturedCardCloseProps) {
  const close = React.useContext(CloseContext)
  return (
    <Link size="sm" hierarchy={hierarchy} onClick={() => close(onClose)}>
      {children}
    </Link>
  )
}
