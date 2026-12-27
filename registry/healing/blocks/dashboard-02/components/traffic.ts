import type { DashboardMetric } from "@/registry/healing/blocks/dashboard-01/components/metric-cards"
import type {
  Period,
  PeriodRow,
} from "@/registry/healing/blocks/dashboard-01/components/period-chart-card"
import { lastDays } from "@/registry/healing/blocks/filter-bar-01/components/date-ranges"
import {
  matchesRules,
  type FilterField,
  type FilterRule,
} from "@/registry/healing/blocks/filter-bar-01/components/filter-rules"
import type { DateRange } from "@/registry/healing/ui/calendar"
import type { ChartConfig } from "@/registry/healing/ui/chart-base"

// Số liệu mẫu của trang Analytics và phép lọc của chúng; ngày cuối là 06/01/2026. Dùng thật thì thay findTraffic bằng lời gọi máy chủ trả
// về cùng kiểu Traffic, phần còn lại của trang giữ nguyên.

export type TrafficFilters = {
  /** Đường dẫn trang có chứa chữ này. */
  page: string
  dates: DateRange
  rules: readonly FilterRule[]
}

export type Traffic = {
  visitors: number
  metrics: readonly DashboardMetric[]
  /** Các kênh còn lại sau khi lọc: chuỗi của biểu đồ. */
  channels: ChartConfig
  periods: readonly Period[]
  funnel: readonly { label: string; value: number }[]
  pages: readonly { name: string; value: number }[]
}

export const NO_FILTERS: TrafficFilters = {
  page: "",
  dates: lastDays(30),
  rules: [],
}

type Channel = "direct" | "organic" | "paid" | "other"

/** Màu đi theo kênh, không theo thứ tự: lọc còn một kênh thì kênh đó vẫn giữ màu. */
const CHANNELS: Record<Channel, { label: string; color: string }> = {
  direct: { label: "Direct", color: "var(--color-chart-1)" },
  organic: { label: "Organic search", color: "var(--color-chart-2)" },
  paid: { label: "Paid ads", color: "var(--color-chart-3)" },
  other: { label: "Other", color: "var(--color-chart-neutral)" },
}

/** Phần khách của từng thiết bị, nước, trình duyệt. */
const SHARES = {
  device: { Desktop: 0.51, Mobile: 0.43, Tablet: 0.06 },
  country: {
    Australia: 0.12,
    Canada: 0.14,
    Germany: 0.15,
    "United Kingdom": 0.18,
    "United States": 0.41,
  },
  browser: { Chrome: 0.58, Edge: 0.1, Firefox: 0.08, Safari: 0.24 },
} satisfies Record<string, Record<string, number>>

export const CHANNEL_NAMES = Object.values(CHANNELS).map((c) => c.label)
export const DEVICES = Object.keys(SHARES.device)
export const COUNTRIES = Object.keys(SHARES.country)

/** Các trường của Filter drawer. */
export const TRAFFIC_FIELDS: readonly FilterField[] = [
  { id: "channel", label: "Channel", type: "options", options: CHANNEL_NAMES },
  { id: "device", label: "Device", type: "options", options: DEVICES },
  { id: "country", label: "Country", type: "options", options: COUNTRIES },
  {
    id: "browser",
    label: "Browser",
    type: "options",
    options: Object.keys(SHARES.browser),
  },
]

type Visitors = Record<Channel, number>

const visitors = (
  direct: number,
  organic: number,
  paid: number,
  other: number
): Visitors => ({ direct, organic, paid, other })

const MONTHS: readonly [month: string, Visitors][] = [
  ["Jan", visitors(5845, 5936, 2801, 3402)],
  ["Feb", visitors(5727, 5728, 2729, 3187)],
  ["Mar", visitors(6144, 6250, 2605, 4014)],
  ["Apr", visitors(6148, 6804, 2891, 3959)],
  ["May", visitors(5741, 6439, 2958, 3626)],
  ["Jun", visitors(5638, 6190, 2505, 3754)],
  ["Jul", visitors(6188, 7016, 2683, 3758)],
  ["Aug", visitors(5673, 6599, 2856, 3379)],
  ["Sep", visitors(5473, 6615, 2642, 3861)],
  ["Oct", visitors(5807, 7374, 2578, 4133)],
  ["Nov", visitors(6755, 8376, 3334, 4175)],
  ["Dec", visitors(7374, 9082, 3582, 4552)],
]
const PREVIOUS_YEAR = visitors(66526, 71043, 32231, 38987)

