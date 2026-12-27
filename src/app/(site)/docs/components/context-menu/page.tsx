import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { CONTEXT_MENU_SHADCN_MAP } from "@/lib/shadcn-map"

import { BasicExample, CheckboxRadioExample, MobileExample, PreviewExample } from "./examples"

export const metadata = docMetadata("/docs/components/context-menu")

const ROOT_PROPS = [
  ["size", "sm · md: dòng cao 32 hoặc 36 (Figma Context menu dùng md) · mobile: dòng 44, icon 20, rộng 250 (Figma Mobile context menu)", "sm"],
  ["open, defaultOpen, onOpenChange", "trạng thái mở (Base UI ContextMenu.Root)", "đóng"],
  ["disabled", "tắt menu chuột phải, trình duyệt hiện menu của nó", "false"],
] as const
const TRIGGER_PROPS = [
  ["render", "đổi thẻ vùng bấm, ví dụ render={<li />}", "div"],
  ["tabIndex", "-1: chỉ nhận focus khi bấm chuột · 0: Tab tới được, mở bằng Shift+F10, phím Menu", "-1"],
] as const
const CONTENT_PROPS = [
  ["side, align, sideOffset, alignOffset", "vị trí so với con trỏ", "bottom, start, 0, 0"],
  ["collisionPadding", "khoảng cách tối thiểu tới mép màn hình", "8"],
  ["preview", "thẻ phía trên menu: ContextMenuPreview; có thẻ thì trang phía sau tối và mờ đi", "không có"],
  ["material", "solid · glass (nền trong mờ, dùng khi phía sau là ảnh)", "solid"],
  ["className", "đổi rộng; mặc định theo nội dung, từ 216 tới 320 px", "không có"],
] as const
const PREVIEW_PROPS = [
  ["children", "bản xem trước của thứ đang nhấn; ảnh hoặc video là phần tử duy nhất thì phủ kín thẻ", "không có"],
  ["className", "đổi cỡ, ví dụ h-60; mặc định 250 × 160, màn thấp thì co tới 80 để nhường chỗ cho menu", "không có"],
] as const
const PART_PROPS = [
  ["ContextMenuItem", "như MenuItem: tone (default · danger), description, onClick, disabled", "không có"],
  ["ContextMenuCheckboxItem, ContextMenuRadioGroup, ContextMenuRadioItem", "như MenuCheckboxItem, MenuRadioGroup, MenuRadioItem", "không có"],
  ["ContextMenuGroup, ContextMenuLabel, ContextMenuSeparator, ContextMenuShortcut", "như MenuGroup, MenuLabel, MenuSeparator, MenuShortcut", "không có"],
  ["ContextMenuSub, ContextMenuSubTrigger, ContextMenuSubContent", "menu con, như MenuSub", "không có"],
] as const

const CODE = `import CopyIcon from "@healing-icons/react/outline/copy"
import PencilIcon from "@healing-icons/react/outline/pencil"
import TrashIcon from "@healing-icons/react/outline/trash"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"

<ContextMenu size="md">
  <ContextMenuTrigger tabIndex={0}>Bấm chuột phải vào đây</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem>
      <PencilIcon />
      Đổi tên
    </ContextMenuItem>
    <ContextMenuItem>
      <CopyIcon />
      Nhân bản
    </ContextMenuItem>
    <ContextMenuSeparator />
    <ContextMenuItem tone="danger">
      <TrashIcon />
      Xoá
    </ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`

const COMPOSITION = `ContextMenu (size, open, onOpenChange)
├── ContextMenuTrigger (vùng bấm chuột phải)
└── ContextMenuContent (preview, material)
    ├── ContextMenuPreview (trong prop preview)
    ├── ContextMenuItem (tone, description)
    │   └── ContextMenuShortcut
    ├── ContextMenuCheckboxItem (checked)
    ├── ContextMenuRadioGroup (value)
    │   └── ContextMenuRadioItem (value)
    ├── ContextMenuGroup
    │   └── ContextMenuLabel
    ├── ContextMenuSeparator
    └── ContextMenuSub
        ├── ContextMenuSubTrigger
        └── ContextMenuSubContent`

const COMPARE: readonly ComparisonItem[] = [
  ["context-menu", "menu mở bằng chuột phải (nhấn giữ trên cảm ứng) tại chỗ con trỏ, cho đối tượng đang trỏ."],
  ["menu", "menu mở từ một nút nhìn thấy được (nút có chữ, nút ba chấm)."],
  ["popover", "nội dung tự do có ô nhập, nút; không phải danh sách hành động."],
]

