import { DonutChartDemo } from "@/components/ChartDemos"
import { AxisChartNotes, ChartStateNote } from "@/components/ChartDocNotes"
import { ComparisonList } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { chartCompare, LABEL_ROW, TEXT_ROWS } from "@/lib/chart-docs"
import { docMetadata } from "@/lib/page-metadata"
import { CHART_PREBUILT_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata = docMetadata("/docs/components/donut-chart")

const PROPS = [
  LABEL_ROW,
  [
    "data",
    "mỗi dòng một phần: key, value; phần nhỏ gộp vào Other (bắt buộc)",
    "",
  ],
  ["config", "label, color của từng key (bắt buộc)", ""],
  ...TEXT_ROWS,
  ["variant", "donut · pie", "donut"],
  ["size", "2xs 120 · xs 160 · sm 200 · md 240 · lg 280", "sm"],
  ["centerLabel · centerValue", "chữ giữa vòng (chỉ donut)", ""],
  [
    "showLegend · legendPosition",
    "hiện chú thích · right hoặc bottom",
    "true · right",
  ],
  ["showLegendValue", "tỉ lệ sau nhãn chú thích", "false"],
  ["showDataLabels", "tỉ lệ trên lát từ 8%, dùng từ size sm", "false"],
  ["showTooltip", "tooltip khi trỏ vào lát", "true"],
  ["highlight", "khoá lát làm nổi", ""],
] as const

const CODE = `import { DonutChart } from "@/components/ui/donut-chart"

<DonutChart
  label="Sessions by platform: desktop 42%, mobile 43%, other 15%"
  data={[
    { key: "desktop", value: 420 },
    { key: "mobile", value: 430 },
    { key: "other", value: 150 },
  ]}
  config={{
    desktop: { label: "Desktop" },
    mobile: { label: "Mobile" },
    other: { label: "Other", color: "var(--color-chart-neutral)" },
  }}
  centerLabel="Total"
  centerValue="1,000"
  showLegendValue
/>`

export default function DonutChartPage() {
  return (
    <ComponentDoc
      slug="donut-chart"
      status="Stable"
      figmaNodeId="1084-114"
      description={
        <p>
          Tỉ trọng của tối đa 7 phần trong một tổng. variant pie là hình tròn
          đặc.
        </p>
      }
      usage={CODE}
      accessibility={
        <>
          <AxisChartNotes />
          <li>
            Tỉ lệ ghi bằng chữ ở chú thích (showLegendValue) để không phải ước
            lượng góc.
          </li>
        </>
      }
      comparison={
        <ComparisonList
          current="donut-chart"
          items={chartCompare(
            "donut-chart",
            "treemap",
            "category-bar",
            "bar-chart"
          )}
        />
      }
      examples={
        <>
          <Section
            level={3}
            id="donut"
            title="Donut"
            note="centerLabel, centerValue ở giữa; showLegendValue ghi tỉ lệ ngay ở chú thích."
          >
            <DonutChartDemo showLegendValue />
          </Section>
          <Section
            level={3}
            id="pie"
            title="Pie"
            note="variant pie, legendPosition bottom. showDataLabels: nhãn trên lát từ 8% trở lên."
          >
            <DonutChartDemo
              variant="pie"
              legendPosition="bottom"
              showDataLabels
            />
          </Section>
          <Section
            level={3}
            id="size"
            title="Size"
            note="2xs 120, xs 160, sm 200, md 240, lg 280."
          >
            <div className="flex flex-wrap items-end gap-4xl">
              {(["2xs", "xs", "sm", "md", "lg"] as const).map((size) => (
                <DonutChartDemo key={size} size={size} showLegend={false} />
              ))}
            </div>
          </Section>
          <Section
            level={3}
            id="highlight"
            title="Làm nổi một phần"
            note="highlight: phần khác còn 30%."
          >
            <DonutChartDemo highlight="safari" showLegendValue />
          </Section>
        </>
      }
      api={[{ name: "DonutChart", rows: PROPS }]}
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
          <li>Tỉ lệ tính từ value, không phải nhập tay; tổng luôn là 100%.</li>
          <li>
            Chỉ một phần có số thì vòng liền, không có khe. Tổng bằng 0 thì còn
            vòng trống màu xám, chữ ở giữa vẫn hiện.
          </li>
          <ChartStateNote />
        </>
      }
    />
  )
}
