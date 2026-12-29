import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { COMBOBOX_SHADCN_MAP } from "@/lib/shadcn-map"

import {
  BasicExample,
  CreateExample,
  DialogExample,
  GroupsExample,
  MultipleExample,
  ShortcutExample,
  SizesExample,
  StatesExample,
  TriggerExample,
  TriggerRenderExample,
} from "./examples"

export const metadata = docMetadata("/docs/components/combobox")

const ROOT_PROPS = [
  ["size", "xs · sm · md · lg: ô cao 32, 36, 40, 44 như Input, Select; chip cao 20 (xs, sm) hoặc 24; dòng menu 36, 40, 44", "md"],
  ["items", "mảng giá trị (hoặc nhóm { items }); Base UI tự lọc theo chữ gõ và đưa vào ComboboxList", "không có"],
  ["multiple", "chọn nhiều, giá trị là mảng, hiện bằng ComboboxChip trong ComboboxChips", "false"],
  ["value, defaultValue, onValueChange", "giá trị chọn", "null hoặc []"],
  ["inputValue, onInputValueChange", "chữ đang gõ (tự quản nếu không truyền)", "\"\""],
  ["itemToStringLabel, isItemEqualToValue", "giá trị là object: lấy nhãn, so sánh hai giá trị", "String(value), ==="],
  ["filter", "hàm lọc riêng (item, chữ gõ) => boolean", "chứa chữ, không phân biệt hoa thường"],
  ["name, required, disabled, readOnly, autoHighlight", "form, khoá, chỉ đọc, tự trỏ dòng đầu khi gõ", "false"],
] as const
const INPUT_PROPS = [
  ["placeholder", "chữ khi trống, text-placeholder", "không có"],
  ["aria-label", "tên đọc riêng của ô tìm trong bảng; không có thì đọc theo nhãn của Field, không có Field thì theo placeholder", "không có"],
  ["icon", "icon đầu ô; null để bỏ", "kính lúp"],
  ["shortcut", "phím tắt cuối ô (Kbd), ẩn khi đang gõ; nơi dùng tự bắt phím", "không có"],
  ["showClear, clearLabel", "nút X xoá giá trị (ô gõ nằm ngoài bảng)", "false, \"Clear\""],
  ["showTrigger, triggerLabel", "nút mũi tên mở danh sách (ô gõ nằm ngoài bảng)", "false, \"Open list\""],
  ["disabled, aria-invalid", "khoá; lỗi (Field invalid cũng làm ô lỗi)", "false"],
] as const
const TRIGGER_PROPS = [
  ["ComboboxTrigger", "ô bấm mở bảng có ô tìm; cùng cỡ, viền, lỗi như Select. render: dùng hình của Button, Chip thay cho ô", "không có"],
  ["ComboboxValue placeholder", "chữ khi chưa chọn, text-placeholder", "không có"],
  ["ComboboxValue max", "chọn nhiều: số nhãn hiện ra, phần còn lại gộp thành +2; trình đọc vẫn đọc đủ", "hiện tất cả"],
  ["ComboboxFooter", "chân bảng có vạch trên, hai nút đứng hai mép (Huỷ, Áp dụng)", "không có"],
] as const
const CHIPS_PROPS = [
  ["ComboboxChips", "khung chọn nhiều, cùng viền và focus như ô; icon (mặc định kính lúp), shortcut (phím tắt cuối khung, ẩn khi đang gõ), disabled", "không có"],
  ["ComboboxChip", "một giá trị: children (nhãn), avatar, showRemove (true), removeLabel (\"Remove \" + nhãn)", "không có"],
  ["ComboboxChipsInput", "ô gõ còn lại của dòng; placeholder, aria-label", "không có"],
  ["ComboboxValue", "children là hàm (giá trị) => nội dung, thường là các ComboboxChip", "không có"],
] as const
const CONTENT_PROPS = [
  ["side, align", "cạnh và canh của danh sách so với khung ô", "bottom, start"],
  ["sideOffset", "khoảng cách tới ô (px), theo Figma", "6; có ComboboxTrigger thì 4"],
  ["anchor", "phần tử neo khác (mặc định cả khung ô hoặc khung chip)", "khung ô"],
] as const
const ITEM_PROPS = [
  ["value", "giá trị của dòng", "bắt buộc"],
  ["description", "chữ phụ text-tertiary sau nhãn (Figma showDescription)", "không có"],
  ["indicator", "check (dấu check bên phải) · checkbox (ô tick bên trái, cho chọn nhiều)", "check"],
  ["disabled", "khoá dòng, mờ 50%", "false"],
  ["children", "nhãn; icon, Avatar đặt trước chữ", "không có"],
] as const
const PART_PROPS = [
  ["ComboboxList", "vùng cuộn; children là hàm (item, index) khi có items", "không có"],
  ["ComboboxEmpty", "dòng báo không có kết quả, chỉ hiện khi lọc ra rỗng; đặt EmptyState size=\"xs\" vào trong để có icon, nút", "không có"],
  ["ComboboxGroup, ComboboxLabel, ComboboxCollection, ComboboxSeparator", "nhóm có tên với items dạng nhóm", "không có"],
] as const