/** Ngày đầu của DAYS: bộ chọn ngày không cho lùi xa hơn. */
export const FIRST_DAY = new Date(2025, 11, 8)
const DAYS: readonly Visitors[] = [
  visitors(295, 384, 153, 184),
  visitors(295, 362, 131, 191),
  visitors(255, 314, 113, 186),
  visitors(261, 354, 139, 178),
  visitors(282, 366, 147, 203),
  visitors(214, 262, 93, 149),
  visitors(204, 258, 92, 124),
  visitors(261, 333, 139, 182),
  visitors(248, 328, 126, 191),
  visitors(274, 358, 121, 192),
  visitors(319, 382, 150, 206),
  visitors(302, 382, 156, 190),
  visitors(186, 252, 90, 138),
  visitors(165, 210, 75, 132),
  visitors(280, 351, 138, 169),
  visitors(290, 362, 143, 170),
  visitors(219, 276, 100, 172),
  visitors(123, 166, 59, 93),
  visitors(220, 281, 114, 140),
  visitors(171, 204, 81, 110),
  visitors(195, 252, 85, 133),
  visitors(276, 365, 138, 209),
  visitors(312, 399, 167, 223),
  visitors(195, 248, 89, 120),
  visitors(156, 190, 67, 107),
  visitors(243, 311, 124, 174),
  visitors(194, 264, 104, 134),
  visitors(198, 247, 89, 145),
  visitors(325, 395, 143, 212),
  visitors(262, 339, 134, 158),
]

type Totals = {
  visitors: number
  views: number
  /** Khách rời đi sau một trang. */
  bounces: number
  /** Tổng số giây ở lại. */
  seconds: number
}

const totals = (
  visitors: number,
  views: number,
  bounces: number,
  seconds: number
): Totals => ({ visitors, views, bounces, seconds })

/** Cộng dồn của từng kênh trong 30 ngày qua và 30 ngày trước đó. */
const LAST_30_DAYS: Record<Channel, { now: Totals; before: Totals }> = {
  direct: {
    now: totals(7220, 29602, 2628, 1891640),
    before: totals(6811, 27244, 2554, 1702750),
  },
  organic: {
    now: totals(9195, 39539, 3660, 2124045),
    before: totals(8066, 33071, 3283, 1758388),
  },
  paid: {
    now: totals(3500, 10150, 1824, 493500),
    before: totals(3608, 10640, 1830, 501512),
  },
  other: {
    now: totals(4915, 19121, 2118, 1003075),
    before: totals(4295, 16913, 1920, 853725),
  },
}

/** Tổng khách 30 ngày của mọi kênh: mốc của FUNNEL và PAGES. */
const ALL_VISITORS = 24830

const FUNNEL = [
  ["Visitors", ALL_VISITORS],
  ["Sign-ups", 9686],
  ["Trials", 4458],
  ["Paid", 1872],
  ["Retained", 1247],
] as const

const PAGES = [
  ["/pricing", 6210],
  ["/features", 4982],
  ["/blog/design-tokens", 3470],
  ["/docs/getting-started", 2815],
  ["/changelog", 1904],
] as const

/** Cộng một chút để số lẻ .5 của phép nhân luôn làm tròn lên: mọi chỗ ra cùng một số. */
const round = (value: number) => Math.round(value + 1e-6)

const number = new Intl.NumberFormat("en-US")
const count = (value: number) => number.format(round(value))
const percent = new Intl.NumberFormat("en-US", {
  style: "percent",
  maximumFractionDigits: 1,
})
const day = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" })

function duration(value: number) {
  const seconds = Math.round(value)
  return `${Math.floor(seconds / 60)}m ${seconds % 60}s`
}

const add = (values: readonly number[]) => values.reduce((a, b) => a + b, 0)

