"use client"

import PlusIcon from "@healing-icons/react/outline/plus"

import { Button } from "@/registry/healing/ui/button"
import type { TactileTone } from "@/registry/healing/ui/button-variants"

import spec from "../../../../../scripts/review/tactile-button.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/tactile-button.json.
// Figma color brand, gray, green, red là tone default, neutral, success, danger; icon hai bên đổi sang plus.
const TONE: Record<string, TactileTone> = { brand: "default", gray: "neutral", green: "success", red: "danger" }
type Size = "2xs" | "xs" | "sm" | "md" | "lg" | "xl"

export default function TactileButtonReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <Button
              key={i}
              hierarchy="tactile"
              tone={TONE[v.color]}
              size={v.size as Size}
              iconLeading={<PlusIcon />}
              iconTrailing={<PlusIcon />}
              disabled={v.state === "disabled"}
              loading={v.state === "loading"}
            >
              Button
            </Button>
          ))}
        </div>
      ))}
    </div>
  )
}
