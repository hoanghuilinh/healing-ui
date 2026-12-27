import { AreaChartDemo, AreaChartMarksDemo } from "@/components/ChartDemos"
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

export const metadata = docMetadata("/docs/components/area-chart")

const PROPS = [
  ...SERIES_ROWS,
  ["type", "default · stacked · percent", "default"],
  ["fill", "gradient · solid (30%) · none (chỉ còn nét)", "gradient"],
  ["curve", "linear · smooth · step", "linear"],
  ["comparison", "kỳ trước, nét đứt: key, label (chỉ với type default)", ""],
] as const

const CODE = `import { AreaChart } from "@/components/ui/area-chart"

<AreaChart
  label="Website visits by channel, January to March"
  index="month"
  data={[
    { month: "Jan", organic: 2890, paid: 2338 },
    { month: "Feb", organic: 2756, paid: 2103 },
    { month: "Mar", organic: 3322, paid: 2194 },
  ]}
  config={{
    organic: { label: "Organic" },
    paid: { label: "Paid" },
  }}
/>`

const COMPOSITION = `figure
├── ChartLegendList (từ 2 chuỗi)
├── vùng vẽ Recharts: lưới, trục, vùng, tooltip
└── bảng số liệu ẩn`

export default function AreaChartPage() {
  return (
    <ComponentDoc
      slug="area-chart"
      status="Stable"
      figmaNodeId="17050-7392"
      description={
        <p>
          Biểu đồ vùng: xu hướng theo thời gian có nhấn vào độ lớn. Nhiều chuỗi
          thì cộng dồn, hoặc đổi sang tỉ lệ 100%.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <AxisChartNotes />
          <li>
            Không phân biệt chuỗi chỉ bằng màu: chú thích và tooltip đều ghi tên
            chuỗi.
          </li>
          <li>
            Dữ liệu thiếu để trống, không nối. Điểm mà hai bên đều thiếu số vẫn
            hiện, bằng một chấm.
          </li>
        </>
      }
      comparison={
        <ComparisonList
          current="area-chart"
          items={chartCompare(
            "area-chart",
            "line-chart",
            "bar-chart",
            "spark-chart"
          )}
        />
      }
      examples={
        <>
          <Section
            level={3}
            id="type"
            title="Cạnh nhau"
            note="type mặc định: các vùng đè nhau nên nền nhạt 12%, một chuỗi thì 30%."
          >
            <AreaChartDemo />
          </Section>
          <Section
            level={3}
            id="stacked"
            title="Cộng dồn"
            note="type stacked: đường trên cùng là tổng. curve smooth không vẽ vượt quá điểm dữ liệu."
          >
            <AreaChartDemo type="stacked" curve="smooth" />
          </Section>
          <Section
            level={3}
            id="percent"
            title="Tỉ lệ 100%"
            note="type percent: chỉ còn tỉ trọng, không so được tổng giữa các tháng."
          >
            <AreaChartDemo type="percent" fill="solid" />
          </Section>
          <Section
            level={3}
            id="marks"
            title="So kỳ trước, mục tiêu, mốc"
            note="comparison, referenceLine, annotation."
          >
            <AreaChartMarksDemo />
          </Section>
        </>
      }
      api={[{ name: "AreaChart", rows: PROPS }]}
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
            Tên bật, tắt có dữ liệu đi kèm bỏ tiền tố show: showReferenceLine là
            referenceLine, showAnnotation là annotation, showComparison là
            comparison.
          </li>
          <li>
            Khung hẹp hơn 480 (không phải màn hình) thì thấp hơn; không đủ chỗ
            cho mọi nhãn trục X thì chỉ hiện nhãn đầu, cuối.
          </li>
          <AxisTicksNote />
          <ChartStateNote />
        </>
      }
    />
  )
}
