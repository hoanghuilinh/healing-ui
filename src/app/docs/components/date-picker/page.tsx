import type { Metadata } from "next"

import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import {
  DatePickerDisabledDaysDemo,
  DatePickerRangeDemo,
  DatePickerSingleDemo,
  DatePickerSizesDemo,
} from "@/components/DatePickerDemos"
import { Section } from "@/components/DocSection"
import { DATE_PICKER_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata: Metadata = { title: "Date picker" }

const PROPS = [
  ["mode", "single (một ngày) · range (khoảng ngày)", "single"],
  [
    "value, defaultValue, onValueChange",
    "Date, hoặc { from, to } khi range; đổi khi bấm Apply",
    "",
  ],
  ["size", "cỡ nút mở: xs 32 · sm 36 · md 40", "xs"],
  ["placeholder", "chữ khi chưa chọn", '"Select date" · "Select dates"'],
  [
    "presets",
    "range: cột khoảng định sẵn (desktop); false ẩn, mảng { label, range(today) } thay danh sách",
    "true",
  ],
  ["isDateDisabled", "hàm (date) => boolean: ngày không chọn được", ""],
  ["disabled", "khoá nút mở", "false"],
  ["open, defaultOpen, onOpenChange", "điều khiển lịch nổi", ""],
  ["locale", "chuỗi Intl cho chữ trên nút và lịch", '"en-US"'],
  ["today", "ngày coi là hôm nay (demo, test)", "ngày máy"],
] as const

const CODE = `import { DatePicker } from "@/components/ui/date-picker"

const [date, setDate] = React.useState<Date | undefined>()

<DatePicker value={date} onValueChange={setDate} />
<DatePicker mode="range" value={range} onValueChange={setRange} />`

const COMPOSITION = `DatePicker (mode, size)
├── nút mở: Button secondary + icon lịch + ngày đã chọn
└── Popover (căn mép phải nút)
    ├── cột preset (range, desktop): Today · Yesterday · This week ...
    ├── Calendar (range desktop: 2 tháng)
    ├── single: ô gõ ngày MM/DD/YYYY + nút Today
    └── chân: [ô từ – ô đến] · Cancel · Apply`

const COMPARE: readonly ComparisonItem[] = [
  [
    "date-picker",
    "ô bấm mở lịch nổi rồi đóng lại; chọn trong lịch là nháp, Apply mới đổi giá trị.",
  ],
  ["calendar", "lưới ngày luôn hiện trên trang, chọn là đổi ngay."],
  [
    "time-picker",
    "chọn giờ, phút; ghép cạnh Date picker khi cần cả ngày và giờ.",
  ],
]

export default function DatePickerPage() {
  return (
    <ComponentDoc
      slug="date-picker"
      status="Aligned"
      figmaNodeId="1150:16803"
      description={
        <p>
          Nút mở lịch nổi để chọn một ngày hoặc một khoảng ngày. Ghép Popover và
          Calendar như shadcn; thêm ô gõ ngày, nút Today, cột khoảng định sẵn và
          hai nút Cancel, Apply như Figma.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>
            Nút mở có aria-haspopup=&quot;dialog&quot; và aria-expanded; lịch
            nổi là dialog có tên (Choose date, Choose dates), mở thì focus vào
            trong, Esc đóng và trả focus về nút.
          </li>
          <li>
            Lưới ngày dùng phím của Calendar (mũi tên, PageUp, PageDown, Home,
            End). Ô gõ ngày có tên (Date, Start date, End date); gõ sai định
            dạng thì aria-invalid.
          </li>
          <li>
            Chọn trong lịch chưa đổi giá trị: Apply mới đổi, Cancel hoặc Esc giữ
            nguyên. Preset là nút có aria-pressed.
          </li>
        </>
      }
      comparison={<ComparisonList current="date-picker" items={COMPARE} />}
      examples={
        <>
          <Section
            level={3}
            id="single"
            title="Một ngày"
            note="Như Figma type single-date: lịch, ô gõ ngày, Today, Cancel, Apply."
          >
            <DatePickerSingleDemo />
          </Section>
          <Section
            level={3}
            id="range"
            title="Khoảng ngày"
            note="type dual-dates: desktop có cột preset và hai tháng; dưới 768 còn một tháng, không có preset."
          >
            <DatePickerRangeDemo />
          </Section>
          <Section
            level={3}
            id="sizes"
            title="Cỡ"
            note="size xs, sm, md như Button."
          >
            <DatePickerSizesDemo />
          </Section>
          <Section
            level={3}
            id="disabled-days"
            title="Ngày khoá"
            note="isDateDisabled: không chọn được thứ bảy, chủ nhật và ngày đã qua."
          >
            <DatePickerDisabledDaysDemo />
          </Section>
        </>
      }
      api={[{ name: "DatePicker", rows: PROPS }]}
      shadcnMap={DATE_PICKER_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>
            shadcn để Date picker là pattern (tự ghép Popover và Calendar);
            Healing đóng gói thành một component vì Figma có đủ phần (ô gõ ngày,
            preset, Cancel, Apply).
          </li>
          <li>
            Chọn là nháp, Apply mới đổi giá trị (shadcn đổi ngay khi bấm ngày).
          </li>
        </>
      }
      figmaDiff={
        <>
          <li>
            Một component cho cả dropdown; modal (1547:269867) và sheet
            (19029:15585) chưa làm, sẽ là khung khác của cùng component.
          </li>
          <li>
            Ô gõ ngày là Input thường (MM/DD/YYYY), chưa phải Date input theo
            đoạn (16821:13235, Planned).
          </li>
          <li>
            Mobile range: Figma có link Last week, Last month, Last year; code
            ẩn preset dưới 768. Chưa làm type available-times.
          </li>
        </>
      }
    />
  )
}
