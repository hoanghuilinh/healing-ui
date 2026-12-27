import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import {
  BadgeDuoDemo,
  EditableTeamDemo,
  PlainTableDemo,
  VariantDemo,
} from "@/components/TableCellEditorDemos"
import { docMetadata } from "@/lib/page-metadata"
import { TABLE_CELL_EDITOR_SHADCN_MAP } from "@/lib/shadcn-map"
import type { TableSize } from "@/registry/healing/ui/table"

export const metadata = docMetadata("/docs/components/table-cell-editor")

const SIZES: readonly TableSize[] = ["xs", "sm", "md"]

const PROPS_GRID = [
  [
    "(prop của Table)",
    "size, rowStyle, framed, containerClassName như Table",
    "",
  ],
  ["aria-label", "tên bảng (bắt buộc nếu không có TableCaption)", ""],
  ["aria-multiselectable", "đặt khi bảng cho chọn nhiều hàng", ""],
] as const

const PROPS_INPUT = [
  ["value", "giá trị đã lưu (bắt buộc)", ""],
  [
    "onValueChange",
    "gọi khi lưu, giá trị đã bỏ khoảng trắng hai đầu; không gọi khi không đổi",
    "",
  ],
  ["variant", "ring (viền brand) · shadow (nổi lên, viền xám khi gõ)", "ring"],
  [
    "validate",
    "kiểm tra trước khi lưu: trả về câu lỗi thì ô ở lại chế độ sửa và hiện câu đó",
    "",
  ],
  [
    "format",
    "cách hiện giá trị khi không sửa, ví dụ tiền tệ; khi sửa vẫn là value",
    "",
  ],
  ["description", "dòng phụ dưới giá trị, không sửa được", ""],
  ["leading", "avatar, icon trước chữ; chỉ để nhìn", ""],
  ["placeholder", "chữ mờ khi ô trống", ""],
  ["label", "tên của ô nhập; mặc định ghép từ tiêu đề cột và tên hàng", ""],
  ["readOnly", "chỉ xem", "false"],
  ["rowHeader", "ô tên của hàng: thẻ th scope=row", "false"],
  ["inputProps", "thuộc tính của ô nhập: inputMode, maxLength, type", ""],
] as const

const PROPS_EDITOR = [
  ["children", "Select, hoặc Combobox, Popover có nút là TableCellTrigger", ""],
  ["rowHeader", "ô tên của hàng: thẻ th scope=row", "false"],
] as const

const PROPS_TRIGGER = [
  ["children", "giá trị đang có: Badge, Badge duo, chữ", ""],
  [
    "(render)",
    "đặt vào render của ComboboxTrigger (thêm aria-label ở đó), PopoverTrigger, MenuTrigger",
    "",
  ],
] as const

const CODE = `"use client"

import * as React from "react"
import {
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { TableCellInput, TableGrid } from "@/components/ui/table-cell-editor"

type Person = { id: string; name: string; rate: string }

const money = new Intl.NumberFormat("vi-VN", {
  style: "currency",
  currency: "VND",
})

export function Team() {
  const [people, setPeople] = React.useState<Person[]>([
    { id: "1", name: "Nguyễn Lan", rate: "450000" },
    { id: "2", name: "Trần Minh", rate: "520000" },
  ])
  const update = (id: string, change: Partial<Person>) =>
    setPeople((now) =>
      now.map((person) =>
        person.id === id ? { ...person, ...change } : person
      )
    )

  return (
    <TableGrid aria-label="Nhóm dự án">
      <TableHeader>
        <TableRow>
          <TableHead>Tên</TableHead>
          <TableHead className="text-end">Đơn giá</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {people.map((person) => (
          <TableRow key={person.id}>
            <TableCellInput
              rowHeader
              value={person.name}
              validate={(value) => (value ? undefined : "Nhập tên.")}
              onValueChange={(name) => update(person.id, { name })}
            />
            <TableCellInput
              className="text-end tabular-nums"
              value={person.rate}
              format={(rate) => money.format(Number(rate))}
              onValueChange={(rate) => update(person.id, { rate })}
            />
          </TableRow>
        ))}
      </TableBody>
    </TableGrid>
  )
}`

const COMPOSITION = `TableGrid (Table với role="grid", đi bằng phím mũi tên)
├── TableHeader, TableBody, TableRow, TableHead (của Table)
└── trong TableRow, mỗi ô là một trong:
    ├── TableCell                       chỉ xem
    ├── TableCellInput                  ô chữ
    └── TableCellEditor                 ô có phần sửa bên trong
        ├── Select                      một giá trị
        ├── Combobox + TableCellTrigger nhiều nhãn
        └── Popover + TableCellTrigger  bảng sửa nhỏ`

const COMPARE: readonly ComparisonItem[] = [
  [
    "table-cell-editor",
    "sửa nhiều hàng liền nhau ngay trong bảng: đơn giá, vai trò, ghi chú.",
  ],
  ["table", "bảng để xem, sắp xếp, chọn hàng; sửa thì mở form riêng."],
  [
    "property-field",
    "danh sách thuộc tính của một đối tượng, bấm vào giá trị để sửa.",
  ],
  ["editable-heading", "sửa tên của trang, tài liệu ngay tại tiêu đề."],
]

