import * as React from "react"

import ArrowUpRightIcon from "@healing-icons/react/outline/arrow-up-right"
import AsteriskIcon from "@healing-icons/react/outline/asterisk"
import BarsFilterIcon from "@healing-icons/react/outline/bars-filter"
import ChartColumnIcon from "@healing-icons/react/outline/chart-column"
import ChartPieIcon from "@healing-icons/react/outline/chart-pie"
import CheckboxCheckedIcon from "@healing-icons/react/outline/checkbox-checked"
import ChevronDownIcon from "@healing-icons/react/outline/chevron-down"
import ChevronExpandYIcon from "@healing-icons/react/outline/chevron-expand-y"
import CircleDollarIcon from "@healing-icons/react/outline/circle-dollar"
import CircleUserIcon from "@healing-icons/react/outline/circle-user"
import CopyIcon from "@healing-icons/react/outline/copy"
import EyeIcon from "@healing-icons/react/outline/eye"
import GearIcon from "@healing-icons/react/outline/gear"
import GridLayoutRowsIcon from "@healing-icons/react/outline/grid-layout-rows"
import House2Icon from "@healing-icons/react/outline/house-2"
import MagnifierIcon from "@healing-icons/react/outline/magnifier"
import MsgsIcon from "@healing-icons/react/outline/msgs"
import PencilIcon from "@healing-icons/react/outline/pencil"
import ShareUpRightIcon from "@healing-icons/react/outline/share-up-right"
import Sparkle3Icon from "@healing-icons/react/outline/sparkle-3"
import TrashIcon from "@healing-icons/react/outline/trash"
import UsersIcon from "@healing-icons/react/outline/users"
import Window2Icon from "@healing-icons/react/outline/window-2"

import { cn } from "@/registry/healing/lib/utils"

// Màn hình máy tính mẫu đặt trong khung màn hình, khung laptop (Figma để ảnh "REPLACE": một dashboard có thanh bên). Vẽ bằng SVG đúng cỡ
// ảnh gốc 1440 x 960 (laptop 1440 x 900) nên khung rộng bao nhiêu thì hình co theo bấy nhiêu, theo theme sáng, tối và không cần file ảnh.
// Thay bằng <img className="size-full object-cover object-top" /> ảnh chụp app thật khi dùng. Chỉ là hình minh hoạ (khung đã aria-hidden).

const NAV = [
  { icon: House2Icon, label: "Home" },
  { icon: ChartColumnIcon, label: "Dashboard" },
  { icon: GridLayoutRowsIcon, label: "Projects" },
  { icon: CheckboxCheckedIcon, label: "Tasks", count: 8 },
  { icon: ChartPieIcon, label: "Reporting" },
  { icon: UsersIcon, label: "Users" },
]
const NAV_BOTTOM = [
  { icon: GearIcon, label: "Settings" },
  { icon: MsgsIcon, label: "Support" },
  { icon: Window2Icon, label: "Open in browser" },
]
const STATS = [
  {
    icon: CircleDollarIcon,
    label: "All revenue",
    value: "$8,746.22",
    change: "2.4%",
  },
  { icon: EyeIcon, label: "Page views", value: "12,440", change: "6.2%" },
  { icon: CircleUserIcon, label: "Active now", value: "96", change: "0.8%" },
]
const PERIODS = [
  { label: "12 months", x: 1014.5 },
  { label: "30 days", x: 1103 },
  { label: "7 days", x: 1179 },
  { label: "24 hours", x: 1258 },
]
const MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ")
/** Đường doanh thu và đường kỳ trước trong khung 1096 x 203. */
const LINE =
  "M0 117L45.7 117.5 91.3 112.5 137 108.5 182.7 99.5 228.3 91 274 100.5 319.7 100 365.3 98 411 93 456.7 90 502.3 87 548 82.5 593.7 70.5 639.3 77 685 54.5 730.7 60 776.3 64 822 60.5 867.7 52.5 913.3 52 959 33.5 1004.7 32 1050.3 24.5 1096 29"
