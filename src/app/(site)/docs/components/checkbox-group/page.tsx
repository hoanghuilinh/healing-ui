import { FormGroupDemo, SelectAllGroupDemo } from "@/components/CheckboxGroupDemos"
import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { CHECKBOX_GROUP_SHADCN_MAP } from "@/lib/shadcn-map"
import { Checkbox } from "@/registry/healing/ui/checkbox"
import { CheckboxGroup } from "@/registry/healing/ui/checkbox-group"
import { FieldContent, FieldDescription, FieldError, FieldItem, FieldLabel, FieldLegend } from "@/registry/healing/ui/field"

export const metadata = docMetadata("/docs/components/checkbox-group")

const ITEMS = [
  ["calendar", "Lịch"],
  ["tasks", "Việc cần làm"],
  ["notes", "Ghi chú"],
] as const

const PROPS = [
  ["value", "string[]: các ô đang chọn (có điều khiển)", "không có"],
  ["defaultValue", "string[]: các ô chọn sẵn (không điều khiển)", "không có"],
  ["onValueChange", "(value: string[]) => void: gọi khi chọn, bỏ chọn", "không có"],
  ["allValues", "string[]: value của mọi ô, dùng cho ô Chọn tất cả (Checkbox parent)", "không có"],
  ["orientation", "vertical · horizontal · responsive: dọc cách 12 px, ngang cách 16 px; responsive dọc dưới 768 px", "vertical"],
  ["size", "sm · md: ô 16, 20 px; nhãn Text sm, md; gợi ý 12, 14 px", "sm"],
  ["invalid", "boolean: mọi ô viền lỗi, FieldError hiện", "false"],
  ["disabled", "boolean: khoá mọi ô", "false"],
  ["name", "string: tên gửi kèm form", "không có"],
] as const

const ITEM_PROPS = [
  ["size", "sm · md: cỡ chữ nhãn, mô tả của mục; mặc định theo nhóm", "theo nhóm"],
] as const

const CHECKBOX_PROPS = [
  ["value", "string: tên của ô trong mảng giá trị của nhóm", "không có"],
  ["parent", "boolean: ô Chọn tất cả (cần allValues ở nhóm)", "false"],
] as const

const CODE = `import { Checkbox } from "@/components/ui/checkbox"
import { CheckboxGroup } from "@/components/ui/checkbox-group"
import {
  FieldDescription,
  FieldItem,
  FieldLabel,
  FieldLegend,
} from "@/components/ui/field"

<CheckboxGroup defaultValue={["calendar"]}>
  <FieldLegend variant="label">Hiện trên màn hình chính</FieldLegend>
  <FieldItem>
    <Checkbox value="calendar" />
    <FieldLabel>Lịch</FieldLabel>
  </FieldItem>
  <FieldItem>
    <Checkbox value="tasks" />
    <FieldLabel>Việc cần làm</FieldLabel>
  </FieldItem>
  <FieldDescription>Có thể đổi lại trong Cài đặt.</FieldDescription>
</CheckboxGroup>`

const COMPOSITION = `CheckboxGroup (fieldset)
├── FieldLegend (variant="label")
├── FieldItem (một hoặc nhiều)
│   ├── Checkbox (value; parent cho ô Chọn tất cả)
│   └── FieldLabel | FieldContent
│                    ├── FieldLabel
│                    └── FieldDescription
├── FieldDescription
└── FieldError`

const COMPARE: readonly ComparisonItem[] = [
  ["checkbox-group", "chọn nhiều lựa chọn độc lập trong cùng một câu hỏi (sở thích, quyền, bộ lọc trong form)."],
  ["checkbox", "một ô riêng lẻ (đồng ý điều khoản, ghi nhớ đăng nhập)."],
  ["radio-group", "chỉ được chọn một."],
  ["choice-card", "lựa chọn cần tiêu đề, mô tả, icon lớn (Checkbox card group)."],
  ["switch", "bật, tắt có hiệu lực ngay, không cần bấm lưu."],
]

function Options({ withValue = true }: { withValue?: boolean }) {
  return ITEMS.map(([k, label]) => (
    <FieldItem key={k}>
      <Checkbox value={withValue ? k : undefined} />
      <FieldLabel>{label}</FieldLabel>
    </FieldItem>
  ))
}