const CODE = `import { Field, FieldLabel } from "@/components/ui/field"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"

const cities = ["Hà Nội", "Huế", "Đà Nẵng", "TP Hồ Chí Minh"]

<Field>
  <FieldLabel>Thành phố</FieldLabel>
  <Combobox items={cities}>
    <ComboboxInput placeholder="Gõ để tìm" />
    <ComboboxContent>
      <ComboboxEmpty>Không có thành phố khớp.</ComboboxEmpty>
      <ComboboxList>
        {(city) => (
          <ComboboxItem key={city} value={city}>
            {city}
          </ComboboxItem>
        )}
      </ComboboxList>
    </ComboboxContent>
  </Combobox>
</Field>`

const COMPOSITION = `Combobox (size, items, multiple, value, onValueChange)
├── ComboboxInput (icon, shortcut, showClear, showTrigger)
│   hoặc ComboboxChips (multiple)
│   ├── ComboboxValue
│   │   └── ComboboxChip (avatar, removeLabel)
│   └── ComboboxChipsInput
│   hoặc ComboboxTrigger (ô bấm; ComboboxInput chuyển vào ComboboxContent)
│   └── ComboboxValue (placeholder, max)
└── ComboboxContent
    ├── ComboboxInput (chỉ khi có ComboboxTrigger)
    ├── ComboboxEmpty
    ├── ComboboxList
    │   ├── ComboboxItem (value, description, indicator)
    │   └── ComboboxGroup
    │       ├── ComboboxLabel
    │       ├── ComboboxCollection
    │       └── ComboboxSeparator
    └── ComboboxFooter`

const COMPARE: readonly ComparisonItem[] = [
  ["combobox", "danh sách dài, cần gõ để tìm rồi chọn (người, thành phố, quốc gia)."],
  ["select", "danh sách ngắn khoảng 5 đến 15 mục, chỉ bấm chọn, không gõ."],
  ["input", "ô tìm nội dung (thanh công cụ, bộ lọc), không chọn giá trị từ danh sách: Input type search."],
  ["tag", "Tag là một giá trị đã chọn; Combobox multiple hiện giá trị bằng chip giống Tag."],
]

