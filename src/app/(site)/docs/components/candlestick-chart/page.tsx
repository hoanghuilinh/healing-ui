import { AxisChartNotes, ChartStateNote } from "@/components/ChartDocNotes"
import { CandlestickChartDemo } from "@/components/ChartStatDemos"
import { ComparisonList } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { AXIS_ROWS, chartCompare, LABEL_ROW, TEXT_ROWS } from "@/lib/chart-docs"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/components/candlestick-chart")

const PROPS = [
  LABEL_ROW,
  [
    "data",
    "mỗi phiên: date, open, high, low, close, volume (tuỳ chọn); tối đa 60 phiên (bắt buộc)",
    "",
  ],
  ...TEXT_ROWS,
  [
    "upColor · downColor",
    "màu nến tăng, giảm",
    "chart-positive · chart-negative",
  ],
  [
    "showVolume",
    "hàng cột khối lượng bên dưới, cùng trục X; mọi phiên đều thiếu volume thì không hiện",
    "false",
  ],
  ["volumeFormatter", "đổi khối lượng thành chữ", "38.2M"],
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
          <li>
            Tooltip và bảng ghi đủ bốn giá, mức thay đổi, và khối lượng khi có
            showVolume.
          </li>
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
            id="volume"
            title="Khối lượng giao dịch"
            note="showVolume: một hàng cột riêng bên dưới, cùng trục X và tooltip. Giá và khối lượng có thang đo khác nhau nên không vẽ chồng lên nhau."
          >
            <CandlestickChartDemo showVolume />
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
          <li>
            Bật showVolume thì biểu đồ tự cao thêm 72 px (Figma: bật xong kéo
            khung cao thêm 72). Cột màu trung tính vì khối lượng không có chiều;
            tăng hay giảm đã thấy ở cây nến ngay phía trên.
          </li>
          <ChartStateNote />
        </>
      }
    />
  )
}
