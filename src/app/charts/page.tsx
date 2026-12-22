import type { Metadata } from "next"
import Link from "next/link"

import { ChartExample } from "@/components/ChartExample"
import { AreaGradient } from "@/components/charts/area-gradient"
import { AreaStacked } from "@/components/charts/area-stacked"
import { AreaPercent } from "@/components/charts/area-percent"
import { LineMultiple } from "@/components/charts/line-multiple"
import { LineComparison } from "@/components/charts/line-comparison"
import { LineForecast } from "@/components/charts/line-forecast"
import { BarDefault } from "@/components/charts/bar-default"
import { BarStacked } from "@/components/charts/bar-stacked"
import { BarHorizontal } from "@/components/charts/bar-horizontal"
import { ComboDual } from "@/components/charts/combo-dual"
import { ComboTarget } from "@/components/charts/combo-target"
import { DonutTotal } from "@/components/charts/donut-total"
import { PieLabels } from "@/components/charts/pie-labels"
import { SparkTable } from "@/components/charts/spark-table"
import { demoSource } from "@/lib/demo-source"
import { CONTAINER } from "@/lib/site"
import { cn } from "@/registry/healing/lib/utils"

export const metadata: Metadata = { title: "Charts" }

const GROUPS = [
  {
    id: "area",
    title: "Area",
    charts: [
      {
        slug: "area-gradient",
        title: "Area: một chuỗi",
        chart: <AreaGradient />,
      },
      { slug: "area-stacked", title: "Area: cộng dồn", chart: <AreaStacked /> },
      {
        slug: "area-percent",
        title: "Area: tỉ lệ 100%",
        chart: <AreaPercent />,
      },
    ],
  },
  {
    id: "line",
    title: "Line",
    charts: [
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
    ],
  },
  {
    id: "bar",
    title: "Bar",
    charts: [
      {
        slug: "bar-default",
        title: "Bar: có nhãn giá trị",
        chart: <BarDefault />,
      },
      {
        slug: "bar-stacked",
        title: "Bar: chồng, có sọc",
        chart: <BarStacked />,
      },
      { slug: "bar-horizontal", title: "Bar: ngang", chart: <BarHorizontal /> },
    ],
  },
  {
    id: "combo",
    title: "Combo",
    charts: [
      { slug: "combo-dual", title: "Combo: hai trục", chart: <ComboDual /> },
      {
        slug: "combo-target",
        title: "Combo: so mục tiêu",
        chart: <ComboTarget />,
      },
    ],
  },
  {
    id: "donut",
    title: "Donut, pie và spark",
    charts: [
      {
        slug: "spark-table",
        title: "Spark: trong bảng",
        chart: <SparkTable />,
      },
      { slug: "donut-total", title: "Donut: có tổng", chart: <DonutTotal /> },
      { slug: "pie-labels", title: "Pie: nhãn trên lát", chart: <PieLabels /> },
    ],
  },
]

// Thư viện biểu đồ mẫu (CLAUDE.md A12): thẻ Chart card dùng được ngay, mã đọc từ chính tệp mẫu.
export default function ChartsPage() {
  return (
    <div className={cn(CONTAINER, "flex flex-col gap-6xl py-6xl")}>
      <header className="flex flex-col gap-md">
        <h1 className="text-display-sm font-semibold">Charts</h1>
        <p className="max-w-(--paragraph-max-width) text-tertiary">
          Biểu đồ mẫu dựng từ{" "}
          <Link
            href="/docs/components/chart"
            className="text-brand-secondary underline underline-offset-2"
          >
            Chart
          </Link>
          . Mỗi mẫu có mã và lệnh cài; mỗi biểu đồ có bảng số liệu ẩn cho trình
          đọc màn hình.
        </p>
      </header>
      {GROUPS.map((group) => (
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
            {group.charts.map(({ slug, title, chart }) => (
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