export default function ComboboxPage() {
  return (
    <ComponentDoc
      slug="combobox"
      status="Stable"
      figmaNodeId="16826-15221"
      description={
        <p>
          Ô gõ để lọc danh sách gợi ý rồi chọn. Ô giống Input (4 cỡ, kính lúp đầu ô, phím tắt cuối ô, lỗi, khoá); danh sách
          mở ngay dưới, rộng bằng ô. Chọn nhiều với <code>multiple</code>: giá trị thành chip có nút X, Backspace xoá chip cuối.
          Chỗ hẹp như thanh lọc: dùng <code>ComboboxTrigger</code>, ô bấm như Select, ô tìm nằm trong bảng.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Base UI Combobox theo APG Combobox: ô có role combobox, aria-expanded, aria-controls tới listbox; dòng đang trỏ báo qua aria-activedescendant nên focus vẫn ở ô.</li>
          <li>Bàn phím: gõ để lọc; ↓ mở và đi xuống, ↑ đi lên; Enter chọn; Esc đóng danh sách, không bao giờ xoá giá trị (xoá hết chữ hoặc nút X để bỏ chọn); danh sách đã đóng thì Esc đi ra ngoài, nên Dialog đóng được; Home, End trong ô vẫn là di chuyển con trỏ chữ.</li>
          <li>Chọn nhiều: Esc đóng danh sách, xoá chữ đang gõ và giữ mọi lựa chọn; Backspace ở ô trống xoá chip cuối; ← từ đầu ô đi vào các chip, Delete hoặc Backspace xoá chip đang focus. Nút X của chip có tên &ldquo;Remove &lt;nhãn&gt;&rdquo;.</li>
          <li>Trỏ dòng bằng phím có thêm viền trong 2 px màu focus-ring, không chỉ đổi nền; rê chuột thì chỉ đổi nền.</li>
          <li>ComboboxTrigger: role combobox mở hộp thoại (aria-haspopup dialog) lấy tên theo nhãn của ô bấm. Enter, Space, ↓, ↑ mở bảng, focus vào ô tìm; Enter chọn hoặc bỏ dòng đang trỏ, chọn nhiều thì bảng không đóng; Tab tới các nút chân bảng; Esc đóng và trả focus về ô bấm.</li>
          <li>Đặt trong Field: FieldLabel là tên của ô; Field invalid làm ô viền đỏ và hiện icon cảnh báo (không chỉ dựa vào màu).</li>
          <li>Phím tắt trong ô (shortcut) chỉ là chữ trang trí (aria-hidden); nơi dùng tự gắn phím và nói trong nhãn nếu cần.</li>
        </>
      }
      comparison={<ComparisonList current="combobox" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="basic" title="Cơ bản" note="items là mảng chữ; Base UI tự lọc theo chữ gõ. ComboboxEmpty hiện khi không còn dòng nào.">
            <BasicExample />
          </Section>
          <Section level={3} id="sizes" title="Cỡ" note="size ở Combobox: ô gõ và ô bấm cao 32, 36, 40, 44; icon 16 ở xs, sm, 20 ở md, lg; menu như Select.">
            <SizesExample />
          </Section>
          <Section level={3} id="shortcut" title="Phím tắt, chữ phụ, nút xoá" note="Figma showShortcut, showDescription. Giá trị là object: itemToStringLabel lấy nhãn.">
            <ShortcutExample />
          </Section>
          <Section level={3} id="multiple" title="Chọn nhiều" note="Figma multiple=true: ComboboxChips, ComboboxChip (Tag md có avatar), ComboboxChipsInput. Nhiều chip thì xuống dòng.">
            <MultipleExample />
          </Section>
          <Section level={3} id="trigger" title="Ô bấm, ô tìm trong bảng" note="Figma Multi-select: ComboboxTrigger thay ô gõ, ComboboxInput nằm trong ComboboxContent. Bên trái chọn nhiều, sửa trên bản nháp rồi mới Áp dụng (indicator checkbox, ComboboxFooter); bên phải chọn một.">
            <TriggerExample />
          </Section>
          <Section level={3} id="trigger-render" title="Mở từ nút" note="render nhận Button, Chip hay phần tử khác: giữ hình phần tử đó, không thêm khung và mũi tên.">
            <TriggerRenderExample />
          </Section>
          <Section level={3} id="dialog" title="Trong hộp thoại" note="Danh sách nổi trên hộp thoại; Esc đóng danh sách trước, hộp thoại sau, không làm mất giá trị đã chọn.">
            <DialogExample />
          </Section>
          <Section level={3} id="groups" title="Nhóm, nút mũi tên" note="items dạng nhóm: ComboboxGroup, ComboboxLabel, ComboboxCollection, ComboboxSeparator.">
            <GroupsExample />
          </Section>
          <Section level={3} id="create" title="Tạo giá trị mới" note="Figma showCreate: thêm dòng Tạo khi chữ gõ chưa có; ghép bằng ComboboxItem, không cần prop riêng.">
            <CreateExample />
          </Section>
          <Section level={3} id="states" title="Lỗi, khoá" note="Field invalid: viền đỏ, icon cảnh báo, FieldError · disabled: mờ 50%.">
            <StatesExample />
          </Section>
        </>
      }
      api={[
        { name: "Combobox", rows: ROOT_PROPS },
        { name: "ComboboxInput", rows: INPUT_PROPS },
        { name: "ComboboxTrigger, ComboboxValue, ComboboxFooter", rows: TRIGGER_PROPS },
        { name: "ComboboxChips, ComboboxChip, ComboboxChipsInput, ComboboxValue", rows: CHIPS_PROPS },
        { name: "ComboboxContent", rows: CONTENT_PROPS },
        { name: "ComboboxItem", rows: ITEM_PROPS },
        { name: "ComboboxList, ComboboxEmpty, nhóm", rows: PART_PROPS },
      ]}
      shadcnDiff={
        <>
          <li>size đặt ở Combobox (ô, chip, menu cùng cỡ), 4 cỡ như Input; shadcn không có size.</li>
          <li>ComboboxInput có icon kính lúp đầu ô và shortcut cuối ô như Figma; nút mũi tên (showTrigger) mặc định tắt vì Figma không có, shadcn mặc định bật.</li>
          <li>Không cần useComboboxAnchor: ComboboxChips là khung neo (Base UI InputGroup), danh sách tự rộng bằng khung chip.</li>
          <li>Esc khi danh sách đã đóng giữ giá trị và các lựa chọn; mặc định của Base UI (và shadcn) là xoá hết.</li>
          <li>Thêm description ở ComboboxItem, avatar và removeLabel ở ComboboxChip; menu cách ô 6 px theo Figma.</li>
          <li>ComboboxTrigger có sẵn hình ô Select (khung, mũi tên, lỗi, khoá); shadcn để trống, tự gắn Button qua render. Truyền render thì hai bên như nhau.</li>
          <li>Thêm ComboboxValue max, ComboboxItem indicator, ComboboxFooter; ComboboxInput đặt trong bảng tự bỏ khung riêng.</li>
        </>
      }
      shadcnMap={COMBOBOX_SHADCN_MAP}
      figmaDiff={
        <>
          <li>Nhãn, gợi ý (showLabel, showHint) là Field, FieldLabel, FieldDescription bên ngoài như Input.</li>
          <li>Figma multiple một dòng; code cho chip xuống dòng khi nhiều để không mất giá trị.</li>
          <li>Set Multi-select là Combobox multiple dùng ComboboxTrigger: value, supportingText (&ldquo;+2&rdquo;) là ComboboxValue max; emptyTitle, emptyDescription, Clear search là EmptyState xs đặt trong ComboboxEmpty.</li>
          <li>Figma ghi Space chọn dòng; ở code focus nằm trong ô tìm nên Space gõ dấu cách, Enter chọn (như APG).</li>
          <li>showCreate ghép bằng một ComboboxItem có icon plus (demo Tạo giá trị mới), không thành prop.</li>
          <li>Thêm ComboboxEmpty, nhóm, nút X, nút mũi tên (Figma chưa có).</li>
          <li>Thanh cuộn (showScrollBar) là thanh cuộn mảnh của trình duyệt.</li>
        </>
      }
    />
  )
}
