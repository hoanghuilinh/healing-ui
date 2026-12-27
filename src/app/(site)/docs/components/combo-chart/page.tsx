import { ComboChartDemo, ComboChartTargetDemo } from "@/components/ChartDemos"
import {
  AxisChartNotes,
  AxisTicksNote,
  ChartStateNote,
} from "@/components/ChartDocNotes"
import { ComparisonList } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { chartCompare, SERIES_ROWS } from "@/lib/chart-docs"
import { docMetadata } from "@/lib/page-metadata"
import { CHART_PREBUILT_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata = docMetadata("/docs/components/combo-chart")

const PROPS = [
  ...SERIES_ROWS,
  ["lines", "khoá các chuỗi vẽ bằng đường, còn lại là cột (bắt buộc)", ""],
  ["barType", "default · stacked", "default"],
  ["axis", "single · dual (bắt buộc yAxisLabel, rightAxisLabel)", "single"],
  [
    "lineValueFormatter",
    "đổi số của đường khi axis dual, ví dụ thêm %",
    "valueFormatter",
  ],
] as const

const CODE = `import { ComboChart } from "@/components/ui/combo-chart"

<ComboChart
  label="Sales beat the target in Q2 and Q4"
  index="quarter"
  data={[
    { quarter: "Q1", sales: 240, target: 250 },
    { quarter: "Q2", sales: 310, target: 280 },
  ]}
  config={{ sales: { label: "Sales" }, target: { label: "Target" } }}
  lines={["target"]}
/>`

export default function ComboChartPage() {
  return (
    <ComponentDoc
      slug="combo-chart"
      status="Stable"
      figmaNodeId="17050-9987"
      description={
        <p>
          Cột và đường trên cùng một trục danh mục: số lượng dạng cột, mục tiêu
          hoặc tỉ lệ dạng đường.
        </p>
      }
      usage={CODE}
      accessibility={
        <>
          <AxisChartNotes />
          <li>
            Hai trục thì bắt buộc có yAxisLabel và rightAxisLabel: không có tên
            trục, người xem không biết đọc số nào ở bên nào.
          </li>
          <li>
            Dữ liệu thiếu thì đường để trống, không nối. Điểm mà hai bên đều
            thiếu số vẫn hiện, bằng một chấm.
          </li>
        </>
      }
      comparison={
        <ComparisonList
          current="combo-chart"
          items={chartCompare("combo-chart", "line-chart", "bar-chart")}
        />
      }
      examples={
        <>
          <Section
            level={3}
            id="single"
            title="Một trục"
            note="Cột chồng và đường cùng đơn vị (barType stacked)."
          >
            <ComboChartTargetDemo />
          </Section>
          <Section
            level={3}
            id="dual"
            title="Hai trục"
            note="Chỉ dùng khi khác đơn vị. Tỉ lệ giữa hai trục do người vẽ chọn nên dễ gợi ý một mối liên quan không có thật; ưu tiên hai biểu đồ riêng."
          >
            <ComboChartDemo />
          </Section>
        </>
      }
      api={[{ name: "ComboChart", rows: PROPS }]}
      shadcnMap={CHART_PREBUILT_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>
            shadcn không có component dựng sẵn: mỗi biểu đồ là một ví dụ ghép
            Recharts để chép mã. Healing UI gói sẵn trục, tooltip, chú thích,
            bảng số liệu; cần khác hẳn thì vẫn ghép được với Chart.
          </li>
        </>
      }
      figmaDiff={
        <>
          <li>Đường có viền nền 2 px để tách khỏi cột phía sau.</li>
          <li>
            Hai trục dùng cùng số khoảng nên các mốc nằm trên cùng một đường
            lưới.
          </li>
          <AxisTicksNote />
          <ChartStateNote />
        </>
      }
    />
  )
}
