import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { CodeBlock, Section } from "@/components/DocSection"
import { HandbookPanels } from "@/components/ResizableDemos"
import { docMetadata } from "@/lib/page-metadata"
import { RESIZABLE_SHADCN_MAP } from "@/lib/shadcn-map"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/registry/healing/ui/resizable"

export const metadata = docMetadata("/docs/components/resizable")

const GROUP_PROPS = [
  ["direction", "horizontal (vùng nằm ngang, tay nắm dọc) · vertical", "horizontal"],
  ["autoSaveId", "tên riêng của nhóm: nhớ cỡ và trạng thái đóng mở của các vùng trong localStorage của trình duyệt", "không nhớ"],
  ["defaultLayout", "bố cục đã lưu ở nơi khác (cookie, tài khoản người dùng): { [id của vùng]: { size, collapsed } }", ""],
  ["onLayoutCommitted", "(layout) => void: gọi một lần khi đổi xong (thả tay nắm, sau mỗi lần nhấn phím, đóng mở một vùng), để lưu rồi đưa lại vào defaultLayout", ""],
  ["onLayout", "(sizes: number[]) => void: gọi liên tục trong lúc đổi, phần trăm theo thứ tự vùng", ""],
  ["className", "đặt chiều cao của nhóm (h-60, h-full trong khung có chiều cao); trang hay được in thì thêm print:h-auto để phần đang khuất trong từng vùng cũng ra giấy", ""],
] as const

const PANEL_PROPS = [
  ["id", "khoá của vùng trong bố cục được nhớ, cũng là id của thẻ nên không trùng trong cả trang. Vùng có lúc không có mặt trên trang thì phải đặt; không đặt thì nhớ theo số thứ tự", "tự sinh"],
  ["defaultSize", "cỡ ban đầu: 30 hoặc \"30%\" là phần trăm; \"240px\" là giữ nguyên khi khung đổi cỡ. Không đặt thì nhận chỗ còn lại", ""],
  ["minSize, maxSize", "cỡ nhỏ nhất, lớn nhất, viết như defaultSize", "10, 100"],
  ["collapsible", "tay nắm thu gọn, mở lại được vùng này: Enter, kéo quá nửa cỡ nhỏ nhất, hoặc menu", "false"],
  ["collapsedSize", "cỡ khi thu gọn. 0 thì vùng ẩn hẳn; \"48px\" để chừa một dải icon", "0"],
  ["collapsed, defaultCollapsed", "đang thu gọn. Dùng collapsed khi một nút trên trang cũng đóng mở vùng này", "false"],
  ["onCollapsedChange", "(collapsed: boolean) => void: tay nắm vừa đóng mở vùng. Nhóm có autoSaveId thì gọi cả lúc mở trang, với trạng thái đã nhớ. Có collapsed mà không có hàm này thì tay nắm không đóng mở được vùng", ""],
] as const

const HANDLE_PROPS = [
  ["withHandle", "núm 3 chấm ở giữa (Figma showGrip)", "true"],
  ["step", "bước của phím mũi tên và của mục dời trong menu: phần trăm hoặc \"16px\"", "5"],
  ["labels", "chữ của menu cho riêng tay nắm này: left, right, up, down, collapse, expand, reset", "theo LabelsProvider, rồi tiếng Anh"],
  ["aria-label", "tên tay nắm, ví dụ \"Đổi rộng danh sách\" (bắt buộc)", ""],
] as const

const LIB = [
  ["parseLayout(text)", "đọc bố cục đã lưu thành chữ, dùng được trong Server Component. Thiếu hoặc hỏng thì trả về undefined, các vùng dùng cỡ đặt sẵn", ""],
] as const

const CODE = `import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"

<ResizablePanelGroup direction="horizontal">
  <ResizablePanel defaultSize={35} minSize={20}>
    Danh sách
  </ResizablePanel>
  <ResizableHandle aria-label="Đổi rộng danh sách" />
  <ResizablePanel>Chi tiết</ResizablePanel>
</ResizablePanelGroup>`

