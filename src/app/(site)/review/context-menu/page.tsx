"use client"

import * as React from "react"
import ArrowLeftIcon from "@healing-icons/react/outline/arrow-left"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"
import CheckIcon from "@healing-icons/react/outline/check"
import CubeIcon from "@healing-icons/react/outline/cube"
import PenWritingIcon from "@healing-icons/react/outline/pen-writing"
import RefreshIcon from "@healing-icons/react/outline/refresh"
import StarIcon from "@healing-icons/react/outline/star"

import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@/registry/healing/ui/context-menu"

import spec from "../../../../../scripts/review/context-menu.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/context-menu.json.
// Figma: khung Menu của Context menu open=true (simple rộng 216, advanced 240), dòng md, chữ "Label".
// Trang tự gửi sự kiện chuột phải vào từng vùng bấm để menu mở tại điểm đó; ảnh chụp theo id của khung menu.

function Spacer() {
  return <span aria-hidden="true" className="size-4 shrink-0" />
}

function SimpleItems() {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <ContextMenuItem key={i}>
          Label<ContextMenuShortcut>⌘C</ContextMenuShortcut>
        </ContextMenuItem>
      ))}
      <ContextMenuSeparator />
      {[0, 1, 2].map((i) => (
        <ContextMenuItem key={i}>Label</ContextMenuItem>
      ))}
      <ContextMenuSeparator />
      <ContextMenuSub>
        <ContextMenuSubTrigger>Label</ContextMenuSubTrigger>
      </ContextMenuSub>
    </>
  )
}

function AdvancedItems() {
  return (
    <>
      <ContextMenuItem>
        <ArrowLeftIcon />
        Back
      </ContextMenuItem>
      <ContextMenuItem>
        <ArrowRightIcon />
        Label
      </ContextMenuItem>
      <ContextMenuItem>
        <RefreshIcon />
        Label<ContextMenuShortcut>⌘C</ContextMenuShortcut>
      </ContextMenuItem>
      <ContextMenuItem>
        <PenWritingIcon />
        Label
      </ContextMenuItem>
      <ContextMenuItem>
        <StarIcon />
        Label
      </ContextMenuItem>
      <ContextMenuSeparator />
      <ContextMenuItem>
        <CheckIcon className="text-fg-brand-primary" />
        Label
      </ContextMenuItem>
      <ContextMenuItem>
        <Spacer />
        Label
      </ContextMenuItem>
      <ContextMenuSeparator />
      <ContextMenuItem>
        <span aria-hidden="true" className="flex size-4 shrink-0 items-center justify-center">
          <span className="size-1.5 rounded-full bg-fg-success-secondary" />
        </span>
        Label
      </ContextMenuItem>
      <ContextMenuItem>
        <Spacer />
        Label
      </ContextMenuItem>
      <ContextMenuSeparator />
      <ContextMenuSub>
        <ContextMenuSubTrigger className="bg-primary-hover">
          <CubeIcon />
          Label
        </ContextMenuSubTrigger>
      </ContextMenuSub>
    </>
  )
}

export default function ContextMenuReview() {
  React.useEffect(() => {
    const t = window.setTimeout(() => {
      document.querySelectorAll<HTMLElement>("[data-slot=context-menu-trigger]").forEach((el) => {
        const r = el.getBoundingClientRect()
        el.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: r.left + 20, clientY: r.top + 20 }))
      })
    }, 300)
    return () => window.clearTimeout(t)
  }, [])
  return (
    <div className="flex gap-xl p-xl">
      {spec.rows.map((r) => (
        <ContextMenu key={r.id} size="md">
          <ContextMenuTrigger className="h-[480px] w-[400px] bg-secondary" />
          <ContextMenuContent
            id={r.id}
            className={(r.id === "advanced" ? "w-60 " : "w-54 ") + "data-starting-style:scale-100 data-starting-style:opacity-100"}
          >
            {r.id === "advanced" ? <AdvancedItems /> : <SimpleItems />}
          </ContextMenuContent>
        </ContextMenu>
      ))}
    </div>
  )
}
