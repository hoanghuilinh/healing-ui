"use client"

import * as React from "react"

import { WheelPicker, WheelPickerColumn, WheelPickerLabel } from "@/registry/healing/ui/wheel-picker"

const HOURS = Array.from({ length: 12 }, (_, i) => String(i + 1))
const MINUTES = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, "0"))
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
const YEARS = Array.from({ length: 11 }, (_, i) => String(2021 + i))
const DAYS = Array.from({ length: 31 }, (_, i) => String(i + 1))

/** Giờ 12h: giờ, phút, AM/PM; dòng dưới hiện giá trị. */
export function TimeDemo() {
  const [h, setH] = React.useState("10")
  const [m, setM] = React.useState("30")
  const [p, setP] = React.useState("AM")
  return (
    <div className="flex w-full max-w-(--width-xs) flex-col gap-md">
      <WheelPicker aria-label="Time">
        {/* Giờ đứng bên trái phút ở mọi ngôn ngữ; AM, PM theo chiều của trang. */}
        <div dir="ltr" className="flex min-w-0 gap-lg">
          <WheelPickerColumn aria-label="Hour" options={HOURS} value={h} onValueChange={setH} align="right" />
          <WheelPickerColumn aria-label="Minute" options={MINUTES} value={m} onValueChange={setM} align="center" />
        </div>
        <WheelPickerColumn aria-label="Period" options={["AM", "PM"]} value={p} onValueChange={setP} />
      </WheelPicker>
      <p className="text-center text-sm text-tertiary" aria-live="polite">
        Đã chọn {h}:{m} {p}
      </p>
    </div>
  )
}

/** Ngày: tháng, ngày, năm. */
export function DateDemo() {
  return (
    <WheelPicker aria-label="Date" className="max-w-(--width-xs)">
      <WheelPickerColumn aria-label="Month" options={MONTHS} defaultValue="October" align="right" />
      <WheelPickerColumn aria-label="Day" options={DAYS} defaultValue="8" align="center" />
      <WheelPickerColumn aria-label="Year" options={YEARS} defaultValue="2026" />
    </WheelPicker>
  )
}

/** Khoảng thời gian: cột số kèm cột nhãn tĩnh. */
export function DurationDemo() {
  return (
    <WheelPicker aria-label="Duration" className="max-w-(--width-xs)">
      <WheelPickerColumn aria-label="Hours" options={Array.from({ length: 24 }, (_, i) => String(i))} defaultValue="10" align="right" />
      <WheelPickerLabel>hours</WheelPickerLabel>
      <WheelPickerColumn aria-label="Minutes" options={MINUTES.map(String)} defaultValue="30" align="right" />
      <WheelPickerLabel>minutes</WheelPickerLabel>
    </WheelPicker>
  )
}
