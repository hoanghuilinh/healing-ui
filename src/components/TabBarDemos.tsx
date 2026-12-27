"use client"

import * as React from "react"
import BellIcon from "@healing-icons/react/outline/bell"
import ChatBubbleIcon from "@healing-icons/react/outline/chat-bubble"
import HouseIcon from "@healing-icons/react/outline/house"
import MagnifierIcon from "@healing-icons/react/outline/magnifier"
import PlusIcon from "@healing-icons/react/outline/plus"

import { Fab } from "@/registry/healing/ui/fab"
import { TabBar, TabBarItem, type TabBarProps } from "@/registry/healing/ui/tab-bar"

const ITEMS = [
  { key: "home", label: "Trang chủ", icon: <HouseIcon aria-hidden /> },
  { key: "search", label: "Tìm kiếm", icon: <MagnifierIcon aria-hidden /> },
  { key: "inbox", label: "Tin nhắn", icon: <ChatBubbleIcon aria-hidden />, badge: 3, badgeLabel: "3 tin chưa đọc" },
  { key: "notify", label: "Thông báo", icon: <BellIcon aria-hidden />, dot: true, dotLabel: "có thông báo mới" },
] as const

/** Khung màn hình 393 rộng, thanh tab ở đáy; bấm mục để đổi mục chọn (demo, không chuyển trang). */
export function TabBarDemo({ label, action, ...props }: Omit<TabBarProps, "children"> & { label: string }) {
  const [current, setCurrent] = React.useState("home")
  return (
    <div className="flex h-[220px] w-full max-w-[393px] flex-col justify-end overflow-hidden rounded-xl bg-secondary inset-ring inset-ring-(--color-border-secondary)">
      <TabBar
        aria-label={label}
        action={action ? <Fab size="md" icon={<PlusIcon />} aria-label="Tạo mới" /> : undefined}
        {...props}
      >
        {ITEMS.map((it) => (
          <TabBarItem
            key={it.key}
            href={`#${it.key}`}
            icon={it.icon}
            label={it.label}
            selected={current === it.key}
            badge={"badge" in it ? it.badge : undefined}
            badgeLabel={"badgeLabel" in it ? it.badgeLabel : undefined}
            dot={"dot" in it ? it.dot : undefined}
            dotLabel={"dotLabel" in it ? it.dotLabel : undefined}
            onClick={(e) => {
              e.preventDefault()
              setCurrent(it.key)
            }}
          />
        ))}
      </TabBar>
    </div>
  )
}
