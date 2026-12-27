import { useLabels, useLocale } from "@/registry/healing/lib/labels"

// Tách khỏi chart-base: Bar list, Bullet chart, Chart card chỉ cần chữ và cách viết số, không phải mang theo chú thích, tooltip, bảng.
// Không có "use client" nên chartText gọi được trong Server Component; useChartText chỉ gọi trong biểu đồ chạy ở trình duyệt.

/** Chữ có sẵn trong biểu đồ: chú thích, tooltip, bảng số liệu. */
const CHART_LABELS = {
  category: "Category",
  name: "Name",
  group: "Group",
  value: "Value",
  size: "Size",
  count: "Count",
  share: "Share",
  total: "Total",
  noData: "No data",
  target: "Target",
  previousPeriod: "Previous period",
  forecast: "Forecast",
  // Category bar, Tracker, Radar, Activity gauge, Calendar heatmap
  current: "Current",
  time: "Time",
  date: "Date",
  status: "Status",
  criteria: "Criteria",
  metric: "Metric",
  region: "Region",
  less: "Less",
  more: "More",
  // Vietnam map
  small: "Small",
  large: "Large",
  hoangSa: "Quần đảo Hoàng Sa",
  truongSa: "Quần đảo Trường Sa",
  // Bullet chart, Bar list
  ofTarget: "of target",
  newTab: "opens in a new tab",
  // Funnel
  step: "Step",
  fromPrevious: "From previous step",
  fromFirst: "From first step",
  converted: "converted",
  // Sankey
  from: "From",
  to: "To",
  shareOfSource: "Share of source",
  // Waterfall
  item: "Item",
  change: "Change",
  increase: "Increase",
  decrease: "Decrease",
  balance: "Running total",
  // Histogram, Box plot
  range: "Range",
  mean: "Mean",
  median: "Median",
  mode: "Most common",
  min: "Min",
  q1: "Q1",
  q3: "Q3",
  max: "Max",
  outliers: "Outliers",
  none: "None",
  samples: "Samples",
  // Candlestick
  open: "Open",
  high: "High",
  low: "Low",
  close: "Close",
  up: "Up",
  down: "Down",
  volume: "Volume",
  // Tracker
  operational: "Operational",
  degraded: "Degraded",
  outage: "Outage",
  // Chart card
  loading: "Loading chart",
  emptyTitle: "No data yet",
  emptyText: "Data will appear here once it is collected.",
  errorTitle: "Couldn’t load data",
  errorText: "Check your connection and try again.",
  retry: "Try again",
  noResultsTitle: "No results",
  noResultsText: "Try changing the filters or date range.",
  clearFilters: "Clear filters",
}

type ChartLabels = Record<keyof typeof CHART_LABELS, string>

type ChartTextProps = {
  /** Ngôn ngữ của số, phần trăm, ngày có sẵn. Mặc định theo LabelsProvider (biểu đồ chạy ở trình duyệt), không có thì en-US. */
  locale?: string
  /** Đổi chữ có sẵn (tiếng Anh) ở chú thích, tooltip và bảng. Một bộ dùng chung được cho mọi biểu đồ. */
  labels?: Partial<ChartLabels>
}

/** Chữ và cách viết số theo ngôn ngữ: number 1,234 · compact 1.2K · percent (0 đến 1) 42% · signed +1,800, −1,500. */
function chartText({ locale = "en-US", labels }: ChartTextProps) {
  return {
    labels: { ...CHART_LABELS, ...labels },
    number: (value: number) => value.toLocaleString(locale),
    compact: (value: number) =>
      value.toLocaleString(locale, {
        notation: "compact",
        maximumFractionDigits: 1,
      }),
    percent: (value: number, digits = 0) =>
      value.toLocaleString(locale, {
        style: "percent",
        maximumFractionDigits: digits,
      }),
  }
}

type ChartText = ReturnType<typeof chartText>

/** Như chartText cho biểu đồ "use client": locale, chữ không truyền thì lấy từ LabelsProvider (nhóm "chart"). */
function useChartText({ locale, labels }: ChartTextProps) {
  return chartText({
    locale: useLocale(locale),
    labels: useLabels("chart", CHART_LABELS, labels),
  })
}

export { CHART_LABELS, chartText, useChartText }
export type { ChartLabels, ChartText, ChartTextProps }
