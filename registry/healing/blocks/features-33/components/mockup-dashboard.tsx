import * as React from "react"

import ArrowUpRightIcon from "@healing-icons/react/outline/arrow-up-right"
import AsteriskIcon from "@healing-icons/react/outline/asterisk"
import BarsFilterIcon from "@healing-icons/react/outline/bars-filter"
import ChevronDownIcon from "@healing-icons/react/outline/chevron-down"
import CircleDollarIcon from "@healing-icons/react/outline/circle-dollar"
import CopyIcon from "@healing-icons/react/outline/copy"
import EyeIcon from "@healing-icons/react/outline/eye"
import MenuLeftIcon from "@healing-icons/react/outline/menu-left"
import ShareUpRightIcon from "@healing-icons/react/outline/share-up-right"

import { cn } from "@/registry/healing/lib/utils"

// Màn hình mẫu đặt trong khung iPhone (Figma để ảnh 375 x 812 "REPLACE FILL": một dashboard doanh thu). Vẽ bằng SVG đúng cỡ ảnh gốc nên
// khung rộng bao nhiêu thì hình co theo bấy nhiêu, theo theme sáng, tối và không cần file ảnh. Thay bằng <img> ảnh chụp app thật khi
// dùng. Chỉ là hình minh hoạ (khung đã aria-hidden).

const STATS = [
  { icon: CircleDollarIcon, label: "All revenue", value: "$8,746.22" },
  { icon: EyeIcon, label: "Page views", value: "12,440" },
]
const PERIODS = [
  { label: "12m", x: 42 },
  { label: "30d", x: 95.5 },
  { label: "7d", x: 144 },
  { label: "24h", x: 192 },
]
const MONTHS = ["Jan", "Mar", "May", "Jul", "Sep", "Nov", "Dec"]
/** Đường doanh thu và đường kỳ trước trong khung 343 x 203. */
const LINE =
  "M0 117L14.3 117.5 28.6 112.5 42.9 108.5 57.2 99.5 71.5 91 85.8 100.5 100 100 114.3 98 128.6 93 142.9 90 157.2 87 171.5 82.5 185.8 70.5 200.1 77 214.4 54.5 228.7 60 243 64 257.3 60.5 271.5 52.5 285.8 52 300.1 33.5 314.4 32 328.7 24.5 343 29"
const LAST =
  "M0 144.5L14.3 159.5 28.6 154.5 42.9 149.5 57.2 129.5 71.5 136.5 85.8 126 100 122.5 114.3 120 128.6 126.5 142.9 112 157.2 114 171.5 104.5 185.8 111 200.1 108 214.4 109.5 228.7 96 243 102.5 257.3 88.5 271.5 86.5 285.8 83.5 300.1 76.5 314.4 69.5 328.7 66 343 72"

/** Khung bo góc, viền 1 px nằm trong cỡ đã cho. */
function Box({
  x,
  y,
  width,
  height,
  radius = 8,
  className,
}: {
  x: number
  y: number
  width: number
  height: number
  radius?: number
  className?: string
}) {
  return (
    <rect
      x={x + 0.5}
      y={y + 0.5}
      width={width - 1}
      height={height - 1}
      rx={radius - 0.5}
      className={cn(
        "fill-(--color-bg-primary) stroke-(--color-border-primary)",
        className
      )}
    />
  )
}

/** Một dòng chữ, y là giữa dòng. */
function Label({ className, ...props }: React.ComponentProps<"text">) {
  return (
    <text
      dy="0.36em"
      className={cn(
        "fill-(--color-text-secondary) text-[14px] font-semibold",
        className
      )}
      {...props}
    />
  )
}

function Change({ x, y }: { x: number; y: number }) {
  return (
    <>
      <Box x={x} y={y} width={64} height={24} radius={6} />
      <ArrowUpRightIcon
        x={x + 6}
        y={y + 6}
        size={12}
        strokeWidth={2.2}
        className="text-fg-success-secondary"
      />
      <Label x={x + 22.5} y={y + 12} className="font-medium">
        2.4%
      </Label>
    </>
  )
}

