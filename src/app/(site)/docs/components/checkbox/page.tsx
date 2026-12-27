import { SelectAllGroupDemo } from "@/components/CheckboxGroupDemos"
import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { CHECKBOX_SHADCN_MAP } from "@/lib/shadcn-map"
import { Checkbox } from "@/registry/healing/ui/checkbox"
import { CheckboxGroup } from "@/registry/healing/ui/checkbox-group"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldItem,
  FieldLabel,
  FieldLegend,
} from "@/registry/healing/ui/field"

export const metadata = docMetadata("/docs/components/checkbox")

const SIZES = ["sm", "md", "lg"] as const
// Mô tả cùng cỡ với nhãn (Figma Checkbox text=true: Text sm, md, lg) = size md, lg, xl của Field.
const HINT_SIZE = { sm: "md", md: "lg", lg: "xl" } as const

const PROPS = [
  ["size", "sm · md · lg: ô 16, 20, 24 px; icon 12, 14, 16 px", "sm"],
  ["checked, defaultChecked", "boolean: đã chọn (có kiểm soát hoặc không)", "false"],
  ["onCheckedChange", "(checked: boolean) => void", "không có"],
  ["indeterminate", "boolean: chọn một phần, icon gạch ngang, aria-checked mixed", "false"],
  ["disabled", "boolean: khoá; ô mờ 50%. Đặt ở Field thì nhãn đổi màu theo", "false"],
  ["readOnly, required", "boolean: như Base UI", "false"],
  ["aria-invalid", "boolean: viền đỏ; đã chọn thì nền error-solid. Trong Field invalid tự có", "false"],
  ["name, value, uncheckedValue", "giá trị gửi theo form (thẻ input ẩn của Base UI)", "không có"],
] as const

const CODE = `import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldLabel } from "@/components/ui/field"

<Field orientation="horizontal">
  <Checkbox defaultChecked />
  <FieldLabel>Ghi nhớ đăng nhập</FieldLabel>
</Field>`

const COMPOSITION = `Field (orientation="horizontal")
├── Checkbox
└── FieldLabel | FieldContent
                 ├── FieldLabel
                 ├── FieldDescription
                 └── FieldError`

const COMPARE: readonly ComparisonItem[] = [
  ["checkbox", "bật, tắt một lựa chọn; nhiều ô chọn độc lập; lưu khi bấm nút gửi."],
  ["checkbox-group", "nhóm ô cùng một giá trị mảng, có ô \"Chọn tất cả\"."],
  ["radio-group", "chọn đúng một trong nhiều lựa chọn."],
  ["switch", "bật, tắt một cài đặt có hiệu lực ngay, không cần bấm lưu."],
  ["toggle", "nút giữ trạng thái nhấn (in đậm, ghim), không phải ô chọn trong form."],
]

