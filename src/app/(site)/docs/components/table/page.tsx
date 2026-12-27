import Link from "next/link"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { TableLeadActionDemo, TableSelectableDemo } from "@/components/TableDemos"
import { docMetadata } from "@/lib/page-metadata"
import { TABLE_SHADCN_MAP } from "@/lib/shadcn-map"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
  type TableSize,
} from "@/registry/healing/ui/table"

export const metadata = docMetadata("/docs/components/table")

const LINK = "text-brand-secondary underline underline-offset-2"

const INVOICES = [
  ["HD-001", "Đã thanh toán", "Thẻ", "2.500.000"],
  ["HD-002", "Chờ thanh toán", "Chuyển khoản", "1.200.000"],
  ["HD-003", "Đã thanh toán", "Ví điện tử", "780.000"],
  ["HD-004", "Đã huỷ", "Thẻ", "450.000"],
] as const

const SIZES: readonly TableSize[] = ["xs", "sm", "md"]

const PROPS = [
  ["size", "xs (bảng gọn) · sm · md: cao ô 48, 64, 72; tiêu đề 32, 40, 44", "md"],
  ["rowStyle", "divider (kẻ dưới hàng, tiêu đề nền bg-secondary) · striped (hàng lẻ nền bg-secondary, hàng đang chọn vẫn nền bg-selected)", "divider"],
  ["framed", "khung thẻ bo 12, viền, đổ bóng; false chỉ còn vùng cuộn ngang", "true"],
  ["aria-label, aria-labelledby", "tên bảng khi không có chú thích: viết thẳng, hoặc id của tiêu đề đã có trên trang; vùng cuộn mang cùng tên", ""],
  ["containerClassName", "class của khung bọc", ""],
] as const

const PROPS_HEAD = [
  ["sort", "ascending · descending · none: aria-sort trên th, chữ thành nút có mũi tên", ""],
  ["onSort", "bấm nút sắp xếp", ""],
  ["icon", "icon 16 trước tên cột", ""],
  ["className=\"text-end\"", "cột số: canh cuối dòng, mũi tên sắp xếp nằm trước tên cột", ""],
] as const

const PROPS_CELL = [["rowHeader", "ô tên của hàng: thẻ th scope=row, hình không đổi", "false"]] as const

const PROPS_ROW = [["selected", "hàng đang chọn: nền bg-selected, aria-selected", "false"]] as const

const CODE = `import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

<Table>
  <TableCaption>Hoá đơn gần đây</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead>Mã</TableHead>
      <TableHead className="text-end">Số tiền</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell rowHeader className="font-medium">
        HD-001
      </TableCell>
      <TableCell className="text-end tabular-nums">2.500.000</TableCell>
    </TableRow>
  </TableBody>
</Table>`

const COMPOSITION = `Table (khung cuộn ngang + table; size, rowStyle, framed)
├── TableCaption
├── TableHeader (thead)
│   └── TableRow
│       └── TableHead (th scope=col; sort, icon)
├── TableBody (tbody)
│   └── TableRow (selected)
│       └── TableCell (td; rowHeader: th scope=row)
└── TableFooter (tfoot)`

const COMPARE: readonly ComparisonItem[] = [
  ["table", "dữ liệu nhiều cột để so sánh, sắp xếp, chọn hàng."],
  ["table-cell-editor", "sửa ngay tại ô, đi bằng phím mũi tên như bảng tính."],
  ["description-list", "cặp nhãn và giá trị của một đối tượng."],
  ["list", "ít cột trên điện thoại, mỗi hàng một đối tượng có hành động."],
]

