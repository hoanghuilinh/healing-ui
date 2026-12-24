import { CHART_LABELS_VI } from "@/registry/healing/ui/chart-labels"
import { VietnamMapChart } from "@/registry/healing/ui/vietnam-map-chart"
import { VietnamProvinceMapChart } from "@/registry/healing/ui/vietnam-province-map-chart"
import { WorldMapChart } from "@/registry/healing/ui/world-map-chart"

// Demo Map chart. Chạy ở Server Component: dữ liệu bản đồ không nằm trong mã gửi xuống trình duyệt.

const SESSIONS = (
  [
    ["US", 4200],
    ["VN", 3800],
    ["JP", 2600],
    ["SG", 1900],
    ["DE", 1500],
    ["FR", 1300],
    ["GB", 1250],
    ["AU", 1100],
    ["CA", 900],
    ["IN", 860],
    ["HK", 800],
    ["BR", 700],
    ["KR", 640],
    ["TH", 520],
    ["ID", 480],
    ["MX", 330],
    ["RU", 300],
    ["CN", 280],
    ["NZ", 240],
    ["AR", 210],
    ["ZA", 140],
    ["EG", 90],
    ["MT", 60],
    ["KZ", 44],
  ] as const
).map(([code, value]) => ({ code, value }))

export function WorldMapChartDemo() {
  return (
    <WorldMapChart
      data={SESSIONS}
      valueLabel="Sessions"
      label="Sessions by country. The United States and Vietnam lead"
    />
  )
}

const CHANGE = (
  [
    ["US", -12],
    ["VN", 34],
    ["JP", 18],
    ["SG", 22],
    ["DE", -6],
    ["FR", 4],
    ["GB", -15],
    ["AU", 9],
    ["CA", -3],
    ["IN", 28],
    ["BR", 12],
    ["KR", 7],
    ["TH", 25],
    ["ID", 16],
    ["MX", -8],
    ["ZA", 5],
  ] as const
).map(([code, value]) => ({ code, value }))

export function WorldMapChartChangeDemo() {
  return (
    <WorldMapChart
      scale="diverging"
      locale="vi-VN"
      data={CHANGE}
      valueLabel="Thay đổi"
      valueFormatter={(value) =>
        `${value > 0 ? "+" : value < 0 ? "−" : ""}${Math.abs(value)}%`
      }
      labels={{ ...CHART_LABELS_VI, less: "Giảm", more: "Tăng" }}
      label="Khách so với năm trước theo nước. Việt Nam tăng nhiều nhất, 34%"
    />
  )
}

// Số liệu mẫu: số đơn trên 1.000 dân, tỉnh đông dân và tỉnh ít dân so được với nhau. Hai tỉnh chưa có số liệu.
const ORDER_RATES = [
  { code: "79", value: 46 },
  { code: "01", value: 43 },
  { code: "48", value: 38 },
  { code: "75", value: 35 },
  { code: "31", value: 33 },
  { code: "24", value: 31 },
  { code: "92", value: 29 },
  { code: "56", value: 28 },
  { code: "80", value: 26 },
  { code: "22", value: 25 },
  { code: "46", value: 24 },
  { code: "33", value: 22 },
  { code: "68", value: 21 },
  { code: "25", value: 20 },
  { code: "37", value: 19 },
  { code: "19", value: 18 },
  { code: "86", value: 17 },
  { code: "82", value: 17 },
  { code: "91", value: 16 },
  { code: "38", value: 15 },
  { code: "66", value: 14 },
  { code: "52", value: 13 },
  { code: "40", value: 13 },
  { code: "51", value: 12 },
  { code: "96", value: 11 },
  { code: "42", value: 11 },
  { code: "44", value: 10 },
  { code: "15", value: 9 },
  { code: "20", value: 8 },
  { code: "08", value: 7 },
  { code: "14", value: 5 },
  { code: "04", value: 4 },
]

export function VietnamProvinceMapChartDemo() {
  return (
    <VietnamProvinceMapChart
      data={ORDER_RATES}
      locale="vi-VN"
      labels={CHART_LABELS_VI}
      valueLabel="Đơn trên 1.000 dân"
      label="Đơn hàng trên 1.000 dân theo tỉnh, thành. TP. Hồ Chí Minh 46, Hà Nội 43, Đà Nẵng 38"
    />
  )
}

export function VietnamMapChartDemo() {
  return (
    <VietnamMapChart
      data={[
        {
          name: "Hà Nội",
          lng: 105.8542,
          lat: 21.0278,
          value: 4200,
          labelSide: "left",
        },
        {
          name: "Hải Phòng",
          lng: 106.6881,
          lat: 20.8449,
          value: 1300,
          labelSide: "bottom",
        },
        { name: "Đà Nẵng", lng: 108.2022, lat: 16.0544, value: 1700 },
        { name: "TP. Hồ Chí Minh", lng: 106.6297, lat: 10.8231, value: 4300 },
        {
          name: "Cần Thơ",
          lng: 105.7469,
          lat: 10.0452,
          value: 1200,
          labelSide: "left",
        },
      ]}
      locale="vi-VN"
      labels={CHART_LABELS_VI}
      valueLabel="Đơn hàng"
      label="Đơn hàng theo thành phố. TP. Hồ Chí Minh và Hà Nội dẫn đầu"
    />
  )
}
