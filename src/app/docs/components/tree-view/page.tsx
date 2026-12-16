import type { Metadata } from "next"
import { FileIcon, FolderIcon } from "@healing-icons/react/fill"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { TREE_VIEW_SHADCN_MAP } from "@/lib/shadcn-map"
import { CountBadge } from "@/registry/healing/ui/count-badge"
import { TreeView, TreeViewItem } from "@/registry/healing/ui/tree-view"

export const metadata: Metadata = { title: "Tree view" }

const TREE_PROPS = [
  ["size", "sm · md: mục cao 32, 36 px", "sm"],
  ["selectionMode", "single · multiple (ô chọn, aria-multiselectable) · none", "single"],
  ["expanded, defaultExpanded, onExpandedChange", "giá trị các nhánh đang mở", "[]"],
  ["selected, defaultSelected, onSelectedChange", "giá trị các mục đã chọn", "[]"],
  ["guides", "đường nối các cấp", "true"],
  ["aria-label", "tên của cây (bắt buộc nếu không có aria-labelledby)", ""],
] as const

const ITEM_PROPS = [
  ["value", "khoá duy nhất trong cây (bắt buộc)", ""],
  ["label", "nhãn; dùng cho gõ chữ để tìm (bắt buộc)", ""],
  ["icon", "icon trước nhãn, 18 px", ""],
  ["trailing", "phần cuối hàng: số đếm, badge", ""],
  ["disabled", "không chọn được, vẫn nhận focus", "false"],
  ["children", "các TreeViewItem con: có thì mục là nhánh", ""],
] as const

const CODE = `import { TreeView, TreeViewItem } from "@/components/ui/tree-view"

<TreeView aria-label="Tệp dự án" defaultExpanded={["src"]}>
  <TreeViewItem value="src" label="src">
    <TreeViewItem value="app" label="app.tsx" />
    <TreeViewItem value="utils" label="utils.ts" />
  </TreeViewItem>
  <TreeViewItem value="readme" label="README.md" />
</TreeView>`

const COMPOSITION = `TreeView (ul role="tree")
└── TreeViewItem (li role="treeitem"; aria-level, aria-expanded, aria-selected)
    ├── hàng: đường nối · chevron · ô chọn (multiple) · icon · label · trailing
    └── ul role="group" (chỉ khi mở)
        └── TreeViewItem …`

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
      status="Aligned"
      figmaNodeId="12451-566966"
      description={
        <p>
          Cây phân cấp mở, thu được: thư mục, danh mục nhiều cấp. Chọn một hoặc nhiều mục; điều khiển hoàn toàn bằng bàn
          phím theo mẫu Tree view của W3C APG.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>role=&quot;tree&quot;, &quot;treeitem&quot;, &quot;group&quot;; aria-level, aria-expanded (nhánh), aria-selected; multiple có aria-multiselectable.</li>
          <li>Tab vào cây một lần (mục đã chọn hoặc mục đầu); ↑ ↓ di chuyển, → mở hoặc vào con, ← đóng hoặc về cha, Home, End, gõ chữ để tìm.</li>
          <li>Enter, Space chọn mục (multiple: bật tắt). Bấm vào nhánh vừa chọn vừa mở, thu.</li>
          <li>Đường nối, chevron, icon là trang trí (aria-hidden). Focus bằng phím: viền trong 2 px focus-ring.</li>
        </>
      }
      comparison={<ComparisonList current="tree-view" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="simple" title="Simple" note="Figma Tree view type simple, size sm: mục cao 32, bo 6, đệm 6 và 8; nhãn Text sm Semibold text-tertiary; chọn nền bg-secondary; rê chuột bg-primary-hover; mỗi cấp lùi 24 với đường nối border-secondary.">
            <ProjectTree className="max-w-70" aria-label="Tệp dự án" defaultExpanded={["src", "components"]} defaultSelected={["button"]} />
          </Section>

          <Section level={3} id="size" title="Size md" note="Mục cao 36, đệm dọc 8.">
            <ProjectTree className="max-w-70" aria-label="Tệp dự án (md)" size="md" defaultExpanded={["src"]} />
          </Section>

          <Section level={3} id="multiple" title="Chọn nhiều" note="Figma showCheckbox: selectionMode multiple hiện ô chọn, aria-multiselectable; Space bật tắt từng mục. trailing cho số đếm (Figma showCheck đổi thành phần cuối tuỳ ý).">
            <TreeView className="max-w-70" aria-label="Danh mục" selectionMode="multiple" defaultExpanded={["fashion"]} defaultSelected={["shirt"]}>
              <TreeViewItem value="fashion" label="Thời trang" trailing={<CountBadge count={3} />}>
                <TreeViewItem value="shirt" label="Áo" />
                <TreeViewItem value="pants" label="Quần" />
                <TreeViewItem value="shoes" label="Giày" />
              </TreeViewItem>
              <TreeViewItem value="home" label="Nhà cửa" trailing={<CountBadge count={2} />}>
                <TreeViewItem value="kitchen" label="Bếp" />
                <TreeViewItem value="bath" label="Phòng tắm" />
              </TreeViewItem>
            </TreeView>
          </Section>
        </>
      }
      api={[
        { name: "TreeView", rows: TREE_PROPS },
        { name: "TreeViewItem", rows: ITEM_PROPS },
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
          <li>Tay kéo (showDragHandle) chưa làm: kéo thả sắp xếp cần thư viện, để sau.</li>
          <li>Ô chọn bật theo selectionMode multiple cho cả cây (Figma bật từng mục). showCheck thành trailing tuỳ ý.</li>
          <li>Type advanced (nhiều mục đã chọn) là selectionMode multiple.</li>
        </>
      }
    />
  )
}
