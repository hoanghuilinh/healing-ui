"use client"

import * as React from "react"

import { BubbleReaction } from "@/registry/healing/ui/bubble"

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
