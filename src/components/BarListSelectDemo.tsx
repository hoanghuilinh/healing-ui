"use client"

import { useState } from "react"

import { BarList } from "@/registry/healing/ui/bar-list"

const COUNTRIES = [
  { name: "Vietnam", value: 3820 },
  { name: "Japan", value: 2460 },
  { name: "Germany", value: 1180 },
  { name: "United States", value: 940 },
]

/** Bấm một hàng để lọc phần còn lại của trang. */
export function BarListSelectDemo() {
  const [country, setCountry] = useState("Vietnam")
  return (
    <div className="flex w-full flex-col gap-xl">
      <BarList
        data={COUNTRIES.map((item) => ({
          ...item,
          highlighted: item.name === country,
        }))}
        header={["Country", "Sessions"]}
        label="Sessions by country"
        onValueChange={(item) => setCountry(item.name)}
      />
      <p role="status" className="text-sm text-tertiary">
        Showing details for {country}
      </p>
    </div>
  )
}
