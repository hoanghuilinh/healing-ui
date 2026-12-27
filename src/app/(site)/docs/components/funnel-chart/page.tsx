import { MarksChartNotes, ChartStateNote } from "@/components/ChartDocNotes"
import {
  FunnelChartDemo,
  FunnelChartProblemDemo,
} from "@/components/ChartShapeDemos"
import { ComparisonList } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { chartCompare, LABEL_ROW, SERVER_TEXT_ROWS } from "@/lib/chart-docs"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/components/funnel-chart")

const PROPS = [
  LABEL_ROW,
  [
    "data",
    "mỗi bước: label, value, color; đúng thứ tự, cùng đơn vị (bắt buộc)",
    "",
  ],
  ...SERVER_TEXT_ROWS,
  ["layout", "vertical · horizontal", "vertical"],
  ["showConversion", "tỉ lệ so với bước ngay trước", "true"],
  ["showTooltip", "tooltip, có thêm tỉ lệ so với bước đầu", "true"],
] as const

const CODE = `import { FunnelChart } from "@/components/ui/funnel-chart"

<FunnelChart
  label="From visit to paid plan. The largest drop is at sign up"
  data={[
    { label: "Visited", value: 12840 },
    { label: "Signed up", value: 5010 },
    { label: "Activated", value: 2310 },
    { label: "Paid", value: 968 },
  ]}
/>`

export default function FunnelChartPage() {
  return (
    <ComponentDoc
      slug="funnel-chart"
      status="Stable"
      figmaNodeId="17065-3240"
      description={
        <p>
          Phễu chuyển đổi: còn lại bao nhiêu người sau từng bước và rơi nhiều
          nhất ở đâu.
        </p>
      }
      usage={CODE}
      accessibility={
        <>
          <MarksChartNotes />
          <li>Số lượng và tỉ lệ luôn hiện bằng chữ, không cần trỏ.</li>
        </>
      }
      comparison={
        <ComparisonList
          current="funnel-chart"
          items={chartCompare(
            "funnel-chart",
            "sankey-chart",
            "bar-chart",
            "waterfall-chart"
          )}
        />
      }
      examples={
        <>
          <Section
            level={3}
            id="vertical"
            title="Dọc"
            note="Cột trên nền 100%. Khung hẹp hơn 480 tự chuyển thành ngang."
          >
            <FunnelChartDemo />
          </Section>
          <Section
            level={3}
            id="horizontal"
            title="Ngang"
            note="layout horizontal: thanh căn giữa thu hẹp dần, hợp với cột hẹp."
          >
            <FunnelChartDemo layout="horizontal" className="max-w-150" />
          </Section>
          <Section
            level={3}
            id="problem"
            title="Chỉ ra bước có vấn đề"
            note="color của một bước. showConversion ghi tỉ lệ so với bước ngay trước."
          >
            <FunnelChartProblemDemo />
          </Section>
        </>
      }
      api={[{ name: "FunnelChart", rows: PROPS }]}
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
            Khung hẹp tự đổi sang layout horizontal, không cần đặt breakpoint.
          </li>
          <ChartStateNote />
        </>
      }
    />
  )
}
