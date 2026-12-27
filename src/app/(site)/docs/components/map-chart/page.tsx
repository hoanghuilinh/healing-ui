import Link from "next/link"

import { MarksChartNotes, ChartStateNote } from "@/components/ChartDocNotes"
import { ComparisonList } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import {
  VietnamMapChartDemo,
  VietnamProvinceMapChartDemo,
  WorldMapChartChangeDemo,
  WorldMapChartDemo,
} from "@/components/MapChartDemos"
import { chartCompare, LABEL_ROW, SERVER_TEXT_ROWS } from "@/lib/chart-docs"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/components/map-chart")

const LINK = "text-brand-secondary underline underline-offset-2"

const PROPS = [
  LABEL_ROW,
  ["valueLabel", "tên của con số trong tooltip và bảng", "labels.value"],
  ...SERVER_TEXT_ROWS,
  ["showLegend", "thang màu, hoặc cỡ bong bóng nhỏ và lớn", "true"],
  ["showTooltip", "tooltip", "true"],
] as const

const SCALE = [
  ["scale", "sequential · diverging", "sequential"],
  ["domain", "khoảng [thấp, cao] của thang màu", "0 đến số lớn nhất"],
] as const

const WORLD = [
  [
    "data",
    "{ code, value, name }[]; code là ISO 3166-1 hai chữ (bắt buộc)",
    "",
  ],
] as const

const PROVINCE = [
  [
    "data",
    '{ code, value, name }[]; code là mã tỉnh, thành hai chữ số, dạng số cũng được: 1 là "01" (bắt buộc)',
    "",
  ],
] as const

const VIETNAM = [
  [
    "chartClassName",
    "class của bản đồ và chú thích, ví dụ max-w-120 để rộng hơn 360 px",
    "",
  ],
] as const

const PROVINCE_LIST = [
  [
    "VIETNAM_PROVINCES",
    "danh sách { code, name } của 34 tỉnh, thành theo mã, dùng được cho ô chọn tỉnh",
    "",
  ],
] as const

const PLACES = [
  ["data", "{ name, lng, lat, value, labelSide }[] (bắt buộc)", ""],
  ["labelSide", "phía đặt tên: right · left · top · bottom", "right"],
  ["color", "màu bong bóng", "chart-1"],
  ["showLabels", "tên địa điểm; tên hai quần đảo luôn hiện", "true"],
] as const

const CODE = `import { VietnamMapChart } from "@/components/ui/vietnam-map-chart"
import { VietnamProvinceMapChart } from "@/components/ui/vietnam-province-map-chart"
import { WorldMapChart } from "@/components/ui/world-map-chart"

<WorldMapChart
  label="Sessions by country. The United States and Vietnam lead"
  valueLabel="Sessions"
  data={[
    { code: "US", value: 4200 },
    { code: "VN", value: 3800 },
  ]}
/>

<VietnamProvinceMapChart
  label="Orders per 1,000 people by province. TP. Hồ Chí Minh leads"
  valueLabel="Orders per 1,000 people"
  data={[
    { code: "79", value: 46 },
    { code: "01", value: 43 },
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
      packages={[
        "world-map-chart",
        "vietnam-province-map-chart",
        "vietnam-map-chart",
      ]}
      description={
        <p>
          Số liệu theo nơi chốn. WorldMapChart tô màu từng nước,
          VietnamProvinceMapChart tô màu 34 tỉnh, thành, VietnamMapChart đặt
          bong bóng theo địa điểm. Chỉ cài bản đồ bạn dùng.
        </p>
      }
      usage={CODE}
      accessibility={
        <>
          <MarksChartNotes />
          <li>
            Phím mũi tên đi từ số lớn nhất xuống; tỉnh không có số liệu đứng sau
            cùng. Nước quá nhỏ trên bản đồ (Singapore, Malta) là một chấm để trỏ
            tới được.
          </li>
          <li>
            Quần đảo Hoàng Sa tính vào Đà Nẵng, quần đảo Trường Sa tính vào
            Khánh Hòa: trỏ vào đảo hay đất liền đều hiện cùng một số liệu.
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
            id="provinces"
            title="Việt Nam, 34 tỉnh, thành"
            note="Mã tỉnh trong danh mục hành chính từ 01/07/2025. Nên tô theo tỉ lệ (phần trăm, số trên 1.000 dân): tô số tổng thì nơi đông dân luôn đậm nhất."
          >
            <VietnamProvinceMapChartDemo />
          </Section>
          <Section
            level={3}
            id="vietnam"
            title="Việt Nam, theo địa điểm"
            note="Quần đảo Hoàng Sa và quần đảo Trường Sa luôn hiện, không có prop để tắt."
          >
            <VietnamMapChartDemo />
          </Section>
        </>
      }
      api={[
        {
          name: "WorldMapChart, VietnamProvinceMapChart, VietnamMapChart",
          rows: PROPS,
        },
        { name: "WorldMapChart, VietnamProvinceMapChart", rows: SCALE },
        { name: "WorldMapChart", rows: WORLD },
        { name: "VietnamProvinceMapChart", rows: PROVINCE },
        { name: "VietnamMapChart", rows: PLACES },
        { name: "VietnamProvinceMapChart, VietnamMapChart", rows: VIETNAM },
        { name: "vietnam-province-map-chart", rows: PROVINCE_LIST },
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
            Một set trong Figma (region world, vietnam, vietnam-province), ba
            component trong code để app dùng một bản đồ không phải tải dữ liệu
            bản đồ kia.
          </li>
          <li>
            Đường viền thế giới lấy từ Natural Earth 1:110m (phạm vi công cộng),
            theo ranh giới thực tế nên không dùng để nói về chủ quyền. Sản phẩm
            ở Việt Nam dùng hai bản đồ Việt Nam, luôn có quần đảo Hoàng Sa và
            Trường Sa.
          </li>
          <li>
            Đường viền Việt Nam và 34 tỉnh, thành lấy từ{" "}
            <Link
              href="https://data.humdata.org/dataset/cod-ab-vnm"
              className={LINK}
            >
              bộ ranh giới hành chính COD-AB
            </Link>{" "}
            bản 18/02/2026: số liệu của Cục Đo đạc, Bản đồ và Thông tin địa lý
            Việt Nam, FAO và OCHA phát hành theo giấy phép CC BY 3.0 IGO. Hình
            đã giản lược, chỉ để minh hoạ số liệu. Sản phẩm dùng hai bản đồ này
            cần ghi nguồn ở nơi người xem thấy được, ví dụ footer của Chart
            card.
          </li>
          <li>
            Bản đồ xoay 11 độ để Nga không bị cắt đôi, bỏ Nam Cực nên các nước
            to hơn trong Figma.
          </li>
          <ChartStateNote />
        </>
      }
    />
  )
}
