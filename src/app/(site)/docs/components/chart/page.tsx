import {
  ChartColorDemo,
  ChartComposeDemo,
  ChartLegendDemo,
  ChartLocaleDemo,
} from "@/components/ChartDemos"
import { AxisChartNotes, ChartStateNote } from "@/components/ChartDocNotes"
import { ComparisonList } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { CHART_GUIDE } from "@/lib/chart-docs"
import { docMetadata } from "@/lib/page-metadata"
import { CHART_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata = docMetadata("/docs/components/chart")

const CONTAINER = [
  [
    "config",
    "mỗi khoá một chuỗi: label, icon, color hoặc theme { light, dark }; bỏ trống color thì lấy chart-1 đến chart-8 theo thứ tự khoá (bắt buộc)",
    "",
  ],
  ["children", "một biểu đồ của Recharts, màu là var(--color-<khoá>)", ""],
  [
    "className",
    "lớp của vùng vẽ, đổi chiều cao ở đây, ví dụ h-80",
    "cao 262, khung dưới 480 px cao 222",
  ],
  ["initialDimension", "cỡ vẽ trước khi đo được khung (SSR)", "640 × 262"],
] as const

const TOOLTIP = [
  [
    "indicator",
    "square · line · dot · dashed · outline, hoặc hàm theo khoá chuỗi",
    "square",
  ],
  ["valueFormatter", "đổi số thành chữ", "1,234"],
  ["labelFormatter", "đổi tiêu đề", ""],
  ["nameKey", "khoá lấy tên trong dữ liệu (biểu đồ tròn)", ""],
  ["hideLabel · hideIndicator", "bỏ tiêu đề · bỏ hình màu", "false"],
] as const

const LEGEND = [
  ["items", "{ key, label, color, swatch, value, fixed }[] (bắt buộc)", ""],
  ["hidden · onToggle", "khoá đang ẩn · mỗi mục thành nút bật, tắt", ""],
  ["orientation", "horizontal · vertical", "horizontal"],
  [
    "scrollButtons",
    "hàng ngang không xuống dòng, dài hơn khung thì cuộn bằng hai nút",
    "false",
  ],
] as const

const SCALE = [
  ["colors", "CHART_SEQUENTIAL · CHART_DIVERGING", "CHART_SEQUENTIAL"],
  ["low · high", "chữ hai đầu", "Less · More"],
  ["noData", "chữ và màu của phần không có số liệu: label, color", ""],
] as const

const TABLE = [
  ["caption", "tên bảng (bắt buộc)", ""],
  [
    "columns · rows",
    "tiêu đề cột · các hàng, ô đầu là tên hàng (bắt buộc)",
    "",
  ],
] as const

const CODE = `"use client"

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const data = [
  { month: "Jan", in: 4200, out: -2400 },
  { month: "Feb", in: 3900, out: -2800 },
  { month: "Mar", in: 5100, out: -3100 },
]

export function MoneyFlow() {
  return (
    <ChartContainer
      config={{
        in: { label: "Money in", color: "var(--color-chart-positive)" },
        out: { label: "Money out", color: "var(--color-chart-negative)" },
      }}
    >
      <BarChart data={data} stackOffset="sign" accessibilityLayer>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="month" axisLine={false} tickLine={false} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="in" stackId="money" fill="var(--color-in)" />
        <Bar dataKey="out" stackId="money" fill="var(--color-out)" />
      </BarChart>
    </ChartContainer>
  )
}`

const COMPOSITION = `ChartContainer config
└── BarChart, LineChart, PieChart… của recharts
    ├── ChartTooltip content={<ChartTooltipContent />}
    └── ChartLegend content={<ChartLegendContent />}

Dùng riêng được, không cần Recharts (gói chart-base)
├── ChartLegendList, ChartScaleLegend
└── ChartDataTable (bảng cho trình đọc màn hình)`

export default function ChartPage() {
  return (
    <ComponentDoc
      slug="chart"
      status="Stable"
      figmaNodeId="1050-146949"
      description={
        <p>
          Nền chung của mọi biểu đồ và danh mục chọn loại. 23 loại dựng sẵn theo
          Figma, mỗi loại một component, cài riêng từng loại. Cần loại khác thì
          ghép ChartContainer với Recharts như shadcn.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <AxisChartNotes />
          <li>
            Bảng số liệu có sẵn ở biểu đồ dựng sẵn; tự ghép thì thêm
            ChartDataTable.
          </li>
          <li>
            Không phân biệt chuỗi chỉ bằng màu: chú thích, tooltip ghi tên
            chuỗi; Bar chart có pattern để in đen trắng.
          </li>
        </>
      }
      comparison={
        <>
          {CHART_GUIDE.map((group) => (
            <li key={group.id}>
              <span className="font-medium text-primary">{group.title}</span>
              <ul className="flex list-disc flex-col gap-xs py-xs ps-xl">
                <ComparisonList
                  current="chart"
                  items={Object.entries(group.charts)}
                />
              </ul>
            </li>
          ))}
          <li>
            <span className="font-medium text-primary">
              Khung và thành phần không phải biểu đồ
            </span>
            <ul className="flex list-disc flex-col gap-xs py-xs ps-xl">
              <ComparisonList
                current="chart"
                items={[
                  [
                    "chart-card",
                    "thẻ chứa một biểu đồ: tiêu đề, chọn kỳ, trạng thái tải, lỗi.",
                  ],
                  ["metric", "một con số đứng riêng, có thể kèm Spark chart."],
                  [
                    "meter",
                    "một giá trị trong khoảng cho trước, ví dụ dung lượng đã dùng.",
                  ],
                  ["progress", "tiến độ của một việc đang chạy."],
                  ["gantt-chart", "lịch các công việc nối nhau của dự án."],
                ]}
              />
            </ul>
          </li>
        </>
      }
      examples={
        <>
          <Section
            level={3}
            id="compose"
            title="Tự ghép với Recharts"
            note="Khi 23 loại dựng sẵn chưa có: ở đây là thu, chi hai phía của mốc 0."
          >
            <ChartComposeDemo />
          </Section>
          <Section
            level={3}
            id="color"
            title="Màu"
            note="chart-1 đến chart-8 cho danh mục, theo đúng thứ tự khoá trong config. positive, negative, neutral chỉ khi màu mang nghĩa. Hai thang đậm nhạt cho Heatmap, Treemap, bản đồ."
          >
            <ChartColorDemo />
          </Section>
          <Section
            level={3}
            id="legend"
            title="Nhiều chuỗi"
            note="scrollLegend giữ chú thích ở một hàng, cuộn ngang bằng hai nút, nên số chuỗi không đẩy biểu đồ xuống. Không đặt thì chú thích tự xuống dòng."
          >
            <ChartLegendDemo />
          </Section>
          <Section
            level={3}
            id="locale"
            title="Ngôn ngữ"
            note="locale đổi cách viết số; labels đổi chữ có sẵn (Total, Target, No data…). Gói chart-labels có bộ tiếng Việt và tiếng Nhật, dùng chung cho mọi biểu đồ."
          >
            <ChartLocaleDemo />
          </Section>
        </>
      }
      api={[
        { name: "ChartContainer", rows: CONTAINER },
        { name: "ChartTooltipContent", rows: TOOLTIP },
        { name: "ChartLegendList, ChartLegendContent", rows: LEGEND },
        { name: "ChartScaleLegend", rows: SCALE },
        { name: "ChartDataTable", rows: TABLE },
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
            Phần không cần Recharts tách ra gói chart-base, nên Heatmap,
            Treemap, Scatter, bản đồ và các thanh nhỏ không kéo Recharts vào
            trang.
          </li>
        </>
      }
      figmaDiff={
        <>
          <li>
            Biểu đồ co theo khung chứa, không theo màn hình: khung hẹp hơn 480
            thì thấp hơn; không đủ chỗ cho mọi nhãn trục X thì chỉ hiện nhãn
            đầu, cuối.
          </li>
          <ChartStateNote />
        </>
      }
    />
  )
}
