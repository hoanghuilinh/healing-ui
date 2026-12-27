import { LabelColorDemo } from "@/components/ColorSwatchGroupDemos"
import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { COLOR_SWATCH_GROUP_SHADCN_MAP } from "@/lib/shadcn-map"
import { LABEL_COLORS } from "@/lib/swatch-colors"
import { ColorSwatch } from "@/registry/healing/ui/color-swatch"
import { ColorSwatchGroup, ColorSwatchGroupItem } from "@/registry/healing/ui/color-swatch-group"

export const metadata = docMetadata("/docs/components/color-swatch-group")

const GROUP_PROPS = [
  ["size", "sm (ô 20) · md (24) · lg (28); khe 8, tự xuống dòng", "sm"],
  ["label", "nhãn trên hàng ô, là tên của radiogroup (không có thì đặt aria-label)", ""],
  ["hint", "dòng gợi ý dưới hàng ô, nối aria-describedby; khi invalid là dòng lỗi có icon", ""],
  ["invalid", "aria-invalid trên radiogroup, hint thành lỗi", "false"],
  ["value, defaultValue, onValueChange, disabled", "như RadioGroup của Base UI", ""],
] as const
const ITEM_PROPS = [
  ["value", "giá trị của ô (bắt buộc)", ""],
  ["color", "màu: biến CSS (var(--color-utility-blue-600)) hoặc mã màu", ""],
  ["name", "tên màu đọc cho trình đọc (Blue), bắt buộc", ""],
  ["disabled", "khoá ô, mờ 50%", "false"],
] as const

const CODE = `"use client"

import * as React from "react"
import {
  ColorSwatchGroup,
  ColorSwatchGroupItem,
} from "@/components/ui/color-swatch-group"

export function LabelColor() {
  const [color, setColor] = React.useState("blue")

  return (
    <ColorSwatchGroup label="Màu nhãn" value={color} onValueChange={setColor}>
      <ColorSwatchGroupItem
        value="blue"
        name="Blue"
        color="var(--color-utility-blue-600)"
      />
      <ColorSwatchGroupItem
        value="red"
        name="Red"
        color="var(--color-utility-red-600)"
      />
    </ColorSwatchGroup>
  )
}`

const SWATCH_PROPS = [
  ["color", "màu của ô: biến CSS, mã màu hoặc gradient (mọi giá trị của background); màu trong suốt hiện nền ô cờ", ""],
  ["className", "đổi cỡ bằng size-…; mặc định 20", ""],
] as const

const COMPOSITION = `ColorSwatchGroup (radiogroup: size, label, hint, invalid, value)
├── nhãn
├── ColorSwatchGroupItem (radio: value, color, name)
└── gợi ý hoặc lỗi`

const COMPARE: readonly ComparisonItem[] = [
  ["color-swatch-group", "chọn một trong vài đến vài chục màu cố định, thấy mọi lựa chọn."],
  ["color-picker", "màu bất kỳ (HEX, ô Color input) hoặc chọn trong popover có bảng màu tự do và màu đã lưu."],
  ["radio-group", "lựa chọn là chữ."],
]

const item = (c: (typeof LABEL_COLORS)[number]) => (
  <ColorSwatchGroupItem key={c.value} value={c.value} name={c.name} color={`var(--color-utility-${c.value}-600)`} />
)

export default function ColorSwatchGroupPage() {
  return (
    <ComponentDoc
      slug="color-swatch-group"
      status="Stable"
      figmaNodeId="18862-8404"
      description={
        <p>
          Hàng ô màu để chọn một màu trong bộ màu chọn sẵn, đặt ngay trên form hoặc panel: màu nhãn, tag, sự kiện lịch, series biểu
          đồ, ảnh đại diện nhóm.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Nhóm là radiogroup có tên từ nhãn; mỗi ô là radio có tên màu (name), aria-checked theo ô đang chọn.</li>
          <li>Tab vào ô đang chọn, mũi tên đổi ô và chọn luôn.</li>
          <li>Màu không là tín hiệu duy nhất: ô có tên; khi màu mang nghĩa, hiện tên màu đã chọn trong hint hoặc ngay cạnh.</li>
          <li>Lỗi: hint nối aria-describedby, aria-invalid trên radiogroup.</li>
        </>
      }
      comparison={<ComparisonList current="color-swatch-group" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="label-color" title="Màu nhãn" note="Hint hiện tên màu đang chọn.">
            <LabelColorDemo />
          </Section>

          <Section level={3} id="sizes" title="Size" note="sm ô 20, md 24, lg 28; khe 8; vòng chọn fg-primary cách ô 2.">
            <div className="flex w-full flex-col gap-3xl">
              {(["sm", "md", "lg"] as const).map((size) => (
                <ColorSwatchGroup key={size} size={size} label={`Size ${size}`} defaultValue="blue" className="w-full max-w-80">
                  {LABEL_COLORS.map(item)}
                </ColorSwatchGroup>
              ))}
            </div>
          </Section>

          <Section level={3} id="invalid" title="Lỗi" note="Hint thành dòng lỗi có icon.">
            <ColorSwatchGroup label="Màu sự kiện" hint="Chọn một màu cho sự kiện." invalid className="w-full max-w-80">
              {LABEL_COLORS.map(item)}
            </ColorSwatchGroup>
          </Section>

          <Section
            level={3}
            id="swatch"
            title="Ô màu đứng riêng"
            note="Chỉ cần một ô màu, không cần chọn (tên nhãn, dòng trong bảng): cài @healing/color-swatch và dùng ColorSwatch. Ô chỉ để nhìn nên luôn có chữ đi kèm."
          >
            <ul className="flex flex-col gap-lg text-sm text-secondary">
              {LABEL_COLORS.slice(0, 3).map((c) => (
                <li key={c.value} className="flex items-center gap-md">
                  <ColorSwatch color={`var(--color-utility-${c.value}-600)`} className="size-4" />
                  {c.name}
                </li>
              ))}
            </ul>
          </Section>
        </>
      }
      api={[
        { name: "ColorSwatchGroup", rows: GROUP_PROPS },
        { name: "ColorSwatchGroupItem", rows: ITEM_PROPS },
        { name: "ColorSwatch", rows: SWATCH_PROPS },
      ]}
      shadcnMap={COLOR_SWATCH_GROUP_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>shadcn không có. Tên theo Figma Color swatch group; hàng ô màu riêng của Color picker (swatches) dùng ColorSwatchItem cỡ 20, ở đây có 3 size, nhãn và gợi ý.</li>
        </>
      }
      figmaDiff={
        <>
          <li>Slot swatches là children (ColorSwatchGroupItem); showLabel, showHint là có hay không có label, hint.</li>
          <li>Thêm prop name bắt buộc cho tên màu (Figma đặt tên lớp theo màu).</li>
        </>
      }
    />
  )
}
