import { MarksChartNotes, ChartStateNote } from "@/components/ChartDocNotes"
import {
  RadarChartDemo,
  RadarChartSingleDemo,
} from "@/components/ChartShapeDemos"
import { ComparisonList } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { chartCompare, LABEL_ROW, SERVER_TEXT_ROWS } from "@/lib/chart-docs"
import { docMetadata } from "@/lib/page-metadata"
import { CHART_PREBUILT_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata = docMetadata("/docs/components/radar-chart")

const PROPS = [
  LABEL_ROW,
  [
    "data · index",
    "mỗi dòng một tiêu chí · khoá của tên tiêu chí (bắt buộc)",
    "",
  ],
  ["config", "mỗi khoá một đối tượng, tối đa 3 (bắt buộc)", ""],
  ...SERVER_TEXT_ROWS,
  ["max", "giá trị ở vòng ngoài cùng", "số tròn trên số lớn nhất"],
  [
    "showLegend · legendPosition",
    "chú thích · bottom hoặc right",
    "bật khi có từ 2 chuỗi · bottom",
  ],
  ["showGridLines", "các vòng và tia", "true"],
  ["showTickLabels", "số ở các vòng, trên trục đầu tiên", "false"],
  ["showTooltip", "tooltip", "true"],
] as const

const CODE = `import { RadarChart } from "@/components/ui/radar-chart"

<RadarChart
  label="Review score by criteria. We lead on support"
  index="criteria"
  max={100}
  data={[
    { criteria: "Quality", ours: 88, rival: 72 },
    { criteria: "Speed", ours: 74, rival: 86 },
    { criteria: "Support", ours: 92, rival: 64 },
    { criteria: "Price", ours: 61, rival: 80 },
    { criteria: "Security", ours: 85, rival: 78 },
  ]}
  config={{
    ours: { label: "Our app" },
    rival: { label: "Market average" },
  }}
/>`

export default function RadarChartPage() {
  return (
    <ComponentDoc
      slug="radar-chart"
      status="Stable"
      figmaNodeId="1084-7362"
      description={
        <p>
          Biểu đồ mạng nhện: so một đến ba đối tượng theo 5 đến 8 tiêu chí cùng
          thang điểm. Nhìn ra ngay chỗ mạnh, chỗ yếu.
        </p>
      }
      usage={CODE}
      accessibility={
        <>
          <MarksChartNotes />
          <li>
            Mỗi tiêu chí là một điểm dừng của phím mũi tên, đọc đủ số của mọi
            chuỗi.
          </li>
        </>
      }
      comparison={
        <ComparisonList
          current="radar-chart"
          items={chartCompare("radar-chart", "bar-chart", "activity-gauge")}
        />
      }
      examples={
        <>
          <Section
            level={3}
            id="basic"
            title="Hai đối tượng"
            note="Chuỗi đầu trong config vẽ trên cùng."
          >
            <RadarChartDemo />
          </Section>
          <Section
            level={3}
            id="legend"
            title="Chú thích bên phải, số ở vòng"
            note="legendPosition right (khung hẹp thì xuống dưới), showTickLabels."
          >
            <RadarChartDemo legendPosition="right" showTickLabels />
          </Section>
          <Section
            level={3}
            id="single"
            title="Một đối tượng"
            note="Một chuỗi thì không cần chú thích."
          >
            <RadarChartSingleDemo />
          </Section>
        </>
      }
      api={[{ name: "RadarChart", rows: PROPS }]}
      shadcnMap={CHART_PREBUILT_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>
            shadcn ghép RadarChart của Recharts trong ChartContainer. Healing UI
            vẽ bằng SVG nên không cần Recharts và chạy được ở Server Component.
          </li>
        </>
      }
      figmaDiff={
        <>
          <li>Tên tiêu chí xuống dòng khi khung hẹp, không bị cắt.</li>
          <li>
            Tiêu chí thiếu số thì hình hở ở đó, không kéo về tâm, để không nhầm
            với số 0. Điểm không nối được với điểm nào (chỉ có một, hai tiêu
            chí, hoặc hai bên đều thiếu số) hiện bằng một chấm.
          </li>
          <ChartStateNote />
        </>
      }
    />
  )
}
