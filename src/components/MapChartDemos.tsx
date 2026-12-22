import { CHART_LABELS_VI } from "@/registry/healing/ui/chart-labels"
import { VietnamMapChart } from "@/registry/healing/ui/vietnam-map-chart"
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
