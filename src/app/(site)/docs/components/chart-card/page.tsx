import { ChartCardDemo, ChartCardStateDemo } from "@/components/ChartDemos"
import { ChartStateNote } from "@/components/ChartDocNotes"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/components/chart-card")

const PROPS = [
  ["title · level", "tiêu đề (bắt buộc) · cấp heading 2 đến 6", "· 3"],
  ["description · icon", "mô tả · icon 20 trước tiêu đề", ""],
  ["period · action", "chọn kỳ · nút góc phải", ""],
  [
    "value · delta · note",
    "số chính · mức đổi: value, direction, positive · câu so sánh",
    "",
  ],
  ["state", "default · loading · empty · error · no-results", "default"],
  ["onRetry · onClearFilters", "nút của state error · no-results", ""],
  ["message", "đổi tiêu đề, mô tả của state đang hiện", ""],
  [
    "contentMinHeight",
    "chiều cao tối thiểu của vùng nội dung, px; đặt nhỏ hơn cho nội dung thấp như Bar list, phễu ngang",
    "294, dưới 768 là 222",
  ],
  ["footer", "nguồn dữ liệu, giờ cập nhật", ""],
  [
    "labels",
    "đổi chữ có sẵn chỉ cho thẻ này; dùng chung nhóm chữ chart với các biểu đồ",
    "theo LabelsProvider, rồi tiếng Anh",
  ],
] as const

const CODE = `"use client"

import * as React from "react"
import { AreaChart } from "@/components/ui/area-chart"
import { ChartCard } from "@/components/ui/chart-card"

const data = [
  { month: "Oct", direct: 8200, search: 6100 },
  { month: "Nov", direct: 9400, search: 7300 },
  { month: "Dec", direct: 10100, search: 9200 },
]

export function WebsiteVisits() {
  // loading, error, empty: thẻ giữ nguyên chiều cao, chỉ thay phần biểu đồ.
  const [state, setState] = React.useState<"default" | "loading" | "error">(
    "default"
  )

  return (
    <ChartCard
      title="Website visits"
      value="28,640"
      delta={{ value: "+12%", direction: "up" }}
      note="vs last period"
      state={state}
      onRetry={() => setState("loading")}
    >
      <AreaChart
        label="Website visits by channel"
        data={data}
        index="month"
        config={{ direct: { label: "Direct" }, search: { label: "Search" } }}
      />
    </ChartCard>
  )
}`

const COMPOSITION = `section (tên là tiêu đề)
├── icon, title, description
├── period, action
├── value, delta, note
├── biểu đồ, hoặc thông báo của state
└── footer`

export default function ChartCardPage() {
  return (
    <ComponentDoc
      slug="chart-card"
      status="Stable"
      figmaNodeId="17062-3959"
      description={
        <p>
          Khung thẻ cho một biểu đồ trong dashboard: tiêu đề, chọn kỳ, số chính,
          mức đổi, và các trạng thái đang tải, rỗng, lỗi, lọc không ra kết quả.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>
            Là section có tên theo tiêu đề. level đặt cấp heading cho khớp
            trang.
          </li>
          <li>
            Trạng thái nằm trong vùng role status nên được đọc khi đổi (đang
            tải, lỗi); biểu đồ nằm ngoài vùng này.
          </li>
          <li>
            Bấm Try again hay Clear filters thì focus chuyển về vùng nội dung
            của thẻ, không rơi về đầu trang khi nút biến mất.
          </li>
        </>
      }
      examples={
        <>
          <Section
            level={3}
            id="default"
            title="Cơ bản"
            note="period nhận Segmented control, action nhận nút menu."
          >
            <ChartCardDemo />
          </Section>
          <Section
            level={3}
            id="states"
            title="Trạng thái"
            note="Vùng nội dung giữ nguyên chiều cao nên trang không nhảy khi dữ liệu về."
          >
            <ChartCardStateDemo />
          </Section>
        </>
      }
      api={[{ name: "ChartCard", rows: PROPS }]}
      shadcnDiff={
        <>
          <li>
            shadcn ghép Card với ChartContainer trong từng ví dụ. Chart card gói
            sẵn bố cục và các trạng thái; vẫn dùng Card được khi cần khác hẳn.
          </li>
        </>
      }
      figmaDiff={
        <>
          <ChartStateNote />
        </>
      }
    />
  )
}
