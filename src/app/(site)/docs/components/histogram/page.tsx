import {
  AxisChartNotes,
  AxisTicksNote,
  ChartStateNote,
} from "@/components/ChartDocNotes"
import { HistogramBinsDemo, HistogramDemo } from "@/components/ChartStatDemos"
import { ComparisonList } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { AXIS_ROWS, chartCompare, LABEL_ROW, TEXT_ROWS } from "@/lib/chart-docs"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/components/histogram")

const PROPS = [
  LABEL_ROW,
  ["data", "number[] (số đo thô) hoặc { from, to, count }[] (bắt buộc)", ""],
  ...TEXT_ROWS,
  ["bins", "số khoảng mong muốn khi truyền số thô", "theo số mẫu (Rice)"],
  ["showMean", "nét đứt ở trung bình, có nhãn", "true"],
  [
    "mean",
    "trung bình đúng khi truyền khoảng đã đếm",
    "ước lượng từ các khoảng",
  ],
  ["countLabel", "tên của số đếm trong tooltip và bảng", "labels.count"],
  ["color", "màu cột", "chart-1"],
  ...AXIS_ROWS,
] as const

const CODE = `import { Histogram } from "@/components/ui/histogram"

const durations = [
  96, 118, 124, 131, 139, 142, 150, 157, 163, 171, 184, 198, 214, 236, 281, 340,
]

<Histogram
  label="Response time. Most requests take 120 to 220 ms"
  data={durations}
  valueFormatter={(value) => \`\${value} ms\`}
  xAxisLabel="Response time"
  yAxisLabel="Requests"
  countLabel="Requests"
/>`

export default function HistogramPage() {
  return (
    <ComponentDoc
      slug="histogram"
      status="Stable"
      figmaNodeId="17070-3379"
      description={
        <p>
          Biểu đồ tần suất: một chỉ số phân bố thế nào. Truyền số đo thô thì tự
          chia khoảng, hoặc truyền khoảng đã đếm sẵn từ máy chủ.
        </p>
      }
      usage={CODE}
      accessibility={
        <>
          <AxisChartNotes />
          <li>
            Luôn ghi tên hai trục: không có tên thì không biết cột đang đếm gì.
          </li>
        </>
      }
      comparison={
        <ComparisonList
          current="histogram"
          items={chartCompare("histogram", "bar-chart", "box-plot")}
        />
      }
      examples={
        <>
          <Section
            level={3}
            id="raw"
            title="Số đo thô"
            note="Số khoảng theo số mẫu, mép khoảng là số tròn. Nét đứt là trung bình."
          >
            <HistogramDemo />
          </Section>
          <Section
            level={3}
            id="bins"
            title="Số khoảng"
            note="bins: ít khoảng thì mất chi tiết, nhiều khoảng thì nhiễu. Nên từ 5 đến 30."
          >
            <div className="grid gap-4xl desktop:grid-cols-2">
              <HistogramDemo bins={6} />
              <HistogramDemo bins={24} showMean={false} />
            </div>
          </Section>
          <Section
            level={3}
            id="counted"
            title="Đếm sẵn ở máy chủ"
            note="data là các khoảng from, to, count; mean là trung bình đúng."
          >
            <HistogramBinsDemo />
          </Section>
        </>
      }
      api={[{ name: "Histogram", rows: PROPS }]}
      shadcnDiff={
        <>
          <li>
            shadcn không có biểu đồ này. Tên prop giống các biểu đồ khác trong
            Healing UI: label, data, valueFormatter, showLegend, showTooltip.
          </li>
        </>
      }
      figmaDiff={
        <>
          <li>
            Trên hình chỉ đánh dấu trung bình; trung vị và khoảng nhiều nhất đọc
            được ở bảng dữ liệu.
          </li>
          <AxisTicksNote />
          <ChartStateNote />
        </>
      }
    />
  )
}