export default function ContextMenuPage() {
  return (
    <ComponentDoc
      slug="context-menu"
      status="Stable"
      figmaNodeId="11547-540792"
      description={
        <p>
          Menu hành động mở bằng chuột phải (nhấn giữ trên màn cảm ứng) tại chỗ con trỏ, cho đối tượng đang trỏ: tệp, dòng
          bảng, ảnh. Hình và phần con giống Menu (cùng Menu item, khung, size). Mọi hành động trong context menu nên có thêm
          một lối khác nhìn thấy được (nút ba chấm dùng Menu), vì nhiều người không biết bấm chuột phải.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Base UI ContextMenu: menu là role=&quot;menu&quot;, dòng là menuitem, menuitemcheckbox, menuitemradio; bàn phím trong menu như Menu (↑ ↓, Home, End, gõ chữ, Enter, → ← menu con, Esc đóng).</li>
          <li>Mở bằng phím: đặt tabIndex 0 ở ContextMenuTrigger để vùng nhận focus, rồi Shift+F10 hoặc phím Menu (trình duyệt gửi sự kiện contextmenu).</li>
          <li>Chuột phải và nhấn giữ khó tìm với người mới, người dùng bàn phím: luôn có thêm nút ba chấm (Menu) cho cùng hành động.</li>
          <li>Đóng bằng Esc hoặc bấm ra ngoài; focus về vùng đã mở menu.</li>
          <li>Thẻ xem trước chỉ để nhìn (aria-hidden): không đặt nút, link bên trong; thông tin cần đọc thì để ở phần tử đang nhấn.</li>
        </>
      }
      comparison={<ComparisonList current="context-menu" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="basic" title="Cơ bản" note="size md như Figma; icon, phím tắt, menu con, tone danger cuối menu sau vạch ngăn.">
            <BasicExample />
          </Section>
          <Section level={3} id="checkbox-radio" title="Bật tắt, chọn một" note="size sm; ContextMenuCheckboxItem, ContextMenuRadioItem giữ menu mở khi bấm.">
            <CheckboxRadioExample />
          </Section>
          <Section level={3} id="mobile" title="Mobile (iOS)" note="Figma Mobile context menu: size mobile, khung lề ngang 16, dòng 44 Text sm Semibold, icon 20 đặt cuối dòng (className ms-auto). Nhấn giữ là cử chỉ phụ: mọi lệnh cần có cách khác (nút More).">
            <MobileExample />
          </Section>
          <Section
            level={3}
            id="preview"
            title="Thẻ xem trước"
            note="Nhấn giữ (hoặc chuột phải) vào ảnh: prop preview hiện thẻ 250 × 160 phía trên menu, trang phía sau tối và mờ đi. material glass là nền trong mờ, dùng khi phía sau là ảnh. Nút ba chấm trên ảnh mở cùng các lệnh cho người không nhấn giữ được."
          >
            <PreviewExample />
          </Section>
        </>
      }
      api={[
        { name: "ContextMenu", rows: ROOT_PROPS },
        { name: "ContextMenuTrigger", rows: TRIGGER_PROPS },
        { name: "ContextMenuContent", rows: CONTENT_PROPS },
        { name: "ContextMenuPreview", rows: PREVIEW_PROPS },
        { name: "Phần con (dùng chung với Menu)", rows: PART_PROPS },
      ]}
      shadcnDiff={
        <>
          <li>Phần con là bí danh của phần con Menu (Base UI ContextMenu dùng chung Menu.Item…): cùng style, cùng prop với Menu.</li>
          <li>tone=&quot;danger&quot; thay variant=&quot;destructive&quot;; size sm · md ở ContextMenu; bỏ inset (dấu check, chấm ở cuối dòng).</li>
        </>
      }
      shadcnMap={CONTEXT_MENU_SHADCN_MAP}
      figmaDiff={
        <>
          <li>Figma vẽ con trỏ và menu cách con trỏ 10 px để trình bày; code mở menu sát điểm bấm (Base UI lệch vài px để dòng đầu nằm dưới con trỏ).</li>
          <li>type simple, advanced là nội dung mẫu (có icon hay không), không phải prop.</li>
          <li>Mobile context menu (18266:338) là size mobile (dòng 44, icon 20); showPreview là prop preview, slot preview là ContextMenuPreview.</li>
          <li>Figma để lớp nền tối và mờ cho màn hình tự đặt; code tự thêm lớp này khi có preview (đen 50% như màn hình mẫu trong Figma, kèm làm mờ).</li>
        </>
      }
    />
  )
}
