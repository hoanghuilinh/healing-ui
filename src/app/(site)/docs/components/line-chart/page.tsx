import {
  LineChartDemo,
  LineChartLabelsDemo,
  LineChartMarksDemo,
} from "@/components/ChartDemos"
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

export const metadata = docMetadata("/docs/components/line-chart")

const PROPS = [
  ...SERIES_ROWS,
  ["curve", "linear · smooth · step", "linear"],
  ["comparison", "kỳ trước, nét đứt: key, label", ""],
  [
    "forecast",
    "vùng dự báo tới cuối trục: from, label, band (khoá của cận dưới, trên)",
    "",
  ],
] as const

const CODE = `import { LineChart } from "@/components/ui/line-chart"

const data = [
  { month: "Aug", organic: 2600 },
  { month: "Sep", organic: 2900 },
  { month: "Oct", organic: 3200, low: 3000, high: 3400 },
  { month: "Nov", organic: 3500, low: 3100, high: 3900 },
]

<LineChart
  label="Organic visits. Forecast above target from October"
  index="month"
  data={data}
  config={{ organic: { label: "Organic" } }}
  referenceLine={{ value: 3100, label: "Target" }}
  forecast={{ from: "Oct", band: ["low", "high"] }}
/>`

export default function LineChartPage() {
  return (
    <ComponentDoc
      slug="line-chart"
      status="Stable"
      figmaNodeId="17050-7631"
      description={
        <p>
          Biểu đồ đường: so xu hướng của một đến vài chuỗi. Có sẵn đường mục
          tiêu, mốc sự kiện, kỳ trước và vùng dự báo.
        </p>
      }
      usage={CODE}
      accessibility={
        <>
          <AxisChartNotes />
          <li>
            Mục chú thích bấm được là button có aria-pressed; luôn còn ít nhất
            một chuỗi hiện.
          </li>
          <li>
            Dữ liệu thiếu để trống, không nối: người xem không tưởng nhầm là có
            số. Điểm mà hai bên đều thiếu số vẫn hiện, bằng một chấm.
          </li>
        </>
      }
      comparison={
        <ComparisonList
          current="line-chart"
          items={chartCompare(
            "line-chart",
            "area-chart",
            "bar-chart",
            "combo-chart",
            "spark-chart"
          )}
        />
      }
      examples={
        <>
          <Section
            level={3}
            id="interactive"
            title="Chú thích bấm được"
            note="interactiveLegend: tắt một chuỗi thì chuỗi còn lại giữ nguyên màu."
          >
            <LineChartDemo />
          </Section>
          <Section
            level={3}
            id="labels"
            title="Tên ở cuối đường"
            note="showDataLabels thay cho chú thích khi các đường tách nhau; highlight làm nổi một chuỗi."
          >
            <LineChartLabelsDemo highlight="paid" />
          </Section>
          <Section
            level={3}
            id="marks"
            title="Mục tiêu, mốc, dự báo"
            note="referenceLine, annotation, forecast có dải thấp, cao, comparison và tên trục."
          >
            <LineChartMarksDemo />
          </Section>
          <Section
            level={3}
            id="curve"
            title="Bậc thang"
            note="curve step: số liệu giữ nguyên rồi đổi hẳn, như giá gói hay tồn kho."
          >
            <LineChartLabelsDemo curve="step" />
          </Section>
        </>
      }
      api={[{ name: "LineChart", rows: PROPS }]}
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
          <li>
            Tên bật, tắt có dữ liệu đi kèm bỏ tiền tố show: showForecast là
            forecast, showReferenceLine là referenceLine, showAnnotation là
            annotation, showComparison là comparison.
          </li>
          <li>
            Nhãn của đường mục tiêu ở đầu trục, không ở cuối, để không đè điểm
            mới nhất.
          </li>
          <AxisTicksNote />
          <ChartStateNote />
        </>
      }
    />
  )
}