export default function CheckboxPage() {
  return (
    <ComponentDoc
      slug="checkbox"
      status="Stable"
      figmaNodeId="1097-63652"
      description={
        <p>
          Ô chọn để bật, tắt một lựa chọn, có trạng thái chọn một phần. Chỉ là ô vuông: nhãn, mô tả, lỗi đặt bằng
          Field ngang (như Figma text=true).
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Base UI dựng span role checkbox kèm thẻ input ẩn cho form; Space bật, tắt.</li>
          <li>Nhãn: FieldLabel trong Field tự nối với ô; bấm vào nhãn cũng bật, tắt. Ô không có nhãn hiện thì cần aria-label.</li>
          <li>indeterminate báo aria-checked mixed; bấm vào sẽ chuyển sang đã chọn.</li>
          <li>Vòng focus chỉ hiện khi dùng phím. Vùng bấm rộng hơn ô (lớp vô hình), hình không đổi.</li>
          <li>Nhóm lựa chọn: Checkbox group (role group, tên từ FieldLegend).</li>
          <li>Lỗi: Field invalid và FieldError; màu đỏ đi kèm dòng chữ, không chỉ dựa vào màu.</li>
        </>
      }
      comparison={<ComparisonList current="checkbox" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="states" title="Trạng thái" note="Chưa chọn, đã chọn, chọn một phần; hover đổi viền hoặc nền.">
            <div className="flex items-center gap-3xl">
              <Checkbox aria-label="Chưa chọn" />
              <Checkbox aria-label="Đã chọn" defaultChecked />
              <Checkbox aria-label="Chọn một phần" indeterminate />
            </div>
          </Section>

          <Section level={3} id="size" title="Size" note="sm (mặc định, như Figma) · md · lg: ô 16, 20, 24 px. Nhãn đặt cùng cỡ.">
            <div className="flex flex-col gap-xl">
              {SIZES.map((size) => (
                <Field key={size} orientation="horizontal">
                  <Checkbox size={size} defaultChecked />
                  <FieldLabel size={size}>Size {size}</FieldLabel>
                </Field>
              ))}
            </div>
          </Section>

          <Section level={3} id="description" title="Có mô tả" note="FieldContent gom nhãn và mô tả; ô tự canh giữa dòng nhãn đầu. Mô tả cùng cỡ với nhãn: Field size md, lg, xl cho ô sm, md, lg; ô md, lg cách chữ 12 px.">
            <FieldGroup className="max-w-96 gap-xl">
              {SIZES.map((size) => (
                <Field key={size} orientation="horizontal" size={HINT_SIZE[size]}>
                  <Checkbox size={size} defaultChecked={size === "sm"} />
                  <FieldContent>
                    <FieldLabel size={size}>Nhận bản tin ({size})</FieldLabel>
                    <FieldDescription>Mỗi tháng một email về tính năng mới và mẹo dùng.</FieldDescription>
                  </FieldContent>
                </Field>
              ))}
            </FieldGroup>
          </Section>

          <Section level={3} id="trailing" title="Dòng cài đặt" note="Nhãn trước, ô sau (Figma controlPosition trailing): đặt Checkbox sau FieldContent.">
            <FieldGroup className="max-w-96 gap-xl">
              <Field orientation="horizontal">
                <FieldContent>
                  <FieldLabel>Tự động lưu</FieldLabel>
                  <FieldDescription>Lưu bản nháp mỗi 30 giây.</FieldDescription>
                </FieldContent>
                <Checkbox defaultChecked />
              </Field>
              <Field orientation="horizontal">
                <FieldContent>
                  <FieldLabel>Đồng bộ ảnh</FieldLabel>
                  <FieldDescription>Chỉ khi dùng Wi-Fi.</FieldDescription>
                </FieldContent>
                <Checkbox />
              </Field>
            </FieldGroup>
          </Section>

          <Section level={3} id="disabled-invalid" title="Khoá và lỗi" note="Khoá: ô mờ 50%, nhãn đổi màu nhưng không mờ. Lỗi: viền đỏ, đã chọn thì nền đỏ.">
            <FieldGroup className="max-w-96 gap-xl">
              <Field orientation="horizontal" disabled>
                <Checkbox />
                <FieldLabel>Khoá, chưa chọn</FieldLabel>
              </Field>
              <Field orientation="horizontal" disabled>
                <Checkbox defaultChecked />
                <FieldLabel>Khoá, đã chọn</FieldLabel>
              </Field>
              <Field orientation="horizontal" invalid>
                <Checkbox />
                <FieldContent>
                  <FieldLabel>Tôi đồng ý với điều khoản</FieldLabel>
                  <FieldError>Cần đồng ý để tiếp tục.</FieldError>
                </FieldContent>
              </Field>
              <Field orientation="horizontal" invalid>
                <Checkbox defaultChecked />
                <FieldLabel>Lỗi, đã chọn</FieldLabel>
              </Field>
            </FieldGroup>
          </Section>

          <Section level={3} id="group" title="Nhóm" note="Nhiều ô cùng một câu hỏi: dùng Checkbox group (giá trị mảng, nhãn nhóm, gợi ý và lỗi dùng chung).">
            <CheckboxGroup defaultValue={["calendar", "tasks"]} className="max-w-80">
              <FieldLegend variant="label">Hiện trên màn hình chính</FieldLegend>
              <FieldItem>
                <Checkbox value="calendar" />
                <FieldLabel>Lịch</FieldLabel>
              </FieldItem>
              <FieldItem>
                <Checkbox value="tasks" />
                <FieldLabel>Việc cần làm</FieldLabel>
              </FieldItem>
              <FieldItem>
                <Checkbox value="notes" />
                <FieldLabel>Ghi chú</FieldLabel>
              </FieldItem>
            </CheckboxGroup>
          </Section>

          <Section level={3} id="select-all" title="Chọn tất cả" note="Checkbox group: allValues ở nhóm, parent ở ô cha; ô cha chọn một phần khi chỉ một số ô được chọn.">
            <SelectAllGroupDemo />
          </Section>
        </>
      }
      api={[{ name: "Checkbox", rows: PROPS }]}
      shadcnDiff={
        <>
          <li>Có prop size sm, md, lg (16, 20, 24 px) theo Figma; shadcn một cỡ.</li>
          <li>Đã chọn có bóng skeuomorphic; lỗi khi đã chọn thì nền đỏ error-solid (Figma).</li>
          <li>Khoá: ô chưa chọn nền bg-tertiary, nhãn không mờ (giữ tương phản).</li>
          <li>Ô tự canh giữa dòng nhãn đầu trong Field có FieldContent ở cả 3 size.</li>
        </>
      }
      shadcnMap={CHECKBOX_SHADCN_MAP}
      figmaDiff={
        <>
          <li>Figma text=true (nhãn, mô tả) là Field ngang trong code; Checkbox chỉ là ô.</li>
          <li>controlPosition trailing là thứ tự con trong Field, không thành prop.</li>
          <li>Không có prop state: hover, focus, khoá theo trạng thái thật. Focus chỉ hiện khi dùng phím.</li>
          <li>Icon dấu tích, gạch ngang lấy từ @healing-icons/react (CheckIcon, MinusIcon).</li>
        </>
      }
    />
  )
}
