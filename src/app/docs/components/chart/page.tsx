import type { Metadata } from "next"

import {
  AreaChartDemo,
  BarChartDemo,
  BarChartHorizontalDemo,
  ChartCardDemo,
  ChartCardStateDemo,
  ComboChartDemo,
  DonutChartDemo,
  LineChartDemo,
  LineChartMarksDemo,
  SparkChartDemo,
} from "@/components/ChartDemos"
import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { CHART_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata: Metadata = { title: "Chart" }

const CARTESIAN = [
  ["label", "tên biểu đồ cho trình đọc màn hình, nên tóm tắt xu hướng", ""],
  ["data · index", "mảng dữ liệu · khoá của trục danh mục", ""],
  [
    "config",
    "mỗi khoá một chuỗi: label, color hoặc theme; thứ tự khoá quyết định màu chart-1 đến chart-8",
    "",
  ],
  ["valueFormatter", "đổi số thành chữ ở trục, tooltip, bảng", "1,234"],
  ["showLegend", "hiện chú thích", "bật khi có từ 2 chuỗi"],
  ["interactiveLegend", "mục chú thích là nút bật, tắt chuỗi", "false"],
  ["showXAxis · showYAxis · showGridLines · showTooltip", "", "true"],
  ["xAxisLabel · yAxisLabel · yAxisWidth", "tên trục · bề rộng cột nhãn", "56"],
  ["referenceLine", "đường mục tiêu nét đứt: value, label", ""],
  ["annotation", "mốc sự kiện: at, label", ""],
  ["highlight", "khoá chuỗi làm nổi, chuỗi khác mờ 30%", ""],
  ["showDataLabels", "nhãn trực tiếp trên cột hoặc cuối đường", "false"],
  ["animate", "chuyển động lúc vẽ", "false"],
  ["chartClassName", "lớp khung vẽ, thường để đổi chiều cao", ""],
] as const

const TYPES = [
  ["AreaChart: type", "default · stacked · percent", "default"],
  ["AreaChart: fill", "gradient · solid · none", "gradient"],
  ["AreaChart, LineChart: curve", "linear · smooth · step", "linear"],
  ["AreaChart, LineChart: comparison", "kỳ trước, nét đứt: key, label", ""],
  [
    "LineChart: forecast",
    "vùng dự báo: from, label, band (cận dưới, trên)",
    "",
  ],
  ["BarChart: type", "default · stacked · percent", "default"],
  ["BarChart: layout", "hướng của cột: vertical · horizontal", "vertical"],
  ["BarChart: pattern", "sọc chéo trên chuỗi thứ hai, tư", "false"],
  ["ComboChart: lines", "khoá các chuỗi vẽ bằng đường", ""],
  ["ComboChart: barType", "default · stacked", "default"],
  [
    "ComboChart: axis",
    "single · dual (bắt buộc yAxisLabel, rightAxisLabel)",
    "single",
  ],
] as const

const DONUT = [
  ["data", "mỗi dòng một phần: key, value", ""],
  ["variant", "donut · pie", "donut"],
  ["size", "2xs 120 · xs 160 · sm 200 · md 240 · lg 280", "sm"],
  ["centerLabel · centerValue", "chữ giữa vòng (chỉ donut)", ""],
  ["legendPosition", "right · bottom", "right"],
  ["showLegendValue · showDataLabels", "tỉ lệ ở chú thích · trên lát", "false"],
] as const

const SPARK = [
  ["data", "number[]", ""],
  ["type", "area · line · bar", "area"],
  ["trend", "positive · negative · neutral · default", "default"],
  ["size", "sm 80 × 32 · md 112 × 48", "sm"],
  [
    "domain",
    "khoảng [thấp, cao]; đặt giống nhau khi so nhiều hàng",
    "theo data",
  ],
  ["showCurrent", "tô đậm cột cuối (type bar)", "false"],
  ["label", "tên đọc; bỏ trống thì hình là trang trí", ""],
] as const

const CARD = [
  ["title · level · description · icon", "tiêu đề, cấp heading, mô tả", "h3"],
  ["period · action", "chọn kỳ · nút góc phải", ""],
  ["value · delta · note", "số KPI, mức đổi, câu so sánh", ""],
  ["state", "default · loading · empty · error · no-results", "default"],
  ["onRetry · onClearFilters", "nút của state error · no-results", ""],
  ["message", "đổi tiêu đề, mô tả của state", ""],
  ["footer", "nguồn dữ liệu, giờ cập nhật", ""],
] as const

const CODE = `import { AreaChart } from "@/components/ui/cartesian-chart"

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

const COMPOSITION = `Dựng sẵn (cartesian-chart, donut-chart): figure
├── ChartLegendList (chú thích, có thể bấm)
├── ChartContainer (Recharts) + ChartTooltip
└── ChartDataTable (bảng dữ liệu, chỉ trình đọc màn hình)

Tự ghép với Recharts (chart): như shadcn
ChartContainer config
└── LineChart, RadarChart... của recharts
    ├── ChartTooltip content={<ChartTooltipContent />}
    └── ChartLegend content={<ChartLegendContent />}`

const COMPARE: readonly ComparisonItem[] = [
  ["chart", "xu hướng, so sánh, tỉ trọng của một bộ số liệu."],
  ["metric", "một con số đứng riêng, có thể kèm Spark chart."],
  ["meter", "một giá trị trong khoảng cho trước, ví dụ dung lượng đã dùng."],
  ["progress", "tiến độ của một việc đang chạy."],
]

export default function ChartPage() {
  return (
    <ComponentDoc
      slug="chart"
      status="Aligned"
      figmaNodeId="17050:7392"
      description={
        <p>
          Biểu đồ trên nền Recharts, màu lấy từ token chart. AreaChart,
          LineChart, BarChart, ComboChart, DonutChart dựng sẵn theo Figma; cần
          loại khác thì ghép ChartContainer với Recharts như shadcn. SparkChart
          vẽ bằng SVG nên không cần Recharts.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>
            Biểu đồ trục nhận focus: mũi tên trái, phải đưa tooltip qua từng
            điểm và đọc số liệu. Mỗi biểu đồ kèm bảng dữ liệu cho trình đọc màn
            hình.
          </li>
          <li>
            label là tên của biểu đồ; nên nêu ý chính, ví dụ &quot;Visits up 12%
            from January to December&quot;.
          </li>
          <li>
            Không phân biệt chuỗi chỉ bằng màu: có chú thích, tooltip ghi tên
            chuỗi, pattern thêm sọc cho in đen trắng.
          </li>
          <li>
            Chú thích bấm được là button có aria-pressed; luôn còn ít nhất một
            chuỗi hiện.
          </li>
        </>
      }
      comparison={<ComparisonList current="chart" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="area" title="Area chart">
            <AreaChartDemo />
          </Section>
          <Section level={3} id="area-stacked" title="Area chart: cộng dồn">
            <AreaChartDemo type="stacked" curve="smooth" />
          </Section>
          <Section
            level={3}
            id="line"
            title="Line chart"
            note="interactiveLegend: bấm chú thích để bật, tắt chuỗi; màu chuỗi còn lại không đổi."
          >
            <LineChartDemo />
          </Section>
          <Section
            level={3}
            id="line-marks"
            title="Line chart: mục tiêu, mốc, dự báo"
            note="referenceLine, annotation, forecast, comparison và tên trục."
          >
            <LineChartMarksDemo />
          </Section>
          <Section level={3} id="bar" title="Bar chart">
            <BarChartDemo />
          </Section>
          <Section
            level={3}
            id="bar-stacked"
            title="Bar chart: chồng, sọc và nhãn"
            note="pattern giúp phân biệt khi in đen trắng; nhãn là tổng của cột."
          >
            <BarChartDemo type="stacked" pattern showDataLabels />
          </Section>
          <Section level={3} id="bar-percent" title="Bar chart: tỉ lệ 100%">
            <BarChartDemo type="percent" />
          </Section>
          <Section
            level={3}
            id="bar-horizontal"
            title="Bar chart: nằm ngang"
            note="Dùng khi nhãn dài hoặc nhiều danh mục."
          >
            <BarChartHorizontalDemo />
          </Section>
          <Section
            level={3}
            id="combo"
            title="Combo chart: hai trục"
            note="Tỉ lệ giữa hai trục là tuỳ chọn của người vẽ nên dễ gây hiểu nhầm về tương quan. Ưu tiên hai biểu đồ riêng; chỉ dùng dual khi khác đơn vị và luôn ghi tên hai trục."
          >
            <ComboChartDemo />
          </Section>
          <Section level={3} id="donut" title="Donut chart">
            <div className="flex flex-wrap items-start gap-6xl">
              <DonutChartDemo showLegendValue />
              <DonutChartDemo
                variant="pie"
                legendPosition="bottom"
                showDataLabels
              />
            </div>
          </Section>
          <Section
            level={3}
            id="spark"
            title="Spark chart"
            note="Không có trục nên luôn đặt cạnh con số."
          >
            <SparkChartDemo />
          </Section>
          <Section
            level={3}
            id="card"
            title="Chart card"
            note="Khung thẻ cho dashboard: chọn kỳ, số KPI, menu."
          >
            <ChartCardDemo />
          </Section>
          <Section
            level={3}
            id="card-states"
            title="Chart card: trạng thái"
            note="Vùng nội dung giữ nguyên chiều cao."
          >
            <ChartCardStateDemo />
          </Section>
        </>
      }
      api={[
        { name: "AreaChart, LineChart, BarChart, ComboChart", rows: CARTESIAN },
        { name: "Riêng từng loại", rows: TYPES },
        { name: "DonutChart", rows: DONUT },
        { name: "SparkChart", rows: SPARK },
        { name: "ChartCard", rows: CARD },
      ]}
      shadcnMap={CHART_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>
            Màu mặc định chart-1 đến chart-8 theo thứ tự config nên không phải
            khai báo. Màu đặt bằng biến CSS trên khung, không chèn thẻ style;
            theme dùng light-dark().
          </li>
          <li>Không có ChartStyle; thêm ChartLegendList, ChartDataTable.</li>
          <li>
            ChartTooltipContent: indicator nhận square, line, dot, dashed hoặc
            hàm theo chuỗi.
          </li>
        </>
      }
      figmaDiff={
        <>
          <li>
            Tên bật, tắt có dữ liệu đi kèm bỏ tiền tố show: showReferenceLine là
            referenceLine, showAnnotation là annotation, showForecast là
            forecast, showComparison là comparison.
          </li>
          <li>
            Khung hẹp hơn 480 (không phải màn hình) thì trục X chỉ hiện nhãn đầu
            và cuối, nên đặt trong cột hẹp trên desktop vẫn đúng.
          </li>
          <li>
            Các loại Scatter, Heatmap, Funnel, Waterfall, Treemap, Histogram,
            Box plot, Candlestick, Sankey, Map, Radar chưa dựng sẵn.
          </li>
        </>
      }
    />
  )
}