export function findTraffic({ page, dates, rules }: TrafficFilters): Traffic {
  const about = (field: string) => rules.filter((r) => r.field === field)
  const channels = (Object.keys(CHANNELS) as Channel[]).filter((key) =>
    matchesRules({ channel: CHANNELS[key].label }, about("channel"))
  )
  const path = page.trim().toLowerCase()
  const pages = PAGES.filter(([name]) => name.includes(path))

  // Coi thiết bị, nước, trình duyệt và trang độc lập với nhau: phần khách còn lại là tích của từng phần.
  const pageShare = path
    ? add(pages.map(([, value]) => value)) / ALL_VISITORS
    : 1
  const share = Object.entries(SHARES).reduce(
    (all, [field, options]) =>
      all *
      add(
        Object.entries(options).map(([option, part]) =>
          matchesRules({ [field]: option }, about(field)) ? part : 0
        )
      ),
    pageShare
  )
  /** Khách của một dòng số liệu sau khi lọc, chưa làm tròn. */
  const kept = (values: Visitors) =>
    add(channels.map((key) => values[key])) * share

  /** Làm tròn theo tổng dồn: các cột cộng lại bằng đúng số trên thẻ. */
  const series = (
    labels: readonly string[],
    rows: readonly Visitors[]
  ): PeriodRow[] => {
    let exact = 0
    let shown = 0
    return rows.map((values, i) => ({
      date: labels[i]!,
      ...Object.fromEntries(
        channels.map((key) => {
          exact += values[key] * share
          const whole = round(exact) - shown
          shown += whole
          return [key, whole]
        })
      ),
    }))
  }

  const days = DAYS.map(
    (_, i) =>
      new Date(
        FIRST_DAY.getFullYear(),
        FIRST_DAY.getMonth(),
        FIRST_DAY.getDate() + i
      )
  )
  const labels = days.map((date) => day.format(date))
  const { from = FIRST_DAY, to = from } = dates
  const chosen = DAYS.filter((_, i) => days[i]! >= from && days[i]! <= to)
  const found = add(chosen.map(kept))

  /** Một số đo cộng qua các kênh, theo tỉ lệ khách của khoảng ngày và bộ lọc. */
  const sum = (when: "now" | "before", measure: keyof Totals) =>
    add(
      channels.map((key) => {
        const { now, [when]: totals } = LAST_30_DAYS[key]
        const visitors = add(chosen.map((values) => values[key])) * share
        return (totals[measure] * visitors) / now.visitors
      })
    )
  const metric = (
    label: string,
    measure: (when: "now" | "before") => number,
    format: (value: number) => string,
    lowerIsBetter = false
  ): DashboardMetric => {
    const value = measure("now")
    const change = value / measure("before") - 1
    if (Number.isNaN(change))
      return { label, value: Number.isNaN(value) ? "–" : format(value) }
    return {
      label,
      value: format(value),
      change: percent.format(Math.abs(change)),
      direction: change < 0 ? "down" : "up",
      trend: change < 0 === lowerIsBetter ? "positive" : "negative",
    }
  }

  const before30Days = Object.fromEntries(
    Object.entries(LAST_30_DAYS).map(([key, { before }]) => [
      key,
      before.visitors,
    ])
  ) as Visitors

  return {
    visitors: round(found),
    metrics: [
      metric("Visitors", (when) => sum(when, "visitors"), count),
      metric("Page views", (when) => sum(when, "views"), count),
      metric(
        "Bounce rate",
        (when) => sum(when, "bounces") / sum(when, "visitors"),
        (value) => percent.format(value),
        true
      ),
      metric(
        "Avg. session",
        (when) => sum(when, "seconds") / sum(when, "visitors"),
        duration
      ),
    ],
    channels: Object.fromEntries(channels.map((key) => [key, CHANNELS[key]])),
    periods: [
      {
        label: "12 months",
        description: "Visitors per month",
        rows: series(
          MONTHS.map(([month]) => month),
          MONTHS.map(([, values]) => values)
        ),
        previous: kept(PREVIOUS_YEAR),
      },
      {
        label: "30 days",
        description: "Visitors per day",
        rows: series(labels, DAYS),
        previous: kept(before30Days),
      },
      {
        label: "7 days",
        description: "Visitors per day",
        rows: series(labels.slice(-7), DAYS.slice(-7)),
        previous: add(DAYS.slice(-14, -7).map(kept)),
      },
    ],
    funnel: FUNNEL.map(([label, value]) => ({
      label,
      value: round((value * found) / ALL_VISITORS),
    })),
    pages: pages.map(([name, value]) => ({
      name,
      value: round((value * found) / ALL_VISITORS / pageShare),
    })),
  }
}
