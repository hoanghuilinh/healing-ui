import { ChartCard } from "@/registry/healing/ui/chart-card"
import { CHART_LABELS_VI } from "@/registry/healing/ui/chart-labels"
import { VietnamMapChart } from "@/registry/healing/ui/vietnam-map-chart"

const CITIES = [
  { name: "Hà Nội", lng: 105.8542, lat: 21.0278, value: 5200 },
  { name: "Hải Phòng", lng: 106.6881, lat: 20.8449, value: 1400 },
  { name: "Huế", lng: 107.5847, lat: 16.4637, value: 700 },
  { name: "Đà Nẵng", lng: 108.2022, lat: 16.0544, value: 2100 },
  { name: "Nha Trang", lng: 109.1967, lat: 12.2388, value: 900 },
  { name: "TP. Hồ Chí Minh", lng: 106.6297, lat: 10.8231, value: 6100 },
  { name: "Cần Thơ", lng: 105.7469, lat: 10.0452, value: 1500 },
]
// Tên đè lên thành phố bên cạnh thì đặt sang phía khác.
const SIDE = {
  "Hà Nội": "left",
  "Hải Phòng": "bottom",
  Huế: "left",
  "Cần Thơ": "left",
} as const

export function MapVietnam() {
  return (
    <ChartCard
      title="Khách hàng theo thành phố"
      description="Tháng 12"
      footer="Ranh giới: COD-AB Việt Nam (FAO, OCHA), CC BY 3.0 IGO"
    >
      <VietnamMapChart
        data={CITIES.map((city) => ({
          ...city,
          labelSide: SIDE[city.name as keyof typeof SIDE],
        }))}
        locale="vi-VN"
        labels={CHART_LABELS_VI}
        valueLabel="Khách hàng"
        label="Khách hàng theo thành phố. TP. Hồ Chí Minh 6.100, Hà Nội 5.200"
      />
    </ChartCard>
  )
}