const SIDEBAR = `"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"

export function Handbook() {
  const [collapsed, setCollapsed] = React.useState(false)

  return (
    <>
      <Button onClick={() => setCollapsed(!collapsed)}>Mục lục</Button>
      <ResizablePanelGroup autoSaveId="handbook">
        <ResizablePanel
          id="contents"
          defaultSize="240px"
          minSize="180px"
          maxSize="320px"
          collapsible
          collapsed={collapsed}
          onCollapsedChange={setCollapsed}
        >
          …
        </ResizablePanel>
        <ResizableHandle aria-label="Đổi rộng mục lục" />
        <ResizablePanel id="page">…</ResizablePanel>
      </ResizablePanelGroup>
    </>
  )
}`

const SAVED = `// page.tsx
import { cookies } from "next/headers"
import { parseLayout } from "@/lib/resizable-layout"
import { Handbook } from "./handbook"

export default async function Page() {
  const saved = (await cookies()).get("handbook")?.value
  return <Handbook layout={parseLayout(saved)} />
}

// handbook.tsx
"use client"

import type { ResizableLayout } from "@/lib/resizable-layout"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"

export function Handbook({ layout }: { layout?: ResizableLayout }) {
  return (
    <ResizablePanelGroup
      defaultLayout={layout}
      onLayoutCommitted={(next) => {
        const value = encodeURIComponent(JSON.stringify(next))
        document.cookie = \`handbook=\${value}; path=/; max-age=31536000\`
      }}
    >
      <ResizablePanel id="contents" defaultSize="240px">
        …
      </ResizablePanel>
      <ResizableHandle aria-label="Đổi rộng mục lục" />
      <ResizablePanel id="page">…</ResizablePanel>
    </ResizablePanelGroup>
  )
}`