export function MockupDashboard() {
  const fade = React.useId()

  return (
    <svg viewBox="0 0 375 812" fill="none" className="block w-full bg-primary">
      <defs>
        <linearGradient id={fade} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="var(--color-chart-1)" stopOpacity="0.06" />
          <stop offset="1" stopColor="var(--color-chart-1)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect
        x="16"
        y="16"
        width="24"
        height="24"
        rx="6"
        className="fill-(--color-bg-brand-solid)"
      />
      <AsteriskIcon x="20" y="20" size={16} className="text-(--color-white)" />
      <Label x="46.5" y="28" className="fill-(--color-text-primary)">
        Healing UI
      </Label>
      <MenuLeftIcon x="333" y="16" size={24} className="text-fg-secondary" />
      <path d="M0 55.5H375" className="stroke-(--color-border-secondary)" />

      <Label x="16" y="103" className="fill-(--color-text-primary) text-[20px]">
        My dashboard
      </Label>
      <Box x={16} y={134} width={115} height={36} />
      <CopyIcon x="28" y="142" size={20} className="text-fg-quaternary" />
      <Label x="54" y="152">
        Copy link
      </Label>
      <Box x={143} y={134} width={121} height={36} />
      <Label x="157" y="152">
        Visit store
      </Label>
      <ShareUpRightIcon
        x="232"
        y="142"
        size={20}
        className="text-fg-quaternary"
      />

      {STATS.map(({ icon: Icon, label, value }, i) => (
        <g key={label} transform={`translate(${16 + i * 296} 202)`}>
          <Box
            x={0}
            y={0}
            width={280}
            height={162}
            radius={12}
            className="stroke-(--color-border-secondary)"
          />
          <Box x={16} y={20} width={40} height={40} />
          <Icon x="26" y="30" size={20} className="text-fg-secondary" />
          <Label
            x="16"
            y="86"
            className="fill-(--color-text-tertiary) font-medium"
          >
            {label}
          </Label>
          <Label
            x="16"
            y="123"
            className="fill-(--color-text-primary) text-[30px]"
          >
            {value}
          </Label>
          <Change x={200} y={111} />
        </g>
      ))}

      <Label
        x="16"
        y="406"
        className="fill-(--color-text-tertiary) font-medium"
      >
        Net revenue
      </Label>
      <ChevronDownIcon
        x="103"
        y="398"
        size={16}
        className="text-fg-quaternary"
      />
      <Label x="16" y="443" className="fill-(--color-text-primary) text-[30px]">
        $7,804.16
      </Label>
      <Change x={168} y={431} />

      <Box
        x={16}
        y={478}
        width={202}
        height={36}
        className="fill-(--color-bg-secondary) stroke-(--color-border-secondary)"
      />
      <Box x={16} y={478} width={52} height={36} />
      {PERIODS.map(({ label, x }, i) => (
        <Label
          key={label}
          x={x}
          y="496"
          textAnchor="middle"
          className={i > 0 ? "fill-(--color-text-quaternary)" : undefined}
        >
          {label}
        </Label>
      ))}
      <Box x={230} y={478} width={95} height={36} />
      <BarsFilterIcon
        x="242"
        y="486"
        size={20}
        className="text-fg-quaternary"
      />
      <Label x="268" y="496">
        Filters
      </Label>

      <g transform="translate(16 544)">
        <path
          d="M0 0.5H343M0 43H343M0 83H343M0 123H343M0 163H343M0 203H343"
          className="stroke-(--color-border-tertiary)"
        />
        <path d={`${LINE}V203H0Z`} fill={`url(#${fade})`} />
        <path
          d={LAST}
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="0 7"
          className="stroke-(--color-chart-1)"
          opacity="0.6"
        />
        <path
          d={LINE}
          strokeWidth="2"
          strokeLinejoin="round"
          className="stroke-(--color-chart-1)"
        />
      </g>
      {MONTHS.map((month, i) => (
        <Label
          key={month}
          x={34.5 + i * 50.9}
          y="764.5"
          textAnchor="middle"
          className="fill-(--color-text-tertiary) text-[12px] font-normal"
        >
          {month}
        </Label>
      ))}
    </svg>
  )
}
