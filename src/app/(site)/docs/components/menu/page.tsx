import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { MENU_SHADCN_MAP } from "@/lib/shadcn-map"

import {
  AccountExample,
  BasicExample,
  CheckboxRadioExample,
  GroupsExample,
  HeaderExample,
  IconTriggerExample,
  SizesExample,
  SubmenuExample,
  SwitchExample,
} from "./examples"

export const metadata = docMetadata("/docs/components/menu")

const ROOT_PROPS = [
  ["size", "sm · md: dòng cao 32 hoặc 36 (chữ cùng Text sm Semibold) · mobile: dòng 44, icon 20, khung lề ngang 16, rộng tối thiểu 250 (Figma Mobile dropdown menu item)", "sm"],
  ["open, defaultOpen, onOpenChange", "trạng thái mở (Base UI Menu.Root)", "đóng"],
  ["modal", "true: khoá cuộn trang và chặn bấm ngoài khi mở", "true"],
  ["disabled", "khoá cả menu", "false"],
] as const
const TRIGGER_PROPS = [
  ["render", "nút mở, ví dụ render={<Button hierarchy=\"secondary\" />} hoặc render={<IconButton … />}", "button"],
  ["openOnHover, delay", "mở khi rê chuột (thường để false với menu hành động)", "false"],
] as const
const CONTENT_PROPS = [
  ["side, align", "cạnh và canh so với nút", "bottom, start"],
  ["sideOffset, alignOffset", "khoảng cách tới nút (px)", "8, 0"],
  ["anchor", "neo menu vào chỗ khác: phần tử, ref, hoặc { getBoundingClientRect } cho một điểm đứng yên khi nút mở dời đi", "nút mở"],
  ["className", "đổi rộng; mặc định theo nội dung, từ 216 tới 320 px", "không có"],
] as const
const ITEM_PROPS = [
  ["tone", "default · danger: chữ, icon màu lỗi; đặt cuối menu sau MenuSeparator", "default"],
  ["description", "dòng phụ Text xs text-tertiary dưới nhãn", "không có"],
  ["onClick", "chạy hành động; menu tự đóng sau khi chọn", "không có"],
  ["closeOnClick", "false: giữ menu mở sau khi chọn", "true"],
  ["disabled", "khoá dòng, mờ 50%, phím mũi tên vẫn đi qua", "false"],
  ["render", "đổi thẻ, ví dụ render={<a href=\"…\" />} cho dòng là link", "div"],
] as const
const CHECK_PROPS = [
  ["checked, defaultChecked, onCheckedChange", "MenuCheckboxItem: bật, tắt; dấu check brand ở cuối dòng", "false"],
  ["indicator", "MenuCheckboxItem: check (dấu check khi bật, cho lựa chọn hiển thị) · switch (công tắc luôn thấy ở cuối dòng, cho thiết lập có hiệu lực ngay)", "check"],
  ["value, defaultValue, onValueChange", "MenuRadioGroup: giá trị đang chọn", "không có"],
  ["value", "MenuRadioItem: giá trị của dòng; đang chọn có chấm brand ở cuối dòng", "bắt buộc"],
] as const
const PART_PROPS = [
  ["MenuGroup, MenuLabel", "nhóm có tên; tên Text xs Semibold text-brand-secondary", "không có"],
  ["MenuAccountItem", "dòng chọn tài khoản trong MenuRadioGroup: value, avatar (Avatar size lg), name, email; vòng radio cuối dòng", "không có"],
  ["MenuHeader", "phần đầu menu: title, description, avatar (Avatar size lg); cao 64, viền dưới border-secondary; không bấm được", "không có"],
  ["MenuSeparator", "vạch 1 px border-secondary hết bề ngang, cách 4 trên dưới", "không có"],
  ["MenuShortcut", "phím tắt Text xs Medium text-quaternary ở cuối dòng (chỉ để nhìn)", "không có"],
  ["MenuSub, MenuSubTrigger, MenuSubContent", "menu con: dòng mở có chevron phải, menu con mở bên phải", "không có"],
] as const

