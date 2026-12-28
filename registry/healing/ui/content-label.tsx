import * as React from "react"

import { asWritten, OWN_NAME } from "@/registry/healing/lib/inline-text"
import { OneLine } from "@/registry/healing/lib/one-line"
import { cn } from "@/registry/healing/lib/utils"
import { CloseButton } from "@/registry/healing/ui/close-button"

// Figma Content label (17187:320), bảng ánh xạ docs/mapping/content-label.md.
// Khối nội dung không bấm được: leading (Featured icon, Avatar, logo), tiêu đề, chữ phụ, Badge, mô tả, trailing.
// container card: nền, viền border-secondary, bo 12, đệm 16 và nút gỡ.

type ContentLabelSize = "sm" | "md"

type ContentLabelProps = Omit<React.ComponentProps<"div">, "title"> & {
  /** sm (mặc định): Text sm, leading 40 · md: Text md, leading 48. */
  size?: ContentLabelSize
  /** none (mặc định) · card: nền bg-primary, viền border-secondary, bo radius-xl, đệm 16, nút gỡ. */
  container?: "none" | "card"
  /** Featured icon (size md cho sm, lg cho md), Avatar hoặc logo. Trang trí thì ẩn với trình đọc. */
  leading?: React.ReactNode
  title: React.ReactNode
  /** Chữ phụ cạnh tiêu đề (text-tertiary). */
  subtext?: React.ReactNode
  /** Badge cạnh tiêu đề (size sm). */
  badge?: React.ReactNode
  description?: React.ReactNode
  /** Phần đuôi: Switch (nhãn truy cập trùng title), Button, Link, Badge. */
  trailing?: React.ReactNode
  /** Chỉ ở card: có thì hiện nút gỡ (Close button 3xs). */
  onRemove?: () => void
  /** Tên nút gỡ; mặc định "Remove" kèm tiêu đề khi tiêu đề là chữ. */
  removeLabel?: string
}

const TEXT: Record<ContentLabelSize, string> = { sm: "text-sm", md: "text-md" }

function ContentLabel({
  size = "sm",
  container = "none",
  leading,
  title,
  subtext,
  badge,
  description,
  trailing,
  onRemove,
  removeLabel,
  className,
  ...props
}: ContentLabelProps) {
  const card = container === "card"
  return (
    <div
      data-slot="content-label"
      data-size={size}
      data-container={container}
      className={cn(
        "flex w-full min-w-0 items-center gap-md print:break-inside-avoid",
        card && "rounded-xl bg-primary p-2xl inset-ring inset-ring-(--color-border-secondary)",
        className,
      )}
      {...props}
    >
      {leading != null && (
        <div data-slot="content-label-leading" className="flex shrink-0">
          {leading}
        </div>
      )}
      <div className={cn("flex min-w-0 flex-1 flex-col", TEXT[size])}>
        <div className="flex min-w-0 items-center gap-xs">
          <OneLine data-slot="content-label-title" dir="auto" className={cn(OWN_NAME, "min-w-0 font-semibold text-primary")}>
            {title}
          </OneLine>
          {subtext != null && <span className="shrink-0 text-tertiary">{asWritten(subtext)}</span>}
          {badge}
        </div>
        {description != null && (
          <p data-slot="content-label-description" className="text-tertiary">
            {asWritten(description)}
          </p>
        )}
      </div>
      {trailing != null && <div className="flex shrink-0 items-center">{trailing}</div>}
      {card && onRemove && (
        <CloseButton
          size="3xs"
          variant="base"
          action="remove"
          target={typeof title === "string" ? title : undefined}
          accessibleLabel={removeLabel}
          onClick={onRemove}
          className="shrink-0"
        />
      )}
    </div>
  )
}

export { ContentLabel }
export type { ContentLabelProps, ContentLabelSize }
