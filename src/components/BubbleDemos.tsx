"use client"

import * as React from "react"
import FaceLaughingIcon from "@healing-icons/react/outline/face-laughing"
import FaceSadIcon from "@healing-icons/react/outline/face-sad"
import FireIcon from "@healing-icons/react/outline/fire"
import HeartIcon from "@healing-icons/react/outline/heart"
import PartyIcon from "@healing-icons/react/outline/party"
import ThumbsUpIcon from "@healing-icons/react/outline/thumbs-up"

import { BubbleReaction, BubbleReactionPicker, BubbleReactionPickerItem } from "@/registry/healing/ui/bubble"

/** Nút cảm xúc có trạng thái thật để thử bấm: thả thì tăng số, bỏ thì giảm. */
export function ToggleReaction({
  accessibleLabel,
  count: initialCount,
  defaultSelected = false,
  children,
}: {
  accessibleLabel: string
  count: number
  defaultSelected?: boolean
  children: React.ReactNode
}) {
  const [selected, setSelected] = React.useState(defaultSelected)
  const count = initialCount + (selected === defaultSelected ? 0 : selected ? 1 : -1)
  return (
    <BubbleReaction accessibleLabel={accessibleLabel} count={count} selected={selected} onClick={() => setSelected((s) => !s)}>
      {children}
    </BubbleReaction>
  )
}

const PICKER = [
  { id: "like", label: "Thích", icon: <ThumbsUpIcon /> },
  { id: "love", label: "Yêu thích", icon: <HeartIcon /> },
  { id: "haha", label: "Haha", icon: <FaceLaughingIcon /> },
  { id: "sad", label: "Buồn", icon: <FaceSadIcon /> },
  { id: "fire", label: "Tuyệt", icon: <FireIcon /> },
  { id: "party", label: "Chúc mừng", icon: <PartyIcon /> },
]

/** Thanh chọn cảm xúc: bấm để thả hoặc bỏ (một cảm xúc mỗi người, như Messenger). */
export function ReactionPickerDemo() {
  const [picked, setPicked] = React.useState<string | null>("love")
  const [added, setAdded] = React.useState(0)
  return (
    <div className="flex flex-col items-start gap-md">
      <BubbleReactionPicker onAddReaction={() => setAdded((n) => n + 1)}>
        {PICKER.map((p) => (
          <BubbleReactionPickerItem
            key={p.id}
            accessibleLabel={p.label}
            selected={picked === p.id}
            onClick={() => setPicked((cur) => (cur === p.id ? null : p.id))}
          >
            {p.icon}
          </BubbleReactionPickerItem>
        ))}
      </BubbleReactionPicker>
      <p className="text-sm text-tertiary" aria-live="polite">
        {picked ? `Đã thả: ${PICKER.find((p) => p.id === picked)?.label}` : "Chưa thả cảm xúc"}
        {added ? ` · bấm + ${added} lần` : ""}
      </p>
    </div>
  )
}
