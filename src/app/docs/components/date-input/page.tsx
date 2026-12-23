import type { Metadata } from "next"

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
} from "@/components/DateInputDemos"
import { Section } from "@/components/DocSection"
import { DATE_INPUT_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata: Metadata = { title: "Date input" }

const PROPS = [
  ["mode", "single (một ngày) · range (hai ô từ, đến)", "single"],
  [
    "value, defaultValue, onValueChange",
    "Date, hoặc { from, to } khi range; báo khi gõ đủ ngày hợp lệ hoặc xoá trắng",
    "",
  ],
  [
    "locale",
    "thứ tự và dấu khi gõ: en-US 12/23/2026 · vi-VN 23/12/2026 · ja-JP 2026/12/23",
    "theo LabelsProvider, rồi en-US",
  ],
  ["size", "xs 32 · sm 36 · md 40 · lg 44 (như Input)", "xs"],
  ["showIcon", "icon lịch đầu ô (Figma showIconLeading)", "false"],
  ["invalid", "ép trạng thái lỗi; lỗi định dạng ô tự bật", "false"],
  ["disabled, readOnly, required", "như Input; readOnly nền bg-secondary", ""],
  ["startLabel, endLabel", "range: tên đọc hai ô", '"Start date", "End date"'],
  ["aria-label, aria-labelledby", "single: tên ô; range: tên nhóm", ""],
  ["ref", "ô gõ ngày (range: ô đầu), để form đưa focus về khi báo lỗi", ""],
] as const

const CODE = `import { DateInput } from "@/components/ui/date-input"

<Field>
  <FieldLabel>Date of birth</FieldLabel>
  <DateInput value={date} onValueChange={setDate} />
</Field>`

const COMPOSITION = `DateInput (mode, size)
└── InputGroup
    ├── InputGroupAddon: icon lịch (showIcon)
    ├── ô MM/DD/YYYY (textbox, inputmode numeric)
    └── range: – · ô thứ hai`

const COMPARE: readonly ComparisonItem[] = [
  [
    "date-input",
    "gõ ngày bằng bàn phím; hợp khi người dùng biết sẵn ngày (ngày sinh).",
  ],
  ["date-picker", "bấm mở lịch để chọn; menu lịch có sẵn Date input để gõ."],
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
          số, đủ ngày hợp lệ thì báo giá trị, gõ sai thì báo lỗi. Một ngày hoặc
          khoảng ngày (hai ô trong một khung). Date picker dùng component này
          cho ô gõ ngày trong lịch nổi.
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
            Gõ sai (13/40/2026) hoặc rời ô khi chưa đủ: aria-invalid; trỏ
            aria-describedby tới dòng lỗi nêu định dạng đúng.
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
            Chưa làm showTimeSelector (giờ, phút, AM PM) và Help icon trong ô:
            ghép Time picker hoặc InputGroupAddon khi cần.
          </li>
        </>
      }
    />
  )
}
