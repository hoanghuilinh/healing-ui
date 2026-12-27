import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"

// Thẻ biểu đồ trang trí của Hero color-card (Figma Card "Users over time" có Line chart, và Card tròn có Activity gauge).
// Chỉ là hình minh hoạ nên vẽ tĩnh bằng HTML và SVG, không cần thư viện biểu đồ. Số liệu là mẫu, đọc gần đúng
// từ Figma. Thẻ tròn Figma dùng nền alpha-white-90 cố định; code dùng bg-primary 90% để chữ đọc được ở dark mode.
// Cả thẻ aria-hidden.

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
]
const TICKS = ["4,000", "3,000", "2,000", "1,000", "0"]
const SERIES = [
  {
    color: "var(--color-utility-brand-600)",
    data: [
      2900, 2750, 3300, 3450, 3450, 3100, 3450, 2900, 2650, 2800, 2950, 3250,
    ],
  },
  {
    color: "var(--color-utility-teal-600)",
    data: [
      2350, 2100, 2200, 2100, 1800, 1750, 2000, 2050, 2350, 2500, 3800, 3700,
    ],
  },
  {
    color: "var(--color-utility-orange-600)",
    data: [
      1200, 1350, 1300, 1500, 1450, 1600, 1550, 1700, 1650, 1800, 1750, 1900,
    ],
  },
]

/** Thẻ "Users over time": nền bg-primary bo 12, đệm 20 (desktop 32), biểu đồ đường ba chuỗi 12 tháng. */
export function ChartCard({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      data-slot="chart-card"
      className={cn(
        "flex flex-col rounded-xl bg-primary p-3xl shadow-lg ring-1 ring-(--color-border-secondary-alt) select-none desktop:p-5xl",
        className
      )}
    >
      <p className="text-sm font-semibold text-primary desktop:text-lg">
        Users over time
      </p>
      {/* Biểu đồ có trục đọc từ trái sang phải ở mọi trang: nhãn tháng phải đứng đúng dưới đường vẽ. */}
      <div dir="ltr" className="flex min-h-0 flex-1 flex-col gap-md pt-md">
        <div className="flex min-h-0 flex-1 gap-md">
          <div className="flex w-[34px] flex-col justify-between text-end text-xs text-quaternary">
            {TICKS.map((t) => (
              <span key={t} className="-my-md">
                {t}
              </span>
            ))}
          </div>
          <div className="relative flex-1">
            <div className="absolute inset-0 flex flex-col justify-between forced-colors:opacity-25">
              {TICKS.map((t) => (
                <span key={t} className="border-t border-secondary" />
              ))}
            </div>
            <svg
              viewBox="0 0 110 100"
              preserveAspectRatio="none"
              className="absolute inset-0 size-full overflow-visible"
            >
              {SERIES.map((s) => (
                <polyline
                  key={s.color}
                  fill="none"
                  stroke={s.color}
                  strokeWidth="2"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                  points={s.data
                    .map((v, i) => `${5 + i * 9.09},${100 - v / 40}`)
                    .join(" ")}
                />
              ))}
            </svg>
          </div>
        </div>
        <div className="flex justify-around ps-[42px] text-xs text-quaternary">
          {MONTHS.map((m, i) => (
            <span
              key={m}
              className={cn(i % 2 === 1 && "hidden desktop:inline")}
            >
              {m}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

const RINGS = [
  { r: 112, value: 86, color: "var(--color-utility-brand-600)" },
  { r: 94, value: 76, color: "var(--color-utility-teal-600)" },
  { r: 76, value: 66, color: "var(--color-utility-orange-600)" },
]

/** Thẻ tròn nền trắng mờ 90%, đệm 16, đồng hồ hoạt động ba vòng (Active users 1,000). */
export function GaugeCard({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      data-slot="gauge-card"
      className={cn(
        "rounded-full bg-(--color-bg-primary)/90 p-2xl shadow-xl forced-edge backdrop-blur-md select-none forced-colors:bg-[Canvas]",
        className
      )}
    >
      <div className="relative size-full">
        <svg viewBox="0 0 240 240" className="size-full -rotate-90">
          {RINGS.map((ring) => (
            <React.Fragment key={ring.r}>
              <circle
                cx="120"
                cy="120"
                r={ring.r}
                fill="none"
                stroke="var(--color-bg-tertiary)"
                strokeWidth="14"
              />
              <circle
                cx="120"
                cy="120"
                r={ring.r}
                fill="none"
                stroke={ring.color}
                strokeWidth="14"
                strokeLinecap="round"
                pathLength={100}
                strokeDasharray={`${ring.value} 100`}
              />
            </React.Fragment>
          ))}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xs font-medium text-tertiary desktop:text-sm">
            Active users
          </span>
          <span className="text-xl font-semibold text-primary desktop:text-display-xs">
            1,000
          </span>
        </div>
      </div>
    </div>
  )
}
