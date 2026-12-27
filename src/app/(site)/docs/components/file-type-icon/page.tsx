import {
  FileTypeIconFormatsDemo,
  FileTypeIconGlyphDemo,
  FileTypeIconListDemo,
  FileTypeIconVariantsDemo,
} from "@/components/FileTypeIconDemos"
import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { FILE_TYPE_ICON_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata = docMetadata("/docs/components/file-type-icon")

const PROPS = [
  ["format", "đuôi hoặc tên tệp; nhãn tối đa 4 chữ", ""],
  [
    "glyph",
    "image · folder · video · play · audio · pdf · document · spreadsheet · code",
    "",
  ],
  ["variant", "default · gray · solid", "default"],
  ["size", "sm (32) · md (40)", "md"],
  [
    "color",
    "brand · red · orange · yellow · green · teal · blue · indigo · purple · fuchsia · pink · gray",
    "theo loại tệp",
  ],
  ["aria-label", "tên đọc khi đứng một mình", ""],
] as const

const CODE = `import { FileTypeIcon } from "@/components/ui/file-type-icon"

<FileTypeIcon format="report.pdf" />
<FileTypeIcon glyph="folder" size="sm" variant="solid" />`

const COMPOSITION = `FileTypeIcon
├── trang giấy (SVG)
└── nhãn đuôi tệp, hoặc hình (glyph)`

const COMPARE: readonly ComparisonItem[] = [
  ["file-type-icon", "cho biết loại tệp trong danh sách."],
  ["attachment", "chip tệp đính kèm có tên, dung lượng, nút gỡ."],
  ["badge", "chỉ cần chữ định dạng trong bảng."],
]

export default function FileTypeIconPage() {
  return (
    <ComponentDoc
      slug="file-type-icon"
      status="Stable"
      figmaNodeId="4916:411695"
      description={
        <p>
          Icon loại tệp cho danh sách tệp, khu vực tải lên, tệp đính kèm. Truyền
          đuôi hoặc tên tệp, nhãn và màu tự chọn.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>
            Mặc định là hình trang trí (aria-hidden), dùng cạnh tên tệp có đuôi.
          </li>
          <li>Đứng một mình thì truyền aria-label, ví dụ &quot;PDF&quot;.</li>
        </>
      }
      comparison={<ComparisonList current="file-type-icon" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="formats" title="Theo đuôi tệp">
            <FileTypeIconFormatsDemo />
          </Section>
          <Section
            level={3}
            id="variants"
            title="Kiểu và cỡ"
            note="default, gray, solid; sm 32, md 40."
          >
            <FileTypeIconVariantsDemo />
          </Section>
          <Section level={3} id="glyph" title="Hình thay nhãn">
            <FileTypeIconGlyphDemo />
          </Section>
          <Section level={3} id="list" title="Trong danh sách">
            <FileTypeIconListDemo />
          </Section>
        </>
      }
      api={[{ name: "FileTypeIcon", rows: PROPS }]}
      shadcnMap={FILE_TYPE_ICON_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>shadcn không có File type icon.</li>
        </>
      }
      figmaDiff={
        <>
          <li>
            60 hình của Figma gộp thành format và glyph; đuôi lạ vẫn có nhãn,
            màu xám.
          </li>
          <li>
            Kiểu solid: xanh lá và cam dùng bậc 700 (Figma 600) để chữ trắng đủ
            tương phản 4,5:1.
          </li>
          <li>Kiểu gray: nền phẳng, bỏ dải mờ trong mặt nạ của Figma.</li>
        </>
      }
    />
  )
}