const CODE = `import CopyIcon from "@healing-icons/react/outline/copy"
import PencilIcon from "@healing-icons/react/outline/pencil"
import TrashIcon from "@healing-icons/react/outline/trash"
import { Button } from "@/components/ui/button"
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuShortcut,
  MenuTrigger,
} from "@/components/ui/menu"

<Menu>
  <MenuTrigger render={<Button hierarchy="secondary" />}>Tuỳ chọn</MenuTrigger>
  <MenuContent>
    <MenuItem>
      <PencilIcon />
      Đổi tên
    </MenuItem>
    <MenuItem>
      <CopyIcon />
      Nhân bản<MenuShortcut>⌘D</MenuShortcut>
    </MenuItem>
    <MenuSeparator />
    <MenuItem tone="danger">
      <TrashIcon />
      Xoá
    </MenuItem>
  </MenuContent>
</Menu>`

const COMPOSITION = `Menu (size, open, onOpenChange)
├── MenuTrigger (render)
└── MenuContent (side, align)
    ├── MenuItem (tone, description)
    │   └── MenuShortcut
    ├── MenuCheckboxItem (checked, indicator)
    ├── MenuRadioGroup (value)
    │   └── MenuRadioItem (value)
    ├── MenuGroup
    │   ├── MenuLabel
    │   └── MenuItem
    ├── MenuSeparator
    └── MenuSub
        ├── MenuSubTrigger
        └── MenuSubContent
            └── MenuItem`

const COMPARE: readonly ComparisonItem[] = [
  ["menu", "danh sách hành động mở từ một nút (Sửa, Chia sẻ, Xoá)."],
  ["select", "chọn một giá trị cho form; giá trị hiện lại trong ô."],
  ["popover", "nội dung tự do có ô nhập, nút; không phải danh sách hành động."],
  ["tooltip", "chú thích ngắn khi rê chuột, không bấm được bên trong."],
]

