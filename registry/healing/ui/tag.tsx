"use client"

import * as React from "react"
import CircleWarningIcon from "@healing-icons/react/outline/circle-warning"
import XmarkIcon from "@healing-icons/react/outline/xmark"

import { localeDigits } from "@/registry/healing/lib/digits"
import { titleWhenCut } from "@/registry/healing/lib/inline-text"
import { useLabels, useLocale } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"
import { ButtonRoot } from "@/registry/healing/ui/button-root"

// Figma: Tag 3307:417515 (size, icon, action, invalid, state), .Tag close X, .Tag count, Tag group 18599:28802.
// Bảng ánh xạ: docs/mapping/tag.md. Tag là giá trị đã nhập hoặc đã áp, gỡ được; khác Badge (chỉ đọc) và Chip (bật tắt).

const LABELS = {
  remove: (name?: string) => (name ? `Remove ${name}` : "Remove"),
}

type TagSize = "sm" | "md" | "lg"

// Icon cảnh báo invalid: 12 ở sm, md, 16 ở lg (Figma circle-warning-outline).
// Cao 20, 24, 28; bo 6, 8, 10; padding trái 6, 8, 10, phải 6, 8, 10 (có nút X hoặc số: 2, 4, 4); chữ xs, sm, sm Medium.
// Padding đã gồm viền 1 px (Figma vẽ viền phía trong).
const SIZE: Record<
  TagSize,
  { box: string; text: string; padR: string; padRAction: string; padLAvatar: string; icon: string; warn: string; action: string; maxW: string }
> = {
  sm: { box: "h-5 rounded-sm py-xxs ps-[calc(var(--spacing-sm)-1px)]", text: "text-xs", padR: "pe-[calc(var(--spacing-sm)-1px)]", padRAction: "pe-[calc(var(--spacing-xxs)-1px)]", padLAvatar: "ps-[calc(var(--spacing-xxs)-1px)]", icon: "[&>svg]:size-3", warn: "[&>svg]:size-3", action: "size-4 rounded-xs [&>svg]:size-3", maxW: "max-w-40" },
  md: { box: "h-6 rounded-md py-xxs ps-[calc(var(--spacing-md)-1px)]", text: "text-sm", padR: "pe-[calc(var(--spacing-md)-1px)]", padRAction: "pe-[calc(var(--spacing-xs)-1px)]", padLAvatar: "ps-[calc(var(--spacing-xs)-1px)]", icon: "[&>svg]:size-4", warn: "[&>svg]:size-3", action: "size-4 rounded-xs [&>svg]:size-3", maxW: "max-w-50" },
  lg: { box: "h-7 rounded-lg py-xs ps-[calc(var(--spacing-lg)-1px)]", text: "text-sm", padR: "pe-[calc(var(--spacing-lg)-1px)]", padRAction: "pe-[calc(var(--spacing-xs)-1px)]", padLAvatar: "ps-[calc(var(--spacing-sm)-1px)]", icon: "[&>svg]:size-4", warn: "[&>svg]:size-4", action: "size-5 rounded-sm [&>svg]:size-4", maxW: "max-w-50" },
}

type TagProps = Omit<React.ComponentProps<"span">, "children"> & {
  /** Chữ nhãn. Dài quá 160 (sm) hoặc 200 (md, lg) thì cắt bằng dấu ba chấm, đủ chữ ở title. */
  children: React.ReactNode
  /** sm (cao 20, mặc định) · md (24) · lg (28). */
  size?: TagSize
  /** Icon đầu thẻ (Figma icon=icon): 12 ở sm, 16 ở md, lg, màu fg-quaternary. */
  icon?: React.ReactNode
  /** Avatar 2xs hoặc cờ (Figma icon=avatar, country): lề trái bằng lề trên để ảnh tròn cách đều ba mép. */
  avatar?: React.ReactNode
  /** Chấm màu đầu thẻ (Figma icon=dot), ví dụ <Dot color="success" />. */
  dot?: React.ReactNode
  /** Có hàm là hiện nút X (Figma action=x-close). Enter, Space, Delete trên nút X đều xoá. */
  onRemove?: () => void
  /** Tên đọc nút X. Mặc định "Remove " + nhãn (khi nhãn là chữ). */
  removeLabel?: string
  /** Số đếm cuối thẻ (Figma action=count), ví dụ số mục của bộ lọc đã áp. */
  count?: number
  /** Giá trị sai (email sai, trùng): viền, nền, chữ lỗi và icon cảnh báo (không chỉ dựa vào màu). */
  invalid?: boolean
  /** Khoá: nền disabled_subtle, chữ disabled, nút X không bấm được, không nhận focus. */
  disabled?: boolean
  /** Ref tới nút X. */
  removeRef?: React.Ref<HTMLButtonElement>
}

