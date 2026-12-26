import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"

// Phần chung của hai bản đồ Việt Nam (Figma 17076:2905 region=vietnam, docs/mapping/chart.md): khung và hai quần đảo.
// Quần đảo Hoàng Sa và Trường Sa luôn hiện, không có prop để tắt.

const VIETNAM_WIDTH = 360
const VIETNAM_HEIGHT = 480
/** Khung giữ tỉ lệ 360 × 480. Hình là SVG co theo khung, chữ là HTML nên cỡ không đổi. */
const VIETNAM_FRAME = "@container aspect-[360/480] w-full text-xs leading-4"

/** Vị trí tuyệt đối trong khung, theo phần trăm. */
const vietnamPlace = ({ x, y }: { x: number; y: number }) => ({
  left: `${Number(((x / VIETNAM_WIDTH) * 100).toFixed(2))}%`,
  top: `${Number(((y / VIETNAM_HEIGHT) * 100).toFixed(2))}%`,
})

/** Tâm hai quần đảo trong khung 360 × 480, và chỗ đặt tên. */
const VIETNAM_ARCHIPELAGOS = {
  hoangSa: { x: 248.8, y: 228.4, label: "bottom-full mb-md" },
  truongSa: { x: 297.4, y: 390.9, label: "top-full mt-md" },
} as const

type VietnamArchipelago = keyof typeof VIETNAM_ARCHIPELAGOS

/** Bốn đảo tượng trưng quanh tâm quần đảo: x, y, bán kính ngang. */
const ISLETS = [
  [-3, -3, 3],
  [4, 2, 2],
  [-7, 3, 2],
  [1, -7, 2],
] as const

/** Các đảo của một quần đảo, vẽ trong SVG 360 × 480. */
function VietnamIslets({
  name,
  ...props
}: Omit<React.ComponentProps<"g">, "name" | "children"> & {
  name: VietnamArchipelago
}) {
  const { x, y } = VIETNAM_ARCHIPELAGOS[name]
  return (
    <g {...props}>
      {ISLETS.map(([dx, dy, r]) => (
        <ellipse
          key={dx}
          cx={x + dx}
          cy={y + dy}
          rx={r}
          ry={r === 3 ? 2.5 : r}
        />
      ))}
    </g>
  )
}

/** Tên hai quần đảo, đặt đè lên hình trong khung VIETNAM_FRAME. */
function VietnamIslandNames({
  labels,
}: {
  labels: Record<VietnamArchipelago, React.ReactNode>
}) {
  return (["hoangSa", "truongSa"] as const).map((name) => (
    <span
      key={name}
      className="pointer-events-none absolute size-0 text-tertiary"
      style={vietnamPlace(VIETNAM_ARCHIPELAGOS[name])}
    >
      <span
        dir="auto"
        className={cn(
          "absolute left-1/2 w-max -translate-x-1/2 text-center text-balance @max-[330px]:max-w-16",
          VIETNAM_ARCHIPELAGOS[name].label
        )}
      >
        {labels[name]}
      </span>
    </span>
  ))
}

export {
  VIETNAM_ARCHIPELAGOS,
  VIETNAM_FRAME,
  VIETNAM_HEIGHT,
  VIETNAM_WIDTH,
  VietnamIslandNames,
  VietnamIslets,
  vietnamPlace,
}
export type { VietnamArchipelago }
