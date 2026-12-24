import { BarList } from "@/registry/healing/ui/bar-list"
import { ChartCard } from "@/registry/healing/ui/chart-card"
import { CHART_LABELS_VI } from "@/registry/healing/ui/chart-labels"
import { VietnamProvinceMapChart } from "@/registry/healing/ui/vietnam-province-map-chart"

// Tỉ lệ đơn giao trễ (%), xếp từ cao xuống thấp.
const LATE = [
  { code: "11", name: "Điện Biên", value: 12.4 },
  { code: "12", name: "Lai Châu", value: 11.7 },
  { code: "04", name: "Cao Bằng", value: 9.8 },
  { code: "14", name: "Sơn La", value: 9.2 },
  { code: "96", name: "Cà Mau", value: 8.8 },
  { code: "08", name: "Tuyên Quang", value: 8.1 },
  { code: "52", name: "Gia Lai", value: 7.7 },
  { code: "15", name: "Lào Cai", value: 7.4 },
  { code: "66", name: "Đắk Lắk", value: 6.9 },
  { code: "51", name: "Quảng Ngãi", value: 6.6 },
  { code: "40", name: "Nghệ An", value: 6.3 },
  { code: "91", name: "An Giang", value: 6.1 },
  { code: "44", name: "Quảng Trị", value: 5.9 },
  { code: "20", name: "Lạng Sơn", value: 5.8 },
  { code: "42", name: "Hà Tĩnh", value: 5.6 },
  { code: "68", name: "Lâm Đồng", value: 5.2 },
  { code: "38", name: "Thanh Hóa", value: 4.9 },
  { code: "86", name: "Vĩnh Long", value: 4.7 },
  { code: "56", name: "Khánh Hòa", value: 4.6 },
  { code: "25", name: "Phú Thọ", value: 4.4 },
  { code: "22", name: "Quảng Ninh", value: 4.2 },
  { code: "82", name: "Đồng Tháp", value: 4.1 },
  { code: "19", name: "Thái Nguyên", value: 3.9 },
  { code: "46", name: "Huế", value: 3.6 },
  { code: "80", name: "Tây Ninh", value: 3.4 },
  { code: "37", name: "Ninh Bình", value: 3.3 },
  { code: "92", name: "Cần Thơ", value: 3.1 },
  { code: "33", name: "Hưng Yên", value: 2.9 },
  { code: "48", name: "Đà Nẵng", value: 2.8 },
  { code: "75", name: "Đồng Nai", value: 2.7 },
  { code: "31", name: "Hải Phòng", value: 2.6 },
  { code: "24", name: "Bắc Ninh", value: 2.4 },
  { code: "01", name: "Hà Nội", value: 2.1 },
  { code: "79", name: "TP. Hồ Chí Minh", value: 1.9 },
]
const percent = (value: number) => `${value.toLocaleString("vi-VN")}%`

// Màu cho thấy vùng nào giao trễ, danh sách cho biết con số.
export function MapProvinces() {
  return (
    <ChartCard
      title="Đơn giao trễ theo tỉnh, thành"
      description="Tháng 12"
      footer="Ranh giới: COD-AB Việt Nam (FAO, OCHA), CC BY 3.0 IGO"
    >
      <div className="@container my-auto">
        <div className="flex flex-col gap-3xl @lg:flex-row @lg:items-center">
          <VietnamProvinceMapChart
            data={LATE}
            locale="vi-VN"
            labels={CHART_LABELS_VI}
            valueLabel="Giao trễ"
            valueFormatter={percent}
            label="Tỉ lệ đơn giao trễ theo tỉnh, thành. Cao nhất là Điện Biên 12,4%, Lai Châu 11,7%"
          />
          <BarList
            className="@lg:w-44 @lg:shrink-0"
            data={LATE.slice(0, 6)}
            valueFormatter={percent}
            header={["Cao nhất", "Giao trễ"]}
            label="Sáu tỉnh giao trễ nhiều nhất"
          />
        </div>
      </div>
    </ChartCard>
  )
}
