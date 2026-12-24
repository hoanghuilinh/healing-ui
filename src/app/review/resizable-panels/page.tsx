"use client"

import * as React from "react"

import { Button } from "@/registry/healing/ui/button"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  type ResizableLayout,
} from "@/registry/healing/ui/resizable"

// Trang chỉ để test Resizable: những tình huống không có trong trang tài liệu.

function Case({
  name,
  controls,
  className,
  children,
}: {
  name: string
  controls?: React.ReactNode
  className?: string
  children: React.ReactNode
}) {
  return (
    <section
      data-case={name}
      aria-label={name}
      className="flex flex-col gap-md"
    >
      <h2 className="text-sm font-medium text-secondary">{name}</h2>
      {controls && (
        <div className="flex flex-wrap items-center gap-md text-xs text-tertiary">
          {controls}
        </div>
      )}
      <div data-frame="" className={className ?? "h-40 w-[848px]"}>
        {children}
      </div>
    </section>
  )
}

const FRAME = "rounded-lg border border-secondary"

/** Hai thanh bên đặt px, vùng giữa nhận chỗ còn lại. Thanh trái đóng mở được cả bằng nút trên trang. */
function Workspace() {
  const [collapsed, setCollapsed] = React.useState(false)
  const [calls, setCalls] = React.useState<boolean[]>([])
  const change = (value: boolean) => {
    setCollapsed(value)
    setCalls((all) => [...all, value])
  }
  return (
    <Case
      name="px"
      controls={
        <>
          <Button
            size="xs"
            hierarchy="secondary"
            onClick={() => setCollapsed(!collapsed)}
          >
            Đóng mở thanh trái
          </Button>
          <output data-calls="">{JSON.stringify(calls)}</output>
        </>
      }
    >
      <ResizablePanelGroup className={FRAME}>
        <ResizablePanel
          id="nav"
          defaultSize="240px"
          minSize="180px"
          maxSize="320px"
          collapsible
          collapsed={collapsed}
          onCollapsedChange={change}
        >
          <Button
            size="xs"
            hierarchy="tertiary"
            onClick={() => setCollapsed(true)}
          >
            Ẩn thanh này
          </Button>
        </ResizablePanel>
        <ResizableHandle aria-label="px 1" />
        <ResizablePanel id="content" minSize={30}>
          Giữa
        </ResizablePanel>
        <ResizableHandle aria-label="px 2" />
        <ResizablePanel
          id="info"
          defaultSize="200px"
          minSize="160px"
          collapsible
          collapsedSize="48px"
        >
          Phải
        </ResizablePanel>
      </ResizablePanelGroup>
    </Case>
  )
}

/** autoSaveId: cỡ, trạng thái đóng mở còn nguyên sau khi tải lại trang. */
function Remember() {
  const [collapsed, setCollapsed] = React.useState(false)
  const [commits, setCommits] = React.useState<ResizableLayout[]>([])
  return (
    <>
      <Case
        name="nhớ"
        controls={
          <>
            <Button
              size="xs"
              hierarchy="secondary"
              onClick={() => setCollapsed(!collapsed)}
            >
              Đóng mở danh sách
            </Button>
            <output data-commits="">{JSON.stringify(commits)}</output>
          </>
        }
      >
        <ResizablePanelGroup
          autoSaveId="review-panels"
          onLayoutCommitted={(layout) => setCommits((all) => [...all, layout])}
          className={FRAME}
        >
          <ResizablePanel
            id="list"
            defaultSize="240px"
            collapsible
            collapsed={collapsed}
            onCollapsedChange={setCollapsed}
          >
            Danh sách
          </ResizablePanel>
          <ResizableHandle aria-label="nhớ 1" />
          <ResizablePanel id="detail">Chi tiết</ResizablePanel>
        </ResizablePanelGroup>
      </Case>
      <Case name="nhớ, không id">
        <ResizablePanelGroup autoSaveId="review-plain" className={FRAME}>
          <ResizablePanel defaultSize={30} collapsible>
            Không id
          </ResizablePanel>
          <ResizableHandle aria-label="nhớ 2" />
          <ResizablePanel>Không id</ResizablePanel>
        </ResizablePanelGroup>
      </Case>
    </>
  )
}

