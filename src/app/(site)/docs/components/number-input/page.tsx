import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { NUMBER_INPUT_SHADCN_MAP } from "@/lib/shadcn-map"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/registry/healing/ui/field"
import { NumberInput, type NumberInputSize } from "@/registry/healing/ui/number-input"

export const metadata = docMetadata("/docs/components/number-input")

const SIZES: readonly NumberInputSize[] = ["xs", "sm", "md", "lg"]

const PROPS = [
  ["value, defaultValue, onValueChange", "giá trị số (null khi trống)", ""],
  ["min, max", "giới hạn; tới giới hạn thì nút tăng hoặc giảm tự khoá", ""],
  ["step, largeStep", "bước của mũi tên và nút; bước lớn của Page Up, Page Down", "1, 10"],
  ["format", "Intl.NumberFormatOptions: tiền tệ, phần trăm, số thập phân", ""],
  ["locale", "cách viết và đọc số khi gõ: en-US 1,234.5 · vi-VN 1.234,5", "theo LabelsProvider, rồi en-US"],
  ["size", "xs · sm · md · lg: cao 32, 36, 40, 44 như Input", "md"],
  ["controls", "horizontal (nút − và + hai bên, số căn giữa) · vertical (mũi tên bên phải)", "horizontal"],
  ["invalid", "viền lỗi, aria-invalid; trong Field invalid thì tự có", "false"],
  ["disabled, readOnly, required, name", "như Base UI NumberField", ""],
  ["aria-label, aria-labelledby, aria-describedby", "của ô số, khi không nằm trong Field", ""],
  ["placeholder, inputProps", "chữ gợi ý; thuộc tính khác của thẻ input", ""],
  ["decrementLabel, incrementLabel", "tên nút giảm, tăng", "\"Decrease\", \"Increase\""],
] as const

const CODE = `import { Field, FieldLabel } from "@/components/ui/field"
import { NumberInput } from "@/components/ui/number-input"

<Field>
  <FieldLabel>Số khách</FieldLabel>
  <NumberInput defaultValue={2} min={1} max={10} />
</Field>`

const COMPOSITION = `NumberInput (Base UI NumberField; size, controls, invalid)
├── nút giảm (button "Decrease", tabindex -1)
├── ô số (input, aria-roledescription "Number field")
└── nút tăng (button "Increase", tabindex -1)`

const COMPARE: readonly ComparisonItem[] = [
  ["number-input", "số nhỏ, bước đều, cần tăng giảm nhanh: số khách, số lượng."],
  ["input", "chuỗi số không tính toán: số điện thoại, mã, số thẻ."],
  ["slider", "chọn trong khoảng bằng kéo, giá trị không cần chính xác."],
]

