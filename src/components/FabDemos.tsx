"use client"

import PencilIcon from "@healing-icons/react/outline/pencil"
import PlusIcon from "@healing-icons/react/outline/plus"

import { Fab } from "@/registry/healing/ui/fab"

const SIZES = ["sm", "md", "lg"] as const

/** Ba cỡ, hai kiểu, có và không có chữ. */
export function VariantsDemo() {
  return (
    <div className="flex w-full flex-col gap-3xl">
      {(["brand", "secondary"] as const).map((kind) => (
        <div key={kind} role="group" aria-label={`Kind ${kind}`} className="flex flex-wrap items-center gap-3xl">
          {SIZES.map((size) => (
            <Fab key={size} kind={kind} size={size} icon={<PlusIcon />} aria-label={`Thêm (${kind} ${size})`} />
          ))}
          {SIZES.map((size) => (
            <Fab key={`x-${size}`} kind={kind} size={size} icon={<PlusIcon />}>
              Label
            </Fab>
          ))}
        </div>
      ))}
    </div>
  )
}

/** Trạng thái disabled. */
export function DisabledDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3xl">
      <Fab icon={<PlusIcon />} aria-label="Thêm" disabled />
      <Fab kind="secondary" icon={<PencilIcon />} disabled>
        Soạn
      </Fab>
    </div>
  )
}

/** Đặt nổi ở góc dưới phải một khung (trang thật dùng fixed). */
export function PlacementDemo() {
  return (
    <div className="relative h-60 w-full max-w-(--width-sm) overflow-hidden rounded-xl bg-secondary inset-ring inset-ring-(--color-border-secondary)">
      <p className="p-2xl text-sm text-tertiary">Danh sách thư</p>
      <Fab className="absolute end-2xl bottom-2xl" icon={<PencilIcon />}>
        Soạn thư
      </Fab>
    </div>
  )
}