/** Mỗi dự án một bố cục: đổi tên lúc trang đang chạy. */
function Projects() {
  const [project, setProject] = React.useState("a")
  const [commits, setCommits] = React.useState(0)
  return (
    <Case
      name="hai dự án"
      controls={
        <>
          <Button
            size="xs"
            hierarchy="secondary"
            onClick={() => setProject(project === "a" ? "b" : "a")}
          >
            Đổi dự án
          </Button>
          <output data-count="">{commits}</output>
        </>
      }
    >
      <ResizablePanelGroup
        autoSaveId={`review-project-${project}`}
        onLayoutCommitted={() => setCommits((n) => n + 1)}
        className={FRAME}
      >
        <ResizablePanel id="outline" defaultSize={50} collapsible>
          Dự án {project}
        </ResizablePanel>
        <ResizableHandle aria-label="dự án 1" />
        <ResizablePanel id="editor">Code</ResizablePanel>
      </ResizablePanelGroup>
    </Case>
  )
}

/** Bố cục lưu ở cookie: trang đưa vào, nhóm báo lại khi đổi xong. */
function Given() {
  const [layouts, setLayouts] = React.useState<ResizableLayout[]>([])
  const [sizes, setSizes] = React.useState<number[][]>([])
  return (
    <Case
      name="cookie"
      controls={
        <>
          <output data-commits="">{JSON.stringify(layouts)}</output>
          <output data-sizes="">{JSON.stringify(sizes.at(-1) ?? null)}</output>
          <output data-count="">{sizes.length}</output>
        </>
      }
    >
      <ResizablePanelGroup
        defaultLayout={{
          // files không thu gọn được: bỏ qua chữ collapsed còn sót từ lần lưu trước.
          files: { size: 40, collapsed: true },
          terminal: { size: 30, collapsed: true },
          gone: { size: 12 },
        }}
        onLayout={(now) => setSizes((all) => [...all, now])}
        onLayoutCommitted={(layout) => setLayouts((all) => [...all, layout])}
        className={FRAME}
      >
        <ResizablePanel id="files" defaultSize={20}>
          Tệp
        </ResizablePanel>
        <ResizableHandle aria-label="cookie 1" />
        <ResizablePanel id="code">Code</ResizablePanel>
        <ResizableHandle aria-label="cookie 2" />
        <ResizablePanel id="terminal" defaultSize={20} collapsible>
          Terminal
        </ResizablePanel>
      </ResizablePanelGroup>
    </Case>
  )
}

function SidePanel({ children }: { children: React.ReactNode }) {
  const [wide, setWide] = React.useState(false)
  return (
    <ResizablePanel defaultSize={wide ? 50 : 25}>
      <Button size="xs" hierarchy="tertiary" onClick={() => setWide(true)}>
        {children}
      </Button>
    </ResizablePanel>
  )
}
/** Một component trả về cả tay nắm lẫn vùng. */
const PreviewPart = () => (
  <>
    <ResizableHandle aria-label="tự viết 2" />
    <ResizablePanel id="preview" defaultSize={20}>
      Xem trước
    </ResizablePanel>
  </>
)

function Wrapped() {
  const [preview, setPreview] = React.useState(true)
  return (
    <Case
      name="tự viết"
      controls={
        <Button
          size="xs"
          hierarchy="secondary"
          onClick={() => setPreview(!preview)}
        >
          Bật tắt xem trước
        </Button>
      }
    >
      <ResizablePanelGroup autoSaveId="review-parts" className={FRAME}>
        <SidePanel>Rộng hơn</SidePanel>
        <ResizableHandle aria-label="tự viết 1" />
        <ResizablePanel>Giữa</ResizablePanel>
        {preview && <PreviewPart />}
      </ResizablePanelGroup>
    </Case>
  )
}

/** Tay nắm bị nơi dùng chặn: kéo và menu tắt, phím vẫn chạy. */
function Blocked() {
  return (
    <Case name="chặn">
      <ResizablePanelGroup className={FRAME}>
        <ResizablePanel defaultSize={50}>Trái</ResizablePanel>
        <ResizableHandle
          aria-label="chặn 1"
          onPointerDown={(e) => e.preventDefault()}
          onClick={(e) => e.preventDefault()}
        />
        <ResizablePanel>Phải</ResizablePanel>
      </ResizablePanelGroup>
    </Case>
  )
}

