import * as React from "react"
import XmarkIcon from "@healing-icons/react/outline/xmark"

import { asWritten, ONE_LINE } from "@/registry/healing/lib/inline-text"
import { LabelText } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"
import { ButtonRoot } from "@/registry/healing/ui/button-root"
import { Dot } from "@/registry/healing/ui/dot"
import {
  BADGE_CLOSE,
  BADGE_CLOSE_SOLID,
  BADGE_ICON,
  BADGE_ICON_SOLID,
  BADGE_MODERN,
  BADGE_PAD,
  BADGE_SIZE,
  BADGE_TONE,
  type BadgeColor,
  type BadgeSize,
  type BadgeSlot,
  type BadgeType,
} from "@/registry/healing/ui/badge-variants"

// Figma: Badge (1046:3819). Bảng ánh xạ và quyết định: docs/mapping/badge.md.
// Figma có trục icon (false, dot, x-close, ...); code bỏ trục này: truyền nội dung nào hiện nội dung đó,
// mỗi lần một thứ (TypeScript chặn truyền hai thứ cùng lúc).

const LABELS = {
  remove: (name?: string) => (name ? `Remove ${name}` : "Remove"),
}

type NoExtras = {
  dot?: never
  iconLeading?: never
  iconTrailing?: never
  flag?: never
  avatar?: never
  onRemove?: never
  removeLabel?: never
  accessibleLabel?: never
}
type Text = { children: React.ReactNode }

type BadgeContent =
  | (Text & NoExtras)
  | (Text &
      Omit<NoExtras, "dot"> & {
        /** Chấm trạng thái trước chữ. */
        dot: true
      })
  | (Text &
      Omit<NoExtras, "iconLeading"> & {
        /** Icon 12 px trước chữ. */
        iconLeading: React.ReactNode
      })
  | (Text &
      Omit<NoExtras, "iconTrailing"> & {
        /** Icon 12 px sau chữ. */
        iconTrailing: React.ReactNode
      })
  | (Text &
      Omit<NoExtras, "flag"> & {
        /** Cờ quốc gia 16 px (Figma icon=country). */
        flag: React.ReactNode
      })
  | (Text &
      Omit<NoExtras, "avatar"> & {
        /** Avatar 16 px tròn; Badge luôn bo tròn. */
        avatar: React.ReactNode
      })
  | (Text &
      Omit<NoExtras, "onRemove" | "removeLabel"> & {
        /** Có hàm là hiện nút xoá (Figma icon=x-close). */
        onRemove: (event: React.MouseEvent<HTMLButtonElement>) => void
        /** Tên đọc của nút xoá. Mặc định "Remove {chữ}". */
        removeLabel?: string
      })
  | (Omit<NoExtras, "iconLeading" | "accessibleLabel"> & {
      children?: never
      /** Chỉ icon (Figma icon=only). */
      iconLeading: React.ReactNode
      /** Bắt buộc khi không có chữ: tên đọc của Badge. */
      accessibleLabel: string
    })

type BadgeProps = Omit<React.ComponentProps<"span">, "color" | "children"> & {
  /** Mặc định md (Figma để sm vì kéo từ Assets). */
  size?: BadgeSize
  type?: BadgeType
  /** Với type modern, khung luôn trung tính; color chỉ tô dot và icon trước chữ. */
  color?: BadgeColor
} & BadgeContent

