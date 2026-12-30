import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"

// Thẻ biểu đồ mẫu "Users over time" và vòng Activity gauge (Figma Line chart và Activity gauge trong Features section
// icons-and-mockup-05). Dựng bằng SVG tĩnh để không cần thư viện biểu đồ; màu đường lấy token chart-1, chart-2, chart-3,
// nền vòng utility-neutral-100. Chỉ là hình minh hoạ nên ẩn khỏi trình đọc màn hình (aria-hidden ở khung ngoài).

const TICKS = ["4,000", "3,000", "2,000", "1,000", "0"]
const GRID_Y = [10.5, 69.5, 127.5, 185.5, 244.5]

// Toạ độ trong vùng vẽ 376 x 254 (Figma): mỗi đường lệch x 16, y theo vị trí vector.
const SERIES = [
  {
    className: "stroke-(--color-chart-1)",
    y: 40,
    points: [35.1, 42.9, 9.8, 1.2, 0.9, 21.1, 0, 34.3, 49.5, 38.2, 31.3, 14.7],
  },
  {
    className: "stroke-(--color-chart-2)",
    y: 19,
    points: [
      88.2, 101.9, 96.6, 101.7, 118.9, 124, 109, 107.3, 88, 80.3, 0, 6.5,
    ],
  },
  {
    className: "stroke-(--color-chart-3)",
    y: 133,
    points: [40.9, 32.1, 36.2, 23.4, 28, 16.9, 20.4, 11.7, 14, 5.8, 8.8, 0],
  },
]

function toPath(y: number, points: number[]) {
  return points
    .map(
      (p, i) =>
        `${i === 0 ? "M" : "L"}${(16 + i * 31.333).toFixed(1)} ${(y + p).toFixed(1)}`
    )
    .join(" ")
}

/** Trục và ba đường. Có trục đọc từ trái sang phải ở mọi trang: nhãn tháng phải đứng đúng dưới đường vẽ. */
export function LineChartPlot({ className }: { className?: string }) {
  return (
    <div dir="ltr" className={cn("flex", className)}>
      <div className="flex min-w-[40px] shrink-0 flex-col pe-md pb-[22px]">
        <div className="flex flex-1 flex-col justify-between text-end text-xs text-quaternary">
          {TICKS.map((tick) => (
            <span key={tick}>{tick}</span>
          ))}
        </div>
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <svg
          viewBox="0 0 376 254"
          preserveAspectRatio="none"
          className="min-h-0 w-full flex-1"
          fill="none"
        >
          {GRID_Y.map((y) => (
            <path
              key={y}
              d={`M0 ${y} H376`}
              className="stroke-(--color-border-secondary)"
              vectorEffect="non-scaling-stroke"
            />
          ))}
          {SERIES.map((s) => (
            <path
              key={s.className}
              d={toPath(s.y, s.points)}
              className={s.className}
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
        <div className="flex h-[22px] items-end justify-between text-xs text-quaternary">
          <span>Jan</span>
          <span>Dec</span>
        </div>
      </div>
    </div>
  )
}

export function LineChartCard({
  title = "Users over time",
  className,
}: {
  title?: string
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2xl rounded-xl bg-primary p-3xl shadow-2xl ring-1 ring-(--color-border-secondary) ring-inset desktop:p-5xl print:break-inside-avoid",
        className
      )}
    >
      <p className="text-sm font-semibold text-primary desktop:text-lg">
        {title}
      </p>
      <LineChartPlot className="h-[196px] desktop:h-[276px]" />
    </div>
  )
}

// Ba vòng theo Figma Activity gauge, quy về khung 200: bán kính tâm nét và độ dày nét. sm vẽ ở khung 160 (nét 8), md ở khung 200 (nét 12).
const RINGS = {
  sm: { width: 10, radii: [95, 80, 65] },
  md: { width: 12, radii: [94, 77, 61] },
}
// Phần trăm và màu của cung chỉ số, từ vòng ngoài vào.
const ARCS = [
  { value: 86.6, className: "stroke-(--color-chart-1)" },
  { value: 77.5, className: "stroke-(--color-chart-2)" },
  { value: 66.1, className: "stroke-(--color-chart-3)" },
]

function Rings({
  size,
  className,
}: {
  size: keyof typeof RINGS
  className?: string
}) {
  const { width, radii } = RINGS[size]
  return (
    <g className={className} strokeWidth={width}>
      {ARCS.map((arc, i) => (
        <React.Fragment key={arc.value}>
          <circle
            cx="100"
            cy="100"
            r={radii[i]}
            className="stroke-(--color-utility-neutral-100)"
          />
          <circle
            cx="100"
            cy="100"
            r={radii[i]}
            pathLength="100"
            strokeDasharray={`${arc.value} 100`}
            strokeLinecap="round"
            className={arc.className}
          />
        </React.Fragment>
      ))}
    </g>
  )
}

/** size sm: khung 160. md (mặc định): khung 200 từ 1024, dưới đó vẽ như sm. */
export function ActivityGauge({
  label = "Active users",
  value = "1,000",
  size = "md",
  className,
}: {
  label?: string
  value?: string
  size?: keyof typeof RINGS
  className?: string
}) {
  const md = size === "md"
  return (
    <div className={cn("relative aspect-square", className)}>
      <svg viewBox="0 0 200 200" className="size-full -rotate-90" fill="none">
        <Rings size="sm" className={cn(md && "desktop:hidden")} />
        {md ? <Rings size="md" className="hidden desktop:inline" /> : null}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-xs font-medium text-tertiary">{label}</span>
        <span
          className={cn(
            "text-xl font-semibold text-primary",
            md && "desktop:text-display-xs"
          )}
        >
          {value}
        </span>
      </div>
    </div>
  )
}
