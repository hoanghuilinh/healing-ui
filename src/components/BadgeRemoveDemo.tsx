"use client"

import { useRef, useState } from "react"

import { Badge } from "@/registry/healing/ui/badge"
import type { BadgeType } from "@/registry/healing/ui/badge-variants"

const LABELS = ["Design", "Research", "Marketing"] as const
const TYPES: BadgeType[] = [
  "outline-pill",
  "outline",
  "soft",
  "strong",
  "solid",
  "modern",
]

// Mẫu nút xoá: xoá xong đưa focus sang Badge kế tiếp, hết thì về nút Khôi phục.
export function BadgeRemoveDemo() {
  const [labels, setLabels] = useState<string[]>([...LABELS])
  const listRef = useRef<HTMLUListElement>(null)
  const resetRef = useRef<HTMLButtonElement>(null)

  function remove(index: number) {
    setLabels((prev) => prev.filter((_, i) => i !== index))
    requestAnimationFrame(() => {
      const buttons = listRef.current?.querySelectorAll<HTMLButtonElement>(
        '[data-slot="badge-remove"]'
      )
      const next = buttons?.[Math.min(index, buttons.length - 1)]
      ;(next ?? resetRef.current)?.focus()
    })
  }

  return (
    <div className="flex flex-col gap-xl">
      <div className="flex flex-col gap-md">
        {TYPES.map((t) => (
          <div key={t} className="flex flex-wrap items-center gap-md">
            <code className="w-28 font-mono text-sm text-tertiary">{t}</code>
            <Badge type={t} color="brand" onRemove={() => {}}>
              Label
            </Badge>
            <Badge type={t} color="success" onRemove={() => {}}>
              Label
            </Badge>
            <Badge type={t} color="gray" onRemove={() => {}}>
              Label
            </Badge>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-md">
        <ul
          ref={listRef}
          className="flex flex-wrap items-center gap-md"
          aria-label="Thẻ đã chọn"
        >
          {labels.map((label, i) => (
            <li key={label}>
              <Badge color="blue" onRemove={() => remove(i)}>
                {label}
              </Badge>
            </li>
          ))}
        </ul>
        <button
          ref={resetRef}
          type="button"
          onClick={() => setLabels([...LABELS])}
          className="cursor-pointer rounded-sm text-sm text-brand-secondary underline underline-offset-2 outline-none focus-visible:shadow-focus-ring"
        >
          Khôi phục
        </button>
      </div>
    </div>
  )
}
