import { BarChartDemo, BarChartHorizontalDemo } from "@/components/ChartDemos"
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

export const metadata = docMetadata("/docs/components/bar-chart")

const PROPS = [
  ...SERIES_ROWS,
  ["type", "default · stacked · percent", "default"],
  ["layout", "hướng của cột: vertical · horizontal", "vertical"],
  ["pattern", "sọc chéo trên chuỗi thứ hai, tư", "false"],
] as const

const CODE = `import { BarChart } from "@/components/ui/bar-chart"

<BarChart
  label="Visits by country and device"
  index="country"
  layout="horizontal"
  data={[
    { country: "Vietnam", desktop: 2480, mobile: 1440 },
    { country: "Japan", desktop: 1980, mobile: 1210 },
  ]}
  config={{ desktop: { label: "Desktop" }, mobile: { label: "Mobile" } }}
/>`

export default function BarChartPage() {
  return (
    <ComponentDoc
      slug="bar-chart"
      status="Stable"
      figmaNodeId="17050-9018"
      description={
        <p>
          Biểu đồ cột: so độ lớn giữa danh mục hoặc giữa các kỳ. Trục giá trị
          luôn bắt đầu từ 0.
        </p>
      }
      usage={CODE}
      accessibility={
        <>
          <AxisChartNotes />
          <li>
            pattern thêm sọc chéo cho chuỗi thứ hai, thứ tư: phân biệt được khi
            in đen trắng hoặc mù màu.
          </li>
        </>
      }
      comparison={
        <ComparisonList
          current="bar-chart"
          items={chartCompare(
            "bar-chart",
            "bar-list",
            "histogram",
            "waterfall-chart",
            "combo-chart"
          )}
        />
      }
      examples={
        <>
          <Section
            level={3}
            id="type"
            title="Cạnh nhau"
            note="Mỗi danh mục tối đa 3 chuỗi; nhiều hơn thì chồng hoặc tách biểu đồ."
          >
            <BarChartDemo />
          </Section>
          <Section
            level={3}
            id="stacked"
            title="Chồng, có sọc và nhãn"
            note="type stacked, pattern, showDataLabels: số trên đầu cột là tổng."
          >
            <BarChartDemo type="stacked" pattern showDataLabels />
          </Section>
          <Section
            level={3}
            id="percent"
            title="Tỉ lệ 100%"
            note="type percent: chỉ so tỉ trọng."
          >
            <BarChartDemo type="percent" />
          </Section>
          <Section
            level={3}
            id="highlight"
            title="Làm nổi một chuỗi"
            note="highlight: chuỗi khác còn 30%."
          >
            <BarChartDemo highlight="organic" />
          </Section>
          <Section
            level={3}
            id="horizontal"
            title="Nằm ngang"
            note="layout horizontal: khi tên dài hoặc nhiều danh mục."
          >
            <BarChartHorizontalDemo />
          </Section>
        </>
      }
      api={[{ name: "BarChart", rows: PROPS }]}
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
            layout trong Figma là vertical, horizontal theo hướng cột; code giữ
            đúng nghĩa đó (Recharts đặt ngược lại).
          </li>
          <li>
            Nhãn trên cột khi các chuỗi đứng cạnh nhau: chỉ ghi cột cao nhất của
            mỗi nhóm để số không đè nhau.
          </li>
          <AxisTicksNote />
          <ChartStateNote />
        </>
      }
    />
  )
}
