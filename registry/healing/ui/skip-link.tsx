"use client"

import * as React from "react"

import { useLabels } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"

// Skip link theo Figma Skip link 16777:108 (docs/mapping/skip-link.md, Claude tự duyệt theo CLAUDE.md A13
// ngày 16/12/2026). WCAG 2.4.1: phần tử đầu tiên của trang; ẩn tới khi nhận focus bằng phím, rồi hiện ở góc
// trên trái, nằm trên mọi lớp. Bấm thì chuyển focus vào vùng nội dung chính.

const LABELS = { main: "Skip to main content" }

type SkipLinkProps = Omit<React.ComponentProps<"a">, "href"> & {
  /** Đích, mặc định "#main" (phần tử <main id="main">). */
  href?: `#${string}`
}

/** Liên kết bỏ qua điều hướng. Đặt đầu body, trước header. Chữ mặc định "Skip to main content". */
function SkipLink({ className, href = "#main", children, onClick, ...props }: SkipLinkProps) {
  const labels = useLabels("skip-link", LABELS)
  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event)
    if (event.defaultPrevented) return
    const target = document.getElementById(decodeURIComponent(href.slice(1)))
    if (!target) return
    // Đích như <main> không nhận focus: cho tabindex -1 để focus thật sự chuyển tới (trình đọc đọc từ đó).
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1")
    target.focus()
  }

  return (
    <a
      data-slot="skip-link"
      href={href}
      onClick={handleClick}
      className={cn(
        // Ẩn như sr-only tới khi focus (Figma state=default chỉ để đặt vị trí).
        "sr-only focus:not-sr-only",
        "focus:fixed focus:top-xl focus:left-xl focus:z-[100] focus:inline-flex",
        // Viền 1 px nằm ngoài padding như Figma (cao 38).
        "focus:rounded-md focus:bg-primary focus:px-xl focus:py-md focus:border focus:border-(--color-border-control)",
        "focus:text-sm focus:font-semibold focus:text-primary focus:no-underline focus:shadow-focus-ring focus:outline-none",
        className
      )}
      {...props}
    >
      {children ?? labels.main}
    </a>
  )
}

export { SkipLink }
export type { SkipLinkProps }
