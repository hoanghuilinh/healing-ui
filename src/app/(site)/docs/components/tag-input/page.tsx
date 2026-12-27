import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { TagInputEmailDemo, TagInputMultiLineDemo } from "@/components/TagInputDemos"
import { docMetadata } from "@/lib/page-metadata"
import { TAG_INPUT_SHADCN_MAP } from "@/lib/shadcn-map"
import { Field, FieldDescription, FieldLabel } from "@/registry/healing/ui/field"
import { TagInput } from "@/registry/healing/ui/tag-input"

export const metadata = docMetadata("/docs/components/tag-input")

const PROPS = [
  ["value, defaultValue, onValueChange", "các thẻ (string[])", "[]"],
  ["size", "xs · sm · md · lg: ô cao tối thiểu 32, 36, 40, 44; thẻ 20, 24, 28, 28", "md"],
  ["layout", "single-line · multi-line (ô cao 112, 128 theo size sm, md; kéo giãn dọc; trailing ở góc trên)", "single-line"],
  ["variant", "inner (thẻ trong ô) · outer (thẻ dưới ô)", "inner"],
  ["validate", "(tag) => boolean; false thì thẻ hiện lỗi", ""],
  ["allowDuplicates", "cho thêm thẻ trùng", "false"],
  ["max", "số thẻ tối đa", ""],
  ["invalid, disabled", "lỗi cả ô; khoá", "false"],
  ["name, required", "trong form: gửi các thẻ, cách nhau dấu phẩy; cần ít nhất một thẻ", ""],
  ["trailing", "phần cuối ô: Inline select, Button utility", ""],
  ["placeholder", "chữ gợi ý khi chưa có thẻ", ""],
  ["announce", "{ added, removed }: câu báo cho trình đọc", "X added, X removed"],
] as const

const CODE = `import { Field, FieldLabel } from "@/components/ui/field"
import { TagInput } from "@/components/ui/tag-input"

<Field>
  <FieldLabel>Nhãn</FieldLabel>
  <TagInput defaultValue={["thiết kế", "UX"]} placeholder="Thêm nhãn" />
</Field>`

const COMPOSITION = `TagInput
├── ô (inset-ring như Input)
│   ├── ul thẻ (variant inner): li > Tag (nút xoá "Remove X")
│   ├── input (chữ gõ)
│   └── trailing
├── ul thẻ (variant outer)
└── vùng aria-live (X added, X removed)`

const COMPARE: readonly ComparisonItem[] = [
  ["tag-input", "gõ và thêm nhiều giá trị tự do (email, nhãn), kể cả dán danh sách."],
  ["combobox", "chọn nhiều từ danh sách gợi ý (multiple)."],
  ["tag", "chỉ hiển thị thẻ đã có, gỡ được."],
]

export default function TagInputPage() {
  return (
    <ComponentDoc
      slug="tag-input"
      status="Stable"
      figmaNodeId="16820-2661"
      description={
        <p>
          Ô nhập nhiều giá trị dạng thẻ: mời người theo email, người nhận, nhãn. Enter hoặc dấu phẩy để thêm, dán cả danh
          sách, Backspace ở ô trống để xoá thẻ cuối.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Ô nhập là textbox nối với nhãn qua Field; các thẻ là danh sách (ul) có tên &quot;Added tags&quot;.</li>
          <li>Mỗi thẻ có nút xoá tên &quot;Remove X&quot;; thẻ sai thêm &quot;invalid value&quot; và icon cảnh báo.</li>
          <li>Phím: Enter, dấu phẩy thêm; Backspace ở ô trống xoá thẻ cuối; ← ở đầu ô đi vào nút xoá của thẻ, ← → đi qua các thẻ, → ở thẻ cuối về ô.</li>
          <li>Thêm, xoá báo bằng aria-live polite. Lỗi: aria-invalid trên ô và dòng lỗi nêu số thẻ sai.</li>
        </>
      }
      comparison={<ComparisonList current="tag-input" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="inner" title="Inner" note="Figma style inner: thẻ chảy liền trong ô rồi tự xuống dòng, chữ gõ đứng ngay sau thẻ cuối; ô như Input (inset-ring border-control, focus viền 2 px border-brand).">
            <Field className="max-w-100">
              <FieldLabel>Nhãn</FieldLabel>
              <TagInput defaultValue={["thiết kế", "UX", "nghiên cứu"]} placeholder="Thêm nhãn" />
              <FieldDescription>Enter hoặc dấu phẩy để thêm.</FieldDescription>
            </Field>
          </Section>

          <Section level={3} id="size" title="Size" note="Ô cao tối thiểu 32, 36, 40, 44; thẻ Tag sm (20), md (24), lg (28).">
            <div className="flex max-w-100 flex-col gap-xl">
              {(["xs", "sm", "md", "lg"] as const).map((s) => (
                <TagInput key={s} size={s} aria-label={`Nhãn (${s})`} defaultValue={["thiết kế", "UX"]} />
              ))}
            </div>
          </Section>

          <Section level={3} id="outer" title="Outer" note="Figma style outer: thẻ nằm dưới ô (Tag md).">
            <Field className="max-w-100">
              <FieldLabel>Kỹ năng</FieldLabel>
              <TagInput variant="outer" defaultValue={["Figma", "Nghiên cứu người dùng", "Viết UX"]} placeholder="Thêm kỹ năng" />
            </Field>
          </Section>

          <Section level={3} id="multi-line" title="Multi-line" note="Figma layout multi-line: ô cao tối thiểu 128 (sm 112), đệm 12, thẻ chảy từ trên xuống, kéo góc dưới phải để giãn dọc. Bộ đếm đặt ở FieldDescription aside.">
            <TagInputMultiLineDemo />
          </Section>

          <Section level={3} id="invalid" title="Kiểm giá trị" note="validate trả false thì thẻ lỗi (viền, nền, chữ lỗi, icon cảnh báo); Field invalid và dòng lỗi nêu số thẻ sai.">
            <TagInputEmailDemo />
          </Section>

          <Section level={3} id="disabled" title="Disabled">
            <TagInput aria-label="Nhãn (khoá)" className="max-w-100" defaultValue={["thiết kế"]} disabled />
          </Section>
        </>
      }
      api={[{ name: "TagInput", rows: PROPS }]}
      shadcnMap={TAG_INPUT_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>shadcn không có Tag input. Tên theo Mantine TagsInput; Combobox multiple của shadcn dành cho chọn từ danh sách.</li>
        </>
      }
      figmaDiff={
        <>
          <li>Ô nhập là textbox, không phải combobox như Figma [A11y] ghi: chưa có danh sách gợi ý. Cần gợi ý thì dùng Combobox multiple.</li>
          <li>Layout multi-line: góc kéo giãn là góc resize của trình duyệt (không vẽ icon riêng); bộ đếm đếm số thẻ so với max qua FieldDescription aside, không đếm ký tự như mẫu Figma &quot;0/500&quot;. Nhãn, gợi ý, lỗi là Field bên ngoài như Input.</li>
          <li>style outer: dòng gợi ý Field đặt sau ô thì nằm dưới thẻ (Figma đặt giữa ô và thẻ).</li>
        </>
      }
    />
  )
}
