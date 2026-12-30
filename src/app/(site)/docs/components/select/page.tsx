import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { SELECT_SHADCN_MAP } from "@/lib/shadcn-map"

import {
  AvatarExample,
  BasicExample,
  DescriptionExample,
  DotExample,
  GroupsExample,
  InlineExample,
  CompactExample,
  SizesExample,
  StatesExample,
} from "./examples"

export const metadata = docMetadata("/docs/components/select")

const ROOT_PROPS = [
  ["size", "xs · sm · md · lg: ô cao 32, 36, 40, 44 như Input; dòng menu 36 (xs, sm), 40, 44", "md"],
  ["items", "bảng value → nhãn, để SelectValue hiện nhãn thay cho value", "không có"],
  ["value, defaultValue, onValueChange", "giá trị chọn (Base UI Select.Root)", "null"],
  ["name, required, disabled, readOnly", "gửi kèm form, bắt buộc, khoá, chỉ đọc", "false"],
  ["open, defaultOpen, onOpenChange", "trạng thái menu", "đóng"],
] as const
const TRIGGER_PROPS = [
  ["children", "SelectValue, có thể thêm icon đứng trước", "không có"],
  ["variant", "default: ô trong form · inline: trong câu văn, tiêu đề, không khung (size sm 20, md 24) · compact: ô thu gọn chỉ icon hoặc chữ ngắn, cần aria-label (size xs 32, sm 36, md 40)", "default"],
  ["className", "đổi rộng (mặc định 100% khung cha; inline, compact rộng theo nội dung)", "w-full"],
] as const
const VALUE_PROPS = [
  ["placeholder", "chữ khi chưa chọn, màu text-placeholder", "không có"],
  ["children", "hàm (value) => nội dung: icon, Dot, chữ phụ trước hoặc sau nhãn (Figma type)", "nhãn từ items"],
] as const
const CONTENT_PROPS = [
  ["side, align", "cạnh và canh của menu so với ô", "bottom, start"],
  ["sideOffset", "khoảng cách tới ô (px)", "4"],
  ["alignItemWithTrigger", "true: menu đè lên ô, mục đang chọn nằm đúng chỗ ô (kiểu macOS, như shadcn)", "false"],
] as const
const ITEM_PROPS = [
  ["value", "giá trị của dòng", "bắt buộc"],
  ["description", "chữ phụ text-tertiary sau nhãn (Figma showDescription)", "không có"],
  ["disabled", "khoá dòng, mờ 50%", "false"],
  ["children", "nhãn; icon, Dot đặt trước chữ (Figma type icon-leading, dot-leading)", "không có"],
] as const
const GROUP_PROPS = [["children, className", "SelectGroup: nhóm có tên · SelectLabel: tên nhóm · SelectSeparator: vạch ngăn", "không có"]] as const

const CODE = `import { Field, FieldLabel } from "@/components/ui/field"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const fruits = { apple: "Táo", banana: "Chuối", mango: "Xoài" }

<Field>
  <FieldLabel>Trái cây</FieldLabel>
  <Select items={fruits}>
    <SelectTrigger>
      <SelectValue placeholder="Chọn một loại" />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="apple">Táo</SelectItem>
      <SelectItem value="banana">Chuối</SelectItem>
      <SelectItem value="mango">Xoài</SelectItem>
    </SelectContent>
  </Select>
</Field>`

const COMPOSITION = `Select (size, items, value, onValueChange)
├── SelectTrigger
│   └── SelectValue (placeholder)
└── SelectContent
    ├── SelectItem (value, description)
    └── SelectGroup
        ├── SelectLabel
        ├── SelectItem
        └── SelectSeparator`

const COMPARE: readonly ComparisonItem[] = [
  ["select", "chọn một giá trị từ danh sách khoảng 5 đến 15 mục, không gõ."],
  ["radio-group", "2 đến 5 lựa chọn luôn hiện, người dùng so được ngay."],
  ["menu", "danh sách hành động (Sửa, Xoá), không phải giá trị của form."],
  ["popover", "nội dung tự do có ô nhập, nút; không phải danh sách giá trị."],
]

