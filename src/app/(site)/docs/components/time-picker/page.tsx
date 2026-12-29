import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { TimePickerFieldDemo } from "@/components/TimePickerDemos"
import { docMetadata } from "@/lib/page-metadata"
import { TIME_PICKER_SHADCN_MAP } from "@/lib/shadcn-map"
import { TimePicker } from "@/registry/healing/ui/time-picker"

export const metadata = docMetadata("/docs/components/time-picker")

const PROPS = [
  ["value, defaultValue, onValueChange", "chuỗi \"HH:mm\" 24 giờ như input type=time; null là chưa có giờ (ô trống, hoặc chữ gõ vào không phải giờ)", "null"],
  ["format", "12h (cột AM/PM, giờ 01 đến 12) · 24h (giờ 00 đến 23)", "theo ngôn ngữ của LabelsProvider; không có thì 12h"],
  ["minuteStep", "bước phút trong menu; gõ tay thì nhận đúng phút đã gõ", "5"],
  ["size", "xs · sm · md: cao ô 32, 36, 40", "md"],
  ["placeholder", "chữ khi chưa chọn", "\"Select time\""],
  ["icon", "icon trước giá trị (Figma slot icon)", "đồng hồ"],
  ["invalid", "lỗi từ form (viền, icon đỏ); gõ sai thì ô tự báo lỗi", "false"],
  ["disabled, readOnly, required", "tắt, chỉ đọc (không gõ, không mở menu), bắt buộc", "false"],
  ["open, defaultOpen, onOpenChange", "mở menu (điều khiển hoặc không)", "false"],
  ["name", "gửi form giá trị \"HH:mm\"; đặt ở đây hay ở Field đều được", ""],
  ["labels", "tên menu, cột Hours, Minutes, Period, chữ AM, PM, câu lỗi invalid", "theo LabelsProvider, rồi tiếng Anh"],
  ["id, aria-label, aria-labelledby, aria-describedby", "nối với nhãn, mô tả bên ngoài; trong Field thì tự nối", ""],
  ["ref, onBlur", "ref: ô gõ, để form đưa focus về khi báo lỗi; onBlur: báo khi rời ô, menu đang mở thì chưa rời", ""],
] as const

const CODE = `"use client"

import * as React from "react"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { TimePicker } from "@/components/ui/time-picker"

export function AppointmentTime() {
  const [time, setTime] = React.useState<string | null>("09:30")

  return (
    <Field validationMode="onBlur">
      <FieldLabel>Giờ hẹn</FieldLabel>
      <TimePicker name="time" value={time} onValueChange={setTime} />
      <FieldError />
    </Field>
  )
}`

const COMPOSITION = `TimePicker (value "HH:mm", format, size)
├── InputGroup: icon · ô gõ "09:30 AM" · icon lỗi · mũi tên   ← ô là combobox mở menu
└── menu: cột Hours │ Minutes │ Period                          ← mỗi cột là listbox`

const COMPARE: readonly ComparisonItem[] = [
  ["time-picker", "một giờ trong ngày (lịch hẹn, giờ nhắc): gõ thẳng hoặc chọn ở cột giờ, phút."],
  ["date-input", "ngày kèm giờ trong cùng một ô (showTime)."],
  ["time-slot-picker", "chọn một trong các khung giờ còn trống."],
  ["input", "ô chữ một dòng; type=time là ô giờ của trình duyệt, mỗi trình duyệt một kiểu."],
]

