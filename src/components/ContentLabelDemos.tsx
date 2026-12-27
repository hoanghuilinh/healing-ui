"use client"

import * as React from "react"
import BellIcon from "@healing-icons/react/outline/bell"
import GlobeIcon from "@healing-icons/react/outline/globe"
import LayersIcon from "@healing-icons/react/outline/layers"
import LockIcon from "@healing-icons/react/outline/lock"

import { Badge } from "@/registry/healing/ui/badge"
import { ContentLabel } from "@/registry/healing/ui/content-label"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import { Switch } from "@/registry/healing/ui/switch"

const SETTINGS = [
  { id: "notify", icon: <BellIcon />, title: "Thông báo", description: "Nhận email khi có bình luận mới." },
  { id: "public", icon: <GlobeIcon />, title: "Trang công khai", description: "Ai có link đều xem được." },
  { id: "2fa", icon: <LockIcon />, title: "Xác thực hai bước", description: "Hỏi mã khi đăng nhập thiết bị mới." },
] as const

/** Danh sách cài đặt: trailing là Switch có tên trùng tiêu đề. */
export function SettingsDemo() {
  const [on, setOn] = React.useState<Record<string, boolean>>({ notify: true })
  return (
    <div className="flex w-full max-w-90 flex-col gap-3xl">
      {SETTINGS.map((s) => (
        <ContentLabel
          key={s.id}
          leading={
            <FeaturedIcon type="soft" color="gray">
              {s.icon}
            </FeaturedIcon>
          }
          title={s.title}
          badge={s.id === "2fa" ? <Badge size="sm" color="gray">Khuyên dùng</Badge> : undefined}
          description={s.description}
          trailing={<Switch aria-label={s.title} checked={!!on[s.id]} onCheckedChange={(v) => setOn((o) => ({ ...o, [s.id]: v }))} />}
        />
      ))}
    </div>
  )
}

/** Thẻ có nút gỡ: gỡ xong thì mất khỏi danh sách. */
export function RemovableDemo() {
  const [items, setItems] = React.useState(["Google Drive", "Dropbox"])
  return (
    <div className="flex w-full max-w-90 flex-col gap-xl">
      {items.map((name) => (
        <ContentLabel
          key={name}
          container="card"
          leading={
            <FeaturedIcon type="soft" color="gray">
              <GlobeIcon />
            </FeaturedIcon>
          }
          title={name}
          subtext="Đã kết nối"
          description="Đồng bộ tệp mỗi 15 phút."
          onRemove={() => setItems((list) => list.filter((n) => n !== name))}
        />
      ))}
      {items.length === 0 && <p className="text-sm text-tertiary">Chưa kết nối dịch vụ nào.</p>}
    </div>
  )
}

/** Size sm, md × container none, card (nút gỡ ở card). */
export function VariantsDemo() {
  return (
    <div className="flex w-full flex-col gap-3xl">
      {(["sm", "md"] as const).map((size) => {
        const leading = (
          <FeaturedIcon type="soft" color="gray" size={size === "sm" ? "md" : "lg"}>
            <LayersIcon />
          </FeaturedIcon>
        )
        return (
          <div key={size} className="flex flex-col items-start gap-xl desktop:flex-row">
            <ContentLabel size={size} leading={leading} title="Content title" description="Supporting text" className="w-full max-w-80" />
            <ContentLabel
              size={size}
              container="card"
              leading={leading}
              title="Content title"
              subtext="Subtext"
              badge={<Badge size="sm" color="gray">Label</Badge>}
              description="Supporting text"
              onRemove={() => {}}
              className="w-full max-w-90"
            />
          </div>
        )
      })}
    </div>
  )
}
