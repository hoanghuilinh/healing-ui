import FileIcon from "@healing-icons/react/fill/file"
import FolderIcon from "@healing-icons/react/fill/folder"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { CodeBlock, Section } from "@/components/DocSection"
import { HandbookTree } from "@/components/TreeViewDemos"
import { docMetadata } from "@/lib/page-metadata"
import { TREE_VIEW_SHADCN_MAP } from "@/lib/shadcn-map"
import { CountBadge } from "@/registry/healing/ui/count-badge"
import { TreeView, TreeViewItem } from "@/registry/healing/ui/tree-view"

export const metadata = docMetadata("/docs/components/tree-view")

const TREE_PROPS = [
  ["size", "sm · md: mục cao 32, 36 px", "sm"],
  ["selectionMode", "single · multiple (ô chọn, aria-multiselectable) · none", "single"],
  ["cascade", "khi multiple, ô của nhánh theo các mục bên trong. false: mỗi mục một ô riêng. Mục nằm trong component bạn tự viết thì truyền dữ liệu cây vào đây: { value, disabled, children }[]", "true"],
  ["expanded, defaultExpanded, onExpandedChange", "giá trị các nhánh đang mở", "[]"],
  ["selected, defaultSelected, onSelectedChange", "giá trị các mục đã chọn; khi multiple có cả tên nhánh đã chọn hết", "[]"],
  ["onMove", "có thì chuyển chỗ được các mục; nhận { value, target, position }, position là before · after · inside", "không có"],
  ["canMove", "trả về false để cấm một chỗ đặt, ví dụ không cho đặt gì vào trong một tệp", "mọi chỗ"],
  ["guides", "đường nối các cấp", "true"],
  ["labels", "chữ có sẵn cho riêng cây này: tên tay kéo, menu chuyển chỗ, câu báo cho trình đọc màn hình", "theo LabelsProvider, rồi tiếng Anh"],
  ["aria-label", "tên của cây (bắt buộc nếu không có aria-labelledby)", ""],
] as const

const ITEM_PROPS = [
  ["value", "khoá duy nhất trong cây (bắt buộc)", ""],
  ["label", "nhãn; dùng cho gõ chữ để tìm (bắt buộc)", ""],
  ["icon", "icon trước nhãn, 18 px", ""],
  ["trailing", "phần cuối hàng: số đếm, badge, nút phụ (bấm nút không chọn mục)", ""],
  ["disabled", "không chọn, không chuyển chỗ được và không nhận thêm mục nào vào trong; vẫn nhận focus", "false"],
  ["movable", "false: giữ mục này ở yên khi cây có onMove", "true"],
  ["children", "các TreeViewItem con: có thì mục là nhánh", ""],
] as const

const LIB = [
  ["moveTreeItem(items, move)", "trả về cây mới sau một lần chuyển chỗ; items là mảng { value, children }, kèm bao nhiêu trường khác cũng được. Chuyển vào chính nó hoặc mục con của nó thì trả về nguyên cây cũ", ""],
  ["treeTicks(items, selected)", "ô nào đang chọn (on), ô nào chọn một phần (mixed): để đếm hoặc hiện nơi khác", ""],
  ["tickTreeItem(items, selected, value)", "danh sách selected sau khi bấm ô chọn của một mục", ""],
] as const

const CODE = `import { TreeView, TreeViewItem } from "@/components/ui/tree-view"

<TreeView aria-label="Tệp dự án" defaultExpanded={["src"]}>
  <TreeViewItem value="src" label="src">
    <TreeViewItem value="app" label="app.tsx" />
    <TreeViewItem value="utils" label="utils.ts" />
  </TreeViewItem>
  <TreeViewItem value="readme" label="README.md" />
</TreeView>`

