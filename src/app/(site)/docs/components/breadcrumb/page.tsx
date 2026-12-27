import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { BREADCRUMB_SHADCN_MAP } from "@/lib/shadcn-map"

import { BasicExample, DropdownExample, EllipsisExample, ResponsiveExample } from "./examples"

export const metadata = docMetadata("/docs/components/breadcrumb")

const ROOT_PROPS = [
  ["type", "text · text-with-line (kẻ trên dưới, đầu trang) · button (mục có nền khi rê chuột)", "text"],
  ["separator", "dấu phân cách mặc định: chevron · slash", "chevron"],
  ["aria-label", "tên vùng nav", "\"Breadcrumb\""],
] as const
const PART_PROPS = [
  ["BreadcrumbList", "ol các cấp, khe 8 (text) hoặc 4 (button), xuống dòng khi hẹp", "không có"],
  ["BreadcrumbItem", "li một cấp", "không có"],
  ["BreadcrumbLink", "liên kết tới trang cha; href, render (Link của Next); chỉ icon thì cần aria-label", "a"],
  ["BreadcrumbPage", "trang hiện tại, aria-current=\"page\", không phải liên kết", "span"],
  ["BreadcrumbSeparator", "dấu phân cách aria-hidden; kind chevron · slash; children để đặt dấu riêng", "theo Breadcrumb"],
  ["BreadcrumbEllipsis", "nút ba chấm cho các cấp ẩn; gắn vào MenuTrigger; label", "\"Show hidden pages\""],
  ["BreadcrumbDropdown", "nút chọn (workspace, dự án) mở Menu; children Avatar sm rounded và tên, tự thêm chevron-expand-y 12; gắn vào MenuTrigger; render", "button"],
  ["BreadcrumbBack", "bản mobile: liên kết ← trang cha; href, render", "a"],
] as const

const CODE = `import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink href="/settings">Cài đặt</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPage>Thành viên</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`

const COMPOSITION = `Breadcrumb (type, separator)
├── BreadcrumbList
│   ├── BreadcrumbItem
│   │   └── BreadcrumbLink | BreadcrumbEllipsis, BreadcrumbDropdown (trong MenuTrigger)
│   ├── BreadcrumbSeparator
│   └── BreadcrumbItem
│       └── BreadcrumbPage
└── BreadcrumbBack (mobile)`

const COMPARE: readonly ComparisonItem[] = [
  ["breadcrumb", "cho biết đang ở đâu trong cây trang và quay lại cấp cha (từ 3 cấp)."],
  ["tabs", "chuyển giữa các phần ngang hàng của cùng một trang."],
  ["link", "chỉ cần một liên kết quay lại một cấp: BreadcrumbBack hoặc Link."],
]

export default function BreadcrumbPage() {
  return (
    <ComponentDoc
      slug="breadcrumb"
      status="Stable"
      figmaNodeId="18272-392"
      description={
        <p>
          Đường dẫn phân cấp cho biết người dùng đang ở đâu và cho phép quay lại cấp cha. Ba kiểu text, text-with-line, button;
          dấu chevron hoặc gạch chéo; đường dẫn dài thì gom các cấp giữa vào nút ba chấm mở Menu; trên mobile thành một liên kết
          quay lại trang cha.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>nav có tên &ldquo;Breadcrumb&rdquo;, các cấp là danh sách có thứ tự (ol), trang hiện tại có aria-current=&quot;page&quot; và không phải liên kết.</li>
          <li>Dấu phân cách aria-hidden (role presentation) nên trình đọc chỉ đọc tên các trang.</li>
          <li>Mục chỉ có icon (Trang chủ) cần aria-label; nút ba chấm có tên &ldquo;Show hidden pages&rdquo; và mở Menu các cấp ẩn bằng Enter, Space.</li>
          <li>Một trang chỉ nên có một Breadcrumb; có hơn một thì đặt aria-label khác nhau để các vùng nav không trùng tên.</li>
        </>
      }
      comparison={<ComparisonList current="breadcrumb" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="basic" title="Cơ bản" note="Mục gốc chỉ có icon nhà (aria-label). Chữ Text sm Medium text-quaternary; trang hiện tại Semibold text-primary.">
            <BasicExample />
          </Section>
          <Section level={3} id="separator" title="Gạch chéo" note='separator="slash" ở Breadcrumb (hoặc kind ở từng BreadcrumbSeparator).'>
            <BasicExample separator="slash" label="Breadcrumb (gạch chéo)" />
          </Section>
          <Section level={3} id="type" title="Kiểu" note="text-with-line: kẻ trên dưới, đặt ở đầu trang · button: mục cao 28, rê chuột có nền, trang hiện tại nền bg-quaternary.">
            <div className="flex flex-col gap-3xl">
              <BasicExample type="text-with-line" label="Breadcrumb (kẻ trên dưới)" />
              <BasicExample type="button" label="Breadcrumb (nút)" />
            </div>
          </Section>
          <Section level={3} id="ellipsis" title="Đường dẫn dài" note="Hơn 5 cấp: giữ mục đầu và 2 mục cuối, các cấp giữa vào BreadcrumbEllipsis mở Menu.">
            <EllipsisExample />
          </Section>
          <Section level={3} id="dropdown" title="Chọn tại chỗ" note="Figma type=account-dropdowns: cấp workspace, dự án là BreadcrumbDropdown (Avatar sm rounded, tên Semibold, chevron-expand-y 12, khe 6) mở Menu để đổi.">
            <DropdownExample />
          </Section>
          <Section level={3} id="mobile" title="Mobile" note="Dưới 768 px: BreadcrumbBack (← trang cha) thay cho danh sách. Thu hẹp cửa sổ để xem.">
            <ResponsiveExample />
          </Section>
        </>
      }
      api={[
        { name: "Breadcrumb", rows: ROOT_PROPS },
        { name: "Phần con", rows: PART_PROPS },
      ]}
      shadcnDiff={
        <>
          <li>Thêm type (text, text-with-line, button) và separator (chevron, slash) theo Figma.</li>
          <li>BreadcrumbEllipsis là nút có tên, gắn vào MenuTrigger; shadcn là span trang trí đặt trong DropdownMenuTrigger.</li>
          <li>Thêm BreadcrumbDropdown (cấp đổi được bằng Menu); shadcn chỉ có ví dụ DropdownMenu trong BreadcrumbItem.</li>
          <li>Thêm BreadcrumbBack cho mobile (Figma breakpoint=mobile).</li>
        </>
      }
      shadcnMap={BREADCRUMB_SHADCN_MAP}
      figmaDiff={
        <>
          <li>Breadcrumb item (separator, kind) tách thành BreadcrumbItem, BreadcrumbSeparator, BreadcrumbEllipsis như shadcn: dấu phân cách là li riêng, aria-hidden.</li>
          <li>breakpoint mobile là BreadcrumbBack, ghép bằng class tablet: (không phải prop).</li>
          <li>type account-dropdowns không là giá trị type: mỗi cấp chọn là BreadcrumbDropdown trong MenuTrigger (Menu type=account-breadcrumb của Figma), ghép được với mọi type.</li>
        </>
      }
    />
  )
}