export default function MenuPage() {
  return (
    <ComponentDoc
      slug="menu"
      status="Stable"
      figmaNodeId="18279-2654"
      description={
        <p>
          Danh sách hành động mở từ một nút: nút có chữ, nút ba chấm, nút tài khoản. Dòng có icon, phím tắt, chữ phụ, tone
          danger cho hành động phá huỷ; có nhóm có tên, vạch ngăn, dòng bật tắt, nhóm chọn một và menu con. Chọn giá trị cho
          form dùng Select; chuột phải dùng Context menu.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Base UI Menu theo APG Menu Button: nút mở có aria-haspopup=&quot;menu&quot;, aria-expanded; menu là role=&quot;menu&quot;, dòng là menuitem, menuitemcheckbox, menuitemradio (aria-checked).</li>
          <li>Bàn phím: Enter, Space, ↓ mở và vào dòng đầu; ↑ ↓ di chuyển, Home, End; gõ chữ nhảy tới dòng; Enter chọn; → mở menu con, ← đóng; Esc đóng và trả focus về nút.</li>
          <li>Nút chỉ có icon cần tên: IconButton accessibleLabel (ví dụ &quot;Thêm hành động&quot;).</li>
          <li>Dòng đang trỏ bằng phím có viền trong 2 px focus-ring ngoài nền hover. Dòng danger không chỉ khác màu: chữ ghi rõ hành động (Xoá) và đứng riêng sau vạch ngăn.</li>
          <li>Công tắc trong dòng (indicator switch) chỉ để nhìn: cả dòng là một menuitemcheckbox, trình đọc màn hình đọc tên và đang bật hay tắt.</li>
          <li>Icon trong dòng là trang trí; MenuShortcut chỉ để nhìn, phím tắt thật xử lý ở trang (aria-keyshortcuts nếu có).</li>
        </>
      }
      comparison={<ComparisonList current="menu" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="basic" title="Cơ bản" note="Nút secondary có chevron; dòng có icon 16 fg-quaternary, phím tắt; tone danger đặt cuối sau vạch ngăn.">
            <BasicExample />
          </Section>
          <Section level={3} id="icon-trigger" title="Nút ba chấm" note="Figma type icon-simple: IconButton tertiary dots-vertical, menu canh phải (align end). Trong hàng của bảng, thẻ nhỏ: Button utility 3xs tertiary.">
            <IconTriggerExample />
          </Section>
          <Section level={3} id="groups" title="Nhóm, chữ phụ, dòng khoá" note="MenuGroup + MenuLabel (Menu header subheading); description dưới nhãn; disabled mờ 50%.">
            <GroupsExample />
          </Section>
          <Section level={3} id="header" title="Phần đầu tài khoản" note="MenuHeader đặt đầu MenuContent: tên, dòng phụ, avatar 40 tuỳ chọn (Figma Menu header type avatar-group, header); sát mép trên, viền dưới, cách dòng đầu 6. Không bấm được.">
            <HeaderExample />
          </Section>
          <Section level={3} id="account" title="Chọn tài khoản" note="MenuAccountItem trong MenuRadioGroup (Figma Dropdown account list item): avatar 40, tên, email, vòng radio ở góc trên phải; menuitemradio có aria-checked, chọn thì giữ menu mở.">
            <AccountExample />
          </Section>
          <Section level={3} id="checkbox-radio" title="Bật tắt, chọn một" note="MenuCheckboxItem có dấu check, MenuRadioItem có chấm brand ở cuối dòng; hai loại dòng này giữ menu mở khi bấm (closeOnClick mặc định false), MenuItem thì đóng.">
            <CheckboxRadioExample />
          </Section>
          <Section level={3} id="switch" title="Dòng có công tắc" note="MenuCheckboxItem indicator switch: công tắc 36 × 20 ở cuối dòng, canh giữa cả khi có mô tả; cho thiết lập có hiệu lực ngay. Bấm chỗ nào trong dòng cũng bật tắt, menu vẫn mở.">
            <SwitchExample />
          </Section>
          <Section level={3} id="submenu" title="Menu con" note="MenuSubTrigger có chevron phải, giữ nền hover khi menu con mở (state open).">
            <SubmenuExample />
          </Section>
          <Section level={3} id="sizes" title="Cỡ" note="size ở Menu: sm cao 32, md cao 36; mobile cao 44, icon 20 (Figma Mobile dropdown menu item, vùng chạm 44); chữ cùng Text sm Semibold.">
            <SizesExample />
          </Section>
        </>
      }
      api={[
        { name: "Menu", rows: ROOT_PROPS },
        { name: "MenuTrigger", rows: TRIGGER_PROPS },
        { name: "MenuContent, MenuSubContent", rows: CONTENT_PROPS },
        { name: "MenuItem", rows: ITEM_PROPS },
        { name: "MenuCheckboxItem, MenuRadioGroup, MenuRadioItem", rows: CHECK_PROPS },
        { name: "MenuGroup, MenuLabel, MenuHeader, MenuAccountItem, MenuSeparator, MenuShortcut, MenuSub", rows: PART_PROPS },
      ]}
      shadcnDiff={
        <>
          <li>Tên Menu thay DropdownMenu (tên APG, Base UI, Material, Apple đều gọi Menu); mọi phần con bỏ chữ Dropdown.</li>
          <li>tone=&quot;danger&quot; thay variant=&quot;destructive&quot; (cùng cách gọi với Button, Badge của Healing UI).</li>
          <li>size sm · md ở Menu (Figma); shadcn một cỡ.</li>
          <li>Dấu check và chấm của CheckboxItem, RadioItem ở cuối dòng (Figma phần cuối); shadcn đặt đầu dòng nên có prop inset. Healing UI bỏ inset.</li>
          <li>Thêm description ở dòng; MenuLabel màu brand (Figma subheading); thêm MenuHeader (phần đầu tài khoản), MenuAccountItem (chọn tài khoản).</li>
          <li>Dòng khoá vẫn nhận chuột: con trỏ báo không bấm được, đặt title để nói lý do thì vẫn hiện. shadcn tắt hẳn chuột bằng pointer-events-none.</li>
        </>
      }
      shadcnMap={MENU_SHADCN_MAP}
      figmaDiff={
        <>
          <li>type của Menu (button-simple, icon-simple, account-…) là nút mở tự chọn qua MenuTrigger render; account-card, integrations là Blocks.</li>
          <li>state hover, focused, active, open, disabled theo tương tác và prop disabled.</li>
          <li>Phần cuối (showTrailing): Switch là MenuCheckboxItem indicator switch; Checkbox là MenuCheckboxItem (dấu check); Radio là MenuRadioItem (chấm); Badge đặt trong children.</li>
          <li>Menu header: header và avatar-group là MenuHeader (có avatar hay không); subheading là MenuLabel; search (ô lọc trong menu) dùng Combobox thay Menu, vì ô gõ trong role=menu xung đột phím gõ nhảy dòng.</li>
        </>
      }
    />
  )
}
