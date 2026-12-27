import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { PAGINATION_SHADCN_MAP } from "@/lib/shadcn-map"

import { AdvancedExample, CardExample, CompactExample, GroupExample, MinimalExample, PageExample } from "./examples"

export const metadata = docMetadata("/docs/components/pagination")

const ROOT_PROPS = [
  ["size", "cỡ ô số và nút icon: 2xs (28) · xs (32) · sm (36)", "xs"],
  ["itemStyle", "màu ô trang hiện tại: subtle (bg-quaternary) · brand · neutral (nền đen)", "subtle"],
  ["shape", "square (bo 8) · circle", "square"],
  ["aria-label", "tên vùng nav", "\"Pagination\""],
] as const
const LINK_PROPS = [
  ["isActive", "trang đang xem: aria-current=\"page\", nền theo itemStyle, Semibold", "false"],
  ["href, render", "liên kết, hoặc render={<button />} khi đổi trang bằng onClick", "a"],
] as const
const STEP_PROPS = [
  ["variant", "link (Link gray, thanh cuối trang) · button (Button secondary sm, chân thẻ) · icon (Icon button, mobile và bản gọn) · group (ô trong PaginationContent variant=\"group\")", "link"],
  ["size", "cỡ nút icon khác cỡ ô số (Figma card-advanced: nút sm, ô xs)", "theo Pagination"],
  ["href, onClick", "liên kết hoặc hành động", "không có"],
  ["disabled", "khoá ở trang đầu (Previous, First) hoặc trang cuối (Next, Last)", "false"],
  ["children, label", "chữ hiện (Previous, Next); tên đọc của nút icon (Previous page…)", "theo nút"],
  ["icon, showIcon", "đổi icon (mặc định mũi tên); showIcon={false}: chỉ chữ (Figma card-minimal)", "mũi tên, true"],
] as const
const PART_PROPS = [
  ["PaginationContent variant", "default: ul các ô số, khe 2 · group: ô liền trong khung viền bo 8, cao 36 (Figma card-button-group)", "default"],
  ["PaginationItem", "li một ô", "không có"],
  ["PaginationEllipsis", "dấu … aria-hidden, đọc là More pages", "không có"],
  ["PaginationFirst, PaginationLast", "Icon button về trang đầu, tới trang cuối (Figma showFirstLast)", "không có"],
  ["PaginationDetails", "chữ vị trí Page 1 of 10 (kind page) hoặc phạm vi 1–50 of 100 (kind range); aria-live polite", "không có"],
] as const

const CODE = `import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"

<Pagination className="justify-between">
  <PaginationPrevious href="?page=1" />
  <PaginationContent>
    <PaginationItem>
      <PaginationLink href="?page=1">1</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="?page=2" isActive>
        2
      </PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="?page=3">3</PaginationLink>
    </PaginationItem>
  </PaginationContent>
  <PaginationNext href="?page=3" />
</Pagination>`

const COMPOSITION = `Pagination (size, itemStyle, shape)
├── PaginationFirst · PaginationPrevious (variant)
├── PaginationContent
│   ├── PaginationItem
│   │   └── PaginationLink (isActive)
│   └── PaginationItem
│       └── PaginationEllipsis
├── PaginationDetails
└── PaginationNext · PaginationLast`

const COMPARE: readonly ComparisonItem[] = [
  ["pagination", "danh sách, bảng dài chia trang; người dùng nhảy tới trang cụ thể."],
  ["button", "danh sách tải thêm dần: một nút Tải thêm (Load more) cuối danh sách."],
  ["tabs", "chuyển giữa các phần khác nhau của nội dung, không phải các trang của cùng danh sách."],
]