const LAST =
  "M0 144.5L45.7 159.5 91.3 154.5 137 149.5 182.7 129.5 228.3 136.5 274 126 319.7 122.5 365.3 120 411 126.5 456.7 112 502.3 114 548 104.5 593.7 111 639.3 108 685 109.5 730.7 96 776.3 102.5 822 88.5 867.7 86.5 913.3 83.5 959 76.5 1004.7 69.5 1050.3 66 1096 72"
const COLUMNS = [
  { label: "Customer", x: 344, sort: 405 },
  { label: "Email", x: 800, sort: 835 },
  { label: "Date", x: 1013, sort: 1044 },
  { label: "Status", x: 1146, sort: 1187 },
  { label: "Amount", x: 1248, sort: 1297 },
]
const CUSTOMERS = [
  {
    initials: "LC",
    name: "Lily-Rose Chedjou",
    handle: "@lilyrose",
    email: "lilyrose@example.com",
    date: "Jan 16, 2027",
    amount: "$100.14",
  },
  {
    initials: "CK",
    name: "Caitlyn King",
    handle: "@caitlynk",
    email: "hi@caitlynking.example",
    date: "Jan 16, 2027",
    amount: "$96.32",
  },
  {
    initials: "FC",
    name: "Fleur Cook",
    handle: "@fleur_cook",
    email: "fleurcook@example.com",
    date: "Jan 15, 2027",
    amount: "$104.24",
  },
  {
    initials: "MK",
    name: "Marco Kelly",
    handle: "@marcokelly",
    email: "marco@example.com",
    date: "Jan 14, 2027",
    amount: "$88.48",
  },
]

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

function Change({ x, y, value }: { x: number; y: number; value: string }) {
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
        {value}
      </Label>
    </>
  )
}

/** Nhãn nhỏ có chấm xanh. */
function StatusLabel({
  x,
  y,
  width,
  children,
}: {
  x: number
  y: number
  width: number
  children: React.ReactNode
}) {
  return (
    <>
      <Box x={x} y={y - 11} width={width} height={22} radius={6} />
      <circle
        cx={x + 9.5}
        cy={y}
        r="3"
        className="fill-(--color-fg-success-secondary)"
      />
      <Label x={x + 17} y={y} className="text-[12px] font-medium">
        {children}
      </Label>
    </>
  )
}

function SearchBox({ x, y, width }: { x: number; y: number; width: number }) {
  return (
    <>
      <Box x={x} y={y} width={width} height={36} />
      <MagnifierIcon
        x={x + 11}
        y={y + 9}
        size={18}
        className="text-fg-quaternary"
      />
      <Label
        x={x + 36}
        y={y + 18}
        className="fill-(--color-text-placeholder) font-normal"
      >
        Search
      </Label>
      <Box
        x={x + width - 36}
        y={y + 8}
        width={28}
        height={20}
        radius={4}
        className="stroke-(--color-border-secondary)"
      />
      <Label
        x={x + width - 22}
        y={y + 18}
        textAnchor="middle"
        className="fill-(--color-text-quaternary) text-[12px] font-medium"
      >
        ⌘K
      </Label>
    </>
  )
}

