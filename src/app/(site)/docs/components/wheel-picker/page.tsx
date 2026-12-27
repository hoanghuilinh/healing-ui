import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { DateDemo, DurationDemo, TimeDemo } from "@/components/WheelPickerDemos"
import { docMetadata } from "@/lib/page-metadata"
import { WHEEL_PICKER_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata = docMetadata("/docs/components/wheel-picker")

const COLUMN_PROPS = [
  ["options", "chuỗi hoặc { value, label }", ""],
  ["value, defaultValue, onValueChange", "giá trị đang chọn", "giá trị đầu"],
  ["align", "left · center · right (cột trái right, giữa center, phải left)", "left"],
  ["aria-label", "tên đọc của cột (bắt buộc): Hour, Minute, Month…", ""],
  ["name", "tên khi gửi form; mỗi cột một giá trị", ""],
  ["disabled", "khoá cột", "false"],
] as const
const OTHER_PROPS = [
  ["WheelPicker", "khung role group (tên từ nhãn của Field hoặc aria-label), dải chọn ở giữa, cột cách 10", ""],
  ["WheelPickerLabel", "cột nhãn tĩnh (hours, minutes), chữ chỉ ở hàng chọn", ""],
] as const

const CODE = `"use client"

import * as React from "react"
import { WheelPicker, WheelPickerColumn } from "@/components/ui/wheel-picker"

const hours = Array.from({ length: 12 }, (_, i) => String(i + 1))
const minutes = Array.from({ length: 12 }, (_, i) =>
  String(i * 5).padStart(2, "0")
)

export function AlarmTime() {
  const [hour, setHour] = React.useState("9")
  const [minute, setMinute] = React.useState("30")
  const [period, setPeriod] = React.useState("AM")

  return (
    <WheelPicker aria-label="Time">
      <WheelPickerColumn
        aria-label="Hour"
        options={hours}
        value={hour}
        onValueChange={setHour}
        align="right"
      />
      <WheelPickerColumn
        aria-label="Minute"
        options={minutes}
        value={minute}
        onValueChange={setMinute}
        align="center"
      />
      <WheelPickerColumn
        aria-label="Period"
        options={["AM", "PM"]}
        value={period}
        onValueChange={setPeriod}
      />
    </WheelPicker>
  )
}`

const COMPOSITION = `WheelPicker (group, dải chọn bg-tertiary)
├── WheelPickerColumn (spinbutton: options, value, align)
└── WheelPickerLabel (nhãn tĩnh, tuỳ chọn)`

const COMPARE: readonly ComparisonItem[] = [
  ["wheel-picker", "chọn giờ, ngày bằng cuộn trên mobile, trong sheet."],
  ["time-picker", "chọn giờ trên web desktop."],
  ["select", "chọn một giá trị trong danh sách trên web."],
]

export default function WheelPickerPage() {
  return (
    <ComponentDoc
      slug="wheel-picker"
      status="Stable"
      figmaNodeId="14619-3196"
      description={<p>Bộ chọn kiểu bánh xe (iOS): mỗi cột hiện 5 hàng, giá trị chọn nằm ở dải giữa; cuộn, vuốt (hất tay thì trôi tiếp rồi dừng đúng hàng), bấm hàng lân cận hoặc dùng phím mũi tên để đổi.</p>}
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Ưu tiên control hệ thống (input type time, date) khi đủ dùng.</li>
          <li>Mỗi cột là spinbutton có tên, aria-valuetext là chữ đang chọn (October). Mũi tên lên, xuống đổi một; PageUp, PageDown nhảy 5; Home, End về đầu, cuối.</li>
          <li>Hàng lân cận chỉ minh hoạ, ẩn với trình đọc màn hình (mờ 60%, 30%); giá trị đang chọn đạt AA.</li>
          <li>Nhãn tĩnh (hours) ẩn với trình đọc màn hình: đặt tên cột là Hours, Minutes.</li>
          <li>Bấm hoặc vuốt ở khoảng trống hai bên cột tính cho cột gần nhất. Giảm chuyển động (prefers-reduced-motion) thì đổi giá trị ngay, không trượt, không trôi.</li>
        </>
      }
      comparison={<ComparisonList current="wheel-picker" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="time" title="Giờ 12h" note="Tab vào cột rồi dùng phím mũi tên; hoặc cuộn chuột, vuốt.">
            <TimeDemo />
          </Section>
          <Section level={3} id="date" title="Ngày" note="Tháng căn phải, ngày căn giữa, năm căn trái.">
            <DateDemo />
          </Section>
          <Section level={3} id="duration" title="Khoảng thời gian" note="Cột số kèm nhãn tĩnh hours, minutes.">
            <DurationDemo />
          </Section>
        </>
      }
      api={[
        { name: "WheelPickerColumn", rows: COLUMN_PROPS },
        { name: "Phần con khác", rows: OTHER_PROPS },
      ]}
      shadcnMap={WHEEL_PICKER_SHADCN_MAP}
      shadcnDiff={<li>shadcn không có. Tên theo Figma (HIG gọi Picker, kiểu wheels).</li>}
      figmaDiff={
        <>
          <li>Figma type (time-12h, date-time, duration, date, month-year) là cách ghép cột; code ghép WheelPickerColumn theo nhu cầu, docs có mẫu.</li>
          <li>Cột giữ bề ngang theo chữ dài nhất để không nhảy khi đổi giá trị (Figma ôm chữ đang hiện).</li>
          <li>Ở trang viết từ phải sang trái, các cột xếp theo trang. Cột giờ và phút bọc trong một thẻ có dir=&quot;ltr&quot; để đọc đúng 09:30 (xem mã của ví dụ Giờ 12h).</li>
        </>
      }
    />
  )
}
