import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import {
  DatePickerAutoDemo,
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
import { docMetadata } from "@/lib/page-metadata"
import { DATE_PICKER_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata = docMetadata("/docs/components/date-picker")

const PROPS = [
  ["mode", "single (một ngày) · range (khoảng ngày)", "single"],
  [
    "value, defaultValue, onValueChange",
    "Date, hoặc { from, to } khi range; null là chưa chọn; đổi khi bấm Apply",
    "",
  ],
  [
    "presentation",
    "dropdown (Popover dưới nút) · modal (hộp thoại giữa màn hình) · sheet (Bottom sheet cho di động) · auto (màn từ 768 là dropdown, hẹp hơn là sheet)",
    "dropdown",
  ],
  ["size", "cỡ nút mở: xs 32 · sm 36 · md 40", "xs"],
  [
    "align",
    "dropdown: lịch canh theo mép nào của nút, start · center · end",
    "end, trong Field là start",
  ],
  ["placeholder", "chữ khi chưa chọn", '"Select date" · "Select dates"'],
  [
    "presets",
    "range: cột khoảng định sẵn, dưới 1024 là Select, trong sheet là hàng chip; false hoặc mảng rỗng thì ẩn, mảng { label, range(today, weekStartsOn) } thay danh sách",
    "true; presentation sheet: false",
  ],
  [
    "showPresetName",
    'range: giá trị trùng một khoảng định sẵn thì nút mở hiện tên khoảng ("Last 30 days") thay hai ngày; truyền kèm today thì tên khoảng có ngay trong HTML từ máy chủ',
    "false",
  ],
  [
    "times",
    'single: chọn thêm giờ; mảng "HH:mm" hoặc { value, disabled }, hoặc hàm (date) => mảng. value gồm cả giờ. Ngày không còn giờ nào thì hiện câu "No times available"',
    "",
  ],
  ["hasEvent", "hàm (date) => boolean: ngày có chấm sự kiện", ""],
  [
    "dayContent, showWeekNumber",
    "nội dung riêng dưới số ngày (giá từng đêm), cột số tuần: như Calendar",
    "",
  ],
  [
    "weekStartsOn",
    "ngày đầu tuần của lịch, của This week và Last week: 0 Chủ nhật · 1 Thứ hai · … · 6 Thứ bảy",
    "1",
  ],
  [
    "isDateDisabled",
    "hàm (date) => boolean: ngày không chọn được; gõ tay ngày đó thì ô báo lỗi, Apply khoá",
    "",
  ],
  [
    "fromYear, toYear",
    "khoảng năm xem và chọn được, cũng là khoảng cuộn của sheet",
    "hôm nay -100, +10",
  ],
  [
    "name",
    "single: tên khi gửi form, giá trị 2026-10-08, có times thì 2026-10-08T10:30",
    "",
  ],
  ["startName, endName", "range: tên khi gửi form của ngày đầu, ngày cuối", ""],
  ["disabled", "khoá nút mở, form không gửi ngày", "false"],
  ["required", "trong Field: chưa chọn thì báo lỗi", "false"],
  [
    "id, aria-label, aria-labelledby, aria-describedby",
    "của nút mở, khi không nằm trong Field; ngày đang chọn được đọc sau tên",
    "",
  ],
  ["open, defaultOpen, onOpenChange", "điều khiển lịch nổi", ""],
  [
    "ref, onBlur",
    "ref: nút mở, để form đưa focus về khi báo lỗi; onBlur: báo khi rời ô, lịch đang mở thì chưa rời",
    "",
  ],
  [
    "locale",
    "chuỗi Intl cho chữ trên nút và lịch",
    "theo LabelsProvider, rồi en-US",
  ],
  [
    "today",
    "ngày coi là hôm nay (demo, test)",
    "ngày trên máy người xem, qua nửa đêm thì đổi",
  ],
] as const

const CODE = `"use client"

import * as React from "react"
import { DatePicker, type DateRange } from "@/components/ui/date-picker"

export function Dates() {
  const [date, setDate] = React.useState<Date | undefined>()
  const [range, setRange] = React.useState<DateRange>()

  return (
    <>
      <DatePicker value={date} onValueChange={setDate} />
      <DatePicker mode="range" value={range} onValueChange={setRange} />
    </>
  )
}`

const COMPOSITION = `DatePicker (mode, size)
├── nút mở: Button secondary + icon lịch + ngày đã chọn
└── Popover (căn mép phải nút, trong Field căn mép trái)
    ├── cột preset (range, desktop): Today · Yesterday · This week ...
    ├── Calendar (range desktop: 2 tháng)
    ├── cột giờ Available times (times): Time slot group; mobile là Select
    ├── single: ô gõ ngày MM/DD/YYYY + nút Today
    └── chân: [ô từ – ô đến] · Cancel · Apply
presentation="sheet" (auto: trên màn dưới 768): Drawer type sheet
├── single: Calendar ⇄ bước Select month (Wheel picker) · Cancel · Apply
└── range: hàng Chip (presets) · các tháng xếp dọc, cuộn được · khoảng đang chọn, số ngày · Apply`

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
            Tên của nút mở gồm nhãn rồi tới ngày đang chọn (Due date Oct 8,
            2026), nhãn từ Field, Label htmlFor hay aria-label đều vậy. Nút có
            aria-haspopup=&quot;dialog&quot; và aria-expanded; lịch nổi là
            dialog có tên (Choose date, Choose dates), mở thì đứng ngay ở ngày
            đang chọn (chưa chọn thì hôm nay), Esc đóng và trả focus về nút.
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
          <li>
            Sheet: bấm tháng hoặc năm thì sang bước Select month, focus vào đúng
            cột đó (spinbutton); Cancel, Apply đưa focus về nút vừa bấm. Luôn có
            nút Close ở đầu sheet, không chỉ vuốt để đóng. Chân range đọc lại
            khoảng ngày mỗi khi đổi (aria-live).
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
            note="presentation modal (Figma Date picker modal): cùng nội dung, hộp thoại giữa màn hình có nền mờ; dùng khi không đủ chỗ thả xuống. Gõ ngày trên điện thoại thì hộp thoại đứng phía trên bàn phím ảo."
          >
            <DatePickerModalDemo />
          </Section>
          <Section
            level={3}
            id="sheet"
            title="Sheet"
            note="presentation sheet (Figma Date picker sheet): Bottom sheet cho di động. Một ngày: bấm tháng hoặc năm để cuộn chọn. Range: các tháng cuộn liền nhau, chân ghi khoảng và số ngày; presets là hàng chip."
          >
            <DatePickerSheetDemo />
          </Section>
          <Section
            level={3}
            id="auto"
            title="Theo cỡ màn hình"
            note="presentation auto: từ 768 là khung thả xuống, điện thoại là sheet, cùng nội dung (cột khoảng định sẵn thành hàng chip). Hợp với trang có người xem trên cả hai loại máy. Đang mở mà xoay máy thì khung giữ nguyên, lần mở sau mới đổi."
          >
            <DatePickerAutoDemo />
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
            Sheet: chiều cao Figma gồm 34 px vùng an toàn của iPhone, code cộng
            vùng này theo máy. Type month-year là một bước của sheet single (bấm
            tháng hoặc năm trên đầu lịch), không phải một mode riêng.
          </li>
          <li>
            Sheet range có thêm hàng chip khi truyền presets (Figma chưa vẽ), và
            chân nhắc Select end date khi mới có ngày đầu.
          </li>
          <li>
            Lịch căn mép phải nút như Figma khi nút nằm trên thanh công cụ;
            trong Field thì căn mép trái, thẳng với nhãn và các ô khác.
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
