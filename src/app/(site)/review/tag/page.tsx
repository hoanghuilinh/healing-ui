"use client"

import GlobeIcon from "@healing-icons/react/outline/globe"
import TagIcon from "@healing-icons/react/outline/tag"

import { Avatar, AvatarImage } from "@/registry/healing/ui/avatar"
import { Dot } from "@/registry/healing/ui/dot"
import { Tag, type TagSize } from "@/registry/healing/ui/tag"
import { cn } from "@/registry/healing/lib/utils"

import spec from "../../../../../scripts/review/tag.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/tag.json.
type Variant = { size: string; icon: string; action: string; state: string; invalid?: boolean }
const noop = () => {}

// Ép trạng thái để chụp: hover đổi nền thẻ như khi trỏ nút X, focused vẽ vòng focus như khi nút X nhận focus.
const STATE: Record<string, string> = {
  hover: "bg-primary-hover",
  focused: "shadow-focus-ring-shadow-xs",
}

function Item({ v }: { v: Variant }) {
  const lead =
    v.icon === "dot"
      ? { dot: <Dot color="success" /> }
      : v.icon === "avatar"
        ? {
            avatar: (
              <Avatar size="2xs">
                <AvatarImage src="/examples/avatar-1.svg" alt="" />
              </Avatar>
            ),
          }
        : v.icon === "country"
          ? {
              avatar: (
                <span className="flex size-4 items-center justify-center rounded-full bg-tertiary text-fg-quaternary [&_svg]:size-3">
                  <GlobeIcon />
                </span>
              ),
            }
          : v.icon === "icon"
            ? { icon: <TagIcon /> }
            : {}
  return (
    <Tag
      size={v.size as TagSize}
      {...lead}
      onRemove={v.action === "x-close" ? noop : undefined}
      count={v.action === "count" ? 5 : undefined}
      invalid={v.invalid}
      disabled={v.state === "disabled"}
      className={cn(STATE[v.state])}
    >
      Label
    </Tag>
  )
}

export default function TagReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div
          key={r.id}
          id={r.id}
          data-review-row
          className="inline-flex w-fit items-center gap-md bg-primary p-xl"
        >
          {r.variants.map((v, i) => (
            <Item key={i} v={v as Variant} />
          ))}
        </div>
      ))}
    </div>
  )
}
