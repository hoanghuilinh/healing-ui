"use client"

import * as React from "react"

import { DocsNav } from "@/components/DocsNav"
import { focusIsFree } from "@/registry/healing/lib/tab-stops"
import { cn } from "@/registry/healing/lib/utils"
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "@/registry/healing/ui/drawer"

export type PageSection = {
  id: string
  title: string
  /** Mục con: một ví dụ trong Examples. */
  nested: boolean
  /** Đang đọc tới mục này. */
  current: boolean
}

/**
 * Các mục của trang đang mở, đọc thẳng từ trang nên trang docs nào cũng dùng được, không phải khai báo. Id bắt đầu bằng gạch dưới là
 * của React đặt: đó là tiêu đề nằm trong một ví dụ. `below`: mép dưới của thanh dính, mục nào đã lên tới đó là đang đọc.
 */
export function readSections(below: number): PageSection[] {
  const headings = Array.from(
    document.querySelectorAll("main section[aria-labelledby]"),
    (section) => {
      const id = section.getAttribute("aria-labelledby") ?? ""
      const heading = document.getElementById(id)
      return heading && section.contains(heading) && !id.startsWith("_")
        ? heading
        : undefined
    }
  ).filter((heading) => heading !== undefined)
  const reading = headings.findLast(
    (heading) => heading.getBoundingClientRect().top <= below + 32
  )
  return headings.map((heading) => ({
    id: heading.id,
    title: heading.textContent,
    nested: heading.tagName === "H3",
    current: heading === reading,
  }))
}

export type DocsPanel = "menu" | "sections"

type DocsPanelsProps = {
  open: DocsPanel | undefined
  onOpenChange: (open: DocsPanel | undefined) => void
  sections: readonly PageSection[]
  /** Nút mở từng ngăn: đóng ngăn thì focus về nút đó. */
  menuButton: React.RefObject<HTMLElement | null>
  sectionsButton: React.RefObject<HTMLElement | null>
}

/** Hai ngăn của thanh docs trên màn hẹp. Nằm riêng một tệp để DocsBar chỉ tải khi cần: màn rộng không bao giờ dùng tới. */
export function DocsPanels({
  open,
  onOpenChange,
  sections,
  menuButton,
  sectionsButton,
}: DocsPanelsProps) {
  /** Mục vừa chọn. Mở lại ngăn thì quên đi. */
  const [goTo, setGoTo] = React.useState<string>()
  if (goTo && open === "sections") setGoTo(undefined)

  return (
    <>
      <Drawer
        side="inline-start"
        open={open === "menu"}
        onOpenChange={() => onOpenChange(undefined)}
      >
        <DrawerContent
          size="sm"
          className="print:hidden"
          closeLabel="Đóng"
          initialFocus={() =>
            document.querySelector<HTMLElement>(
              "[data-docs-menu] [aria-current=page]"
            ) ?? true
          }
          finalFocus={() => focusIsFree() && menuButton.current}
        >
          <DrawerHeader>
            <DrawerTitle>Tài liệu</DrawerTitle>
          </DrawerHeader>
          <DrawerBody
            data-docs-menu=""
            className="p-xl"
            onClick={({ target, metaKey, ctrlKey, shiftKey }) => {
              // Giữ Ctrl, ⌘, Shift là mở ở chỗ khác: trang này không đổi, ngăn cứ mở.
              if (metaKey || ctrlKey || shiftKey) return
              if ((target as Element).closest("a")) onOpenChange(undefined)
            }}
          >
            <DocsNav />
          </DrawerBody>
        </DrawerContent>
      </Drawer>

      <Drawer
        side="bottom"
        open={open === "sections"}
        onOpenChange={() => onOpenChange(undefined)}
        onOpenChangeComplete={(opened) => {
          // Đợi ngăn đóng hẳn mới nhảy: lúc này trang đã hết khoá cuộn, vị trí mới không bị trả về chỗ cũ.
          // Dùng assign vì gán location.hash không làm gì khi chọn lại đúng mục đang có trên thanh địa chỉ.
          // eslint-disable-next-line @next/next/no-location-assign-relative-destination
          if (!opened && goTo) window.location.assign(`#${goTo}`)
        }}
      >
        <DrawerContent
          type="sheet"
          className="print:hidden"
          closeLabel="Đóng"
          // Đã chọn một mục thì không trả focus về nút: phím Tab kế tiếp đi từ mục đó.
          finalFocus={() => !goTo && focusIsFree() && sectionsButton.current}
        >
          <DrawerHeader>
            <DrawerTitle>Trên trang này</DrawerTitle>
          </DrawerHeader>
          <DrawerBody>
            <nav aria-label="Trên trang này">
              <ul className="flex flex-col">
                {sections.map(({ id, title, nested, current }) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      aria-current={current ? "location" : undefined}
                      onClick={(event) => {
                        event.preventDefault()
                        setGoTo(id)
                        onOpenChange(undefined)
                      }}
                      className={cn(
                        "flex min-h-11 items-center rounded-md px-md py-xs text-md text-secondary hover:bg-primary-hover hover:text-primary focus-visible:-outline-offset-2",
                        nested && "ps-3xl text-sm",
                        current && "bg-active font-semibold text-primary"
                      )}
                    >
                      {title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </>
  )
}
