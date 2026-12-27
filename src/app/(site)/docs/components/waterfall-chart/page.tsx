import {
  AxisChartNotes,
  AxisTicksNote,
  ChartStateNote,
} from "@/components/ChartDocNotes"
import {
  WaterfallChartCostDemo,
  WaterfallChartDemo,
  WaterfallChartSubtotalDemo,
} from "@/components/ChartStatDemos"
import { ComparisonList } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { AXIS_ROWS, chartCompare, LABEL_ROW, TEXT_ROWS } from "@/lib/chart-docs"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/components/waterfall-chart")

const PROPS = [
  LABEL_ROW,
  [
    "data",
    "mỗi khoản: label, value (âm là giảm), total; tối đa 12 khoản (bắt buộc)",
    "",
  ],
  ...TEXT_ROWS,
  ["showConnectors", "nét đứt nối số dư sang cột sau", "true"],
  ["showDataLabels", "số có dấu trên từng cột", "false"],
  ["isIncreasePositive", "false khi khoản tăng là xấu", "true"],
  ["showLegend", "chú thích tăng, giảm, tổng", "true"],
  ...AXIS_ROWS,
  ["referenceLine", "đường mục tiêu nét đứt: value, label", ""],
] as const

const CODE = `import { WaterfallChart } from "@/components/ui/waterfall-chart"

<WaterfallChart
  label="Cash flow this quarter. The balance falls from 4,200 to 3,400"
  data={[
    { label: "Start", value: 4200, total: true },
    { label: "Sales", value: 1800 },
    { label: "Costs", value: -2600 },
    { label: "End", total: true },
  ]}
/>`

export default function WaterfallChartPage() {
  return (
    <ComponentDoc
      slug="waterfall-chart"
      status="Stable"
      figmaNodeId="17070-3062"
      description={
        <p>
          Biểu đồ thác nước: từ số đầu kỳ, cộng trừ từng khoản, tới số cuối kỳ.
          Trả lời câu hỏi khoản nào làm tổng thay đổi.
        </p>
      }
      usage={CODE}
      accessibility={
        <>
          <AxisChartNotes />
          <li>
            Tăng, giảm, tổng có chú thích và tooltip ghi bằng chữ; nhãn trên cột
            có dấu + hoặc −.
          </li>
          <li>Bảng ẩn có cột số dư sau từng khoản.</li>
        </>
      }
      comparison={
        <ComparisonList
          current="waterfall-chart"
          items={chartCompare("waterfall-chart", "bar-chart", "area-chart")}
        />
      }
      examples={
        <>
          <Section
            level={3}
            id="basic"
            title="Cơ bản"
            note="Cột cuối chỉ cần total: true, tổng tự cộng từ các khoản trước."
          >
            <WaterfallChartDemo />
          </Section>
          <Section
            level={3}
            id="subtotal"
            title="Tổng giữa chừng"
            note="total: true đặt ở đâu cũng được: lãi gộp rồi lãi ròng. showDataLabels ghi số trên từng cột."
          >
            <WaterfallChartSubtotalDemo />
          </Section>
          <Section
            level={3}
            id="cost"
            title="Khi tăng là xấu"
            note="isIncreasePositive={false}: chi phí tăng thì đỏ, giảm thì xanh. showConnectors={false} bỏ nét nối."
          >
            <WaterfallChartCostDemo />
          </Section>
        </>
      }
      api={[{ name: "WaterfallChart", rows: PROPS }]}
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
            Quá 12 khoản thì gộp khoản nhỏ vào Other: component không tự gộp vì
            không biết khoản nào quan trọng.
          </li>
          <AxisTicksNote />
          <ChartStateNote />
        </>
      }
    />
  )
}
