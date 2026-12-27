import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { NATIVE_SELECT_SHADCN_MAP } from "@/lib/shadcn-map"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/registry/healing/ui/field"
import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
  type NativeSelectSize,
} from "@/registry/healing/ui/native-select"

export const metadata = docMetadata("/docs/components/native-select")

const SIZES: readonly NativeSelectSize[] = ["xs", "sm", "md", "lg"]

const CITIES = [
  ["hn", "Hà Nội"],
  ["hcm", "TP. Hồ Chí Minh"],
  ["dn", "Đà Nẵng"],
  ["hue", "Huế"],
] as const

const PROPS = [
  ["size", "xs · sm · md · lg: cao 32, 36, 40, 44 như Select", "md"],
  ["value, defaultValue, onChange", "như thẻ select của React", ""],
  ["name, required, disabled, multiple", "như thẻ select; gửi form không cần JavaScript", ""],
  ["htmlSize", "số dòng hiện khi là hộp danh sách (thuộc tính size của thẻ select)", ""],
  ["aria-invalid", "viền lỗi; trong Field invalid thì tự có", ""],
  ["className", "đặt trên khung bọc (độ rộng)", ""],
] as const

const CODE = `import { Field, FieldLabel } from "@/components/ui/field"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"

<Field>
  <FieldLabel>Thành phố</FieldLabel>
  <NativeSelect name="city" defaultValue="">
    <NativeSelectOption value="" disabled>
      Chọn thành phố
    </NativeSelectOption>
    <NativeSelectOption value="hn">Hà Nội</NativeSelectOption>
    <NativeSelectOption value="hcm">TP. Hồ Chí Minh</NativeSelectOption>
  </NativeSelect>
</Field>`

const COMPOSITION = `NativeSelect (khung div + thẻ select + icon chevron; size)
├── NativeSelectOption (option)
└── NativeSelectOptGroup (optgroup; label)
    └── NativeSelectOption`

const COMPARE: readonly ComparisonItem[] = [
  ["native-select", "form đơn giản, danh sách ngắn, cần menu hệ thống trên điện thoại hoặc gửi form không cần JavaScript."],
  ["select", "cần icon, mô tả trong mục, style menu như Figma."],
  ["combobox", "danh sách dài cần gõ để lọc, chọn nhiều."],
]

function Cities() {
  return CITIES.map(([value, label]) => (
    <NativeSelectOption key={value} value={value}>
      {label}
    </NativeSelectOption>
  ))
}

export default function NativeSelectPage() {
  return (
    <ComponentDoc
      slug="native-select"
      status="Stable"
      description={
        <p>
          Ô chọn dùng thẻ select của trình duyệt, khung giống Select (cùng cỡ, viền, focus, lỗi). Menu mở là menu hệ thống:
          trên điện thoại là bánh xe chọn, không đổi được style mục.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Thẻ select thật: trình duyệt và trình đọc màn hình lo phím (mũi tên, gõ chữ đầu để nhảy, Enter, Esc).</li>
          <li>Đặt trong Field: FieldLabel tự gắn nhãn; không có nhãn hiện thì truyền aria-label.</li>
          <li>Chữ gợi ý là option value rỗng (thường kèm disabled); chữ hiện màu text-quaternary khi chưa chọn (đủ tương phản 4.5:1).</li>
          <li>Lỗi: aria-invalid hoặc Field invalid, kèm FieldError nói lý do.</li>
        </>
      }
      comparison={<ComparisonList current="native-select" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="basic" title="Cơ bản" note="Option value rỗng đầu tiên làm chữ gợi ý.">
            <Field className="max-w-80">
              <FieldLabel>Thành phố</FieldLabel>
              <NativeSelect defaultValue="">
                <NativeSelectOption value="" disabled>
                  Chọn thành phố
                </NativeSelectOption>
                <Cities />
              </NativeSelect>
              <FieldDescription>Nơi bạn nhận hàng.</FieldDescription>
            </Field>
          </Section>

          <Section level={3} id="group" title="Nhóm" note="NativeSelectOptGroup có label; trình duyệt vẽ tiêu đề nhóm.">
            <Field className="max-w-80">
              <FieldLabel>Múi giờ</FieldLabel>
              <NativeSelect defaultValue="hcm">
                <NativeSelectOptGroup label="Châu Á">
                  <NativeSelectOption value="hcm">Hồ Chí Minh (GMT+7)</NativeSelectOption>
                  <NativeSelectOption value="tokyo">Tokyo (GMT+9)</NativeSelectOption>
                </NativeSelectOptGroup>
                <NativeSelectOptGroup label="Châu Âu">
                  <NativeSelectOption value="london">London (GMT+0)</NativeSelectOption>
                  <NativeSelectOption value="paris">Paris (GMT+1)</NativeSelectOption>
                </NativeSelectOptGroup>
              </NativeSelect>
            </Field>
          </Section>

          <Section level={3} id="size" title="Size" note="xs, sm, md, lg: cao 32, 36, 40, 44, như Select và Input.">
            <div className="flex max-w-80 flex-col gap-xl">
              {SIZES.map((size) => (
                <NativeSelect key={size} size={size} defaultValue="hn" aria-label={`Thành phố, cỡ ${size}`}>
                  <Cities />
                </NativeSelect>
              ))}
            </div>
          </Section>

          <Section level={3} id="invalid" title="Invalid và disabled" note="Field invalid: viền border-error, kèm FieldError.">
            <div className="flex max-w-80 flex-col gap-2xl">
              <Field invalid>
                <FieldLabel>Thành phố</FieldLabel>
                <NativeSelect defaultValue="">
                  <NativeSelectOption value="" disabled>
                    Chọn thành phố
                  </NativeSelectOption>
                  <Cities />
                </NativeSelect>
                <FieldError>Chọn một thành phố.</FieldError>
              </Field>
              <Field>
                <FieldLabel>Đã khoá</FieldLabel>
                <NativeSelect defaultValue="hn" disabled>
                  <Cities />
                </NativeSelect>
              </Field>
            </div>
          </Section>
        </>
      }
      api={[{ name: "NativeSelect", rows: PROPS }]}
      shadcnDiff={
        <>
          <li>Có size xs, sm, md, lg như Select (shadcn sm, default) để đứng cạnh Input, Select cùng hàng.</li>
          <li>Thẻ select bọc Base UI Field.Control: FieldLabel tự gắn nhãn, Field invalid tự tô lỗi.</li>
          <li>Chữ 16 px trên máy cảm ứng: iPhone phóng to trang cả khi chạm vào thẻ select có chữ nhỏ hơn.</li>
        </>
      }
      shadcnMap={NATIVE_SELECT_SHADCN_MAP}
      figmaDiff={
        <>
          <li>Figma không có set riêng: dùng khung Select (trigger) đã có; menu là của hệ thống nên không vẽ.</li>
        </>
      }
    />
  )
}
