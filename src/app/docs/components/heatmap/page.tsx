import type { Metadata } from "next"

import { MarksChartNotes, ChartStateNote } from "@/components/ChartDocNotes"
import {
  CalendarHeatmapDemo,
  HeatmapDemo,
  HeatmapDivergingDemo,
} from "@/components/ChartShapeDemos"
import { ComparisonList } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { chartCompare, LABEL_ROW, TEXT_ROWS } from "@/lib/chart-docs"

export const metadata: Metadata = { title: "Heatmap" }

const PROPS = [
  LABEL_ROW,
  ["valueLabel", "tên của con số trong tooltip và bảng", "labels.value"],
  ...TEXT_ROWS,
  ["domain", "khoảng [thấp, cao] của thang màu", "0 đến số lớn nhất"],
  [
    "showLegend",
    "thang màu từ ít đến nhiều; chữ là labels.less, labels.more",
    "true",
  ],
  ["showLabels", "nhãn hàng, cột, tháng", "true"],
  ["showTooltip", "tooltip", "true"],
] as const

const PROPS_2 = [
  ["rows · columns", "nhãn hàng, nhãn cột (bắt buộc)", ""],
  ["data", "data[hàng][cột]; null là không có số liệu (bắt buộc)", ""],
  ["scale", "sequential · diverging", "sequential"],
  ["columnLabelStep", "cách mấy cột ghi một nhãn", "tối đa 8 nhãn"],
] as const

const PROPS_3 = [
  ["data", '{ date: "YYYY-MM-DD", value }[] (bắt buộc)', ""],
  ["from · to", "ngày đầu, ngày cuối", "theo data"],
  ["weekStartsOn", "hàng đầu là 0 Chủ nhật · 1 thứ Hai", "0"],
] as const

const CODE = `import { CalendarHeatmap, Heatmap } from "@/components/ui/heatmap"

<Heatmap
  label="Visits by weekday and hour. Weekdays from 9 to 11 are busiest"
  valueLabel="Visits"
  rows={["Mon", "Tue"]}
  columns={["08", "09", "10", "11"]}
  data={[
    [12, 64, 80, 77],
    [10, 58, 74, null],
  ]}
/>

<CalendarHeatmap
  label="Commits per day in the first half of 2026"
  valueLabel="Commits"
  data={[{ date: "2026-01-05", value: 8 }]}
  from="2026-01-01"
  to="2026-07-01"
/>`

export default function HeatmapPage() {
  return (
    <ComponentDoc
      slug="heatmap"
      status="Stable"
      figmaNodeId="17065-3162"
      description={
        <p>
          Bản đồ nhiệt: màu càng nổi trên nền, số càng lớn. Heatmap là lưới hàng
          × cột (ngày và giờ, nhóm và tháng); CalendarHeatmap là lịch từng ngày.
        </p>
      }
      usage={CODE}
      accessibility={
        <>
          <MarksChartNotes />
          <li>
            Trong lưới, mũi tên lên, xuống đổi hàng; trái, phải đổi cột và dừng
            ở cuối hàng.
          </li>
          <li>
            Ô không có số liệu (null) khác màu với ô bằng 0 và tooltip ghi rõ.
          </li>
        </>
      }
      comparison={
        <ComparisonList
          current="heatmap"
          items={chartCompare(
            "heatmap",
            "bar-chart",
            "scatter-chart",
            "tracker"
          )}
        />
      }
      examples={
        <>
          <Section
            level={3}
            id="matrix"
            title="Hàng × cột"
            note="Nhãn cột tự thưa để có tối đa 8 nhãn (columnLabelStep)."
          >
            <HeatmapDemo />
          </Section>
          <Section
            level={3}
            id="diverging"
            title="Chênh lệch quanh 0"
            note="scale diverging: hai màu, giữa là xám. Chỉ dùng khi số có dấu."
          >
            <HeatmapDivergingDemo />
          </Section>
          <Section
            level={3}
            id="calendar"
            title="Lịch từng ngày"
            note="Mỗi cột một tuần. Khung hẹp thì chỉ hiện các tuần mới nhất vừa khung."
          >
            <CalendarHeatmapDemo />
          </Section>
          <Section
            level={3}
            id="locale"
            title="Tiếng Việt, tuần từ thứ Hai"
            note="locale, weekStartsOn, labels."
          >
            <CalendarHeatmapDemo locale="vi-VN" weekStartsOn={1} />
          </Section>
        </>
      }
      api={[
        { name: "Heatmap, CalendarHeatmap", rows: PROPS },
        { name: "Heatmap", rows: PROPS_2 },
        { name: "CalendarHeatmap", rows: PROPS_3 },
      ]}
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
            Một set trong Figma (type matrix, calendar), hai component trong
            code vì dữ liệu khác hình.
          </li>
          <li>
            Nhãn tháng của lịch nằm đúng cột tuần có ngày 1; Figma chia đều.
          </li>
          <ChartStateNote />
        </>
      }
    />
  )
}
