import { SessionsDemo, WeekPickerDemo } from "@/components/TimeSlotDemos"
import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { TIME_SLOT_SHADCN_MAP } from "@/lib/shadcn-map"
import { TimeSlot, TimeSlotGroup } from "@/registry/healing/ui/time-slot"

export const metadata = docMetadata("/docs/components/time-slot")

const GROUP_PROPS = [
  ["type", "wrap (một buổi, ô xuống dòng, tiêu đề Text sm Semibold) · column (một cột ngày, ô xếp dọc rộng Fill)", "wrap"],
  ["size", "2xs (cao 28, danh sách dày) · xs (cao 32, khớp Button xs)", "xs"],
  ["label", "tiêu đề buổi hoặc đầu cột ngày; là tên của radiogroup", ""],
  ["value, defaultValue, onValueChange", "giờ đang chọn; nhiều nhóm dùng chung một state để cả picker chỉ một ô chọn (nhóm khác truyền null)", ""],
  ["disabled", "khoá cả nhóm", "false"],
] as const
const SLOT_PROPS = [
  ["value", "giá trị của ô (bắt buộc)", ""],
  ["disabled", "giờ đã kín: vẫn hiện, chữ text-disabled, đọc kèm unavailable", "false"],
  ["unavailableLabel", "chữ đọc thêm khi kín", "unavailable"],
  ["children", "giờ hiển thị (9:00 AM)", ""],
] as const

const CODE = `"use client"

import * as React from "react"
import { TimeSlot, TimeSlotGroup } from "@/components/ui/time-slot"

export function MorningSlots() {
  const [time, setTime] = React.useState("09:00")

  return (
    <TimeSlotGroup label="Morning" value={time} onValueChange={setTime}>
      <TimeSlot value="09:00">9:00 AM</TimeSlot>
      <TimeSlot value="09:30" disabled>
        9:30 AM
      </TimeSlot>
    </TimeSlotGroup>
  )
}`

const COMPOSITION = `TimeSlotGroup (radiogroup: type, size, label, value)
├── tiêu đề (label)
└── TimeSlot (radio, value, disabled)`

const COMPARE: readonly ComparisonItem[] = [
  ["time-slot", "chọn một khung giờ còn trống từ danh sách có sẵn (đặt hẹn)."],
  ["time-picker", "gõ hoặc chọn giờ bất kỳ."],
  ["radio-group", "chọn một trong vài lựa chọn chữ dài, có mô tả."],
  ["chip", "lọc hoặc chọn nhiều thẻ."],
]

export default function TimeSlotPage() {
  return (
    <ComponentDoc
      slug="time-slot"
      status="Stable"
      figmaNodeId="19059-58"
      description={
        <p>
          Ô giờ để chọn một khung giờ đặt hẹn. Nhóm theo buổi (xuống dòng) hoặc theo cột ngày (Time slot picker bản desktop). Giờ đã
          kín vẫn hiện để người dùng thấy lịch, nhưng không chọn được.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Nhóm là radiogroup có tên (tiêu đề buổi hoặc ngày đầy đủ, ví dụ &quot;Friday, October 9&quot;), ô là radio.</li>
          <li>Phím mũi tên chuyển giữa các ô trong nhóm, Tab sang nhóm kế.</li>
          <li>Giờ kín đọc kèm &quot;(unavailable)&quot; và đổi chữ sang text-disabled: không chỉ dựa vào màu.</li>
          <li>Ghi rõ múi giờ cạnh picker.</li>
        </>
      }
      comparison={<ComparisonList current="time-slot" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="week" title="Theo cột ngày" note="Time slot picker bản desktop: type column, cả picker chỉ một ô chọn.">
            <WeekPickerDemo />
          </Section>

          <Section level={3} id="sessions" title="Theo buổi" note="Bản mobile: type wrap, ô rộng tối thiểu 96 rồi giãn đều.">
            <SessionsDemo />
          </Section>

          <Section level={3} id="sizes" title="Size và trạng thái" note="2xs cao 28 đệm 8; xs cao 32 đệm 10. Đang chọn nền brand, viền gradient như Button primary; kín chữ text-disabled.">
            <div className="flex w-full flex-col gap-xl">
              {(["2xs", "xs"] as const).map((size) => (
                <TimeSlotGroup key={size} size={size} label={`Size ${size}`} defaultValue="b">
                  <TimeSlot value="a">9:00 AM</TimeSlot>
                  <TimeSlot value="b">9:30 AM</TimeSlot>
                  <TimeSlot value="c" disabled>
                    10:00 AM
                  </TimeSlot>
                </TimeSlotGroup>
              ))}
            </div>
          </Section>
        </>
      }
      api={[
        { name: "TimeSlotGroup", rows: GROUP_PROPS },
        { name: "TimeSlot", rows: SLOT_PROPS },
      ]}
      shadcnMap={TIME_SLOT_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>shadcn không có. Tên theo Figma; là component chứ không phải block vì ô giờ có vai trò riêng (radio) và dùng lại ở nhiều nơi. Time slot picker là ví dụ ghép.</li>
        </>
      }
      figmaDiff={
        <>
          <li>.Time slot group là TimeSlotGroup; đầu cột .Calendar column header nằm trong Time slot picker, ở đây ví dụ dùng chữ thường qua label.</li>
          <li>selected, state hover, focused là trạng thái thật (radio checked, :hover, :focus-visible).</li>
        </>
      }
    />
  )
}
