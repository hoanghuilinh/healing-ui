import EnvelopeIcon from "@healing-icons/react/outline/envelope"
import GlobeIcon from "@healing-icons/react/outline/globe"
import HandshakeIcon from "@healing-icons/react/outline/handshake"
import MagnifierIcon from "@healing-icons/react/outline/magnifier"
import Users2Icon from "@healing-icons/react/outline/users-2"

import { BarList, type BarListProps } from "@/registry/healing/ui/bar-list"
import {
  BulletChart,
  type BulletChartProps,
} from "@/registry/healing/ui/bullet-chart"
import { CategoryBar } from "@/registry/healing/ui/category-bar"
import type { ChartConfig } from "@/registry/healing/ui/chart"
import { DeltaBar } from "@/registry/healing/ui/delta-bar"
import { Tracker, type TrackerStatus } from "@/registry/healing/ui/tracker"

// Demo Bar list, Category bar, Bullet chart, Delta bar, Tracker. Chạy ở Server Component như trong app.

const PAGES = [
  { name: "/pricing", value: 4520 },
  { name: "/docs/getting-started", value: 2712 },
  { name: "/blog/design-tokens", value: 1356 },
  { name: "/changelog", value: 452 },
  { name: "/contact", value: 226 },
]

export function BarListDemo(props: Pick<BarListProps, "sortOrder">) {
  return (
    <BarList
      data={PAGES}
      header={["Page", "Views"]}
      label="Views by page"
      {...props}
    />
  )
}

export function BarListLinkDemo() {
  return (
    <BarList
      data={[
        {
          name: "Search",
          value: 4520,
          icon: <MagnifierIcon />,
          href: "#search",
          highlighted: true,
        },
        { name: "Direct", value: 2712, icon: <GlobeIcon />, href: "#direct" },
        {
          name: "Newsletter",
          value: 1356,
          icon: <EnvelopeIcon />,
          href: "#newsletter",
        },
        { name: "Social", value: 904, icon: <Users2Icon />, href: "#social" },
        {
          name: "Partners",
          value: 452,
          icon: <HandshakeIcon />,
          href: "#partners",
        },
      ]}
      header={["Source", "Visits"]}
      label="Visits by source"
    />
  )
}

const FILES = {
  photos: { label: "Photos" },
  videos: { label: "Videos" },
  docs: { label: "Documents" },
  free: { label: "Free", color: "var(--color-chart-neutral)" },
} satisfies ChartConfig

export function CategoryBarDemo() {
  return (
    <CategoryBar
      showLegend
      showLabels={false}
      config={FILES}
      data={[
        { key: "photos", value: 42 },
        { key: "videos", value: 31 },
        { key: "docs", value: 9 },
        { key: "free", value: 18 },
      ]}
      valueFormatter={(value) => `${value} GB`}
      label="Storage. 82 of 100 GB is used, half of it by photos"
    />
  )
}

const RANGES = {
  low: { label: "Poor", color: "var(--color-chart-negative)" },
  mid: { label: "Fair", color: "var(--color-chart-3)" },
  high: { label: "Good", color: "var(--color-chart-positive)" },
} satisfies ChartConfig

export function CategoryBarMarkerDemo() {
  return (
    <CategoryBar
      config={RANGES}
      data={[
        { key: "low", value: 40 },
        { key: "mid", value: 30 },
        { key: "high", value: 30 },
      ]}
      marker={{ value: 62, label: "Your score" }}
      label="Health score 62 of 100, fair"
    />
  )
}

export function BulletChartDemo(props: Pick<BulletChartProps, "size">) {
  return (
    <BulletChart
      value={68}
      target={85}
      ranges={[50, 80, 100]}
      valueText="$68k of $85k"
      label="Revenue"
      {...props}
    />
  )
}

export function BulletChartListDemo() {
  return (
    <div className="flex w-full max-w-120 flex-col gap-3xl">
      <BulletChart
        value={92}
        target={85}
        ranges={[50, 80, 100]}
        valueText="92%, target 85%"
        label="On time delivery"
      />
      <BulletChart
        value={68}
        target={85}
        ranges={[50, 80, 100]}
        valueText="68%, target 85%"
        label="First reply within an hour"
      />
      <BulletChart
        value={44}
        target={60}
        ranges={[50, 80, 100]}
        valueText="44%, target 60%"
        label="Repeat orders"
      />
    </div>
  )
}

const CHANNELS = [
  { name: "Search", change: 42 },
  { name: "Newsletter", change: 18 },
  { name: "Social", change: -27 },
  { name: "Partners", change: -6 },
]
const signed = (value: number) =>
  `${value > 0 ? "+" : value < 0 ? "−" : ""}${Math.abs(value)}%`

export function DeltaBarDemo() {
  return (
    <ul className="flex w-full max-w-120 flex-col gap-xl text-sm">
      {CHANNELS.map((row) => (
        <li key={row.name} className="flex items-center gap-xl">
          <span className="w-24 shrink-0 text-secondary">{row.name}</span>
          <DeltaBar value={row.change} max={50} />
          <span className="w-12 shrink-0 text-end font-medium text-primary tabular-nums">
            <bdi>{signed(row.change)}</bdi>
          </span>
        </li>
      ))}
    </ul>
  )
}

export function DeltaBarCostDemo() {
  return (
    <ul className="flex w-full max-w-120 flex-col gap-xl text-sm">
      {[
        { name: "Wait time", change: -32 },
        { name: "Ticket cost", change: 12 },
      ].map((row) => (
        <li key={row.name} className="flex items-center gap-xl">
          <span className="w-24 shrink-0 text-secondary">{row.name}</span>
          <DeltaBar value={row.change} max={50} isIncreasePositive={false} />
          <span className="w-12 shrink-0 text-end font-medium text-primary tabular-nums">
            <bdi>{signed(row.change)}</bdi>
          </span>
        </li>
      ))}
    </ul>
  )
}

// 90 ngày gần nhất: 1 ngày lỗi, 6 ngày chậm, 3 ngày đầu chưa đo.
const FORMAT = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
})
const uptime = (i: number): TrackerStatus =>
  i < 3 ? "neutral" : i === 33 ? "error" : i % 15 === 11 ? "warning" : "success"
const UPTIME = Array.from({ length: 90 }, (_, i) => ({
  label: FORMAT.format(new Date(Date.UTC(2026, 8, 24 + i))),
  status: uptime(i),
  text: i === 33 ? "Outage, 42 minutes" : undefined,
}))

export function TrackerDemo() {
  return (
    <Tracker
      data={UPTIME}
      label="API uptime, last 90 days: 99.97%. One outage on Oct 27"
    />
  )
}

const RUN: Record<string, TrackerStatus> = {
  s: "success",
  f: "error",
  c: "neutral",
}
const DEPLOYS = [..."ssssfssscssssssfssss"].map((run, i) => ({
  label: `Deploy ${412 + i}`,
  status: RUN[run],
}))

export function TrackerDeployDemo() {
  return (
    <Tracker
      data={DEPLOYS}
      statusLabels={{
        success: "Succeeded",
        error: "Failed",
        neutral: "Cancelled",
      }}
      label="Last 20 deploys: 17 succeeded, 2 failed, 1 cancelled"
      className="max-w-80"
    />
  )
}
