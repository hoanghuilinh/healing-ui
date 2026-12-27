import { FileTreeDemo } from "@/components/ai-elements/file-tree"
import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { demoSource } from "@/lib/demo-source"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/components/file-tree")

const COMPOSITION = `TreeView
└── TreeViewItem (thư mục, icon FolderIcon)
    └── TreeViewItem (tệp, icon FileIcon, trailing Badge)`

const COMPARE: readonly ComparisonItem[] = [
  ["tree-view", "component gốc, cho mọi loại dữ liệu phân cấp."],
  ["task", "danh sách ngắn các tệp trong một việc."],
]

const ROWS = [
  ["TreeView", "expanded, selected (có hoặc không điều khiển)", ""],
  ["TreeViewItem", "value là đường dẫn đầy đủ để không trùng", ""],
] as const

export default function Page() {
  return (
    <ComponentDoc
      slug="file-tree"
      status="Stable"
      parts={["tree-view", "badge"]}
      description={
        <p>
          Cây tệp trợ lý đã tạo hoặc sửa. Chọn tệp để xem nội dung, nhãn cuối
          hàng cho biết thay đổi.
        </p>
      }
      usage={demoSource("file-tree")}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>
            Bàn phím như APG Tree view: mũi tên lên xuống đi giữa các mục, phải
            mở, trái thu, gõ chữ để tìm.
          </li>
          <li>
            Thay đổi ghi bằng chữ &quot;New&quot;, &quot;Edited&quot; trên
            Badge, không chỉ bằng màu.
          </li>
        </>
      }
      comparison={<ComparisonList current="file-tree" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="demo" title="Demo">
            <div className="w-full max-w-(--width-xl)">
              <FileTreeDemo />
            </div>
          </Section>
        </>
      }
      api={[
        { name: "Thành phần", heads: ["Phần", "Vai trò, giá trị"], rows: ROWS },
      ]}
      shadcnDiff={
        <li>
          shadcn ghép từ Collapsible nên không có bàn phím kiểu cây; Healing
          dùng Tree view đủ theo APG.
        </li>
      }
    />
  )
}
