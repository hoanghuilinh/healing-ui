"use client"

import * as React from "react"
import ArrowDownIcon from "@healing-icons/react/outline/arrow-down"
import ArrowLeftIcon from "@healing-icons/react/outline/arrow-left"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"
import ArrowUpIcon from "@healing-icons/react/outline/arrow-up"
import { cva } from "class-variance-authority"

import { useLabels } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"

// Kbd theo Figma Kbd 16465:4201 (docs/mapping/kbd.md).
// Viền 1 px (inset-ring) tính thêm vào đệm ngang như Figma: 4 + 1 (sm), 6 + 1 (md).
// Chỉ để nhìn: không bấm, không chọn. Ký hiệu phím có tên đọc ẩn (thẻ kbd không có vai trò nên không dùng aria-label).

const kbdVariants = cva(
  [
    "inline-flex shrink-0 items-center justify-center gap-xxs rounded-xs font-sans font-medium whitespace-nowrap print:break-inside-avoid",
    "text-quaternary inset-ring inset-ring-(--color-border-secondary) pointer-events-none select-none",
  ],
  {
    variants: {
      size: {
        sm: "h-(--control-height-4xs) min-w-(--control-height-4xs) px-[calc(var(--spacing-xs)+1px)] text-xs [&_svg]:size-3",
        md: "h-(--control-height-3xs) min-w-(--control-height-3xs) px-[calc(var(--spacing-sm)+1px)] text-sm [&_svg]:size-3.5",
      },
    },
    defaultVariants: { size: "sm" },
  }
)

type KbdSize = "sm" | "md"
const KbdSizeContext = React.createContext<KbdSize | undefined>(undefined)

/** Tên đọc cho ký hiệu phím thường gặp; ký hiệu hiện ra thì ẩn với trình đọc. */
const LABELS: Record<string, string> = {
  "⌘": "Command",
  "⌥": "Option",
  "⇧": "Shift",
  "⌃": "Control",
  "↵": "Enter",
  "⏎": "Enter",
  "⌫": "Backspace",
  "⌦": "Delete",
  "⇥": "Tab",
  "⎋": "Escape",
  "↑": "Up arrow",
  "↓": "Down arrow",
  "←": "Left arrow",
  "→": "Right arrow",
}

/** Mũi tên vẽ bằng icon HL (ký tự ↑↓←→ mỗi font vẽ một kiểu); cỡ 12 px (sm), 14 px (md). */
const KEY_ICONS: Record<string, typeof ArrowUpIcon> = {
  "↑": ArrowUpIcon,
  "↓": ArrowDownIcon,
  "←": ArrowLeftIcon,
  "→": ArrowRightIcon,
}

function withKeyNames(node: React.ReactNode, names: Record<string, string>): React.ReactNode {
  return React.Children.map(node, (child) => {
    if (typeof child !== "string") return child
    const parts = child.split(/([⌘⌥⇧⌃↵⏎⌫⌦⇥⎋↑↓←→])/u).filter(Boolean)
    if (parts.length === 1 && !names[parts[0]!]) return child
    const keys = parts.map((p, i) =>
      names[p] ? (
        <React.Fragment key={i}>
          {KEY_ICONS[p] ? (
            React.createElement(KEY_ICONS[p], { "aria-hidden": true })
          ) : (
            <span aria-hidden="true">{p}</span>
          )}
          <span className="sr-only">{`${names[p]} `}</span>
        </React.Fragment>
      ) : (
        p
      )
    )
    // Một chuỗi ("⌘K") viết liền như chữ; khe gap-xxs chỉ đứng giữa hai phần tử khác nhau (icon của người dùng và chữ).
    return parts.length === 1 ? keys : <span className="inline-flex items-center">{keys}</span>
  })
}

const noop = () => () => undefined
// Máy Apple ghi ⌘, còn lại Ctrl. Trước khi hydrate ghi ⌘ (giống shadcn, nút Search của docs site).
const isApple = () => /Mac|iPhone|iPad/.test(navigator.userAgent)

/** true trên máy Apple (macOS, iOS, iPadOS); true khi render ở server. */
function useIsApple() {
  return React.useSyncExternalStore(noop, isApple, () => true)
}

type KbdProps = React.ComponentProps<"kbd"> & {
  /** sm (mặc định): cao 20, Text xs · md: cao 24, Text sm. Trong KbdGroup lấy size của nhóm. */
  size?: KbdSize
  /** Phím bổ trợ theo hệ điều hành đứng trước children: ⌘ trên máy Apple, Ctrl ở máy khác. */
  mod?: boolean
}

/** Một phím hoặc ký hiệu phím. Ký hiệu ⌘ ⌥ ⇧ ⌃ ↵ ⌫ và mũi tên tự có tên đọc; mũi tên hiện bằng icon HL. */
function Kbd({ className, size, mod, children, ...props }: KbdProps) {
  const labels = useLabels("kbd", LABELS)
  const groupSize = React.useContext(KbdSizeContext)
  const s = size ?? groupSize ?? "sm"
  const apple = useIsApple()
  const modKey = apple ? "⌘" : "Ctrl"
  // Phím bổ trợ và chữ của phím là một chuỗi: "⌘K", "Ctrl K".
  const joined = typeof children === "string" || typeof children === "number"
  return (
    <kbd data-slot="kbd" data-size={s} className={cn(kbdVariants({ size: s }), className)} {...props}>
      {mod || children != null ? (
        // Phím tắt đọc từ trái sang phải ở mọi ngôn ngữ (⌘K như Ctrl K). dir đặt ở lớp trong: đặt ở kbd thì lề ms-, me- của nơi dùng đổi bên.
        <span dir="ltr" className="inline-flex min-w-0 items-center gap-[inherit]">
          {mod && !joined && withKeyNames(modKey, labels)}
          {withKeyNames(mod && joined ? `${modKey}${apple ? "" : " "}${children}` : children, labels)}
        </span>
      ) : null}
    </kbd>
  )
}

type KbdGroupProps = React.ComponentProps<"kbd"> & {
  /** Truyền xuống các Kbd bên trong. */
  size?: KbdSize
}

/** Tổ hợp phím: kbd bọc nhiều Kbd, cách 4 px (spacing-xs), luôn xếp từ trái sang phải như Ctrl+K viết trong câu. Bấm lần lượt thì đặt icon mũi tên (16, fg-quaternary) giữa hai phím. */
function KbdGroup({ className, size, ...props }: KbdGroupProps) {
  return (
    <KbdSizeContext.Provider value={size}>
      <kbd data-slot="kbd-group" className={cn("inline-flex items-center gap-xs rtl:flex-row-reverse [&>svg]:size-4 [&>svg]:shrink-0 [&>:where(svg:not([class*='text-']))]:text-fg-quaternary", className)} {...props} />
    </KbdSizeContext.Provider>
  )
}

export { Kbd, KbdGroup, kbdVariants, useIsApple }
export type { KbdProps, KbdGroupProps }
