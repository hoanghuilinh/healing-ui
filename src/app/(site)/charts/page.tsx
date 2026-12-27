import type { ReactNode } from "react"
import Link from "next/link"

import { ChartExample } from "@/components/ChartExample"
import { InstallFirst } from "@/components/DocSection"
import { AreaGradient } from "@/components/charts/area-gradient"
import { AreaStacked } from "@/components/charts/area-stacked"
import { LineMultiple } from "@/components/charts/line-multiple"
import { LineComparison } from "@/components/charts/line-comparison"
import { LineForecast } from "@/components/charts/line-forecast"
import { ComboDual } from "@/components/charts/combo-dual"
import { CandlestickPrice } from "@/components/charts/candlestick-price"
import { SparkTable } from "@/components/charts/spark-table"
import { TrackerServices } from "@/components/charts/tracker-services"
import { BarDefault } from "@/components/charts/bar-default"
import { BarStacked } from "@/components/charts/bar-stacked"
import { BarHorizontal } from "@/components/charts/bar-horizontal"
import { BarListSources } from "@/components/charts/bar-list-sources"
import { ComboTarget } from "@/components/charts/combo-target"
import { BulletGoals } from "@/components/charts/bullet-goals"
import { DeltaProducts } from "@/components/charts/delta-products"
import { RadarReview } from "@/components/charts/radar-review"
import { GaugeGoals } from "@/components/charts/gauge-goals"
import { DonutTotal } from "@/components/charts/donut-total"
import { PieLabels } from "@/components/charts/pie-labels"
import { AreaPercent } from "@/components/charts/area-percent"
import { CategoryTopics } from "@/components/charts/category-topics"
import { TreemapCost } from "@/components/charts/treemap-cost"
import { WaterfallCash } from "@/components/charts/waterfall-cash"
import { HeatmapHours } from "@/components/charts/heatmap-hours"
import { HistogramResponse } from "@/components/charts/histogram-response"
import { BoxPlotDelivery } from "@/components/charts/box-plot-delivery"
import { ScatterBubble } from "@/components/charts/scatter-bubble"
import { HeatmapYear } from "@/components/charts/heatmap-year"
import { FunnelCheckout } from "@/components/charts/funnel-checkout"
import { SankeyVisits } from "@/components/charts/sankey-visits"
import { MapWorld } from "@/components/charts/map-world"
import { MapProvinces } from "@/components/charts/map-provinces"
import { MapVietnam } from "@/components/charts/map-vietnam"
import { CHART_GUIDE } from "@/lib/chart-docs"
import { demoSource } from "@/lib/demo-source"
import { pageMetadata } from "@/lib/page-metadata"
import { CONTAINER } from "@/lib/site"
import { cn } from "@/registry/healing/lib/utils"

export const metadata = pageMetadata(
  "/charts",
  "Charts",
  "Biểu đồ mẫu xếp theo câu hỏi cần trả lời: thay đổi theo thời gian, so sánh, tỉ trọng, phân bố, dòng chảy, địa lý. Mỗi mẫu có mã và lệnh cài."
)

type Example = { slug: string; title: string; chart: ReactNode }

