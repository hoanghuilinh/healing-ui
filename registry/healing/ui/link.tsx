"use client"

import * as React from "react"
import { useRender } from "@base-ui/react/use-render"
import { mergeProps } from "@base-ui/react/merge-props"
import { cva, type VariantProps } from "class-variance-authority"

import { InlineText } from "@/registry/healing/lib/inline-text"
import { useLabels } from "@/registry/healing/lib/labels"
import { useKeepFocus } from "@/registry/healing/lib/tab-stops"
import { cn } from "@/registry/healing/lib/utils"

// Link theo Figma Link 15668:268 (docs/mapping/link.md).
// Luôn gạch chân (không dựa vào màu). Có href là thẻ a; không có href là button type="button" giữ hình Link
// (Figma isButton). render để dùng với Next Link.

const LABELS = { newTab: "(opens in a new tab)" }

const linkVariants = cva(
  [
    "group/link inline-flex w-fit max-w-full cursor-pointer items-center rounded-xs font-semibold",
    // Thẻ button tự canh giữa chữ: chữ xuống dòng thì canh theo đoạn chứa link như thẻ a.
    "[text-align:inherit] underline [text-decoration-skip-ink:none] outline-none",
    "transition-[color,box-shadow] duration-100 motion-reduce:transition-none",
    "[&_svg]:shrink-0",
    // Khoá: không bấm được (a không có href, button disabled).
    "aria-disabled:cursor-not-allowed disabled:cursor-not-allowed",
  ],
  {
    variants: {
      // Chữ Text xs, sm, md Semibold; icon 16, 20, 20; cách 4, 4, 6 px. Icon của component khác nằm trong link (Badge, Kbd) giữ cỡ của nó.
      size: {
        xs: "gap-xs text-xs [&_:where(svg:not(&_[data-slot]:not([data-slot=link-icon],[data-slot=spinner],&)_svg))]:size-4",
        sm: "gap-xs text-sm [&_:where(svg:not(&_[data-slot]:not([data-slot=link-icon],[data-slot=spinner],&)_svg))]:size-5",
        md: "gap-sm text-md [&_:where(svg:not(&_[data-slot]:not([data-slot=link-icon],[data-slot=spinner],&)_svg))]:size-5",
      },
      hierarchy: {
        color: [
          "text-brand-secondary hover:text-brand-secondary-hover",
          "focus-visible:shadow-focus-ring-shadow-xs",
          "aria-disabled:text-disabled disabled:text-disabled",
        ],
        gray: [
          "text-tertiary hover:text-tertiary-hover",
          // Icon nhạt hơn chữ một bậc (Figma fg-quaternary); link màu và link trắng thì icon cùng màu chữ.
          "[&_[data-slot=link-icon]]:text-fg-quaternary hover:[&_[data-slot=link-icon]]:text-fg-quaternary-hover",
          "aria-disabled:[&_[data-slot=link-icon]]:text-current disabled:[&_[data-slot=link-icon]]:text-current",
          "focus-visible:shadow-focus-ring-shadow-xs",
          "aria-disabled:text-disabled disabled:text-disabled",
        ],
        // Trên nền màu đậm: hover giữ trắng, khoá mờ 50% (Figma, ngoại lệ có chủ ý).
        white: ["text-white", "focus-visible:shadow-focus-ring-inverse", "aria-disabled:opacity-50 disabled:opacity-50"],
      },
    },
    defaultVariants: { size: "sm", hierarchy: "color" },
  }
)

/** Ô icon: đổi màu cùng nhịp với chữ. */
const ICON = "inline-flex transition-colors duration-100 motion-reduce:transition-none"

type LinkProps = Omit<useRender.ComponentProps<"a">, "type"> &
  VariantProps<typeof linkVariants> & {
    /** Icon trước chữ (Figma showIconLeading + iconLeading). */
    iconLeading?: React.ReactNode
    /** Icon sau chữ (Figma showIconTrailing + iconTrailing). */
    iconTrailing?: React.ReactNode
    /** Khoá: thẻ a bỏ href và có aria-disabled; button có disabled. */
    disabled?: boolean
    /** Chữ đọc thêm khi target="_blank". Mặc định "(opens in a new tab)"; "" để tắt. */
    newTabLabel?: string
  }

/**
 * Liên kết văn bản. size xs · sm (mặc định) · md; hierarchy color (mặc định) · gray · white.
 * Không có href (và không có render) thì là nút có hình Link, cho hành động nhỏ trong khung chật.
 */
function Link({
  className,
  size,
  hierarchy,
  iconLeading,
  iconTrailing,
  disabled,
  newTabLabel: newTabLabelProp,
  href,
  target,
  rel,
  render,
  onClick,
  ref,
  children,
  ...props
}: LinkProps) {
  const labels = useLabels("link", LABELS)
  const [root, here] = useKeepFocus(ref)
  const newTabLabel = newTabLabelProp ?? labels.newTab
  const isAnchor = href != null || render != null
  const newTab = target === "_blank"
  const own: Record<string, unknown> = {
    "data-slot": "link",
    "data-disabled": disabled ? true : undefined,
    className: cn(linkVariants({ size, hierarchy }), className),
    // render là Link của Next thì href của nó vẫn còn: khoá thì chặn luôn thao tác bấm.
    onClick: disabled ? (event: React.MouseEvent) => event.preventDefault() : onClick,
    children: (
      <>
        {iconLeading ? (
          <span data-slot="link-icon" className={ICON} aria-hidden="true">
            {iconLeading}
          </span>
        ) : null}
        <InlineText>{children}</InlineText>
        {newTab && newTabLabel ? <span className="sr-only"> {newTabLabel}</span> : null}
        {iconTrailing ? (
          <span data-slot="link-icon" className={ICON} aria-hidden="true">
            {iconTrailing}
          </span>
        ) : null}
      </>
    ),
  }
  if (isAnchor) {
    if (disabled) {
      // Link khoá: bỏ href để không đi đâu được, vẫn đọc là link bị khoá. Đang đứng ở đó bằng bàn phím thì giữ focus.
      own.role = "link"
      own["aria-disabled"] = true
      if (here) own.tabIndex = 0
    } else {
      own.href = href
      own.target = target
      own.rel = newTab ? ["noopener noreferrer", rel].filter(Boolean).join(" ") : rel
    }
  } else {
    own.type = "button"
    if (disabled) own[here ? "aria-disabled" : "disabled"] = true
  }

  return useRender({
    defaultTagName: isAnchor ? "a" : "button",
    render,
    ref: root,
    props: mergeProps<"a">(own, props),
  })
}

export { Link, linkVariants }
export type { LinkProps }
