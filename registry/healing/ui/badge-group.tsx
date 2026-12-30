"use client"

import * as React from "react"
import { useRender } from "@base-ui/react/use-render"
import { mergeProps } from "@base-ui/react/merge-props"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"

import {
  InlineText,
  ONE_LINE,
  SHARE_ROW,
  titleWhenCut,
} from "@/registry/healing/lib/inline-text"
import { useKeepFocus } from "@/registry/healing/lib/tab-stops"
import { cn } from "@/registry/healing/lib/utils"
import { Badge } from "@/registry/healing/ui/badge"
import { Dot } from "@/registry/healing/ui/dot"

import {
  BADGE_GROUP_PAD as PAD,
  BADGE_GROUP_PILL as PILL,
  BADGE_GROUP_SIZE as SIZE,
  BADGE_GROUP_TYPE as TYPE,
  type BadgeGroupColor,
  type BadgeGroupPosition,
  type BadgeGroupSize,
  type BadgeGroupType,
} from "@/registry/healing/ui/badge-group-variants"

const ARROW = <ArrowRightIcon className="rtl:-scale-x-100" />

type BadgeGroupProps = Omit<
  useRender.ComponentProps<"button">,
  "color" | "children" | "type"
> & {
  /** Chữ của Badge lồng bên trong. */
  label: React.ReactNode
  /** Câu thông báo (Figma: message). Để trống thì chỉ còn Badge, lề đều bốn phía. */
  children: React.ReactNode
  /** Vị trí Badge so với câu. Mặc định leading. */
  badge?: BadgeGroupPosition
  type?: BadgeGroupType
  color?: BadgeGroupColor
  size?: BadgeGroupSize
  /** Mũi tên chỉ hướng. Mặc định true. */
  showIcon?: boolean
  /** Có href thì là liên kết <a>; không có là <button type="button">. */
  href?: string
  target?: string
  rel?: string
}

function BadgeGroup({
  className,
  label,
  children,
  badge = "leading",
  type = "pill-color",
  color = "gray",
  size = "md",
  showIcon = true,
  href,
  render,
  ref,
  ...props
}: BadgeGroupProps) {
  const [own] = useKeepFocus(ref)
  const modern = type === "badge-modern"
  const sizes = SIZE[size]
  const text =
    children != null && children !== "" && typeof children !== "boolean"
  const arrow = badge === "leading" && showIcon
  const dot = badge === "trailing" && modern
  const alone = !text && !arrow && !dot

  const inner = modern ? (
    badge === "leading" ? (
      // Chấm có quầng 3 px màu 100 như Figma (.Dot highlighted trong Badge lồng).
      <Badge
        type="modern"
        size={sizes.badge}
        color={color}
        dot
        className={cn(
          SHARE_ROW,
          "[&_[data-slot=badge-dot]]:before:ring-3 forced-colors:[&_[data-slot=badge-dot]]:before:ring-0"
        )}
      >
        {label}
      </Badge>
    ) : (
      <Badge
        type="modern"
        size={sizes.badge}
        iconTrailing={showIcon ? ARROW : undefined}
        className={SHARE_ROW}
      >
        {label}
      </Badge>
    )
  ) : (
    <Badge
      type="outline-pill"
      size={sizes.badge}
      color={color}
      iconTrailing={badge === "trailing" && showIcon ? ARROW : undefined}
      className={SHARE_ROW}
    >
      {label}
    </Badge>
  )

  const message = (
    <span
      data-slot="badge-group-message"
      className={cn(
        SHARE_ROW,
        "flex items-center",
        modern ? "text-secondary" : PILL[color].message,
        badge === "leading" ? "gap-xs" : sizes.dotGap
      )}
    >
      {dot ? (
        <Dot
          variant="highlighted"
          size={sizes.dot}
          color={color}
          className="p-px"
        />
      ) : null}
      {text ? (
        <InlineText className={ONE_LINE} onPointerEnter={titleWhenCut}>
          {children}
        </InlineText>
      ) : null}
      {arrow ? (
        <ArrowRightIcon
          aria-hidden="true"
          className={cn(
            "size-4 shrink-0 rtl:-scale-x-100",
            modern ? "text-utility-neutral-500" : PILL[color].arrow
          )}
        />
      ) : null}
    </span>
  )

  const content = alone ? (
    inner
  ) : (
    <>
      {badge === "leading" ? inner : message}
      {text ? <span className="sr-only">: </span> : null}
      {badge === "leading" ? message : inner}
    </>
  )

  const element = useRender({
    defaultTagName: href ? "a" : "button",
    render,
    ref: own,
    props: mergeProps(
      {
        "data-slot": "badge-group",
        className: cn(
          "inline-flex w-fit max-w-full items-center gap-md font-medium whitespace-nowrap inset-ring transition-colors duration-100 outline-none hover:forced-hover motion-reduce:transition-none print:break-inside-avoid",
          "disabled:cursor-not-allowed disabled:opacity-50",
          sizes.box,
          PAD[badge][type][size],
          // Chữ đứng cuối cần lề rộng hơn mũi tên; không có câu thì Badge cách đều bốn phía.
          badge === "leading" && !showIcon && "pe-xl",
          alone && "ps-xs pe-xs",
          TYPE[type],
          !modern && PILL[color].box,
          className
        ),
        children: content,
        ...(href ? { href } : render ? {} : { type: "button" as const }),
      },
      props
    ),
  })

  return element
}

export { BadgeGroup }
export type {
  BadgeGroupProps,
  BadgeGroupColor,
  BadgeGroupType,
  BadgeGroupSize,
  BadgeGroupPosition,
}
