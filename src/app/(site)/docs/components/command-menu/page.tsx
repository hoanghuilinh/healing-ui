import { CommandMenuDialogDemo, CommandMenuInlineDemo } from "@/components/CommandMenuDemos"
import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { COMMAND_MENU_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata = docMetadata("/docs/components/command-menu")

const PROPS = [
  ["items", "mảng mục, phẳng hoặc theo nhóm { label, items }; mục là object có label (chữ để lọc)", ""],
  ["filter", "hàm lọc riêng; mặc định lọc chứa chữ, không phân biệt hoa thường", ""],
  ["value, onValueChange", "chữ trong ô tìm (điều khiển từ ngoài)", ""],
  ["autoHighlight", "\"always\": luôn trỏ sẵn mục đầu để Enter chạy ngay", "\"always\""],
  ["className", "class của khung bảng", ""],
] as const

const PROPS_INPUT = [
  ["aria-label", "tên ô tìm (bắt buộc khi không có nhãn)", ""],
  ["placeholder", "chữ gợi ý", ""],
  ["shortcut", "phím tắt mở bảng hiện cuối ô (Kbd)", ""],
] as const

const PROPS_GROUP = [
  ["items", "mục của nhóm, cho CommandMenuCollection lặp", ""],
  ["heading", "tiêu đề nhóm (tên của role group)", ""],
] as const

const PROPS_ITEM = [
  ["value", "mục (object) tương ứng", ""],
  ["icon", "icon 20 trước chữ, hoặc Avatar xs", ""],
  ["description", "chữ phụ text-tertiary", ""],
  ["stacked", "chữ phụ xuống dòng dưới nhãn", "false"],
  ["shortcut", "phím tắt cuối dòng (Kbd, KbdGroup)", ""],
  ["onClick", "chạy lệnh: bấm chuột hoặc Enter trên mục đang trỏ", ""],
  ["disabled", "không chọn được", "false"],
] as const

const PROPS_DIALOG = [
  ["open, onOpenChange", "điều khiển mở, đóng (cho phím tắt ⌘K)", ""],
  ["trigger", "nút mở (Button)", ""],
  ["label", "tên hộp thoại", "\"Commands\""],
] as const

const CODE = `"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import {
  CommandMenu,
  CommandMenuCollection,
  CommandMenuDialog,
  CommandMenuEmpty,
  CommandMenuGroup,
  CommandMenuInput,
  CommandMenuItem,
  CommandMenuList,
} from "@/components/ui/command-menu"

const groups = [
  { label: "Thao tác", items: [{ value: "new", label: "Tạo dự án mới" }] },
  { label: "Cài đặt", items: [{ value: "profile", label: "Hồ sơ" }] },
]

export function Commands() {
  const [open, setOpen] = React.useState(false)

  return (
    <>
      <Button hierarchy="secondary" onClick={() => setOpen(true)}>
        Tìm lệnh
      </Button>
      <CommandMenuDialog open={open} onOpenChange={setOpen}>
        <CommandMenu items={groups}>
          <CommandMenuInput aria-label="Tìm lệnh" placeholder="Tìm lệnh" />
          <CommandMenuEmpty>Không tìm thấy lệnh nào.</CommandMenuEmpty>
          <CommandMenuList>
            {(group: (typeof groups)[number]) => (
              <CommandMenuGroup
                key={group.label}
                items={group.items}
                heading={group.label}
              >
                <CommandMenuCollection>
                  {(item: (typeof group.items)[number]) => (
                    <CommandMenuItem
                      key={item.value}
                      value={item}
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </CommandMenuItem>
                  )}
                </CommandMenuCollection>
              </CommandMenuGroup>
            )}
          </CommandMenuList>
        </CommandMenu>
      </CommandMenuDialog>
    </>
  )
}`

const COMPOSITION = `CommandMenuDialog (tuỳ chọn: lớp phủ, Esc đóng; open, trigger)
└── CommandMenu (items, filter)
    ├── CommandMenuInput (combobox; shortcut)
    ├── CommandMenuEmpty (role status)
    ├── CommandMenuList (listbox, cuộn)
    │   └── CommandMenuGroup (heading)
    │       └── CommandMenuCollection
    │           └── CommandMenuItem (icon, description, shortcut)
    │   └── CommandMenuSeparator
    └── CommandMenuFooter (gợi ý phím)`

const COMPARE: readonly ComparisonItem[] = [
  ["command-menu", "tìm và chạy lệnh, điều hướng nhanh; danh sách luôn hiện dưới ô tìm."],
  ["combobox", "chọn một giá trị cho ô của form, danh sách bật ra khi gõ."],
  ["menu", "vài hành động cố định mở từ một nút, không có ô tìm."],
]

export default function CommandMenuPage() {
  return (
    <ComponentDoc
      slug="command-menu"
      status="Stable"
      figmaNodeId="3307-407570"
      description={
        <p>
          Bảng lệnh (command palette): ô tìm ở trên, danh sách lệnh theo nhóm lọc ngay khi gõ, Enter chạy lệnh đang trỏ.
          Đặt thẳng trên trang hoặc trong hộp thoại mở bằng nút hay phím tắt ⌘K, Ctrl K. Dựng trên Base UI Autocomplete,
          không dùng thư viện cmdk.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Ô tìm là combobox điều khiển listbox; mục đang trỏ báo qua aria-activedescendant, focus vẫn ở ô để gõ tiếp.</li>
          <li>↑ ↓ di chuyển, Home End về đầu cuối, Enter chạy lệnh; trong hộp thoại Esc đóng và trả focus về nút mở.</li>
          <li>Nhóm có role group, tên theo tiêu đề. Hết kết quả: CommandMenuEmpty là role status nên trình đọc màn hình báo.</li>
          <li>Hộp thoại có tên (mặc định &quot;Commands&quot;). Phím tắt mở do trang tự bắt; tránh trùng phím của trình duyệt.</li>
          <li>Icon và phím tắt trong mục chỉ trang trí; tên lệnh là chữ của mục.</li>
          <li>Điện thoại mở bàn phím ảo: hộp thoại nằm trọn phía trên bàn phím, danh sách co lại và cuộn tới được kết quả cuối.</li>
        </>
      }
      comparison={<ComparisonList current="command-menu" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="dialog" title="Trong hộp thoại" note="Nút mở hoặc phím tắt; bảng rộng 640, cách đỉnh 15% màn hình, chân bảng gợi ý phím.">
            <CommandMenuDialogDemo />
          </Section>

          <Section level={3} id="inline" title="Đặt trên trang" note="Gõ để lọc; nhóm hết mục thì ẩn; không còn mục nào thì hiện thông báo trống.">
            <CommandMenuInlineDemo />
          </Section>

          <Section level={3} id="stacked" title="Chữ phụ dưới nhãn" note="stacked: description xuống dòng (Figma text=stacked).">
            <CommandMenuInlineDemo stacked />
          </Section>
        </>
      }
      api={[
        { name: "CommandMenu", rows: PROPS },
        { name: "CommandMenuInput", rows: PROPS_INPUT },
        { name: "CommandMenuGroup", rows: PROPS_GROUP },
        { name: "CommandMenuItem", rows: PROPS_ITEM },
        { name: "CommandMenuDialog", rows: PROPS_DIALOG },
      ]}
      shadcnDiff={
        <>
          <li>Tên Command menu thay Command: &quot;Command&quot; một mình mơ hồ (lệnh, nút); chính mô tả shadcn gọi command menu.</li>
          <li>Dựng trên Base UI Autocomplete thay thư viện cmdk: không thêm phụ thuộc, cùng cách lọc với Combobox.</li>
          <li>Dữ liệu truyền qua items, danh sách là hàm render (kiểu Base UI); shadcn viết tay từng CommandItem.</li>
          <li>Phím tắt là prop shortcut của CommandMenuItem thay CommandShortcut; có CommandMenuFooter gợi ý phím.</li>
        </>
      }
      shadcnMap={COMMAND_MENU_SHADCN_MAP}
      figmaDiff={
        <>
          <li>Figma có 6 type (ví dụ nội dung: lệnh, người, tệp...); code là một component, nội dung do items quyết.</li>
          <li>Avatar, badge trong mục đặt vào icon hoặc children, không phải prop riêng.</li>
        </>
      }
    />
  )
}
