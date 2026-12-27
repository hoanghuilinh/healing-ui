import { MarksChartNotes, ChartStateNote } from "@/components/ChartDocNotes"
import { ActivityGaugeDemo } from "@/components/ChartShapeDemos"
import { ComparisonList } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { chartCompare, LABEL_ROW } from "@/lib/chart-docs"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/components/activity-gauge")

const PROPS = [
  LABEL_ROW,
  [
    "data",
    "mỗi vòng: key, value, max (100); từ ngoài vào trong, tối đa 3 (bắt buộc)",
    "",
  ],
  ["config", "label, color của từng key (bắt buộc)", ""],
  ["size", "xs 160 · sm 200 · md 240 · lg 280", "xs"],
  ["centerLabel · centerValue", "chữ và số ở giữa", ""],
  [
    "showLegend · legendPosition",
    "chú thích · bottom hoặc right",
    "true · bottom",
  ],
  ["showLegendValue", "số liệu sau nhãn chú thích", "false"],
  ["showTooltip", "tooltip", "true"],
  ["valueFormatter", "(value, max) thành chữ", "phần trăm"],
  [
    "locale · labels",
    "ngôn ngữ của số · đổi chữ có sẵn",
    '"en-US" · tiếng Anh',
  ],
] as const

const CODE = `import { ActivityGauge } from "@/components/ui/activity-gauge"

<ActivityGauge
  label="Daily goals: move 84%, exercise 70%, stand 58%"
  data={[
    { key: "move", value: 420, max: 500 },
    { key: "exercise", value: 21, max: 30 },
    { key: "stand", value: 7, max: 12 },
  ]}
  config={{
    move: { label: "Move" },
    exercise: { label: "Exercise" },
    stand: { label: "Stand" },
  }}
  showLegendValue
/>`

export default function ActivityGaugePage() {
  return (
    <ComponentDoc
      slug="activity-gauge"
      status="Stable"
      figmaNodeId="1078-155"
      description={
        <p>
          Vài vòng tiến độ lồng nhau: mỗi vòng một chỉ số đã đi được bao nhiêu
          phần tới mục tiêu của nó. Một chỉ số thì dùng Progress dạng tròn.
        </p>
      }
      usage={CODE}
      accessibility={
        <>
          <MarksChartNotes />
          <li>
            showLegendValue ghi phần trăm bằng chữ cạnh chú thích, không phải
            ước lượng độ dài cung.
          </li>
        </>
      }
      comparison={
        <ComparisonList
          current="activity-gauge"
          items={[
            ...chartCompare(
              "activity-gauge",
              "radar-chart",
              "bullet-chart",
              "donut-chart"
            ),
            ["progress", "một chỉ số tới 100%, dạng thanh hoặc tròn."],
            ["meter", "một giá trị trong khoảng, có các vùng thấp, cao."],
          ]}
        />
      }
      examples={
        <>
          <Section
            level={3}
            id="size"
            title="Size"
            note="xs 160, sm 200, md 240, lg 280."
          >
            <div className="flex flex-wrap items-end gap-4xl">
              {(["xs", "sm", "md", "lg"] as const).map((size) => (
                <ActivityGaugeDemo key={size} size={size} />
              ))}
            </div>
          </Section>
          <Section
            level={3}
            id="legend"
            title="Chú thích có số, bên phải"
            note="legendPosition right, showLegendValue."
          >
            <ActivityGaugeDemo legendPosition="right" showLegendValue />
          </Section>
        </>
      }
      api={[{ name: "ActivityGauge", rows: PROPS }]}
      shadcnDiff={
        <>
          <li>
            shadcn có ví dụ Radial chart ghép RadialBarChart của Recharts.
            Healing UI vẽ bằng SVG, mỗi vòng có mục tiêu riêng.
          </li>
        </>
      }
      figmaDiff={
        <>
          <li>Giá trị vượt max thì vòng đầy, số vẫn ghi đúng (ví dụ 120%).</li>
          <ChartStateNote />
        </>
      }
    />
  )
}
