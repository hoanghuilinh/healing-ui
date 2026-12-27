"use client"

import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"
import ArrowUpIcon from "@healing-icons/react/outline/arrow-up"
import GlobeIcon from "@healing-icons/react/outline/globe"
import UserIcon from "@healing-icons/react/outline/user"

import { Badge } from "@/registry/healing/ui/badge"
import type {
  BadgeColor,
  BadgeSize,
  BadgeType,
} from "@/registry/healing/ui/badge-variants"

import spec from "../../../../../scripts/review/badge.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/badge.json.
type Variant = { size: string; type: string; color: string; icon: string }

const avatar = (
  <span className="flex items-center justify-center bg-tertiary text-fg-quaternary [&_svg]:size-3">
    <UserIcon />
  </span>
)
const noop = () => {}

function Item({ v }: { v: Variant }) {
  const p = {
    size: v.size as BadgeSize,
    type: v.type as BadgeType,
    color: v.color as BadgeColor,
  }
  switch (v.icon) {
    case "dot":
      return (
        <Badge {...p} dot>
          Label
        </Badge>
      )
    case "icon-leading":
      return (
        <Badge {...p} iconLeading={<ArrowUpIcon />}>
          Label
        </Badge>
      )
    case "icon-trailing":
      return (
        <Badge {...p} iconTrailing={<ArrowRightIcon />}>
          Label
        </Badge>
      )
    case "country":
      return (
        <Badge {...p} flag={<GlobeIcon />}>
          Label
        </Badge>
      )
    case "avatar":
      return (
        <Badge {...p} avatar={avatar}>
          Label
        </Badge>
      )
    case "x-close":
      return (
        <Badge {...p} onRemove={noop}>
          Label
        </Badge>
      )
    case "only":
      return <Badge {...p} iconLeading={<ArrowUpIcon />} accessibleLabel="Up" />
    default:
      return <Badge {...p}>Label</Badge>
  }
}

export default function BadgeReview() {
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
            <Item key={i} v={v} />
          ))}
        </div>
      ))}
    </div>
  )
}
