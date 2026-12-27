"use client"

import * as React from "react"

import { Avatar, AvatarImage } from "@/registry/healing/ui/avatar"
import { Chip, DropdownChip, SuggestionChip, type ChipSize, type ChipType } from "@/registry/healing/ui/chip"
import { cn } from "@/registry/healing/lib/utils"

import spec from "../../../../../scripts/review/chip.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/chip.json.
// Icon "placeholder" (ô cờ) của Figma vẽ bằng CSS; hover, focus, active ép bằng class để chụp.
type V = { kind: string; type?: string; size: string; selected?: boolean; state: string; avatar?: boolean }
const AVATAR_SIZE = { "3xs": "2xs", xs: "xs", sm: "xs", md: "sm" } as const
const noop = () => {}

function Placeholder() {
  // Mỗi icon một pattern riêng: currentColor của pattern lấy theo nơi khai báo.
  const id = React.useId()
  return (
    <svg aria-hidden viewBox="0 0 24 24">
      <defs>
        <pattern id={id} width="3" height="3" patternUnits="userSpaceOnUse">
          <rect width="1.5" height="1.5" fill="currentColor" />
          <rect x="1.5" y="1.5" width="1.5" height="1.5" fill="currentColor" />
        </pattern>
      </defs>
      <rect x="3" y="3" width="18" height="18" fill={`url(#${id})`} />
    </svg>
  )
}

function forced(v: V): string | undefined {
  const sel = v.selected
  if (v.kind === "dropdown") {
    if (v.state === "hover") return sel ? "!bg-brand-secondary" : "!bg-primary-hover"
    return undefined
  }
  if (v.state === "hover") {
    if (v.type === "solid") return sel ? "!bg-brand-solid-hover" : "!bg-secondary-hover"
    return sel ? "!bg-brand-secondary" : "!bg-secondary-hover"
  }
  if (v.state === "active") return sel ? "!bg-brand-secondary" : "!bg-tertiary"
  if (v.state === "focused")
    return v.type === "solid" && sel ? "!shadow-focus-ring-shadow-xs-skeuomorphic" : "!shadow-focus-ring-shadow-xs"
  return undefined
}

function Item({ v }: { v: V }) {
  const size = v.size as ChipSize
  if (v.kind === "suggestion")
    return (
      <SuggestionChip size={size} type={v.type as "gray" | "white"} icon={<Placeholder />}>
        Label
      </SuggestionChip>
    )
  if (v.kind === "dropdown")
    return (
      <DropdownChip
        size={size}
        label="Label"
        value={v.selected ? "Value" : undefined}
        icon={<Placeholder />}
        onClear={noop}
        disabled={v.state === "disabled"}
        wrapperClassName={cn(forced(v), v.state === "focused" && "!shadow-focus-ring-shadow-xs")}
        {...(v.state === "open" ? { "data-popup-open": "" } : {})}
      />
    )
  return (
    <Chip
      size={size}
      type={v.type as ChipType}
      pressed={v.selected}
      disabled={v.state === "disabled"}
      icon={v.avatar ? undefined : <Placeholder />}
      avatar={
        v.avatar ? (
          <Avatar size={AVATAR_SIZE[size]}>
            <AvatarImage src="/examples/avatar-1.svg" alt="" />
          </Avatar>
        ) : undefined
      }
      className={forced(v)}
    >
      Label
    </Chip>
  )
}

export default function ChipReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div
          key={r.id}
          id={r.id}
          data-review-row
          className={cn("inline-flex w-fit items-center gap-md p-xl", r.id.startsWith("chip-overlay") ? "bg-inverse-solid" : "bg-primary")}
        >
          {(r.variants as V[]).map((v, i) => (
            <Item key={i} v={v} />
          ))}
        </div>
      ))}
    </div>
  )
}
