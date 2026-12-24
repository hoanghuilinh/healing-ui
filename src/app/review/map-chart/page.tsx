import * as React from "react"

import { VietnamMapChart } from "@/registry/healing/ui/vietnam-map-chart"
import {
  VIETNAM_PROVINCES,
  VietnamProvinceMapChart,
} from "@/registry/healing/ui/vietnam-province-map-chart"

// Trang chỉ dùng cho tests/vietnam-map.spec.ts: mã viết nhiều kiểu, thang hai màu, bản đồ phóng to, bản đồ tĩnh.

const ALL = VIETNAM_PROVINCES.map(({ code }, i) => ({ code, value: i + 1 }))

function Case({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <section aria-label={name} className="flex flex-col gap-md">
      <h2 className="text-sm font-semibold text-primary">{name}</h2>
      {children}
    </section>
  )
}

export default function Page() {
  return (
    <main className="flex flex-col gap-4xl p-4xl">
      <Case name="mã">
        <VietnamProvinceMapChart
          label="Orders by province"
          valueLabel="Orders"
          data={[
            { code: 48, value: 0 },
            { code: "79", value: 900, name: "Saigon" },
            { code: "30", value: 500, name: "Hải Dương (old)" },
            { code: 1, value: 1200 },
          ]}
        />
      </Case>
      <Case name="chênh lệch">
        <VietnamProvinceMapChart
          label="Change by province"
          valueLabel="Change"
          valueFormatter={(value) => `${value}%`}
          scale="diverging"
          domain={[-40, 40]}
          data={[
            { code: "01", value: 20 },
            { code: "79", value: -20 },
            { code: "48", value: 0 },
          ]}
        />
      </Case>
      <Case name="phóng to">
        <VietnamProvinceMapChart
          label="All provinces"
          data={ALL}
          chartClassName="max-w-[1080px]"
        />
      </Case>
      <Case name="bong bóng">
        <VietnamMapChart
          label="Customers by city"
          data={[
            { name: "Hà Nội", lng: 105.8542, lat: 21.0278, value: 5200 },
            { name: "Huế", lng: 107.5847, lat: 16.4637, value: 597 },
            { name: "Cần Thơ", lng: 105.7469, lat: 10.0452, value: 0 },
          ]}
          chartClassName="max-w-120"
        />
      </Case>
      <Case name="tĩnh">
        <VietnamProvinceMapChart
          label="Still map"
          data={ALL}
          showLegend={false}
          showTooltip={false}
        />
      </Case>
    </main>
  )
}