function Invoices({ size, striped = false, label }: { size?: TableSize; striped?: boolean; label: string }) {
  return (
    <Table size={size} rowStyle={striped ? "striped" : "divider"} aria-label={label}>
      <TableHeader>
        <TableRow>
          <TableHead>Mã</TableHead>
          <TableHead>Trạng thái</TableHead>
          <TableHead>Phương thức</TableHead>
          <TableHead className="text-end">Số tiền (đ)</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {INVOICES.map(([id, status, method, amount]) => (
          <TableRow key={id}>
            <TableCell rowHeader className="font-medium">{id}</TableCell>
            <TableCell className="text-tertiary">{status}</TableCell>
            <TableCell className="text-tertiary">{method}</TableCell>
            <TableCell className="text-end tabular-nums">{amount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

export default function TablePage() {
  return (
    <ComponentDoc
      slug="table"
      status="Stable"
      figmaNodeId="1227-110587"
      description={
        <p>
          Bảng tĩnh dùng thẻ table thật: tiêu đề cột, hàng, ô, chú thích, chân bảng. Ba cỡ hàng, kẻ dòng hoặc sọc, chọn hàng và
          cột sắp xếp. Bảng có tìm, lọc, phân trang ghép sẵn ở{" "}
          <Link href="/blocks/data-table" className={LINK}>
            block Data table
          </Link>
          ; sửa ngay tại ô dùng{" "}
          <Link href="/docs/components/table-cell-editor" className={LINK}>
            Table cell editor
          </Link>
          .
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Thẻ table, th scope=col: trình đọc màn hình đọc tên cột khi đi qua từng ô. Ô tên của hàng đặt rowHeader (th scope=row) để đi dọc một cột vẫn nghe tên hàng.</li>
          <li>Tên bảng: TableCaption, aria-labelledby (tiêu đề đã có trên trang) hoặc aria-label. Khung cuộn ngang có tabIndex và cùng tên để cuộn bằng phím.</li>
          <li>Cột sắp xếp: aria-sort trên th, tên cột là nút; mũi tên aria-hidden.</li>
          <li>Hàng chọn: aria-selected và checkbox có tên gắn với hàng (&quot;Chọn Lê Chi&quot;); checkbox tiêu đề tên &quot;Chọn tất cả&quot;, trạng thái lưng chừng khi chọn một phần.</li>
          <li>Sọc (striped) chỉ trang trí, không che màu của hàng đang chọn hay đang rê chuột.</li>
        </>
      }
      comparison={<ComparisonList current="table" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="basic" title="Cơ bản" note="Khung thẻ bo 12, tiêu đề Text xs Semibold text-quaternary, ô Text sm, cột số canh phải tabular-nums.">
            <Table aria-label="Hoá đơn">
              <TableCaption>Hoá đơn tháng 12.</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead>Mã</TableHead>
                  <TableHead>Trạng thái</TableHead>
                  <TableHead className="text-end">Số tiền (đ)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {INVOICES.map(([id, status, , amount]) => (
                  <TableRow key={id}>
                    <TableCell rowHeader className="font-medium">{id}</TableCell>
                    <TableCell className="text-tertiary">{status}</TableCell>
                    <TableCell className="text-end tabular-nums">{amount}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
              <TableFooter>
                <TableRow>
                  <TableCell colSpan={2}>Tổng</TableCell>
                  <TableCell className="text-end tabular-nums">4.930.000</TableCell>
                </TableRow>
              </TableFooter>
            </Table>
          </Section>

          <Section level={3} id="selectable" title="Chọn hàng và sắp xếp" note="Checkbox đầu hàng, chọn tất cả ở tiêu đề; hàng chọn nền bg-selected. Bấm Số việc để sắp xếp.">
            <TableSelectableDemo />
          </Section>

          <Section level={3} id="lead-action" title="Radio, Switch trong ô" note="Table cell lead action: radio md 20 chọn một hàng (RadioGroup bọc cả bảng), Switch sm 36 × 20 bật tắt tại chỗ. Một cột chỉ dùng một loại; mỗi control có tên theo hàng.">
            <TableLeadActionDemo />
          </Section>

          <Section level={3} id="striped" title="Striped" note="rowStyle striped: hàng lẻ nền bg-secondary, tiêu đề nền trắng như Figma.">
            <Invoices striped label="Hoá đơn, sọc" />
          </Section>

          <Section level={3} id="size" title="Size" note="xs, sm, md: cao ô 48, 64, 72; tiêu đề 32, 40, 44.">
            <div className="flex flex-col gap-3xl">
              {SIZES.map((size) => (
                <Invoices key={size} size={size} label={`Hoá đơn, cỡ ${size}`} />
              ))}
            </div>
          </Section>
        </>
      }
      api={[
        { name: "Table", rows: PROPS },
        { name: "TableHead", rows: PROPS_HEAD },
        { name: "TableRow", rows: PROPS_ROW },
        { name: "TableCell", rows: PROPS_CELL },
      ]}
      shadcnDiff={
        <>
          <li>Thêm size, rowStyle, framed (Figma); shadcn chỉ có khung cuộn.</li>
          <li>TableHead có sort, onSort (aria-sort, nút có mũi tên) và icon; TableRow có selected thay cho data-state=&quot;selected&quot;.</li>
          <li>Khung cuộn có tabIndex, role region và tên để cuộn bằng phím.</li>
          <li>Checkbox, Radio trong bảng mặc định cỡ md 20 (Table cell lead action), Switch sm; kẻ dưới ô vẽ phía trong (không cộng chiều cao) như Figma.</li>
        </>
      }
      shadcnMap={TABLE_SHADCN_MAP}
      figmaDiff={
        <>
          <li>Figma dựng bảng theo cột (khung Column); code theo hàng như HTML. Kết quả nhìn giống nhau.</li>
          <li>25 type của Table cell là nội dung đặt trong TableCell (Badge, Avatar, Progress, nút...), không phải prop.</li>
          <li>Đầu bảng, thanh lọc, phân trang (showHeader, showFilterBar, showPagination) nằm ở block Data table; ô sửa là component riêng, Table cell editor.</li>
        </>
      }
    />
  )
}