export default function TimePickerPage() {
  return (
    <ComponentDoc
      slug="time-picker"
      status="Stable"
      figmaNodeId="17010:24086"
      description={
        <p>
          Ô chọn giờ: gõ thẳng (930, 9h30, 9:30 pm) hoặc bấm mở menu với cột Giờ, Phút và AM/PM. Cùng hình và cỡ với Select. Giá trị
          là chuỗi &quot;HH:mm&quot; 24 giờ, giống input type=time, nên lưu và so sánh dễ.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Ô là combobox mở một hộp thoại (mẫu Date Picker Combobox của APG), nên không bắt buộc dùng chuột: gõ 930, 9:30, 9h30, 9 30 pm hay 21:30 đều hiểu. Enter hoặc rời ô thì nhận, Esc bỏ chữ đang gõ.</li>
          <li>↓ hoặc ↑ mở menu và vào cột Giờ. Mỗi cột là listbox có tên: ↑ ↓ đổi giá trị ngay, Home End, gõ số để nhảy tới, Tab sang cột kế, Enter đóng, Esc đóng; đóng thì focus về ô.</li>
          <li>Bấm bằng chuột thì menu mở mà con trỏ gõ vẫn ở trong ô. Màn cảm ứng: chạm vào ô thì vào thẳng menu, không bật bàn phím ảo che mất menu.</li>
          <li>Gõ không ra giờ: aria-invalid, form không gửi được, và FieldError trong Field hiện câu nêu cách gõ đúng (WCAG 3.3.1, 3.3.3).</li>
          <li>Ô đang chọn trong menu: nền brand, chữ đậm 600 (không chỉ dựa vào màu). Đổi giá trị không tự đóng menu (WCAG 3.2.2).</li>
        </>
      }
      comparison={<ComparisonList current="time-picker" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="field" title="Trong Field" note="Gõ 930, 9h30 hoặc 9:30 pm rồi Tab. Gõ chữ không phải giờ, hoặc giờ trước 08:00, thì báo lỗi.">
            <TimePickerFieldDemo />
          </Section>
          <Section level={3} id="format" title="12h và 24h" note="format 24h bỏ cột AM/PM, giờ 00 đến 23; minuteStep 15.">
            <div className="flex max-w-120 flex-col gap-xl tablet:flex-row">
              <TimePicker aria-label="Giờ nhắc (12h)" defaultValue="14:15" />
              <TimePicker aria-label="Giờ nhắc (24h)" format="24h" minuteStep={15} defaultValue="14:15" />
            </div>
          </Section>
          <Section level={3} id="size" title="Cỡ" note="xs 32 · sm 36 · md 40, như Select.">
            <div className="flex max-w-80 flex-col gap-xl">
              {(["xs", "sm", "md"] as const).map((size) => (
                <TimePicker key={size} size={size} aria-label={`Cỡ ${size}`} placeholder={`size ${size}`} />
              ))}
            </div>
          </Section>
          <Section level={3} id="states" title="Trạng thái" note="disabled, readOnly (nền bg-secondary, không mở), invalid.">
            <div className="flex max-w-80 flex-col gap-xl">
              <TimePicker aria-label="Tắt" disabled defaultValue="07:00" />
              <TimePicker aria-label="Chỉ đọc" readOnly defaultValue="07:00" />
              <TimePicker aria-label="Lỗi" invalid />
            </div>
          </Section>
        </>
      }
      api={[{ name: "TimePicker", rows: PROPS }]}
      shadcnMap={TIME_PICKER_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>shadcn chưa có Time picker (chỉ có ví dụ input type=time). Healing dựng trên InputGroup và Base UI Popover, ô cùng hình với Select.</li>
        </>
      }
      figmaDiff={
        <>
          <li>Figma vẽ ô lúc mở menu chỉ có viền brand. Bấm chuột mở menu thì con trỏ gõ còn trong ô, nên code hiện thêm vòng focus như lúc đang gõ.</li>
          <li>Tiếng Nhật, Trung, Hàn ở kiểu 12h: buổi đứng trước giờ (午後 09:30), cột buổi cũng đứng đầu menu. Figma chỉ vẽ kiểu tiếng Anh.</li>
          <li>Ở trang viết từ phải sang trái, cột giờ vẫn đứng bên trái cột phút như khi đọc 09:30; cột buổi theo trang.</li>
          <li>Figma không có size lg như Select: code giữ xs, sm, md.</li>
        </>
      }
    />
  )
}