const REORDER = `"use client"

import * as React from "react"
import { moveTreeItem } from "@/lib/tree"
import { TreeView, TreeViewItem } from "@/components/ui/tree-view"

type Doc = { value: string; label: string; children?: readonly Doc[] }

const item = (doc: Doc) => (
  <TreeViewItem key={doc.value} value={doc.value} label={doc.label}>
    {doc.children?.map(item)}
  </TreeViewItem>
)

export function HandbookTree() {
  const [docs, setDocs] = React.useState<readonly Doc[]>([
    {
      value: "start",
      label: "Bắt đầu",
      children: [{ value: "install", label: "Cài đặt" }],
    },
    { value: "faq", label: "Câu hỏi thường gặp" },
  ])

  return (
    <TreeView
      aria-label="Sổ tay"
      defaultExpanded={["start"]}
      onMove={(move) => setDocs((now) => moveTreeItem(now, move))}
    >
      {docs.map(item)}
    </TreeView>
  )
}`

const COMPOSITION = `TreeView (ul role="tree")
├── TreeViewItem (li role="treeitem"; aria-level, aria-expanded, aria-selected hoặc aria-checked)
│   ├── hàng: đường nối · chevron · ô chọn (multiple) · icon · label · tay kéo (onMove) · trailing
│   └── ul role="group" (chỉ khi mở)
│       └── TreeViewItem …
└── khi có onMove: menu dùng chung của các tay kéo · câu báo (role="status")`

const COMPARE: readonly ComparisonItem[] = [
  ["tree-view", "cấu trúc phân cấp mở, thu được: thư mục, danh mục nhiều cấp."],
  ["accordion", "vài khối nội dung mở, thu; không phải danh sách phân cấp để chọn."],
  ["list", "danh sách phẳng."],
]

const folder = <FolderIcon />
const file = <FileIcon />

function ProjectTree(props: React.ComponentProps<typeof TreeView>) {
  return (
    <TreeView {...props}>
      <TreeViewItem value="src" label="src" icon={folder}>
        <TreeViewItem value="components" label="components" icon={folder}>
          <TreeViewItem value="button" label="button.tsx" icon={file} />
          <TreeViewItem value="dialog" label="dialog.tsx" icon={file} />
        </TreeViewItem>
        <TreeViewItem value="lib" label="lib" icon={folder}>
          <TreeViewItem value="utils" label="utils.ts" icon={file} />
        </TreeViewItem>
        <TreeViewItem value="page" label="page.tsx" icon={file} />
      </TreeViewItem>
      <TreeViewItem value="public" label="public" icon={folder}>
        <TreeViewItem value="logo" label="logo.svg" icon={file} />
      </TreeViewItem>
      <TreeViewItem value="readme" label="README.md" icon={file} />
      <TreeViewItem value="lock" label="pnpm-lock.yaml" icon={file} disabled />
    </TreeView>
  )
}