export default function PaginationPage() {
  return (
    <ComponentDoc
      slug="pagination"
      status="Stable"
      figmaNodeId="1115-68622"
      description={
        <p>
          Phân trang cho danh sách và bảng dài: ô số trang (3 cỡ, 3 màu trang hiện tại, vuông hoặc tròn), nút trang trước, sau
          dạng liên kết, nút hoặc icon, chữ vị trí. Các type của Figma (thanh cuối trang, chân thẻ, bản gọn) là cách ghép các
          phần này.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>nav có tên &ldquo;Pagination&rdquo;; ô trang đang xem có aria-current=&quot;page&quot;, phân biệt bằng nền và chữ đậm, không chỉ bằng màu.</li>
          <li>Nút chỉ có icon có tên Previous page, Next page, First page, Last page (kèm tooltip); ở trang đầu, cuối nút bị khoá, đang đứng ở nút thì vẫn giữ focus. Nút có href khi khoá vẫn là liên kết.</li>
          <li>Dấu … aria-hidden, trình đọc nghe &ldquo;More pages&rdquo;. Chữ vị trí (PaginationDetails) aria-live polite nên đọc lại khi đổi trang.</li>
          <li>Ô số 28 px trở lên đạt vùng bấm tối thiểu 24 px (WCAG 2.5.8).</li>
        </>
      }
      comparison={<ComparisonList current="pagination" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="page" title="Cuối trang" note="Figma page-default: kẻ trên, Previous và Next là Link gray, ô số xs ở giữa. Dưới 768 px: nút icon và Page 1 of 10.">
            <PageExample />
          </Section>
          <Section level={3} id="style" title="Màu và hình ô hiện tại" note="itemStyle brand, neutral; shape circle.">
            <div className="flex flex-col gap-4xl">
              <PageExample itemStyle="brand" aria-label="Pagination (brand)" />
              <PageExample itemStyle="neutral" shape="circle" aria-label="Pagination (neutral, tròn)" />
            </div>
          </Section>
          <Section level={3} id="card" title="Chân thẻ, bảng" note="Figma card-default: Button secondary sm, ô số xs (32).">
            <CardExample />
          </Section>
          <Section level={3} id="minimal" title="Tối giản" note="Figma card-minimal: chữ vị trí và hai nút.">
            <MinimalExample />
          </Section>
          <Section level={3} id="advanced" title="Nâng cao" note="Figma card-advanced: ô nhập số trang (Input sm), chọn số dòng (Select sm), First, Previous, Next, Last là Icon button sm (size=&quot;sm&quot; ở từng nút), ô số xs.">
            <AdvancedExample />
          </Section>
          <Section level={3} id="group" title="Nhóm nút liền" note="Figma card-button-group: PaginationContent variant=&quot;group&quot;, Previous và Next variant=&quot;group&quot; nằm trong khung; cao 36, kẻ dọc giữa các ô.">
            <div className="flex flex-col gap-4xl">
              <GroupExample />
              <GroupExample align="start" />
            </div>
          </Section>
          <Section level={3} id="compact" title="Bản gọn" note="Pagination compact: numbers có First, Last (showFirstLast); range hiện phạm vi 1–50 of 100. size 2xs.">
            <CompactExample />
          </Section>
        </>
      }
      api={[
        { name: "Pagination", rows: ROOT_PROPS },
        { name: "PaginationLink", rows: LINK_PROPS },
        { name: "PaginationPrevious, PaginationNext", rows: STEP_PROPS },
        { name: "Phần con khác", rows: PART_PROPS },
      ]}
      shadcnDiff={
        <>
          <li>Thêm size, itemStyle, shape ở Pagination theo Pagination item của Figma; shadcn chỉ có size ở PaginationLink.</li>
          <li>PaginationPrevious, PaginationNext có variant link, button, icon và disabled; shadcn là một kiểu link.</li>
          <li>Thêm PaginationFirst, PaginationLast, PaginationDetails (Figma showFirstLast, details, range).</li>
        </>
      }
      shadcnMap={PAGINATION_SHADCN_MAP}
      figmaDiff={
        <>
          <li>Mười type của Pagination (page-*, card-*) và hai type của Pagination compact là cách ghép phần con (demo), không thành prop.</li>
          <li>breakpoint mobile ghép bằng class tablet: (nút icon và PaginationDetails).</li>
          <li>card-advanced ghép Input, Select, Separator có sẵn (demo); card-button-group là PaginationContent variant=&quot;group&quot; (Figma .Pagination button group base).</li>
        </>
      }
    />
  )
}
