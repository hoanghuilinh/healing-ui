import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import {
  DateInputFieldDemo,
  DateInputRangeDemo,
  DateInputSizesDemo,
  DateInputStatesDemo,
  DateInputTimeDemo,
} from "@/components/DateInputDemos"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { DATE_INPUT_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata = docMetadata("/docs/components/date-input")

const PROPS = [
  ["mode", "single (một ngày) · range (hai ô từ, đến)", "single"],
  [
    "value, defaultValue, onValueChange",
    "Date, hoặc { from, to } khi range; null là chưa có ngày. Báo khi gõ đủ ngày hợp lệ, xoá trắng, hoặc chữ hết là ngày (undefined)",
    "",
  ],
  [
    "showTime",
    "single: thêm ô giờ sau ngày (Figma showTimeSelector); value gồm cả giờ, đủ ngày và giờ mới có",
    "false",
  ],
  ["timeFormat", "12h (09:30 AM) · 24h (21:30)", "theo ngôn ngữ"],
  [
    "locale",
    "thứ tự và dấu khi gõ: en-US 12/23/2026 · vi-VN 23/12/2026 · ja-JP 2026/12/23. Gõ hay dán chữ số của bàn phím tiếng Ả Rập, Ba Tư, Nhật đều được, ô viết thành 0 đến 9",
    "theo LabelsProvider, rồi en-US",
  ],
  ["size", "xs 32 · sm 36 · md 40 · lg 44 (như Input)", "xs"],
  ["showIcon", "icon lịch đầu ô (Figma showIconLeading)", "false"],
  [
    "children",
    "phần cuối khung: InputGroupAddon có nút trợ giúp (Figma showInputHelpIcon), nút mở lịch",
    "",
  ],
  [
    "invalid",
    "lỗi từ form; gõ sai, thiếu giờ, ngày cuối trước ngày đầu thì ô tự báo lỗi",
    "false",
  ],
  ["disabled, readOnly, required", "như Input; readOnly nền bg-secondary", ""],
  [
    "name",
    'single: gửi form dạng "2026-10-08", có showTime thì "2026-10-08T10:30"; đặt ở đây hay ở Field đều được',
    "",
  ],
  [
    "startName, endName",
    'range: tên của ngày đầu, ngày cuối khi gửi form. name ở Field thì gửi cả khoảng "2026-10-08/2026-10-12"',
    "",
  ],
  [
    "autoComplete",
    'single: "bday" khi hỏi ngày sinh của chính người điền (WCAG 1.3.5)',
    '"off"',
  ],
  ["startLabel, endLabel", "range: tên đọc hai ô", '"Start date", "End date"'],
  [
    "id, aria-label, aria-labelledby, aria-describedby",
    "single: tên ô; range: tên nhóm (range không có id)",
    "",
  ],
  [
    "ref, onBlur",
    "ref: ô gõ ngày (range: ô đầu), để form đưa focus về khi báo lỗi; onBlur: báo một lần khi rời cả ô",
    "",
  ],
] as const

const CODE = `"use client"

import * as React from "react"
import { DateInput } from "@/components/ui/date-input"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"

export function Birthday() {
  const [date, setDate] = React.useState<Date | undefined>()

  return (
    <Field validationMode="onBlur">
      <FieldLabel>Date of birth</FieldLabel>
      <DateInput name="birthday" value={date} onValueChange={setDate} />
      <FieldError />
    </Field>
  )
}`

const COMPOSITION = `DateInput (mode, showTime, size)
└── InputGroup
    ├── InputGroupAddon: icon lịch (showIcon)
    ├── ô MM/DD/YYYY (textbox, inputmode numeric)
    ├── range: – · ô ngày thứ hai, hoặc showTime: – · ô giờ
    └── children: InputGroupAddon có nút trợ giúp`

const COMPARE: readonly ComparisonItem[] = [
  [
    "date-input",
    "gõ ngày bằng bàn phím; hợp khi người dùng biết sẵn ngày (ngày sinh).",
  ],
  ["date-picker", "bấm mở lịch để chọn; menu lịch có sẵn Date input để gõ."],
  ["time-picker", "chỉ chọn giờ; có menu cột giờ, phút."],
  ["input", "ô chữ một dòng, không kiểm định dạng ngày."],
]

export default function DateInputPage() {
  return (
    <ComponentDoc
      slug="date-input"
      status="Stable"
      figmaNodeId="16821:13235"
      description={
        <p>
          Ô gõ ngày theo định dạng MM/DD/YYYY: tự chèn dấu &quot;/&quot; khi gõ
          số, dán cả ngày cũng hiểu, gõ sai thì có câu lỗi. Một ngày, một ngày
          kèm giờ, hoặc khoảng ngày (hai ô trong một khung). Date picker dùng
          component này cho ô gõ ngày trong lịch nổi.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>
            Mỗi ô là textbox (input type=text, inputmode=numeric) như dòng A11y
            của Figma, placeholder MM/DD/YYYY; nên ghi định dạng ở dòng gợi ý
            (FieldDescription) vì placeholder mất khi gõ.
          </li>
          <li>
            Gõ sai (13/40/2026) hoặc rời ô khi chưa đủ: aria-invalid, form không
            gửi được, và FieldError trong Field hiện câu nêu cách gõ đúng (WCAG
            3.3.1, 3.3.3).
          </li>
          <li>
            showTime: ô giờ có tên riêng (Time), đọc được 930, 9:30 pm, 21:30.
            Mới điền một nửa thì khi rời khung, ô còn trống mới báo lỗi.
          </li>
          <li>
            range: khung là role=&quot;group&quot; có tên (aria-labelledby tới
            nhãn), hai ô có tên Start date, End date; ngày cuối trước ngày đầu
            thì cả hai ô lỗi.
          </li>
        </>
      }
      comparison={<ComparisonList current="date-input" items={COMPARE} />}
      examples={
        <>
          <Section
            level={3}
            id="field"
            title="Trong Field"
            note="Nhãn và gợi ý định dạng; ngày sau 30/10/2026 báo lỗi."
          >
            <DateInputFieldDemo />
          </Section>
          <Section
            level={3}
            id="range"
            title="Khoảng ngày"
            note="mode range, showIcon: hai ô trong một khung, nối bằng gạch ngắn như Figma."
          >
            <DateInputRangeDemo />
          </Section>
          <Section
            level={3}
            id="time"
            title="Kèm giờ, nút trợ giúp"
            note="showTime thêm ô giờ sau ngày; nút trợ giúp là children (InputGroupAddon). Xoá giờ rồi rời khung để xem câu lỗi."
          >
            <DateInputTimeDemo />
          </Section>
          <Section
            level={3}
            id="sizes"
            title="Cỡ"
            note="size xs, sm, md, lg như Input."
          >
            <DateInputSizesDemo />
          </Section>
          <Section
            level={3}
            id="states"
            title="Trạng thái"
            note="invalid, disabled, readOnly (nền bg-secondary, không bóng)."
          >
            <DateInputStatesDemo />
          </Section>
        </>
      }
      api={[{ name: "DateInput", rows: PROPS }]}
      shadcnMap={DATE_INPUT_SHADCN_MAP}
      shadcnDiff={
        <li>
          shadcn không có Date input (chỉ có Input type=date của trình duyệt
          trong ví dụ Date picker); Healing có component riêng theo Figma.
        </li>
      }
      figmaDiff={
        <>
          <li>
            Figma vẽ MM, DD, YYYY như ba đoạn; code là một textbox tự chèn
            &quot;/&quot; như dòng A11y của Figma (dễ dán, dễ đọc bằng trình đọc
            màn hình).
          </li>
          <li>
            showTimeSelector: Figma vẽ giờ, phút, AM PM thành ba đoạn; code là
            một ô giờ, gõ kiểu nào cũng đọc (930, 9:30 pm, 21:30). Không có menu
            chọn giờ: cần menu thì đặt Time picker bên cạnh.
          </li>
          <li>
            Dấu : và / trong ô cùng màu với số; Figma vẽ nhạt hơn. Một ô chữ
            không tô riêng từng ký tự được.
          </li>
        </>
      }
    />
  )
}