export default function ResizablePanelsReview() {
  return (
    <main className="flex flex-col gap-4xl p-3xl">
      <h1 className="text-lg font-semibold text-primary">Resizable</h1>
      <Workspace />
      <Remember />
      <Projects />
      <Given />
      <Wrapped />
      <Blocked />

      <Case name="rtl">
        <ResizablePanelGroup dir="rtl" className={FRAME}>
          <ResizablePanel defaultSize={30} collapsible>
            Đầu
          </ResizablePanel>
          <ResizableHandle aria-label="rtl 1" />
          <ResizablePanel>Cuối</ResizablePanel>
        </ResizablePanelGroup>
      </Case>

      <Case name="lồng nhau" className="h-80 w-[848px]">
        <ResizablePanelGroup className={FRAME}>
          <ResizablePanel defaultSize={30}>Tệp</ResizablePanel>
          <ResizableHandle aria-label="lồng ngoài" />
          <ResizablePanel>
            <ResizablePanelGroup direction="vertical">
              <ResizablePanel defaultSize={70}>Code</ResizablePanel>
              <ResizableHandle aria-label="lồng trong" />
              <ResizablePanel collapsible>Terminal</ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>
        </ResizablePanelGroup>
      </Case>

      <Case name="chỉ cao tối thiểu" className="w-[848px]">
        <ResizablePanelGroup
          direction="vertical"
          className={`min-h-60 ${FRAME}`}
        >
          <ResizablePanel defaultSize={25}>Trên</ResizablePanel>
          <ResizableHandle aria-label="cao tối thiểu" />
          <ResizablePanel>Dưới</ResizablePanel>
        </ResizablePanelGroup>
      </Case>

      <Case name="hẹp" className="h-40 w-[272px]">
        <ResizablePanelGroup className={FRAME}>
          <ResizablePanel defaultSize="240px" minSize="180px">
            <Button size="xs">Trái</Button>
          </ResizablePanel>
          <ResizableHandle aria-label="hẹp 1" />
          <ResizablePanel minSize="320px">
            <Button size="xs">Phải</Button>
          </ResizablePanel>
        </ResizablePanelGroup>
      </Case>

      <Case name="khoá">
        <ResizablePanelGroup className={FRAME}>
          <ResizablePanel defaultSize="200px" collapsible collapsed>
            Khoá
          </ResizablePanel>
          <ResizableHandle aria-label="khoá 1" />
          <ResizablePanel>Giữa</ResizablePanel>
          <ResizableHandle aria-label="khoá 2" />
          <ResizablePanel defaultSize={20} defaultCollapsed collapsible>
            Đóng sẵn
          </ResizablePanel>
        </ResizablePanelGroup>
      </Case>

      <Case name="thu nhỏ" className="h-40 w-[848px] origin-top-left scale-50">
        <ResizablePanelGroup className={FRAME}>
          <ResizablePanel defaultSize="200px">Trái</ResizablePanel>
          <ResizableHandle aria-label="thu nhỏ 1" />
          <ResizablePanel>Phải</ResizablePanel>
        </ResizablePanelGroup>
      </Case>

      <Case name="px và phần trăm">
        <ResizablePanelGroup className={FRAME}>
          <ResizablePanel defaultSize="200px">200 px</ResizablePanel>
          <ResizableHandle aria-label="lẫn 1" />
          <ResizablePanel defaultSize={30}>30%</ResizablePanel>
          <ResizableHandle aria-label="lẫn 2" />
          <ResizablePanel>Còn lại</ResizablePanel>
        </ResizablePanelGroup>
      </Case>

      <Case name="hai px">
        <ResizablePanelGroup className={FRAME}>
          <ResizablePanel defaultSize="200px" maxSize="300px" collapsible>
            200 px
          </ResizablePanel>
          <ResizableHandle aria-label="hai px 1" step="16px" />
          <ResizablePanel defaultSize="300px" maxSize="400px" collapsible>
            300 px
          </ResizablePanel>
        </ResizablePanelGroup>
      </Case>
    </main>
  )
}