export default function SelectPage() {
  return (
    <ComponentDoc
      slug="select"
      status="Stable"
      figmaNodeId="3281-377673"
      description={
        <p>
          Chọn một giá trị từ danh sách, không gõ. Ô giống Input (4 cỡ, viền, lỗi, khoá, chỉ đọc); bấm mở menu ngay dưới ô,
          rộng bằng ô, dòng đang chọn có dấu check. Cần gõ để lọc dùng Combobox; chọn nhiều dùng Multi-select.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Base UI Select: ô là combobox chỉ chọn (aria-haspopup listbox, aria-expanded), menu là listbox, mỗi dòng là option có aria-selected.</li>
          <li>Đặt trong Field: FieldLabel là tên của ô; FieldDescription, FieldError nối aria-describedby; Field invalid làm ô viền đỏ và hiện icon lỗi.</li>
          <li>Bàn phím: Enter, Space, mũi tên mở; ↑ ↓ di chuyển; Home, End; gõ chữ nhảy tới mục; Enter chọn; Esc đóng và trả focus về ô.</li>
          <li>Dòng đang trỏ bằng phím có viền trong 2 px focus-ring ngoài nền hover; dòng đã chọn có dấu check, không chỉ đổi nền.</li>
          <li>Icon, Dot trong dòng là trang trí (aria-hidden); tên đọc là chữ của dòng.</li>
        </>
      }
      comparison={<ComparisonList current="select" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="basic" title="Cơ bản" note="Đặt trong Field để có nhãn, gợi ý. items cho SelectValue hiện nhãn của giá trị.">
            <BasicExample />
          </Section>
          <Section level={3} id="sizes" title="Cỡ" note="size ở Select: ô cao 32, 36, 40, 44 như Input; icon trong ô và trong menu 16 px ở xs, sm, 20 px ở md, lg; menu lùi 4 (xs, sm) hoặc 6 (md, lg), bo 10 hoặc 12.">
            <SizesExample />
          </Section>
          <Section level={3} id="description" title="Icon và chữ phụ" note="Figma type icon-leading, showDescription: icon đặt trước chữ trong SelectItem, description là chữ phụ; SelectValue nhận hàm để hiện giống vậy trong ô.">
            <DescriptionExample />
          </Section>
          <Section level={3} id="dot" title="Chấm trạng thái" note="Figma type dot-leading: Dot md trước chữ.">
            <DotExample />
          </Section>
          <Section level={3} id="avatar" title="Avatar" note="Figma type avatar-leading: Avatar xs trước tên, chữ phụ là email.">
            <AvatarExample />
          </Section>
          <Section level={3} id="groups" title="Nhóm, icon trong ô, dòng khoá" note="SelectGroup, SelectLabel, SelectSeparator; icon đặt trước SelectValue; dòng disabled mờ 50%.">
            <GroupsExample />
          </Section>
          <Section level={3} id="inline" title="Inline select" note="variant inline (Figma Inline select): trong câu văn, tiêu đề; không khung, chevron 16 (sm) hoặc 20 (md). size sm cao 20 Text sm, md cao 24 Text md. Tên đọc ghép chữ dẫn và giá trị bằng aria-labelledby.">
            <InlineExample />
          </Section>
          <Section level={3} id="compact" title="Compact select" note="variant compact (Figma Compact select): ô thu gọn chỉ icon (type icon) hoặc chữ ngắn (type basic); xs 32, sm 36, md 40; lỗi chỉ đổi viền, chữ lỗi đặt ở ô cha. Chỉ có icon thì bắt buộc aria-label.">
            <CompactExample />
          </Section>
          <Section level={3} id="states" title="Khoá, chỉ đọc, lỗi" note="disabled: mờ 50% · readOnly: nền bg-secondary, không bóng; mở xem được, không đổi được · Field invalid: viền đỏ, icon lỗi, chữ lỗi.">
            <StatesExample />
          </Section>
        </>
      }
      api={[
        { name: "Select", rows: ROOT_PROPS },
        { name: "SelectTrigger", rows: TRIGGER_PROPS },
        { name: "SelectValue", rows: VALUE_PROPS },
        { name: "SelectContent", rows: CONTENT_PROPS },
        { name: "SelectItem", rows: ITEM_PROPS },
        { name: "SelectGroup, SelectLabel, SelectSeparator", rows: GROUP_PROPS },
      ]}
      shadcnDiff={
        <>
          <li>size đặt ở Select (ô và menu cùng cỡ), 4 cỡ như Input; shadcn đặt size sm · default ở SelectTrigger.</li>
          <li>Menu mở dưới ô, cách 4 px, rộng bằng ô (alignItemWithTrigger false); shadcn mặc định đè lên ô. Lý do: Figma state open.</li>
          <li>Thêm description ở SelectItem; dấu check bên phải màu brand; dòng đã chọn có nền hover. Ô rộng 100% khung cha (shadcn w-fit) như Input.</li>
          <li>Lựa chọn dài xuống dòng trong menu, shadcn cắt ở một dòng: hai lựa chọn giống nhau ở đầu câu mà bị cắt thì không phân biệt được. Ô chọn vẫn một dòng có dấu ba chấm.</li>
          <li>Chưa có lựa chọn nào (đang tải, lọc hết) thì menu hiện câu &quot;No options&quot;, trình đọc cũng đọc; shadcn mở ra một khung trống. Đổi câu này qua <code>LabelsProvider</code>.</li>
        </>
      }
      shadcnMap={SELECT_SHADCN_MAP}
      figmaDiff={
        <>
          <li>Nhãn, gợi ý (showLabel, showHint) là Field, FieldLabel, FieldDescription bên ngoài như Input.</li>
          <li>type là nội dung đặt trước chữ trong SelectItem: icon, Dot, Avatar, hình cờ hay logo tự chọn.</li>
          <li>state hover, focused, open, disabled, read-only theo tương tác và prop; invalid theo Field.</li>
          <li>Thanh cuộn (showScrollBar) là thanh cuộn mảnh của trình duyệt, không vẽ riêng.</li>
          <li>type group-label, separator của dòng menu là SelectLabel trong SelectGroup và SelectSeparator.</li>
        </>
      }
    />
  )
}