export default function NumberInputPage() {
  return (
    <ComponentDoc
      slug="number-input"
      status="Stable"
      figmaNodeId="16821-36515"
      description={
        <p>
          Ô nhập số có nút tăng giảm: số khách, số lượng sản phẩm, số phút. Gõ trực tiếp hoặc bấm nút, dùng phím mũi tên. Giới hạn
          min, max tự khoá nút; định dạng tiền tệ, phần trăm theo ngôn ngữ.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Ô số là textbox có aria-roledescription &quot;Number field&quot; (Base UI chọn textbox để gõ số định dạng, ví dụ 150.000 ₫, không bị trình đọc đọc sai); luôn có nhãn (FieldLabel hoặc aria-label).</li>
          <li>Bàn phím: mũi tên lên, xuống tăng giảm một bước; Page Up, Page Down bước lớn; Home, End về min, max.</li>
          <li>Nút − và + có tên (Decrease, Increase; đổi bằng decrementLabel, incrementLabel), tabindex -1 vì ô đã nhận phím; tới min, max thì khoá.</li>
          <li>invalid: aria-invalid, kèm dòng lỗi (FieldError) để nói lý do, ví dụ &quot;Tối đa 10 khách&quot;.</li>
        </>
      }
      comparison={<ComparisonList current="number-input" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="horizontal" title="Controls horizontal" note="Nút − và + (Icon button tertiary) hai bên, số căn giữa. Tới min 1, max 10 thì nút khoá.">
            <Field className="max-w-60">
              <FieldLabel>Số khách</FieldLabel>
              <NumberInput defaultValue={2} min={1} max={10} decrementLabel="Bớt một khách" incrementLabel="Thêm một khách" />
              <FieldDescription>Từ 1 đến 10 khách.</FieldDescription>
            </Field>
          </Section>

          <Section level={3} id="vertical" title="Controls vertical" note="Mũi tên lên, xuống chồng nhau bên phải, ngăn bằng viền border-control; số căn trái.">
            <Field className="max-w-60">
              <FieldLabel>Thời lượng (phút)</FieldLabel>
              <NumberInput controls="vertical" defaultValue={30} min={5} step={5} largeStep={30} />
            </Field>
          </Section>

          <Section level={3} id="size" title="Size" note="xs, sm, md, lg cao 32, 36, 40, 44 như Input; chữ sm ở xs, sm và md ở md, lg; icon −, + 16 px ở xs, 20 px ở các cỡ khác.">
            <div className="flex flex-col gap-xl">
              {SIZES.map((size) => (
                <div key={size} className="grid max-w-120 grid-cols-2 gap-xl">
                  <NumberInput size={size} defaultValue={1} inputProps={{ "aria-label": `Số lượng, cỡ ${size}` }} />
                  <NumberInput size={size} controls="vertical" defaultValue={1} inputProps={{ "aria-label": `Số lượng dọc, cỡ ${size}` }} />
                </div>
              ))}
            </div>
          </Section>

          <Section level={3} id="format" title="Định dạng" note="format nhận Intl.NumberFormatOptions: tiền tệ, phần trăm; locale theo trình duyệt hoặc prop locale.">
            <div className="grid max-w-120 grid-cols-1 gap-xl tablet:grid-cols-2">
              <Field>
                <FieldLabel>Giá</FieldLabel>
                <NumberInput controls="vertical" locale="vi-VN" defaultValue={150000} step={10000} format={{ style: "currency", currency: "VND" }} />
              </Field>
              <Field>
                <FieldLabel>Giảm giá</FieldLabel>
                <NumberInput controls="vertical" locale="vi-VN" defaultValue={0.1} step={0.05} min={0} max={1} format={{ style: "percent" }} />
              </Field>
            </div>
          </Section>

          <Section level={3} id="state" title="Invalid, disabled, read-only" note="invalid trong Field có FieldError; read-only nền bg-secondary, nút tăng giảm khoá.">
            <div className="grid max-w-180 grid-cols-1 gap-xl tablet:grid-cols-3">
              <Field invalid>
                <FieldLabel>Số khách</FieldLabel>
                <NumberInput defaultValue={12} max={10} allowOutOfRange />
                <FieldError>Tối đa 10 khách.</FieldError>
              </Field>
              <Field>
                <FieldLabel>Đã khoá</FieldLabel>
                <NumberInput defaultValue={3} disabled />
              </Field>
              <Field>
                <FieldLabel>Chỉ đọc</FieldLabel>
                <NumberInput defaultValue={3} readOnly />
              </Field>
            </div>
          </Section>
        </>
      }
      api={[{ name: "NumberInput", rows: PROPS }]}
      shadcnDiff={
        <>
          <li>shadcn không có Number input (chỉ Input type number). Healing dựng trên Base UI NumberField: phím mũi tên, Page Up, Down, Home, End, định dạng theo locale.</li>
          <li>Một component gọn (props size, controls) thay vì ghép các phần Root, Group, Input, Increment, Decrement như Base UI.</li>
        </>
      }
      shadcnMap={NUMBER_INPUT_SHADCN_MAP}
      figmaDiff={
        <>
          <li>Nhãn và gợi ý (showLabel, showHint) đặt ngoài bằng Field, như Input.</li>
          <li>A11y của Figma ghi role spinbutton; Base UI dùng textbox có aria-roledescription &quot;Number field&quot; (đọc đúng số đã định dạng), phím giống spinbutton.</li>
          <li>state hover, focused do trình duyệt; read-only là readOnly.</li>
          <li>Mũi tên dùng chevron-up, chevron-down cỡ 12 (14 ở lg) vì gói icon chưa có chevron-up-small, chevron-down-small.</li>
        </>
      }
    />
  )
}