export default function TreeViewPage() {
  return (
    <ComponentDoc
      slug="tree-view"
      status="Stable"
      figmaNodeId="12451-566966"
      description={
        <p>
          Cây phân cấp mở, thu được: thư mục, danh mục nhiều cấp. Chọn một hoặc nhiều mục, chuyển chỗ các mục bằng cách
          kéo, bằng phím hoặc bằng menu; điều khiển hoàn toàn bằng bàn phím theo mẫu Tree view của W3C APG.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>role=&quot;tree&quot;, &quot;treeitem&quot;, &quot;group&quot;; aria-level, aria-expanded (nhánh), aria-selected; multiple có aria-multiselectable và aria-checked (nhánh chọn một phần là mixed).</li>
          <li>Tab vào cây một lần (mục đã chọn hoặc mục đầu); ↑ ↓ di chuyển, → mở hoặc vào con, ← đóng hoặc về cha, Home, End, gõ chữ để tìm.</li>
          <li>Enter, Space chọn mục (multiple: bật tắt ô chọn). Chuột: bấm hàng của nhánh vừa chọn vừa mở, thu; bấm chevron chỉ mở, thu. Khi multiple, bấm hàng của nhánh chỉ mở, thu, bấm ô chọn mới chọn.</li>
          <li>Chuyển chỗ không cần kéo (WCAG 2.5.7): giữ Alt (⌥ trên Mac) rồi bấm ↑ ↓ để lên, xuống, → để vào mục phía trên, ← để ra ngoài; hoặc bấm tay kéo để mở menu có đúng bốn việc đó. Đang ở một mục, Tab là tới tay kéo của nó.</li>
          <li>Chuyển xong, câu báo đọc vị trí mới (&quot;Nghỉ phép moved to 2 of 3 in Chính sách&quot;) và focus đi theo mục. Escape huỷ lần kéo, không đóng Dialog hay Drawer đang chứa cây.</li>
          <li>Đường nối, chevron, icon là trang trí (aria-hidden). Focus bằng phím: viền trong 2 px focus-ring.</li>
        </>
      }
      comparison={<ComparisonList current="tree-view" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="simple" title="Simple" note="Figma Tree view type simple, size sm: mục cao 32, bo 6, đệm 6 và 8; nhãn Text sm Semibold text-tertiary; đang chọn nền bg-secondary, chữ text-primary; trỏ vào nền bg-primary-hover; mỗi cấp lùi 24, đường nối border-primary bẻ cong vào mục cuối của nhánh.">
            <ProjectTree className="max-w-70" aria-label="Tệp dự án" defaultExpanded={["src", "components"]} defaultSelected={["button"]} />
          </Section>

          <Section level={3} id="size" title="Size md" note="Mục cao 36, đệm dọc 8.">
            <ProjectTree className="max-w-70" aria-label="Tệp dự án (md)" size="md" defaultExpanded={["src"]} />
          </Section>

          <Section level={3} id="multiple" title="Chọn nhiều" note="Figma type advanced: selectionMode multiple hiện ô chọn. Chọn một nhánh là chọn mọi mục bên trong; nhánh mới chọn một phần hiện dấu gạch. Số đếm ở cuối hàng là trailing.">
            <TreeView className="max-w-70" aria-label="Danh mục" selectionMode="multiple" defaultExpanded={["fashion"]} defaultSelected={["shirt"]}>
              <TreeViewItem value="fashion" label="Thời trang" trailing={<CountBadge count={3} color="gray" type="soft" />}>
                <TreeViewItem value="shirt" label="Áo" />
                <TreeViewItem value="pants" label="Quần" />
                <TreeViewItem value="shoes" label="Giày" />
              </TreeViewItem>
              <TreeViewItem value="home" label="Nhà cửa" trailing={<CountBadge count={2} color="gray" type="soft" />}>
                <TreeViewItem value="kitchen" label="Bếp" />
                <TreeViewItem value="bath" label="Phòng tắm" />
              </TreeViewItem>
            </TreeView>
          </Section>

          <Section level={3} id="reorder" title="Chuyển chỗ" note="Truyền onMove. Kéo tay kéo ở cuối hàng: vạch ngang là chỗ sẽ đặt, khung quanh một hàng là đặt vào trong; ở cuối một nhánh, kéo sang trái, phải để đổi cấp. Không kéo thì bấm tay kéo để mở menu, hoặc giữ Alt rồi bấm phím mũi tên. canMove ở đây không cho đặt gì vào trong một trang.">
            <HandbookTree />
            <CodeBlock code={REORDER} />
          </Section>
        </>
      }
      api={[
        { name: "TreeView", rows: TREE_PROPS },
        { name: "TreeViewItem", rows: ITEM_PROPS },
        { name: "lib/tree", rows: LIB },
      ]}
      shadcnMap={TREE_VIEW_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>shadcn và Base UI chưa có Tree view: Healing tự dựng theo W3C APG Tree view (roving tabindex, đủ phím).</li>
        </>
      }
      figmaDiff={
        <>
          <li>Cấp lồng là children (Figma bật showLevel2, 3, 4 bằng tay); không giới hạn 4 cấp.</li>
          <li>Tay kéo (showDragHandle) hiện khi cây có onMove, bỏ ở từng mục bằng movable. Vạch chỗ đặt, khung &quot;vào trong&quot; và thẻ đi theo con trỏ tự hiện khi kéo (Figma: .Tree view drop indicator, .Tree view drag preview).</li>
          <li>Mục không có mục con tự giữ chỗ trống của mũi tên để icon thẳng cột (Figma: bật showChevronSpace ở từng mục).</li>
          <li>Màn hình chạm không có trỏ chuột nên tay kéo luôn hiện.</li>
          <li>Ô chọn bật theo selectionMode multiple cho cả cây (Figma bật từng mục). showCheck thành trailing tuỳ ý.</li>
          <li>Type advanced là selectionMode multiple; đường nối có ở cả hai type, tắt bằng guides.</li>
        </>
      }
    />
  )
}
