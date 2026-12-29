"use client"

import * as React from "react"

import { showRow } from "@/lib/show-row"
import { cn } from "@/registry/healing/lib/utils"

export type TocItem = {
  id: string
  title: string
  /** Mục con: một ví dụ trong Examples, một cách cài trong Dự án mới. */
  nested?: boolean
}

/** Tiêu đề cách mép trên cửa sổ từng này trở lại là đang đọc mục đó. Nhảy tới một mục thì tiêu đề dừng ở 12 px (scroll-mt-xl). */
const READING = 48

/** Id của mục đang đọc: tiêu đề cuối cùng đã lên tới đầu cửa sổ. */
function readingOf(items: readonly TocItem[]) {
  const headings = items.flatMap(({ id }) => document.getElementById(id) ?? [])
  const passed = headings.filter(
    (heading) => heading.getBoundingClientRect().top <= READING
  )
  const { scrollTop, clientHeight, scrollHeight } = document.documentElement
  if (scrollTop + clientHeight < scrollHeight - 1) return passed.at(-1)?.id
  // Hết trang: các mục còn lại không lên tới đầu cửa sổ được nữa. Lấy mục vừa bấm, không có thì mục cuối.
  const rest = headings.slice(passed.length)
  const chosen = rest.find(({ id }) => location.hash === `#${id}`)
  return (chosen ?? headings.at(-1))?.id
}

/**
 * Các mục của trang đang mở, ở cột bên phải. Chỉ hiện từ 80rem (bằng --container-max-width-desktop): Figma chỉ có mốc tablet, desktop, mà
 * ở 1024 px chỗ cho nội dung quá hẹp. Dưới mốc desktop đã có nút cùng tên ở thanh trên (DocsBar).
 */
export function DocsToc({ items }: { items: readonly TocItem[] }) {
  const nav = React.useRef<HTMLElement>(null)
  const [reading, setReading] = React.useState<string>()

  React.useEffect(() => {
    let frame = 0
    const read = () => {
      frame = 0
      if (nav.current?.offsetHeight) setReading(readingOf(items))
    }
    const soon = () => {
      frame ||= requestAnimationFrame(read)
    }
    soon()
    const events = ["scroll", "resize", "hashchange"] as const
    for (const event of events)
      window.addEventListener(event, soon, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      for (const event of events) window.removeEventListener(event, soon)
    }
  }, [items])

  // Danh sách dài hơn cửa sổ thì tự cuộn theo mục đang đọc.
  React.useEffect(() => {
    const link = nav.current?.querySelector("[aria-current]")
    if (nav.current && link) showRow(nav.current, link)
  }, [reading])

  return (
    <nav
      ref={nav}
      aria-label="Trên trang này"
      data-page-toc=""
      className="sticky top-0 hidden h-svh w-44 shrink-0 overflow-y-auto py-7xl text-sm min-[80rem]:block print:hidden"
    >
      <p className="mb-md text-xs font-semibold text-tertiary">
        Trên trang này
      </p>
      <ul className="border-s border-secondary">
        {items.map(({ id, title, nested }) => {
          const current = id === reading
          return (
            <li key={id} className="relative">
              {current && (
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 -start-px border-s-2 border-brand"
                />
              )}
              <a
                href={`#${id}`}
                aria-current={current ? "location" : undefined}
                className={cn(
                  "block py-xs ps-lg text-secondary hover:text-primary focus-visible:-outline-offset-2",
                  nested && "ps-3xl",
                  current && "text-primary"
                )}
              >
                {title}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
