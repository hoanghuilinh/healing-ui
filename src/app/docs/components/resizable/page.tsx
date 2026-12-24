import type { Metadata } from "next"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { RESIZABLE_SHADCN_MAP } from "@/lib/shadcn-map"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/registry/healing/ui/resizable"

export const metadata: Metadata = { title: "Resizable" }

const GROUP_PROPS = [
  ["direction", "horizontal (vùng nằm ngang, tay nắm dọc) · vertical", "horizontal"],
  ["onLayout", "(sizes: number[]) => void, phần trăm theo thứ tự vùng", ""],
] as const

const PANEL_PROPS = [
  ["defaultSize", "phần trăm ban đầu; không đặt thì chia đều phần còn lại", ""],
  ["minSize, maxSize", "giới hạn phần trăm", "10, 100"],
  ["collapsible, collapsedSize", "Enter trên tay nắm thu vùng về collapsedSize rồi khôi phục", "false, 0"],
] as const

const HANDLE_PROPS = [
  ["withHandle", "núm 3 chấm ở giữa (Figma showGrip)", "true"],
  ["step", "bước phím mũi tên (phần trăm)", "5"],
  ["aria-label", "tên tay nắm, ví dụ \"Đổi rộng danh sách\" (bắt buộc)", ""],
] as const

const CODE = `import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"

<ResizablePanelGroup direction="horizontal">
  <ResizablePanel defaultSize={35} minSize={20}>Danh sách</ResizablePanel>
  <ResizableHandle aria-label="Đổi rộng danh sách" />
  <ResizablePanel>Chi tiết</ResizablePanel>
</ResizablePanelGroup>`

const COMPOSITION = `ResizablePanelGroup (flex)
├── ResizablePanel (id; flex theo phần trăm)
├── ResizableHandle (role="separator", aria-controls → vùng trước)
└── ResizablePanel …`

const COMPARE: readonly ComparisonItem[] = [
  ["resizable", "người dùng tự chỉnh tỉ lệ hai vùng làm việc (danh sách và chi tiết, code và xem trước)."],
  ["separator", "chỉ ngăn cách nội dung, không kéo được."],
  ["sidebar", "ẩn hiện cả vùng điều hướng bằng nút thu gọn."],
]

const PANE = "flex h-full items-center justify-center p-xl text-sm font-medium text-secondary"

export default function ResizablePage() {
  return (
    <ComponentDoc
      slug="resizable"
      status="Stable"
      figmaNodeId="17018-4717"
      description={
        <p>
          Các vùng cạnh nhau mà người dùng kéo tay nắm để đổi kích thước: danh sách và chi tiết, code và xem trước. Kéo
          chuột, chạm hoặc dùng phím.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Tay nắm role=&quot;separator&quot;, tabindex 0, aria-orientation, aria-valuenow (phần trăm vùng trước), aria-valuemin, aria-valuemax, aria-controls trỏ vùng trước.</li>
          <li>Phím: ← → (↑ ↓ khi xếp dọc) đổi theo bước 5%; Home, End về nhỏ nhất, lớn nhất; Enter thu gọn hoặc khôi phục (WCAG 2.5.7 có cách thay kéo).</li>
          <li>Vùng bấm 24 px; núm 3 chấm giúp nhận ra tay nắm vì đường mảnh chưa đạt 3:1.</li>
          <li>Vùng nhỏ hơn nội dung và bên trong chỉ có chữ thì tự nhận focus để cuộn bằng phím.</li>
        </>
      }
      comparison={<ComparisonList current="resizable" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="horizontal" title="Ngang" note="Figma orientation vertical (đường dọc chia trái phải): đường 1 px border-secondary, hover border-primary; focus và đang kéo 2 px border-brand; núm bo tròn viền border-primary, chấm fg-quaternary (đang kéo fg-brand-primary).">
            <ResizablePanelGroup className="h-60 rounded-xl border border-secondary">
              <ResizablePanel defaultSize={35} minSize={20} collapsible>
                <div className={PANE}>Danh sách</div>
              </ResizablePanel>
              <ResizableHandle aria-label="Đổi rộng danh sách" />
              <ResizablePanel minSize={30}>
                <div className={PANE}>Chi tiết</div>
              </ResizablePanel>
            </ResizablePanelGroup>
          </Section>

          <Section level={3} id="vertical" title="Dọc" note="direction vertical: tay nắm đường ngang chia trên dưới (Figma orientation horizontal).">
            <ResizablePanelGroup direction="vertical" className="h-80 rounded-xl border border-secondary">
              <ResizablePanel defaultSize={60}>
                <div className={PANE}>Trình soạn code</div>
              </ResizablePanel>
              <ResizableHandle aria-label="Đổi cao trình soạn" />
              <ResizablePanel>
                <div className={PANE}>Kết quả</div>
              </ResizablePanel>
            </ResizablePanelGroup>
          </Section>

          <Section level={3} id="three" title="Ba vùng, không núm" note="withHandle false chỉ khi vùng đã có cách nhận biết khác (ở đây là viền của từng vùng).">
            <ResizablePanelGroup className="h-48">
              <ResizablePanel defaultSize={25}>
                <div className={`${PANE} rounded-lg border border-secondary`}>Thư mục</div>
              </ResizablePanel>
              <ResizableHandle withHandle={false} aria-label="Đổi rộng thư mục" />
              <ResizablePanel>
                <div className={`${PANE} rounded-lg border border-secondary`}>Thư</div>
              </ResizablePanel>
              <ResizableHandle withHandle={false} aria-label="Đổi rộng thư" />
              <ResizablePanel defaultSize={30}>
                <div className={`${PANE} rounded-lg border border-secondary`}>Nội dung thư</div>
              </ResizablePanel>
            </ResizablePanelGroup>
          </Section>
        </>
      }
      api={[
        { name: "ResizablePanelGroup", rows: GROUP_PROPS },
        { name: "ResizablePanel", rows: PANEL_PROPS },
        { name: "ResizableHandle", rows: HANDLE_PROPS },
      ]}
      shadcnMap={RESIZABLE_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>shadcn dựa vào react-resizable-panels; Healing tự dựng theo W3C APG Window splitter để không thêm thư viện. Tên phần con và direction, defaultSize, minSize, maxSize, collapsible, withHandle giữ như shadcn.</li>
          <li>Chưa có lưu bố cục (autoSaveId) và đơn vị px: thêm khi cần.</li>
        </>
      }
      figmaDiff={
        <>
          <li>Figma chỉ có tay nắm (Resizable handle); nhóm và vùng là phần con code thêm.</li>
          <li>Figma orientation là hướng của đường; code direction là hướng xếp vùng (ngược nhau, theo shadcn).</li>
        </>
      }
    />
  )
}
