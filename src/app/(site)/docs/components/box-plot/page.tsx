import { AxisChartNotes, ChartStateNote } from "@/components/ChartDocNotes"
import { BoxPlotDemo, BoxPlotRawDemo } from "@/components/ChartStatDemos"
import { ComparisonList } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { AXIS_ROWS, chartCompare, LABEL_ROW, TEXT_ROWS } from "@/lib/chart-docs"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/components/box-plot")

const PROPS = [
  LABEL_ROW,
  ["data · index", "mỗi dòng một nhóm · khoá của tên nhóm (bắt buộc)", ""],
  [
    "config",
    "mỗi khoá một chuỗi; giá trị là number[] hoặc BoxSummary (bắt buộc)",
    "",
  ],
  ...TEXT_ROWS,
  [
    "showLegend · interactiveLegend",
    "chú thích · bấm để bật, tắt chuỗi",
    "bật khi có từ 2 chuỗi · false",
  ],
  ["highlight", "khoá chuỗi làm nổi", ""],
  ...AXIS_ROWS,
] as const

const CODE = `import { BoxPlot } from "@/components/ui/box-plot"

<BoxPlot
  label="Delivery time by region. South is fastest"
  index="region"
  data={[
    { region: "North", days: [2, 3, 3, 4, 5, 9] },
    { region: "South", days: [1, 2, 2, 2, 3, 4] },
  ]}
  config={{ days: { label: "Delivery time" } }}
  yAxisLabel="Days"
/>`

export default function BoxPlotPage() {
  return (
    <ComponentDoc
      slug="box-plot"
      status="Stable"
      figmaNodeId="17070-3706"
      description={
        <p>
          Biểu đồ hộp: so phân bố giữa các nhóm. Hộp là nửa số mẫu ở giữa, vạch
          đậm là trung vị, điểm rỗng là số bất thường.
        </p>
      }
      usage={CODE}
      accessibility={
        <>
          <AxisChartNotes />
          <li>
            Người đọc không quen biểu đồ hộp thì thêm một câu giải thích ở mô tả
            thẻ; tooltip ghi đủ tên từng số.
          </li>
        </>
      }
      comparison={
        <ComparisonList
          current="box-plot"
          items={chartCompare("box-plot", "histogram", "bar-chart")}
        />
      }
      examples={
        <>
          <Section
            level={3}
            id="summary"
            title="Tính sẵn ở máy chủ"
            note="Giá trị là { min, q1, median, q3, max, outliers, count }: dùng khi dữ liệu lớn."
          >
            <BoxPlotDemo />
          </Section>
          <Section
            level={3}
            id="raw"
            title="Số thô, hai chuỗi"
            note="Giá trị là number[]: tự tính như QUARTILE.INC của Excel. Nhóm dưới 5 mẫu hiện từng điểm thật thay cho hộp (App của Pilot)."
          >
            <BoxPlotRawDemo />
          </Section>
        </>
      }
      api={[{ name: "BoxPlot", rows: PROPS }]}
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
            Râu dừng ở số xa nhất trong 1,5 lần khoảng tứ phân vị; ngoài đó là
            ngoại lai.
          </li>
          <ChartStateNote />
        </>
      }
    />
  )
}