export function MockupDesktopDashboard({
  height = 960,
}: {
  /** Chiều cao hình vẽ, rộng 1440: 960 cho màn 3:2, 900 cho laptop. */
  height?: number
}) {
  const fade = React.useId()

  return (
    <svg
      viewBox={`0 0 1440 ${height}`}
      fill="none"
      className="block size-full bg-primary"
    >
      <defs>
        <linearGradient id={fade} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="var(--color-chart-1)" stopOpacity="0.06" />
          <stop offset="1" stopColor="var(--color-chart-1)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Thanh bên */}
      <path
        d={`M279.5 0V${height}`}
        className="stroke-(--color-border-secondary)"
      />
      <rect
        x="20"
        y="20"
        width="24"
        height="24"
        rx="6"
        className="fill-(--color-bg-brand-solid)"
      />
      <AsteriskIcon x="24" y="24" size={16} className="text-(--color-white)" />
      <Label x="50.5" y="32" className="fill-(--color-text-primary)">
        Healing UI
      </Label>
      <SearchBox x={20} y={64} width={240} />
      {NAV.map(({ icon: Icon, label, count }, i) => (
        <g key={label} transform={`translate(0 ${138 + i * 38})`}>
          <Icon x="24" y="-10" size={20} className="text-fg-quaternary" />
          <Label x="52" y="0">
            {label}
          </Label>
          {count && (
            <>
              <Box
                x={204}
                y={-11}
                width={24}
                height={22}
                radius={11}
                className="fill-(--color-bg-secondary) stroke-(--color-border-secondary)"
              />
              <Label
                x="216"
                y="0"
                textAnchor="middle"
                className="text-[12px] font-medium"
              >
                {count}
              </Label>
            </>
          )}
          <ChevronDownIcon
            x="240"
            y="-8"
            size={16}
            className="text-fg-quaternary"
          />
        </g>
      ))}
      <g transform={`translate(0 ${height})`}>
        {NAV_BOTTOM.map(({ icon: Icon, label }, i) => (
          <g key={label} transform={`translate(0 ${-191.5 + i * 38})`}>
            <Icon x="24" y="-10" size={20} className="text-fg-quaternary" />
            <Label x="52" y="0">
              {label}
            </Label>
          </g>
        ))}
        <StatusLabel x={195.5} y={-153.5} width={60}>
          Online
        </StatusLabel>
        <ShareUpRightIcon
          x="239"
          y="-124.5"
          size={18}
          className="text-fg-quaternary"
        />
        <Box
          x={16}
          y={-84}
          width={248}
          height={64}
          radius={12}
          className="stroke-(--color-border-secondary)"
        />
        <circle
          cx="48"
          cy="-52"
          r="20"
          className="fill-(--color-bg-tertiary)"
        />
        <Label
          x="48"
          y="-52"
          textAnchor="middle"
          className="fill-(--color-text-quaternary)"
        >
          CK
        </Label>
        <circle
          cx="63"
          cy="-37"
          r="5.5"
          className="fill-(--color-fg-success-secondary) stroke-(--color-bg-primary)"
        />
        <Label x="76.5" y="-62.5" className="fill-(--color-text-primary)">
          Caitlyn King
        </Label>
        <Label
          x="76.5"
          y="-42.5"
          className="fill-(--color-text-tertiary) font-normal"
        >
          caitlyn@example.com
        </Label>
        <ChevronExpandYIcon
          x="234"
          y="-70.5"
          size={16}
          className="text-fg-quaternary"
        />
      </g>

      {/* Đầu trang */}
      <Label x="312" y="47" className="fill-(--color-text-primary) text-[20px]">
        My dashboard
      </Label>
      <Box x={1010} y={32} width={138} height={36} />
      <Sparkle3Icon x="1022" y="40" size={20} className="text-fg-quaternary" />
      <Label x="1048" y="50">
        What’s new?
      </Label>
      <Box x={1160} y={32} width={115} height={36} />
      <CopyIcon x="1172" y="40" size={20} className="text-fg-quaternary" />
      <Label x="1198" y="50">
        Copy link
      </Label>
      <Box x={1287} y={32} width={121} height={36} />
      <Label x="1301" y="50">
        Visit store
      </Label>
      <ShareUpRightIcon
        x="1376"
        y="40"
        size={20}
        className="text-fg-quaternary"
      />

      {/* Ba thẻ số */}
      {STATS.map(({ icon: Icon, label, value, change }, i) => (
        <g key={label} transform={`translate(${312 + i * 372} 100)`}>
          <Box
            x={0}
            y={0}
            width={352}
            height={106}
            radius={12}
            className="stroke-(--color-border-secondary)"
          />
          <Box x={20} y={20} width={40} height={40} />
          <Icon x="30" y="30" size={20} className="text-fg-secondary" />
          <Label
            x="76"
            y="30"
            className="fill-(--color-text-tertiary) font-medium"
          >
            {label}
          </Label>
          <Label
            x="76"
            y="67"
            className="fill-(--color-text-primary) text-[30px]"
          >
            {value}
          </Label>
          <Change x={268} y={55} value={change} />
        </g>
      ))}

      {/* Biểu đồ doanh thu */}
      <Label
        x="312"
        y="248"
        className="fill-(--color-text-tertiary) font-medium"
      >
        Net revenue
      </Label>
      <ChevronDownIcon
        x="399"
        y="240"
        size={16}
        className="text-fg-quaternary"
      />
      <Label
        x="312"
        y="285"
        className="fill-(--color-text-primary) text-[30px]"
      >
        $7,804.16
      </Label>
      <Change x={464} y={273} value="2.4%" />
      <Box
        x={967}
        y={238}
        width={334}
        height={36}
        className="fill-(--color-bg-secondary) stroke-(--color-border-secondary)"
      />
      <Box x={967} y={238} width={95} height={36} />
      {PERIODS.map(({ label, x }, i) => (
        <Label
          key={label}
          x={x}
          y="256"
          textAnchor="middle"
          className={i > 0 ? "fill-(--color-text-quaternary)" : undefined}
        >
          {label}
        </Label>
      ))}
      <Box x={1313} y={238} width={95} height={36} />
      <BarsFilterIcon
        x="1325"
        y="246"
        size={20}
        className="text-fg-quaternary"
      />
      <Label x="1351" y="256">
        Filters
      </Label>
      <g transform="translate(312 333.5)">
        <path
          d="M0 0.5H1096M0 43H1096M0 83H1096M0 123H1096M0 163H1096M0 203H1096"
          className="stroke-(--color-border-tertiary)"
        />
        <path d={`${LINE}V203H0Z`} fill={`url(#${fade})`} />
        <path
          d={LAST}
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="0 8"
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
          x={346.5 + i * 93.3}
          y="554"
          textAnchor="middle"
          className="fill-(--color-text-tertiary) text-[12px] font-normal"
        >
          {month}
        </Label>
      ))}

      {/* Bảng khách hàng */}
      <Label
        x="312"
        y="614"
        className="fill-(--color-text-primary) text-[16px]"
      >
        Customers
      </Label>
      <SearchBox x={1128} y={596} width={280} />
      <Box x={312} y={663} width={20} height={20} radius={6} />
      {COLUMNS.map(({ label, x, sort }) => (
        <React.Fragment key={label}>
          <Label
            x={x}
            y="673"
            className="fill-(--color-text-quaternary) text-[12px]"
          >
            {label}
          </Label>
          <ChevronExpandYIcon
            x={sort}
            y="666"
            size={14}
            className="text-fg-quaternary"
          />
        </React.Fragment>
      ))}
      {CUSTOMERS.map((c, i) => (
        <g
          key={c.name}
          transform={`translate(0 ${695 + i * 72})`}
          className="font-normal"
        >
          <path d="M312 0H1408" className="stroke-(--color-border-secondary)" />
          <Box x={312} y={26} width={20} height={20} radius={6} />
          <circle
            cx="364"
            cy="36"
            r="20"
            className="fill-(--color-bg-tertiary)"
          />
          <Label
            x="364"
            y="36"
            textAnchor="middle"
            className="fill-(--color-text-quaternary)"
          >
            {c.initials}
          </Label>
          <Label
            x="396"
            y="26"
            className="fill-(--color-text-primary) font-medium"
          >
            {c.name}
          </Label>
          {[
            { x: 396, y: 46, text: c.handle },
            { x: 800, y: 36, text: c.email },
            { x: 1013, y: 36, text: c.date },
            { x: 1248, y: 36, text: c.amount },
          ].map(({ text, ...at }) => (
            <Label
              key={text}
              {...at}
              className="fill-(--color-text-tertiary) font-normal"
            >
              {text}
            </Label>
          ))}
          <StatusLabel x={1146} y={36} width={49}>
            Paid
          </StatusLabel>
          <TrashIcon x="1355" y="26" size={20} className="text-fg-quaternary" />
          <PencilIcon
            x="1385"
            y="26"
            size={20}
            className="text-fg-quaternary"
          />
        </g>
      ))}
    </svg>
  )
}
