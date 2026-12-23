import type { Metadata } from "next"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { TimePickerFieldDemo } from "@/components/TimePickerDemos"
import { TIME_PICKER_SHADCN_MAP } from "@/lib/shadcn-map"
import { TimePicker } from "@/registry/healing/ui/time-picker"

export const metadata: Metadata = { title: "Time picker" }

const PROPS = [
  ["value, defaultValue, onValueChange", "chuỗi \"HH:mm\" 24 giờ như input type=time; null là chưa chọn", "null"],
  ["format", "12h (cột AM/PM, giờ 01 đến 12) · 24h (giờ 00 đến 23)", "12h"],
  ["minuteStep", "bước phút; giá trị lệch bước vẫn hiện trong cột", "5"],
  ["size", "xs · sm · md: cao ô 32, 36, 40", "md"],
  ["placeholder", "chữ khi chưa chọn", "\"Select time\""],
  ["icon", "icon trước giá trị (Figma slot icon)", "đồng hồ"],
  ["invalid, disabled, readOnly", "lỗi (viền, icon đỏ), tắt, chỉ đọc (không mở menu)", "false"],
  ["open, defaultOpen, onOpenChange", "mở menu (điều khiển hoặc không)", "false"],
  ["name", "gửi form: input ẩn giá trị \"HH:mm\"", ""],
  ["labels", "tên menu, cột Hours, Minutes, Period, chữ AM, PM", "theo LabelsProvider, rồi tiếng Anh"],
  ["aria-labelledby, aria-describedby", "nối nhãn, mô tả của Field; tên đọc tự ghép thêm giá trị", ""],
  ["ref", "ô mở menu, để form đưa focus về khi báo lỗi", ""],
] as const

const CODE = `import { TimePicker } from "@/components/ui/time-picker"

const [time, setTime] = React.useState<string | null>("09:30")

<TimePicker value={time} onValueChange={setTime} aria-label="Giờ nhắc" />`

const COMPOSITION = `TimePicker (value "HH:mm", format, size)
├── ô: icon · giá trị "09:30 AM" · icon lỗi · mũi tên   ← nút mở menu (aria-haspopup=dialog)
└── menu: cột Hours │ Minutes │ Period                    ← mỗi cột là listbox`

const COMPARE: readonly ComparisonItem[] = [
  ["time-picker", "chọn một giờ trong ngày (lịch hẹn, giờ nhắc) bằng cột giờ, phút."],
  ["select", "chọn một mục trong danh sách cố định, ví dụ các khung giờ đã định sẵn."],
  ["input", "gõ tự do; dùng type=time khi cần bàn phím số của hệ điều hành."],
]

export default function TimePickerPage() {
  return (
    <ComponentDoc
      slug="time-picker"
      status="Stable"
      figmaNodeId="17010:24086"
      description={
        <p>
          Ô chọn giờ: bấm mở menu với cột Giờ, Phút và AM/PM (12h) hoặc chỉ Giờ, Phút (24h). Cùng hình và cỡ với Select. Giá trị là
          chuỗi &quot;HH:mm&quot; 24 giờ, giống input type=time, nên lưu và so sánh dễ.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Ô là nút aria-haspopup=&quot;dialog&quot;; tên lấy từ nhãn (aria-labelledby) cộng giá trị, ví dụ &quot;Giờ hẹn 09:30 AM&quot;.</li>
          <li>Mở menu thì focus vào cột Giờ. Mỗi cột là listbox có tên; ↑ ↓ đổi giá trị ngay, Home End, Tab sang cột kế, Enter đóng, Esc đóng và trả focus về ô.</li>
          <li>Ô đang chọn: nền brand, chữ đậm 600 (không chỉ dựa vào màu). Đổi giá trị không tự đóng menu (WCAG 3.2.2).</li>
          <li>Chưa gõ trực tiếp &quot;hh:mm&quot; vào ô; dùng phím trong menu thay thế.</li>
        </>
      }
      comparison={<ComparisonList current="time-picker" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="field" title="Trong Field" note="Nhãn, mô tả, lỗi của Field; trước 08:00 báo lỗi (viền border-error, icon đỏ).">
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
          <li>shadcn chưa có Time picker (chỉ có ví dụ input type=time). Healing dựng trên Base UI Popover, ô dùng chung hình Select.</li>
        </>
      }
      figmaDiff={
        <>
          <li>Figma ghi &quot;gõ trực tiếp hh:mm&quot;: code chưa làm (ô là nút); bàn phím trong menu đủ thay chuột.</li>
          <li>Figma không có size lg như Select: code giữ xs, sm, md.</li>
        </>
      }
    />
  )
}
