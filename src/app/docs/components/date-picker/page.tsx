import type { Metadata } from "next"

import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import {
  DatePickerDisabledDaysDemo,
  DatePickerModalDemo,
  DatePickerPresetsDemo,
  DatePickerRangeDemo,
  DatePickerSheetDemo,
  DatePickerSingleDemo,
  DatePickerSizesDemo,
  DatePickerTimesDemo,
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
  [
    "presentation",
    "dropdown (Popover dưới nút) · modal (hộp thoại giữa màn hình) · sheet (Bottom sheet cho di động)",
    "dropdown",
  ],
  ["size", "cỡ nút mở: xs 32 · sm 36 · md 40", "xs"],
  ["placeholder", "chữ khi chưa chọn", '"Select date" · "Select dates"'],
  [
    "presets",
    "range: cột khoảng định sẵn (desktop); false ẩn, mảng { label, range(today) } thay danh sách",
    "true",
  ],
  [
    "showPresetName",
    'range: giá trị trùng một khoảng định sẵn thì nút mở hiện tên khoảng ("Last 30 days") thay hai ngày',
    "false",
  ],
  [
    "times",
    'single: chọn thêm giờ; mảng "HH:mm" hoặc { value, disabled }, hoặc hàm (date) => mảng. value gồm cả giờ',
    "",
  ],
  ["hasEvent", "hàm (date) => boolean: ngày có chấm sự kiện", ""],
  ["isDateDisabled", "hàm (date) => boolean: ngày không chọn được", ""],
  ["disabled", "khoá nút mở", "false"],
  ["open, defaultOpen, onOpenChange", "điều khiển lịch nổi", ""],
  ["ref", "nút mở, để form đưa focus về khi báo lỗi", ""],
  [
    "locale",
    "chuỗi Intl cho chữ trên nút và lịch",
    "theo LabelsProvider, rồi en-US",
  ],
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
    ├── cột giờ Available times (times): Time slot group; mobile là Select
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
    "chọn giờ, phút bất kỳ; Date picker times chỉ cho chọn trong các giờ còn trống.",
  ],
]

export default function DatePickerPage() {
  return (
    <ComponentDoc
      slug="date-picker"
      status="Stable"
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
            note="type dual-dates: desktop có cột preset và hai tháng; dưới 1024 còn một tháng, preset là Select dưới hai ô ngày."
          >
            <DatePickerRangeDemo />
          </Section>
          <Section
            level={3}
            id="presets"
            title="Khoảng định sẵn"
            note="presets tự khai và showPresetName: giá trị trùng một khoảng thì nút mở hiện tên khoảng, chọn ngày lẻ thì hiện hai ngày. Hợp với thanh lọc, dashboard."
          >
            <DatePickerPresetsDemo />
          </Section>
          <Section
            level={3}
            id="times"
            title="Ngày và giờ"
            note="times (Figma available-times): từ 768 có cột giờ bên phải lịch; hẹp hơn, cột này thành Select. Đủ ngày và giờ mới bấm được Apply."
          >
            <DatePickerTimesDemo />
          </Section>
          <Section
            level={3}
            id="modal"
            title="Modal"
            note="presentation modal (Figma Date picker modal): cùng nội dung, hộp thoại giữa màn hình có nền mờ; dùng khi không đủ chỗ thả xuống."
          >
            <DatePickerModalDemo />
          </Section>
          <Section
            level={3}
            id="sheet"
            title="Sheet"
            note="presentation sheet (Figma Date picker sheet): Bottom sheet cho di động, nút lg; range có chân tóm tắt khoảng và số ngày."
          >
            <DatePickerSheetDemo />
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
            Ba set dropdown (1150:16803), modal (1547:269867), sheet
            (19029:15585) là một component, chọn khung bằng presentation.
          </li>
          <li>
            Sheet range: Figma xếp nhiều tháng cuộn dọc (header static); code
            một tháng có nút chuyển tháng; sheet single cao 506 (Figma 540, lịch
            md 280 giữ nguyên thay vì giãn theo bề ngang). Chưa có type
            month-year (Wheel picker): ô chọn tháng, năm của lịch là listbox.
          </li>
          <li>
            Ô gõ ngày là Date input (16821:13235): gõ liền MM/DD/YYYY trong một
            ô, không chia đoạn tháng, ngày, năm.
          </li>
          <li>
            Range dưới 1024 (tablet cũng một tháng, như Figma modal): preset là
            Select sm dưới hai ô ngày.
          </li>
        </>
      }
    />
  )
}