const COMPOSITION = `ResizablePanelGroup (flex)
├── ResizablePanel (id; cỡ theo phần trăm hoặc px)
├── ResizableHandle (role="separator", aria-controls → vùng trước)
│   └── menu khi bấm: dời, thu gọn, về cỡ ban đầu
└── ResizablePanel …

Panel và Handle xen kẽ nhau, là con trực tiếp của nhóm trên trang.
Nằm trong component bạn tự viết cũng được, miễn không có thẻ bọc ngoài.`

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
          Các vùng cạnh nhau mà người dùng tự đổi kích thước: danh sách và chi tiết, code và xem trước. Kéo tay nắm, dùng
          phím, hoặc bấm vào tay nắm để chọn trong menu; bố cục đã chỉnh có thể nhớ cho lần sau.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Tay nắm role=&quot;separator&quot;, tabindex 0, aria-orientation, aria-valuenow (phần trăm vùng trước), aria-valuemin, aria-valuemax, aria-controls trỏ vùng trước.</li>
          <li>Phím: ← → (↑ ↓ khi xếp dọc) đổi theo bước 5%; Home, End về nhỏ nhất, lớn nhất; Enter thu gọn rồi mở lại vùng collapsible, không có vùng nào như thế thì về nhỏ nhất rồi trở lại; Space mở menu. Trang viết từ phải sang trái (RTL): mũi tên vẫn theo phía nhìn thấy.</li>
          <li>Không cần kéo (WCAG 2.5.7): bấm hoặc chạm vào tay nắm để mở menu, dời từng bước, thu gọn, về cỡ ban đầu; menu ở nguyên chỗ để bấm nhiều lần liền và đọc lại cỡ mới. Bấm đúp vào tay nắm cũng về cỡ ban đầu.</li>
          <li>Vùng đang giữ focus mà bị ẩn (nút &quot;Ẩn&quot; nằm ngay trong vùng) thì focus sang tay nắm cạnh nó.</li>
          <li>Vùng bấm 24 px; núm 3 chấm giúp nhận ra tay nắm vì đường mảnh chưa đạt 3:1.</li>
          <li>Vùng nhỏ hơn nội dung và bên trong chỉ có chữ thì tự nhận focus để cuộn bằng phím.</li>
          <li>Khung hẹp hơn tổng các cỡ nhỏ nhất (điện thoại, phóng to 400%) thì các vùng cùng nhỏ lại, không vùng nào bị đẩy ra ngoài. Hai cột trên điện thoại thường quá chật: đổi direction thành vertical, hoặc đưa thanh bên vào Drawer.</li>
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

          <Section level={3} id="sidebar" title="Thanh bên theo px, có nút ẩn hiện" note="defaultSize 240px, minSize 180px, maxSize 320px: cửa sổ rộng ra thì chỉ phần nội dung rộng thêm. collapsed và onCollapsedChange để nút trên trang và tay nắm cùng đóng mở một vùng.">
            <HandbookPanels />
            <CodeBlock code={SIDEBAR} />
          </Section>

          <Section level={3} id="saved" title="Nhớ bố cục, nhóm lồng nhau" note="autoSaveId: đổi cỡ thử rồi tải lại trang, các vùng vẫn như vừa để. Mỗi nhóm một tên riêng; phần tệp và Terminal thu gọn được. Muốn đúng cỡ ngay từ lần hiện đầu tiên thì lưu vào cookie như đoạn dưới, vì máy chủ không đọc được localStorage.">
            <ResizablePanelGroup autoSaveId="docs-editor" className="h-80 rounded-xl border border-secondary">
              <ResizablePanel id="files" defaultSize={25} minSize={15} collapsible>
                <div className={PANE}>Tệp</div>
              </ResizablePanel>
              <ResizableHandle aria-label="Đổi rộng phần tệp" />
              <ResizablePanel id="work" minSize={30}>
                <ResizablePanelGroup autoSaveId="docs-editor-work" direction="vertical">
                  <ResizablePanel id="code" defaultSize={65} minSize={20}>
                    <div className={PANE}>Code</div>
                  </ResizablePanel>
                  <ResizableHandle aria-label="Đổi cao phần code" />
                  <ResizablePanel id="terminal" minSize={20} collapsible>
                    <div className={PANE}>Terminal</div>
                  </ResizablePanel>
                </ResizablePanelGroup>
              </ResizablePanel>
            </ResizablePanelGroup>
            <CodeBlock code={SAVED} />
          </Section>
        </>
      }
      api={[
        { name: "ResizablePanelGroup", rows: GROUP_PROPS },
        { name: "ResizablePanel", rows: PANEL_PROPS },
        { name: "ResizableHandle", rows: HANDLE_PROPS },
        { name: "lib/resizable-layout", rows: LIB },
      ]}
      shadcnMap={RESIZABLE_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>shadcn dựa vào react-resizable-panels; Healing tự dựng theo W3C APG Window splitter để không thêm thư viện. Tên phần con và defaultSize, minSize, maxSize, collapsible, withHandle giữ như shadcn.</li>
          <li>Số là phần trăm: defaultSize={"{30}"} là 30%. Bản shadcn hiện tại hiểu số là px; ở đây muốn px thì viết &quot;240px&quot;.</li>
          <li>direction thay cho orientation: trong Figma, orientation là hướng của đường chia, ngược với hướng xếp các vùng.</li>
          <li>Đóng mở một vùng bằng prop collapsed thay cho lệnh gọi qua panelRef. Bố cục nhớ được sẵn bằng autoSaveId; defaultLayout và onLayoutCommitted giữ cả đơn vị lẫn trạng thái đóng mở, không chỉ phần trăm.</li>
          <li>Thêm menu của tay nắm cho người không kéo được, và cỡ đúng ngay trong HTML của máy chủ.</li>
        </>
      }
      figmaDiff={
        <>
          <li>Figma chỉ có tay nắm (Resizable handle) và một mẫu đặt nó giữa hai vùng, kèm menu; nhóm và vùng là phần của code.</li>
          <li>Figma orientation là hướng của đường; code direction là hướng xếp vùng (ngược nhau, theo shadcn).</li>
        </>
      }
    />
  )
}