function Badge({
  className,
  size = "md",
  type = "outline-pill",
  color = "gray",
  children,
  dot,
  iconLeading,
  iconTrailing,
  flag,
  avatar,
  onRemove,
  removeLabel,
  accessibleLabel,
  ...props
}: BadgeProps) {
  const iconOnly = accessibleLabel !== undefined
  const slot: BadgeSlot = iconOnly
    ? "only"
    : dot
      ? "dot"
      : iconLeading
        ? "icon-leading"
        : iconTrailing
          ? "icon-trailing"
          : flag
            ? "country"
            : avatar
              ? "avatar"
              : onRemove
                ? "x-close"
                : "none"

  const text =
    typeof children === "string" || typeof children === "number"
      ? String(children)
      : undefined
  const pill = type === "outline-pill"
  const sizes = BADGE_SIZE[size]

  const tone =
    type === "modern"
      ? BADGE_MODERN
      : BADGE_TONE[color][type === "outline-pill" ? "outline" : type]

  // modern: chỉ dot và icon trước chữ có màu (như Figma), còn lại gray.
  const accent =
    type === "modern" && slot !== "dot" && slot !== "icon-leading"
      ? "gray"
      : color
  const iconColor =
    type === "solid"
      ? BADGE_ICON_SOLID
      : type === "strong"
        ? BADGE_ICON[accent].strong
        : BADGE_ICON[accent].light

  const icon = (node: React.ReactNode) => (
    <span
      data-slot="badge-icon"
      aria-hidden="true"
      className={cn("inline-flex shrink-0 [&_svg]:size-3", iconColor)}
    >
      {node}
    </span>
  )
  const media = (node: React.ReactNode, name: string) => (
    <span
      data-slot={name}
      className="inline-flex size-4 shrink-0 overflow-hidden rounded-full [&>*]:size-full"
    >
      {node}
    </span>
  )

  return (
    <span
      data-slot="badge"
      role={iconOnly ? "img" : undefined}
      aria-label={iconOnly ? accessibleLabel : undefined}
      className={cn(
        // Chữ dài hơn khung (tên nhãn do người dùng đặt): dừng ở mép khung, có dấu ba chấm.
        "inline-flex max-w-full shrink-0 items-center font-medium whitespace-nowrap forced-edge print:break-inside-avoid",
        iconOnly ? cn(sizes.only, "justify-center") : sizes.box,
        BADGE_PAD[pill ? "pill" : "rounded"][size][slot],
        pill || slot === "avatar" ? "rounded-full" : sizes.radius,
        tone,
        className
      )}
      {...props}
    >
      {slot === "dot" ? (
        // .Dot (1046:12310) size sm style solid: khung 8 (p-px), chấm 6. Dùng chung Dot (docs/mapping/dot.md).
        <Dot
          data-slot="badge-dot"
          size="sm"
          color={accent}
          className={cn("p-px", type === "solid" && BADGE_ICON_SOLID)}
        />
      ) : null}
      {slot === "icon-leading" || slot === "only" ? icon(iconLeading) : null}
      {slot === "country" ? media(flag, "badge-flag") : null}
      {slot === "avatar" ? media(avatar, "badge-avatar") : null}
      {iconOnly ? null : (
        <span className={ONE_LINE}>{asWritten(children)}</span>
      )}
      {slot === "icon-trailing" ? icon(iconTrailing) : null}
      {slot === "x-close" ? (
        <ButtonRoot
          data-slot="badge-remove"
          aria-label={removeLabel}
          onClick={onRemove}
          className={cn(
            "relative inline-flex size-4 shrink-0 cursor-pointer items-center justify-center p-xxs outline-none",
            "transition-colors duration-100 hover:forced-hover focus-visible:shadow-focus-ring motion-reduce:transition-none [&_svg]:size-3",
            pill ? "rounded-full" : "rounded-xxs",
            type === "solid"
              ? BADGE_CLOSE_SOLID[color]
              : BADGE_CLOSE[type === "modern" ? "gray" : color]
          )}
        >
          <XmarkIcon aria-hidden="true" />
          {/* Tên là chữ ẩn chứ không phải aria-label: Badge chạy ở Server Component, LabelText đổi chữ ở client. */}
          {removeLabel === undefined && (
            <span className="sr-only">
              <LabelText
                component="badge"
                name="remove"
                args={text ? [text] : []}
              >
                {LABELS.remove(text)}
              </LabelText>
            </span>
          )}
        </ButtonRoot>
      ) : null}
    </span>
  )
}

export { Badge }
export type { BadgeProps, BadgeColor, BadgeSize, BadgeType }
