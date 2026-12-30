import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"

// Nền họa tiết của Hero header section (Figma Background pattern 4932:397713), vẽ bằng CSS theo số đo Figma:
// grid-md: lưới 1px ô 96 · grid-sm: lưới 1px ô 80 · grid-dot: chấm 3 cách 23 · grid-check: lưới 96 kèm ô tô nền rải rác
// · tech-grid: chấm 6 cách 12, ba độ đậm xen kẽ. Mặt nạ elip mờ dần từ giữa mép trên xuống hết chiều cao (Figma
// _Background mask). Đặt trong section có relative isolate overflow-hidden. Chỉ là trang trí nên aria-hidden.

export type HeroPattern =
  "grid-md" | "grid-sm" | "grid-dot" | "grid-check" | "tech-grid"

const LINE = "var(--color-border-secondary)"
const GRID_LINES = `linear-gradient(to right, ${LINE} 1px, transparent 1px), linear-gradient(to bottom, ${LINE} 1px, transparent 1px)`

/** Lưới vuông có một vạch dọc đi qua giữa section như Figma. */
const grid = (cell: number): React.CSSProperties => ({
  backgroundImage: GRID_LINES,
  backgroundSize: `${cell}px ${cell}px`,
  backgroundPosition: `calc(50% + ${cell / 2}px) 0`,
})

/** Ô tô nền của grid-check: [cột tính từ giữa, hàng], chỉ giữ các ô còn thấy trong mặt nạ. */
const CHECKS: [column: number, row: number][] = [
  [-5, 1],
  [4, 1],
  [-3, 2],
  [1, 2],
  [4, 3],
  [-2, 4],
  [-5, 5],
  [1, 5],
  [-2, 7],
  [4, 7],
  [1, 8],
  [0, 10],
  [-2, 12],
]
const CHECK_FILL = "var(--color-utility-neutral-100)"

/** Vị trí chấm đậm hơn trong mỗi mảng 5 x 5 chấm của tech-grid; các chấm còn lại dùng bậc nhạt nhất. */
const TECH_DOTS = {
  "var(--color-utility-neutral-200)": [
    [0, 0],
    [3, 0],
    [1, 1],
    [4, 2],
    [2, 2],
    [0, 3],
    [3, 4],
    [1, 4],
  ],
  "var(--color-utility-neutral-100)": [
    [1, 0],
    [4, 0],
    [2, 1],
    [0, 2],
    [3, 2],
    [2, 3],
    [4, 4],
    [0, 4],
  ],
}
const dot = (color: string, x = 0, y = 0) =>
  `radial-gradient(circle at ${x * 12 + 6}px ${y * 12 + 6}px, ${color} 2.75px, transparent 3.25px)`
const TECH_LAYERS = Object.entries(TECH_DOTS).flatMap(([color, cells]) =>
  cells.map(([x, y]) => dot(color, x, y))
)

const STYLES: Record<HeroPattern, React.CSSProperties> = {
  "grid-md": grid(96),
  "grid-sm": grid(80),
  "grid-dot": {
    backgroundImage:
      "radial-gradient(var(--color-utility-neutral-300) 1.25px, transparent 1.75px)",
    backgroundSize: "23px 23px",
    backgroundPosition: "center top",
  },
  "grid-check": {
    backgroundImage: [
      GRID_LINES,
      ...CHECKS.map(() => `linear-gradient(${CHECK_FILL}, ${CHECK_FILL})`),
    ].join(", "),
    backgroundSize: "96px 96px",
    backgroundPosition: [
      "calc(50% + 48px) 0",
      "calc(50% + 48px) 0",
      ...CHECKS.map(
        ([col, row]) => `calc(50% + ${col * 96 + 48}px) ${row * 96}px`
      ),
    ].join(", "),
    backgroundRepeat: [
      "repeat",
      "repeat",
      ...CHECKS.map(() => "no-repeat"),
    ].join(", "),
  },
  "tech-grid": {
    backgroundImage: [
      ...TECH_LAYERS,
      dot("var(--color-utility-neutral-50)"),
    ].join(", "),
    backgroundSize: [...TECH_LAYERS.map(() => "60px 60px"), "12px 12px"].join(
      ", "
    ),
    backgroundPosition: "calc(50% + 30px) 0",
  },
}

/** Nền họa tiết, mờ dần từ trên xuống theo hình elip (Figma _Background mask). */
export function BackgroundPattern({
  pattern,
  className,
}: {
  pattern: HeroPattern
  className?: string
}) {
  return (
    <div
      aria-hidden
      data-slot="hero-pattern"
      style={STYLES[pattern]}
      className={cn(
        "pointer-events-none absolute inset-x-0 top-0 -z-10 h-[960px] [mask-image:radial-gradient(ellipse_52%_100%_at_50%_0%,black,transparent_95%)] desktop:h-[1440px] rtl:-scale-x-100 print:max-h-full",
        className
      )}
    />
  )
}