/** Thẻ giá trị gỡ được: người nhận, từ khoá, kỹ năng, bộ lọc đã áp. Nhiều thẻ thì đặt trong TagGroup. */
function Tag({
  children,
  size = "sm",
  icon,
  avatar,
  dot,
  onRemove,
  removeLabel,
  count,
  invalid = false,
  disabled = false,
  removeRef,
  className,
  ...props
}: TagProps) {
  const labels = useLabels("tag", LABELS)
  const locale = useLocale()
  const s = SIZE[size]
  const text = typeof children === "string" ? children : undefined
  const hasAction = onRemove != null || count != null
  return (
    <span
      data-slot="tag"
      data-size={size}
      data-invalid={invalid || undefined}
      data-disabled={disabled || undefined}
      // Thẻ khoá: chữ text-disabled được miễn tương phản (WCAG 1.4.3); aria-disabled báo trạng thái cho trình đọc.
      aria-disabled={disabled || undefined}
      className={cn(
        "inline-flex max-w-full shrink-0 items-center gap-xs border align-middle font-medium whitespace-nowrap",
        "has-focus-visible:shadow-focus-ring-shadow-xs",
        s.box,
        s.text,
        hasAction ? s.padRAction : s.padR,
        avatar != null && s.padLAvatar,
        disabled
          ? "border-(--color-border-disabled-subtle) bg-(--color-bg-disabled-subtle) text-disabled"
          : invalid
            ? "border-(--color-border-error) bg-(--color-bg-error-primary) text-(--color-text-error-primary) has-[[data-slot=tag-remove]:hover]:border-(--color-border-error-hover) has-focus-visible:shadow-focus-ring-error-shadow-xs"
            : "border-primary bg-primary text-secondary has-[[data-slot=tag-remove]:hover]:bg-primary-hover",
        className,
      )}
      {...props}
    >
      {invalid && !disabled ? (
        <span aria-hidden className={cn("flex shrink-0 text-(--color-fg-error-secondary)", s.warn)}>
          <CircleWarningIcon />
        </span>
      ) : null}
      {dot != null ? (
        <span aria-hidden className="flex shrink-0 *:data-[slot=dot]:p-px">
          {dot}
        </span>
      ) : null}
      {avatar != null ? (
        <span aria-hidden className={cn("flex shrink-0", disabled && "opacity-50")}>
          {avatar}
        </span>
      ) : null}
      {icon != null ? (
        <span aria-hidden className={cn("flex shrink-0", disabled ? "text-fg-disabled" : "text-fg-quaternary", s.icon)}>
          {icon}
        </span>
      ) : null}
      <span data-slot="tag-label" dir="auto" className={cn("min-w-0 truncate", s.maxW)} onPointerEnter={titleWhenCut}>
        {children}
      </span>
      {count != null ? (
        <span
          suppressHydrationWarning
          data-slot="tag-count"
          className={cn(
            "flex shrink-0 forced-edge items-center justify-center bg-tertiary text-xs font-medium",
            disabled ? "text-disabled" : "text-secondary",
            s.action,
          )}
        >
          {localeDigits(count, locale)}
        </span>
      ) : null}
      {onRemove != null ? (
        <ButtonRoot
          ref={removeRef}
          data-slot="tag-remove"
          aria-label={removeLabel ?? labels.remove(text)}
          disabled={disabled}
          onClick={onRemove}
          onKeyDown={(e) => {
            if (e.key === "Delete" || e.key === "Backspace") {
              e.preventDefault()
              onRemove()
            }
          }}
          className={cn(
            "relative flex shrink-0 cursor-pointer items-center justify-center p-xxs outline-none",
            invalid ? "text-fg-error-secondary" : "text-fg-quaternary hover:text-fg-quaternary-hover",
            "hover:bg-primary-hover data-disabled:cursor-not-allowed data-disabled:text-fg-disabled data-disabled:hover:bg-transparent data-disabled:hover:text-fg-disabled",
            // Vùng bấm tối thiểu 24 (WCAG 2.5.8).
            "before:absolute before:-inset-1",
            s.action,
          )}
        >
          <XmarkIcon aria-hidden />
        </ButtonRoot>
      ) : null}
    </span>
  )
}

type TagGroupProps = React.ComponentProps<"ul"> & {
  /** wrap: xuống dòng (mặc định) · scroll: một hàng cuộn ngang. */
  layout?: "wrap" | "scroll"
}

/** Danh sách tag (role list, mỗi tag một listitem), khe 6. Đặt aria-label cho nhóm, ví dụ "Bộ lọc đã áp". */
function TagGroup({ layout = "wrap", className, children, ...props }: TagGroupProps) {
  return (
    <ul
      data-slot="tag-group"
      data-layout={layout}
      role="list"
      // Hàng cuộn ngang phải cuộn được bằng phím (axe scrollable-region-focusable).
      tabIndex={layout === "scroll" ? 0 : undefined}
      className={cn(
        "flex gap-sm",
        layout === "wrap" ? "flex-wrap" : "flex-nowrap overflow-x-auto overscroll-x-contain rounded-xs outline-none focus-visible:shadow-focus-ring print:flex-wrap print:overflow-visible",
        className,
      )}
      {...props}
    >
      {React.Children.map(children, (child) =>
        child == null || child === false ? null : (
          <li className="flex shrink-0">{child}</li>
        ),
      )}
    </ul>
  )
}

export { Tag, TagGroup }
export type { TagProps, TagGroupProps, TagSize }
