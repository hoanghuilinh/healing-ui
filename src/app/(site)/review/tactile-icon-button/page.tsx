"use client"

import PlusIcon from "@healing-icons/react/outline/plus"

import type { TactileTone } from "@/registry/healing/ui/button-variants"
import { IconButton } from "@/registry/healing/ui/icon-button"

import spec from "../../../../../scripts/review/tactile-icon-button.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/tactile-icon-button.json.
// Figma color brand, gray, green, red là tone default, neutral, success, danger; icon đổi sang plus.
const TONE: Record<string, TactileTone> = { brand: "default", gray: "neutral", green: "success", red: "danger" }
type Size = "2xs" | "xs" | "sm" | "md" | "lg" | "xl"

export default function TactileIconButtonReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <IconButton
              key={i}
              hierarchy="tactile"
              tone={TONE[v.color]}
              size={v.size as Size}
              icon={<PlusIcon />}
              accessibleLabel="Add"
              tooltip={false}
              disabled={v.state === "disabled"}
              loading={v.state === "loading"}
            />
          ))}
        </div>
      ))}
    </div>
  )
}