// Nhóm theo câu hỏi cần trả lời, cùng thứ tự với bảng chọn biểu đồ ở trang Chart (src/lib/chart-docs.ts).
const CHARTS: Record<(typeof CHART_GUIDE)[number]["id"], Example[]> = {
  trend: [
    {
      slug: "area-gradient",
      title: "Area: một chuỗi",
      chart: <AreaGradient />,
    },
    { slug: "area-stacked", title: "Area: cộng dồn", chart: <AreaStacked /> },
    {
      slug: "line-multiple",
      title: "Line: chú thích bấm được",
      chart: <LineMultiple />,
    },
    {
      slug: "line-comparison",
      title: "Line: so kỳ trước",
      chart: <LineComparison />,
    },
    { slug: "line-forecast", title: "Line: dự báo", chart: <LineForecast /> },
    { slug: "combo-dual", title: "Combo: hai trục", chart: <ComboDual /> },
    {
      slug: "candlestick-price",
      title: "Candlestick: giá từng phiên",
      chart: <CandlestickPrice />,
    },
    { slug: "spark-table", title: "Spark: trong bảng", chart: <SparkTable /> },
    {
      slug: "tracker-services",
      title: "Tracker: nhiều dịch vụ",
      chart: <TrackerServices />,
    },
  ],
  compare: [
    {
      slug: "bar-default",
      title: "Bar: có nhãn giá trị",
      chart: <BarDefault />,
    },
    { slug: "bar-stacked", title: "Bar: chồng, có sọc", chart: <BarStacked /> },
    { slug: "bar-horizontal", title: "Bar: ngang", chart: <BarHorizontal /> },
    {
      slug: "bar-list-sources",
      title: "Bar list: xếp hạng",
      chart: <BarListSources />,
    },
    {
      slug: "combo-target",
      title: "Combo: so mục tiêu",
      chart: <ComboTarget />,
    },
    {
      slug: "bullet-goals",
      title: "Bullet: nhiều mục tiêu",
      chart: <BulletGoals />,
    },
    {
      slug: "delta-products",
      title: "Delta bar: tăng giảm quanh 0",
      chart: <DeltaProducts />,
    },
    {
      slug: "radar-review",
      title: "Radar: nhiều tiêu chí",
      chart: <RadarReview />,
    },
    {
      slug: "gauge-goals",
      title: "Activity gauge: mục tiêu ngày",
      chart: <GaugeGoals />,
    },
  ],
  part: [
    { slug: "donut-total", title: "Donut: có tổng", chart: <DonutTotal /> },
    { slug: "pie-labels", title: "Pie: nhãn trên lát", chart: <PieLabels /> },
    { slug: "area-percent", title: "Area: tỉ lệ 100%", chart: <AreaPercent /> },
    {
      slug: "category-topics",
      title: "Category bar: vài nhóm",
      chart: <CategoryTopics />,
    },
    { slug: "treemap-cost", title: "Treemap: chi phí", chart: <TreemapCost /> },
    {
      slug: "waterfall-cash",
      title: "Waterfall: dòng tiền",
      chart: <WaterfallCash />,
    },
  ],
  spread: [
    { slug: "heatmap-year", title: "Heatmap: cả năm", chart: <HeatmapYear /> },
    {
      slug: "heatmap-hours",
      title: "Heatmap: ngày và giờ",
      chart: <HeatmapHours />,
    },
    {
      slug: "histogram-response",
      title: "Histogram: thời gian phản hồi",
      chart: <HistogramResponse />,
    },
    {
      slug: "box-plot-delivery",
      title: "Box plot: so các nhóm",
      chart: <BoxPlotDelivery />,
    },
    {
      slug: "scatter-bubble",
      title: "Scatter: bong bóng",
      chart: <ScatterBubble />,
    },
  ],
  flow: [
    {
      slug: "funnel-checkout",
      title: "Funnel: thanh toán",
      chart: <FunnelCheckout />,
    },
    {
      slug: "sankey-visits",
      title: "Sankey: đường tới đăng ký",
      chart: <SankeyVisits />,
    },
  ],
  place: [
    { slug: "map-world", title: "Map: thế giới", chart: <MapWorld /> },
    {
      slug: "map-provinces",
      title: "Map: 34 tỉnh, thành, tiếng Việt",
      chart: <MapProvinces />,
    },
    {
      slug: "map-vietnam",
      title: "Map: địa điểm ở Việt Nam, tiếng Việt",
      chart: <MapVietnam />,
    },
  ],
}

// Thư viện biểu đồ mẫu (CLAUDE.md A12): thẻ Chart card dùng được ngay, mã đọc từ chính tệp mẫu.
export default function ChartsPage() {
  return (
    <div className={cn(CONTAINER, "flex flex-col gap-6xl py-6xl")}>
      <header className="flex flex-col gap-md">
        <h1 className="text-display-sm font-semibold">Charts</h1>
        <p className="max-w-(--paragraph-max-width) text-tertiary">
          Biểu đồ mẫu xếp theo câu hỏi cần trả lời, mỗi mẫu có mã và lệnh cài.
          Cách chọn loại, màu và ngôn ngữ ở trang{" "}
          <Link
            href="/docs/components/chart"
            className="text-brand-secondary underline underline-offset-2"
          >
            Chart
          </Link>
          .
        </p>
        <InstallFirst />
      </header>
      {CHART_GUIDE.map((group) => (
        <section
          key={group.id}
          aria-labelledby={group.id}
          className="flex flex-col gap-xl"
        >
          <h2 id={group.id} className="scroll-mt-20 text-xl font-semibold">
            {group.title}
          </h2>
          {/* Nhóm lẻ: mẫu đầu rộng cả hàng để không hở một nửa. */}
          <ul className="grid gap-3xl desktop:grid-cols-2">
            {CHARTS[group.id].map(({ slug, title, chart }) => (
              <li
                key={slug}
                className="min-w-0 desktop:first:nth-last-[odd]:col-span-2"
              >
                <ChartExample
                  slug={slug}
                  title={title}
                  code={demoSource(slug, "charts")}
                >
                  {chart}
                </ChartExample>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
