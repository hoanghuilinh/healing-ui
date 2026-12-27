import CircleCheckIcon from "@healing-icons/react/outline/circle-check"

import { TaskPropertiesDemo } from "@/components/PropertyFieldDemos"
import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { PROPERTY_FIELD_SHADCN_MAP } from "@/lib/shadcn-map"
import { PropertyField, PropertyFieldValue } from "@/registry/healing/ui/property-field"

export const metadata = docMetadata("/docs/components/property-field")

const FIELD_PROPS = [
  ["label", "nhãn thuộc tính, cũng là phần đầu tên đọc của ô giá trị (Status In progress); cắt một dòng", ""],
  ["icon", "icon 20 fg-quaternary trước nhãn (trang trí, ẩn với trình đọc)", ""],
  ["action", "nút cuối cột nhãn: ButtonUtility size 3xs tertiary có tên (ví dụ Add assignee)", ""],
  ["children", "PropertyFieldValue hoặc PropertyFieldInput", ""],
] as const
const VALUE_PROPS = [
  ["type", "text (chữ, ngày, status, người, tag) · select (chevron 16 khi rê, focus, mở)", "text"],
  ["placeholder", "chữ khi trống, đọc kèm nhãn", "Empty"],
  ["children", "chữ, Badge (status), Tag (người, nhãn; tự xuống dòng)", ""],
  ["...props", "như thẻ button; đặt làm render của MenuTrigger, PopoverTrigger", ""],
] as const
const INPUT_PROPS = [["...props", "như thẻ input; placeholder mặc định Empty", ""]] as const

const CODE = `import CircleCheckIcon from "@healing-icons/react/outline/circle-check"
import { Badge } from "@/components/ui/badge"
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@/components/ui/menu"
import {
  PropertyField,
  PropertyFieldValue,
} from "@/components/ui/property-field"

<PropertyField label="Status" icon={<CircleCheckIcon />}>
  <Menu>
    <MenuTrigger
      render={
        <PropertyFieldValue>
          <Badge dot>In progress</Badge>
        </PropertyFieldValue>
      }
    />
    <MenuContent>
      <MenuItem>To do</MenuItem>
      <MenuItem>In progress</MenuItem>
      <MenuItem>Done</MenuItem>
    </MenuContent>
  </Menu>
</PropertyField>`

const COMPOSITION = `PropertyField (label, icon, action)
├── cột nhãn 128: icon 20, nhãn, action
└── PropertyFieldValue (nút mở picker, type)  hoặc  PropertyFieldInput (gõ chữ)`

const COMPARE: readonly ComparisonItem[] = [
  ["property-field", "thuộc tính của một bản ghi, xem lướt và sửa nhanh (Status, Assignee, Due date)."],
  ["inline-field", "thuộc tính dày đặc dạng số trong panel thiết kế, nhãn trong ô."],
  ["description-list", "chỉ hiển thị, không sửa."],
  ["input", "form nhập mới có nhãn trên, gợi ý, lỗi."],
  ["table-cell-editor", "nhiều bản ghi cùng loại xếp thành bảng, sửa ngay tại ô."],
]

export default function PropertyFieldPage() {
  return (
    <ComponentDoc
      slug="property-field"
      status="Stable"
      figmaNodeId="18561-8443"
      description={
        <p>
          Một dòng thuộc tính của bản ghi (task, ticket, deal, file): icon và nhãn bên trái, giá trị bên phải bấm để sửa tại chỗ.
          Xếp nhiều dòng thành một hoặc hai cột trong trang chi tiết.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Ô giá trị là nút có tên gồm nhãn và giá trị (ví dụ &quot;Status In progress&quot;); trống đọc &quot;Empty&quot;.</li>
          <li>Đặt làm render của MenuTrigger hoặc PopoverTrigger: nút tự có aria-haspopup, aria-expanded; lúc mở giữ viền brand.</li>
          <li>Icon trước nhãn là trang trí, ẩn với trình đọc; nút action phải có tên.</li>
          <li>Thứ tự Tab theo dòng: action rồi ô giá trị.</li>
        </>
      }
      comparison={<ComparisonList current="property-field" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="task" title="Thuộc tính task" note="Status (Badge, Menu), Assignee (Tag có avatar, nút thêm), Due date (gõ chữ), Priority (type select, đang trống), Labels (Tag xuống dòng).">
            <TaskPropertiesDemo />
          </Section>

          <Section level={3} id="empty" title="Trống" note="Chữ Empty màu text-placeholder.">
            <div className="w-full max-w-100">
              <PropertyField label="Reviewer" icon={<CircleCheckIcon />}>
                <PropertyFieldValue type="select" />
              </PropertyField>
            </div>
          </Section>
        </>
      }
      api={[
        { name: "PropertyField", rows: FIELD_PROPS },
        { name: "PropertyFieldValue", rows: VALUE_PROPS },
        { name: "PropertyFieldInput", rows: INPUT_PROPS },
      ]}
      shadcnMap={PROPERTY_FIELD_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>shadcn không có. Tên theo Figma; là component chứ không phải block vì có cấu trúc và API riêng (cột nhãn, ô giá trị là nút mở picker).</li>
        </>
      }
      figmaDiff={
        <>
          <li>.Property value là PropertyFieldValue (nút) hoặc PropertyFieldInput (gõ chữ); type status, date, person, tags là nội dung con (Badge, chữ, Tag), chỉ select có chevron nên còn prop type.</li>
          <li>showIcon, showAction là có hay không có icon, action.</li>
          <li>Mũi tên của type select: Figma chỉ hiện khi rê chuột, focus; trên điện thoại code luôn hiện, vì ở đó không rê chuột được.</li>
        </>
      }
    />
  )
}