export default function CheckboxGroupPage() {
  return (
    <ComponentDoc
      slug="checkbox-group"
      status="Stable"
      figmaNodeId="17010-1050"
      description={
        <p>
          Nhóm ô chọn nhiều có nhãn nhóm, gợi ý và lỗi dùng chung, giữ giá trị là mảng các ô đang chọn. Có sẵn ô
          &quot;Chọn tất cả&quot;, xếp dọc, ngang hoặc tự đổi theo màn hình.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Nhóm có role group, tên từ FieldLegend, gợi ý nối bằng aria-describedby; mỗi ô có nhãn riêng (FieldLabel trong FieldItem).</li>
          <li>Tab đi qua từng ô, Space đổi trạng thái. Không dùng phím mũi tên như Radio group.</li>
          <li>Lỗi: invalid ở nhóm đặt lỗi cho mọi ô và hiện FieldError; màu chỉ để nhìn, chữ lỗi mới là thông tin.</li>
          <li>Ô Chọn tất cả báo &quot;chọn một phần&quot; (indeterminate) khi chỉ một số ô được chọn.</li>
          <li>Xếp ngang chỉ khi nhãn ngắn và tối đa 4 lựa chọn; màn hình hẹp dùng dọc (orientation responsive).</li>
        </>
      }
      comparison={<ComparisonList current="checkbox-group" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="vertical" title="Dọc" note="Mặc định. Các mục cách nhau 12 px; nhãn nhóm, các mục, gợi ý cách 12 px.">
            <CheckboxGroup defaultValue={["calendar"]}>
              <FieldLegend variant="label">Hiện trên màn hình chính</FieldLegend>
              <Options />
              <FieldDescription>Có thể đổi lại trong Cài đặt.</FieldDescription>
            </CheckboxGroup>
          </Section>

          <Section level={3} id="horizontal" title="Ngang" note="Các mục cách nhau 16 px, hết chỗ thì xuống dòng.">
            <CheckboxGroup orientation="horizontal" defaultValue={["tasks"]}>
              <FieldLegend variant="label">Hiện trên màn hình chính</FieldLegend>
              <Options />
              <FieldDescription>Có thể đổi lại trong Cài đặt.</FieldDescription>
            </CheckboxGroup>
          </Section>

          <Section level={3} id="responsive" title="Responsive" note="Dọc dưới 768 px, ngang từ 768 px (Figma: mobile dùng dọc).">
            <CheckboxGroup orientation="responsive" defaultValue={["calendar", "notes"]}>
              <FieldLegend variant="label">Hiện trên màn hình chính</FieldLegend>
              <Options />
            </CheckboxGroup>
          </Section>

          <Section level={3} id="size" title="Size" note="sm (mặc định), md: ô, nhãn, gợi ý đổi theo nhóm.">
            <div className="flex flex-wrap gap-6xl">
              {(["sm", "md"] as const).map((s) => (
                <CheckboxGroup key={s} size={s} defaultValue={["calendar"]}>
                  <FieldLegend variant="label">Nhóm {s}</FieldLegend>
                  <Options />
                  <FieldDescription>Gợi ý của nhóm.</FieldDescription>
                </CheckboxGroup>
              ))}
            </div>
          </Section>

          <Section level={3} id="description" title="Có mô tả từng mục" note="FieldContent trong FieldItem: mô tả cùng cỡ nhãn.">
            <CheckboxGroup defaultValue={["email"]}>
              <FieldLegend variant="label">Nhận thông báo qua</FieldLegend>
              <FieldItem>
                <Checkbox value="email" />
                <FieldContent>
                  <FieldLabel>Email</FieldLabel>
                  <FieldDescription>Tóm tắt mỗi ngày lúc 8 giờ sáng.</FieldDescription>
                </FieldContent>
              </FieldItem>
              <FieldItem>
                <Checkbox value="push" />
                <FieldContent>
                  <FieldLabel>Thông báo trên điện thoại</FieldLabel>
                  <FieldDescription>Ngay khi có người nhắc tới bạn.</FieldDescription>
                </FieldContent>
              </FieldItem>
            </CheckboxGroup>
          </Section>

          <Section level={3} id="invalid" title="Lỗi" note="invalid ở nhóm: mọi ô viền lỗi, FieldError hiện.">
            <CheckboxGroup invalid defaultValue={[]}>
              <FieldLegend variant="label">Chủ đề quan tâm</FieldLegend>
              <Options />
              <FieldError>Chọn ít nhất một chủ đề.</FieldError>
            </CheckboxGroup>
          </Section>

          <Section level={3} id="disabled" title="Khoá" note="disabled ở nhóm khoá mọi ô.">
            <CheckboxGroup disabled defaultValue={["tasks"]}>
              <FieldLegend variant="label">Hiện trên màn hình chính</FieldLegend>
              <Options />
            </CheckboxGroup>
          </Section>

          <Section level={3} id="select-all" title="Chọn tất cả" note="allValues ở nhóm, parent ở ô cha; ô cha tự chọn một phần khi chỉ một số ô được chọn.">
            <SelectAllGroupDemo />
          </Section>

          <Section level={3} id="form" title="Trong form" note="Đọc giá trị mảng; bấm Lưu khi chưa chọn gì để xem lỗi.">
            <FormGroupDemo />
          </Section>
        </>
      }
      api={[
        { name: "CheckboxGroup", rows: PROPS },
        { name: "FieldItem", rows: ITEM_PROPS },
        { name: "Checkbox (trong nhóm)", rows: CHECKBOX_PROPS },
      ]}
      shadcnDiff={
        <>
          <li>shadcn không có component riêng (dựng bằng FieldSet, FieldGroup, nhiều Field ngang); Healing có CheckboxGroup của Base UI, giữ giá trị mảng.</li>
          <li>Mỗi mục là FieldItem (Base UI Field.Item) thay cho Field, để lỗi, khoá của nhóm áp cho mọi ô.</li>
          <li>Có size, orientation theo Figma và ô Chọn tất cả (allValues, parent).</li>
        </>
      }
      shadcnMap={CHECKBOX_GROUP_SHADCN_MAP}
      figmaDiff={
        <>
          <li>invalid ở nhóm tự đặt lỗi cho mọi ô (Figma đặt từng ô).</li>
          <li>Có disabled ở nhóm và orientation responsive (Figma chưa có).</li>
          <li>Slot options là các FieldItem; nhãn nhóm, gợi ý là FieldLegend, FieldDescription, FieldError.</li>
        </>
      }
    />
  )
}
