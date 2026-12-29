import { InspectorDemo } from "@/components/InlineFieldDemos"
import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { INLINE_FIELD_SHADCN_MAP } from "@/lib/shadcn-map"
import { InlineField, InlineFieldInput, InlineFieldNumber } from "@/registry/healing/ui/inline-field"

export const metadata = docMetadata("/docs/components/inline-field")

const FIELD_PROPS = [
  ["label", "nhãn trong ô, là thẻ label thật nối với ô giá trị", ""],
  ["size", "xs (cao 32, Text sm) · sm (36, Text sm) · md (40, Text md)", "xs"],
  ["disabled", "khoá cả ô: cả ô mờ 50%, nút số và ô màu khoá theo; Field, FieldSet khoá thì khoá theo", "false"],
  ["children", "một phần giá trị: InlineFieldInput, InlineFieldNumber, InlineFieldColor, hoặc Select có InlineFieldSelectTrigger", ""],
] as const
const INPUT_PROPS = [["...props", "như thẻ input (value, defaultValue, onChange, placeholder)", ""]] as const
const NUMBER_PROPS = [
  ["value, defaultValue, onValueChange", "như NumberField của Base UI", ""],
  ["min, max, step", "nút giảm, tăng tự khoá ở min, max; phím mũi tên, Page Up/Down", ""],
  ["decrementLabel, incrementLabel", "tên nút", "Decrease, Increase"],
] as const
const SELECT_PROPS = [["placeholder", "chữ khi chưa chọn; đặt trong Select (items, value, onValueChange) cùng SelectContent", ""]] as const
const COLOR_PROPS = [
  ["value, defaultValue, onValueChange", "mã hex 6 số (8 số khi alpha), chữ hoa có dấu thăng", "DEFAULT_COLOR (brand)"],
  ["name", "tên khi gửi form, giá trị là mã màu", ""],
  ["disabled", "khoá ô màu, cả ô mờ theo", "false"],
  ["alpha, swatches, pickerLabels", "truyền xuống Color picker", ""],
  ["ref, onBlur", "ref: nút mở Color picker; onBlur: báo khi rời ô, bảng màu đang mở thì chưa rời", ""],
] as const

const CODE = `import { InlineField, InlineFieldNumber } from "@/components/ui/inline-field"

<InlineField label="Opacity">
  <InlineFieldNumber defaultValue={100} min={0} max={100} />
</InlineField>`

const COMPOSITION = `InlineField (label, size, disabled)
├── label (nhãn, text-tertiary)
└── giá trị (căn phải), một trong:
    ├── InlineFieldInput          type=text
    ├── InlineFieldNumber         type=number, nút Decrease, Increase
    ├── Select > InlineFieldSelectTrigger + SelectContent   type=select
    └── InlineFieldColor          type=color, mở Color picker`

const COMPARE: readonly ComparisonItem[] = [
  ["inline-field", "nhiều thuộc tính ngắn trong panel hẹp, nhãn nằm trong ô."],
  ["input", "form cho người dùng mới: nhãn trên ô, có gợi ý và lỗi (Field)."],
  ["number-input", "số có nút lớn hai bên, đơn vị."],
  ["slider-field", "kéo trên ô để chỉnh số (độ mờ, cỡ chữ)."],
]

export default function InlineFieldPage() {
  return (
    <ComponentDoc
      slug="inline-field"
      status="Stable"
      figmaNodeId="18559-307692"
      description={
        <p>
          Ô một dòng cho panel thuộc tính dày đặc (inspector, cài đặt nhanh): nhãn nằm trong ô bên trái, giá trị bên phải căn
          phải. Bốn loại giá trị: chữ, số có nút tăng giảm, danh sách chọn, màu.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Nhãn trong ô là thẻ label thật nối với ô giá trị (htmlFor hoặc aria-labelledby), không chỉ là chữ trang trí.</li>
          <li>Ô số có tên nút Decrease, Increase, tự khoá ở min, max; phím mũi tên lên xuống đổi giá trị.</li>
          <li>Ô chọn và ô màu là nút có tên gồm nhãn và giá trị (ví dụ &quot;Fill&quot; kèm mã màu), ô chọn mở listbox, ô màu mở hộp thoại.</li>
          <li>Vòng focus luôn hiện khi ô giá trị có focus (focus-within), cả khi bấm chuột. Bấm khoảng trống trong ô cũng đưa focus vào ô giá trị.</li>
        </>
      }
      comparison={<ComparisonList current="inline-field" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="inspector" title="Panel thuộc tính" note="Đủ bốn type: text (Tên), number (W, H, Opacity), select (Font), color (Fill).">
            <InspectorDemo />
          </Section>

          <Section level={3} id="sizes" title="Size" note="xs cao 32 (đệm 8), sm 36 và md 40 (đệm 12); md chữ Text md, giá trị cách nhau 8.">
            <div className="flex w-full max-w-80 flex-col gap-md">
              {(["xs", "sm", "md"] as const).map((size) => (
                <InlineField key={size} size={size} label={`Size ${size}`}>
                  <InlineFieldInput defaultValue="Value" />
                </InlineField>
              ))}
            </div>
          </Section>

          <Section level={3} id="disabled" title="Disabled" note="Cả ô mờ 50% như Figma, nút số khoá.">
            <div className="flex w-full max-w-80 flex-col gap-md">
              <InlineField label="Radius" disabled>
                <InlineFieldNumber defaultValue={8} />
              </InlineField>
            </div>
          </Section>
        </>
      }
      api={[
        { name: "InlineField", rows: FIELD_PROPS },
        { name: "InlineFieldInput", rows: INPUT_PROPS },
        { name: "InlineFieldNumber", rows: NUMBER_PROPS },
        { name: "InlineFieldSelectTrigger", rows: SELECT_PROPS },
        { name: "InlineFieldColor", rows: COLOR_PROPS },
      ]}
      shadcnMap={INLINE_FIELD_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>shadcn không có. Tên theo Figma; là component chứ không phải block vì có cấu trúc và API riêng (nhãn trong ô, bốn loại giá trị).</li>
        </>
      }
      figmaDiff={
        <>
          <li>type là phần con (InlineFieldInput, InlineFieldNumber, InlineFieldSelectTrigger, InlineFieldColor) thay vì prop, để mỗi loại có đúng API của nó.</li>
          <li>state hover, focused là trạng thái thật của trình duyệt.</li>
        </>
      }
    />
  )
}
