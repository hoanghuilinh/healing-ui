import type { Metadata } from "next"

import { AxisChartNotes, ChartStateNote } from "@/components/ChartDocNotes"
import { CandlestickChartDemo } from "@/components/ChartStatDemos"
import { ComparisonList } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { AXIS_ROWS, chartCompare, LABEL_ROW, TEXT_ROWS } from "@/lib/chart-docs"

export const metadata: Metadata = { title: "Candlestick chart" }

const PROPS = [
  LABEL_ROW,
  [
    "data",
    "mỗi phiên: date, open, high, low, close; tối đa 60 phiên (bắt buộc)",
    "",
  ],
  ...TEXT_ROWS,
  [
    "upColor · downColor",
    "màu nến tăng, giảm",
    "chart-positive · chart-negative",
  ],
  ["showLegend", "chú thích tăng, giảm", "true"],
  ...AXIS_ROWS,
  [
    "referenceLine · annotation",
    "đường mục tiêu: value, label · mốc: at, label",
    "",
  ],
] as const

const CODE = `import { CandlestickChart } from "@/components/ui/candlestick-chart"

<CandlestickChart
  label="Share price in November"
  data={[
    { date: "Nov 2", open: 172, high: 172.8, low: 168, close: 168.8 },
    { date: "Nov 3", open: 168.8, high: 171, low: 166, close: 167.3 },
  ]}
/>`

export default function CandlestickChartPage() {
  return (
    <ComponentDoc
      slug="candlestick-chart"
      status="Stable"
      figmaNodeId="17073-3229"
      description={
        <p>
          Biểu đồ nến: giá mở, cao, thấp, đóng của từng phiên. Nến tăng rỗng,
          nến giảm đặc để phân biệt không chỉ bằng màu.
        </p>
      }
      usage={CODE}
      accessibility={
        <>
          <AxisChartNotes />
          <li>
            Rỗng là tăng, đặc là giảm: đọc được khi in đen trắng hoặc mù màu.
          </li>
          <li>Tooltip và bảng ghi đủ bốn giá và mức thay đổi.</li>
        </>
      }
      comparison={
        <ComparisonList
          current="candlestick-chart"
          items={chartCompare("candlestick-chart", "line-chart", "bar-chart")}
        />
      }
      examples={
        <>
          <Section
            level={3}
            id="basic"
            title="Cơ bản"
            note="Trục giá không bắt đầu từ 0 vì điều cần đọc là biến động."
          >
            <CandlestickChartDemo />
          </Section>
          <Section
            level={3}
            id="marks"
            title="Giá mục tiêu và mốc"
            note="referenceLine, annotation."
          >
            <CandlestickChartDemo
              referenceLine={{ value: 185, label: "Target" }}
              annotation={{ at: "Nov 18", label: "Earnings" }}
            />
          </Section>
          <Section
            level={3}
            id="market"
            title="Màu theo thị trường"
            note="Nhật, Hàn, Trung Quốc quen đỏ là tăng: đổi upColor, downColor."
          >
            <CandlestickChartDemo
              upColor="var(--color-chart-negative)"
              downColor="var(--color-chart-positive)"
            />
          </Section>
        </>
      }
      api={[{ name: "CandlestickChart", rows: PROPS }]}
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
          <li>Thân nến tăng tô màu nền để bấc không lộ qua thân.</li>
          <li>
            Khối lượng giao dịch chưa có: đặt một Bar chart thấp ngay bên dưới,
            cùng yAxisWidth thì hai trục X thẳng nhau.
          </li>
          <ChartStateNote />
        </>
      }
    />
  )
}
