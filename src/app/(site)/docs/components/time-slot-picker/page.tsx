import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import {
  TimeSlotPickerBookingDemo,
  TimeSlotPickerDemo,
} from "@/components/TimeSlotPickerDemos"
import { docMetadata } from "@/lib/page-metadata"
import { TIME_SLOT_PICKER_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata = docMetadata("/docs/components/time-slot-picker")

const ROOT = [
  ["slots", "{ start: Date, disabled?: boolean }[]; giờ kín vẫn hiện", ""],
  [
    "value · defaultValue · onValueChange",
    "giờ đang chọn (start của slot); null là chưa chọn",
    "null",
  ],
  [
    "day · defaultDay · onDayChange",
    "ngày đang xem ở mobile",
    "ngày của value, rồi ngày đầu còn giờ, rồi hôm nay",
  ],
  ["name", 'tên khi gửi form, giá trị "2026-10-09T09:30"', ""],
  ["disabled, required", "khoá mọi giờ; bắt buộc chọn (trong Field)", "false"],
  ["aria-label", "tên của cả bộ chọn khi không nằm trong Field", ""],
  [
    "ref, onBlur",
    "ref: khung của bộ chọn, ref.focus() đưa con trỏ vào giờ đang chọn hoặc giờ đầu còn trống; onBlur: báo khi rời cả bộ chọn",
    "",
  ],
  ["columns", "số cột ngày ở desktop", "5"],
  ["size", "xs 32 · 2xs 28, như Time slot", "xs"],
  [
    "today",
    "ngày coi là hôm nay (demo, test)",
    "ngày trên máy người xem, qua nửa đêm thì đổi",
  ],
  [
    "locale",
    "định dạng thứ, giờ, chữ số (Intl)",
    "theo LabelsProvider, rồi en-US",
  ],
  [
    "weekStartsOn",
    "ngày đầu của dải tuần trên điện thoại: 0 Chủ nhật · 1 Thứ hai · … · 6 Thứ bảy",
    "1",
  ],
] as const

const CODE = `"use client"

import * as React from "react"
import { TimeSlotPicker } from "@/components/ui/time-slot-picker"

const slots = [
  { start: new Date(2026, 9, 9, 9, 0) },
  { start: new Date(2026, 9, 9, 9, 30), disabled: true },
]

export function BookCall() {
  const [start, setStart] = React.useState<Date>()

  return <TimeSlotPicker slots={slots} value={start} onValueChange={setStart} />
}`

const COMPOSITION = `TimeSlotPicker
├── desktop: TimeSlotGroup type=column cho mỗi ngày (tiêu đề cột: thứ, ngày)
│   └── TimeSlot
└── mobile: dải 7 ngày (nút ngày, chấm còn giờ)
    └── TimeSlotGroup type=wrap cho Morning, Afternoon, Evening
        └── TimeSlot`

const COMPARE: readonly ComparisonItem[] = [
  ["time-slot-picker", "chọn một giờ hẹn trong nhiều ngày; tự chia cột, buổi."],
  ["time-slot", "ô giờ và nhóm ô; dùng khi tự bố cục (một ngày, trong menu)."],
  ["date-picker", "chọn ngày (không có giờ) cho form."],
]

export default function TimeSlotPickerPage() {
  return (
    <ComponentDoc
      slug="time-slot-picker"
      status="Stable"
      figmaNodeId="19064:1979"
      description={
        <p>
          Chọn khung giờ đặt hẹn. Desktop: mỗi ngày một cột ô giờ. Màn dưới 1024
          hoặc khung hẹp hơn 640: dải 7 ngày (chấm báo còn giờ trống) và các
          buổi Morning, Afternoon, Evening. Chỉ một giờ được chọn trên cả
          picker; giờ đã kín vẫn hiện nhưng không chọn được. Ghi rõ múi giờ bên
          cạnh.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>
            Mỗi cột ngày, mỗi buổi là radiogroup có tên (Thursday, October 8;
            Morning); phím mũi tên đi trong nhóm, Tab sang nhóm kế.
          </li>
          <li>
            Giờ đã kín là radio disabled, đọc thêm &quot;unavailable&quot;.
          </li>
          <li>
            Ngày không có giờ nào hiện dòng &quot;No times available&quot; (role
            status): đổi sang ngày đó thì trình đọc màn hình nói ra.
          </li>
          <li>
            Ngày trong dải tuần là nút aria-pressed; hôm nay
            aria-current=&quot;date&quot;; chấm còn giờ có chữ ẩn &quot;slots
            available&quot;.
          </li>
        </>
      }
      comparison={<ComparisonList current="time-slot-picker" items={COMPARE} />}
      examples={
        <>
          <Section
            level={3}
            id="default"
            title="Mặc định"
            note="Giờ buổi sáng của 5 ngày; thu hẹp màn dưới 1024 để xem bố cục mobile."
          >
            <TimeSlotPickerDemo />
          </Section>
          <Section
            level={3}
            id="booking"
            title="Đặt hẹn"
            note='Cả ngày, size="2xs"; nút Confirm bật khi đã chọn giờ.'
          >
            <TimeSlotPickerBookingDemo />
          </Section>
        </>
      }
      api={[{ name: "TimeSlotPicker", rows: ROOT }]}
      shadcnMap={TIME_SLOT_PICKER_SHADCN_MAP}
      shadcnDiff={
        <li>
          shadcn không có component này; API theo Time slot và Event calendar
          (value điều khiển, onValueChange).
        </li>
      }
      figmaDiff={
        <>
          <li>
            Tiêu đề cột desktop chỉ kẻ dưới (Figma có kẻ phải dù các cột cách
            nhau 12).
          </li>
          <li>Mobile thêm buổi Evening (từ 17 giờ) khi có giờ tối.</li>
        </>
      }
    />
  )
}