export default function TableCellEditorPage() {
  return (
    <ComponentDoc
      slug="table-cell-editor"
      status="Stable"
      figmaNodeId="13806-22078"
      description={
        <p>
          Sửa ngay tại ô của bảng, không mở form: ô chữ, ô chọn, ô nhiều nhãn.
          TableGrid là Table đi được bằng phím mũi tên như bảng tính.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>
            Cả bảng là một điểm dừng của phím Tab (role grid): Tab vào đúng ô
            vừa đứng, Tab nữa thì ra khỏi bảng.
          </li>
          <li>
            ← → ↑ ↓ sang ô bên cạnh; Home, End tới đầu, cuối hàng; Ctrl (⌘) +
            Home, End tới đầu, cuối bảng; Page Up, Page Down nhảy 10 hàng. Ô có
            nhiều nút thì ← → đi qua từng nút.
          </li>
          <li>
            Ô chữ: Enter, F2 hoặc gõ luôn để sửa; Enter lưu, Esc huỷ, Tab lưu
            rồi mở ô kế; Delete xoá trắng; Ctrl (⌘) + C, V chép và dán cả giá
            trị.
          </li>
          <li>
            Ô có Select, Combobox, Popover: mũi tên vẫn đi giữa các ô; mở bằng
            Enter, Space, Alt + ↓. Chọn xong thì focus về ô, Tab đi tiếp sang ô
            kế.
          </li>
          <li>
            Ô nhập tự có tên từ tiêu đề cột và tên hàng (&quot;Edit Đơn giá, row
            Nguyễn An&quot;), nên đặt rowHeader cho ô tên của hàng.
          </li>
          <li>
            Câu lỗi là role alert, gắn với ô nhập bằng aria-describedby. Esc khi
            đang sửa chỉ huỷ sửa, không đóng hộp thoại chứa bảng.
          </li>
          <li>
            Xoá hàng đang đứng, kể cả từ menu mở trong ô, thì focus sang hàng
            thế chỗ.
          </li>
        </>
      }
      comparison={
        <ComparisonList current="table-cell-editor" items={COMPARE} />
      }
      examples={
        <>
          <Section
            level={3}
            id="grid"
            title="Bảng sửa đủ loại ô"
            note="Bấm vào ô, hoặc đi bằng mũi tên rồi Enter. Đơn giá chỉ nhận số: gõ chữ rồi Enter để thấy câu báo lỗi."
          >
            <EditableTeamDemo />
          </Section>

          <Section
            level={3}
            id="variant"
            title="Variant"
            note="ring: đang đứng nền xanh nhạt, đang gõ nền trắng, viền brand bo 4. shadow: đang gõ thì nổi lên, viền xám bo 6, đổ bóng. Ô trống hiện placeholder; cột Hạn chỉ xem, vẫn đứng được để đọc."
          >
            <div className="flex w-full flex-col gap-3xl">
              <VariantDemo variant="ring" label="Việc, ring" />
              <VariantDemo variant="shadow" label="Việc, shadow" />
            </div>
          </Section>

          <Section
            level={3}
            id="badge-duo"
            title="Sửa trong Popover"
            note="Giá trị nhiều phần: cả ô là một nút, bấm để mở bảng sửa nhỏ canh theo mép ô."
          >
            <BadgeDuoDemo />
          </Section>

          <Section
            level={3}
            id="table"
            title="Trong Table thường"
            note="Chỉ một cột sửa được thì giữ Table: Tab tới từng ô sửa, trình đọc đọc như bảng thường. readOnly cho ô chỉ xem."
          >
            <PlainTableDemo />
          </Section>

          <Section
            level={3}
            id="size"
            title="Size"
            note="Theo size của bảng: xs, sm, md cao 48, 64, 72."
          >
            <div className="flex w-full flex-col gap-3xl">
              {SIZES.map((size) => (
                <VariantDemo
                  key={size}
                  size={size}
                  label={`Việc, cỡ ${size}`}
                />
              ))}
            </div>
          </Section>
        </>
      }
      api={[
        { name: "TableGrid", rows: PROPS_GRID },
        { name: "TableCellInput", rows: PROPS_INPUT },
        { name: "TableCellEditor", rows: PROPS_EDITOR },
        { name: "TableCellTrigger", rows: PROPS_TRIGGER },
      ]}
      shadcnMap={TABLE_CELL_EDITOR_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>
            shadcn không có. Data Table của shadcn là hướng dẫn ghép với
            TanStack Table: lo sắp xếp, lọc, phân trang, không lo phím di chuyển
            và sửa tại ô.
          </li>
          <li>
            TableGrid chỉ là thẻ table nên đặt được trong bảng dựng bằng
            TanStack Table; TableCellInput, TableCellEditor thay cho TableCell.
          </li>
        </>
      }
      figmaDiff={
        <>
          <li>
            Checkbox chọn hàng đặt ở cột riêng (tiêu đề có &quot;Chọn tất
            cả&quot;), không nằm trong ô sửa; tổng rộng như nhau.
          </li>
          <li>Rê chuột tô cả hàng như Table, không tô riêng từng ô.</li>
          <li>
            type của Figma: edit-text-ring, edit-text-shadow là TableCellInput;
            select-dropdown, badges-multiple, badge-duo là TableCellEditor bọc
            Select, Combobox, Popover.
          </li>
          <li>
            Thêm so với Figma: ô báo lỗi (viền đỏ và câu lỗi), ô trống có chữ
            mờ, ô chỉ xem.
          </li>
        </>
      }
    />
  )
}
