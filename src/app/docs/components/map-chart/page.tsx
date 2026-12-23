import type { Metadata } from "next"

import { MarksChartNotes, ChartStateNote } from "@/components/ChartDocNotes"
import { ComparisonList } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import {
  VietnamMapChartDemo,
  WorldMapChartChangeDemo,
  WorldMapChartDemo,
} from "@/components/MapChartDemos"
import { chartCompare, LABEL_ROW, SERVER_TEXT_ROWS } from "@/lib/chart-docs"

export const metadata: Metadata = { title: "Map chart" }

const PROPS = [
  LABEL_ROW,
  ["valueLabel", "tên của con số trong tooltip và bảng", "labels.value"],
  ...SERVER_TEXT_ROWS,
  ["showLegend", "thang màu, hoặc cỡ bong bóng nhỏ và lớn", "true"],
  ["showTooltip", "tooltip", "true"],
] as const

const PROPS_2 = [
  [
    "data",
    "{ code, value, name }[]; code là ISO 3166-1 hai chữ (bắt buộc)",
    "",
  ],
  ["scale", "sequential · diverging", "sequential"],
  ["domain", "khoảng [thấp, cao] của thang màu", "0 đến số lớn nhất"],
] as const

const PROPS_3 = [
  ["data", "{ name, lng, lat, value, labelSide }[] (bắt buộc)", ""],
  ["labelSide", "phía đặt tên: right · left · top · bottom", "right"],
  ["color", "màu bong bóng", "chart-1"],
  ["showLabels", "tên địa điểm; tên hai quần đảo luôn hiện", "true"],
] as const

const CODE = `import { VietnamMapChart } from "@/components/ui/vietnam-map-chart"
import { WorldMapChart } from "@/components/ui/world-map-chart"

<WorldMapChart
  label="Sessions by country. The United States and Vietnam lead"
  valueLabel="Sessions"
  data={[
    { code: "US", value: 4200 },
    { code: "VN", value: 3800 },
  ]}
/>

<VietnamMapChart
  label="Orders by city. TP. Hồ Chí Minh leads"
  valueLabel="Orders"
  data={[
    { name: "Hà Nội", lng: 105.85, lat: 21.03, value: 4200, labelSide: "left" },
    { name: "TP. Hồ Chí Minh", lng: 106.63, lat: 10.82, value: 4300 },
  ]}
/>`

export default function MapChartPage() {
  return (
    <ComponentDoc
      slug="map-chart"
      status="Stable"
      figmaNodeId="17076-2905"
      packages={["world-map-chart", "vietnam-map-chart"]}
      description={
        <p>
          Số liệu theo nơi chốn. WorldMapChart tô màu từng nước; VietnamMapChart
          đặt bong bóng theo địa điểm. Chỉ cài bản đồ bạn dùng.
        </p>
      }
      usage={CODE}
      accessibility={
        <>
          <MarksChartNotes />
          <li>
            Phím mũi tên đi từ số lớn nhất xuống. Nước quá nhỏ trên bản đồ
            (Singapore, Malta) là một chấm để trỏ tới được.
          </li>
          <li>
            Đặt cạnh Bar list hoặc bảng xếp hạng: màu trên bản đồ chỉ cho biết
            khoảng, không đọc được số chính xác.
          </li>
        </>
      }
      comparison={
        <ComparisonList
          current="map-chart"
          items={chartCompare("map-chart", "bar-list", "heatmap")}
        />
      }
      examples={
        <>
          <Section
            level={3}
            id="world"
            title="Thế giới"
            note="Mã nước ISO hai chữ; tên nước theo locale. Nước không có trong data có màu riêng ở chú thích."
          >
            <WorldMapChartDemo />
          </Section>
          <Section
            level={3}
            id="diverging"
            title="Chênh lệch, tiếng Việt"
            note="scale diverging, locale vi-VN."
          >
            <WorldMapChartChangeDemo />
          </Section>
          <Section
            level={3}
            id="vietnam"
            title="Việt Nam"
            note="Quần đảo Hoàng Sa và quần đảo Trường Sa luôn hiện, không có prop để tắt."
          >
            <VietnamMapChartDemo />
          </Section>
        </>
      }
      api={[
        { name: "WorldMapChart, VietnamMapChart", rows: PROPS },
        { name: "WorldMapChart", rows: PROPS_2 },
        { name: "VietnamMapChart", rows: PROPS_3 },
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
            Một set trong Figma (region world, vietnam), hai component trong
            code để app dùng một bản đồ không phải tải dữ liệu bản đồ kia.
          </li>
          <li>
            Đường viền thế giới lấy từ Natural Earth 1:110m (phạm vi công cộng),
            theo ranh giới thực tế nên không dùng để nói về chủ quyền. Sản phẩm
            ở Việt Nam dùng VietnamMapChart.
          </li>
          <li>
            Bản đồ xoay 11 độ để Nga không bị cắt đôi, bỏ Nam Cực nên các nước
            to hơn trong Figma.
          </li>
          <li>
            Chưa tô màu theo 34 tỉnh, thành: cần dữ liệu ranh giới chính thức
            sau sáp nhập.
          </li>
          <ChartStateNote />
        </>
      }
    />
  )
}
