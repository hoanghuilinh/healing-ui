"use client"

import * as React from "react"
import ArrowUpRightIcon from "@healing-icons/react/outline/arrow-up-right"
import FlipHorizontalIcon from "@healing-icons/react/outline/flip-horizontal"

import { CodeBlock } from "@/components/DocSection"
import type { Block } from "@/lib/blocks"
import { cn } from "@/registry/healing/lib/utils"
import { Link } from "@/registry/healing/ui/link"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/healing/ui/tabs"
import { Toggle } from "@/registry/healing/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/registry/healing/ui/toggle-group"

// Khung xem một block như shadcn Blocks: tab Xem trước (iframe /view/<tên>, đổi bề ngang Desktop, Tablet, Mobile, đổi chiều chữ)
// và Mã (từng file của block); lệnh cài ở dưới (PackageCommand do trang truyền vào).

const VIEWPORTS = {
  desktop: { label: "Desktop", width: "100%" },
  tablet: { label: "Tablet", width: "768px" },
  mobile: { label: "Mobile", width: "393px" },
} as const
type Viewport = keyof typeof VIEWPORTS

export type BlockFile = { path: string; code: string }

const FRAME_MIN = 320
const FRAME_MAX = 900

/** Khung cao theo block: thấp nhất 320 (đủ chỗ mở một menu), cao nhất 900 rồi cuộn bên trong. */
function fitFrame(frame: HTMLIFrameElement) {
  const block = frame.contentDocument?.getElementById("block")
  if (!block) return
  const before = frame.getBoundingClientRect()
  // Luôn đo lúc khung cao 900: block cao bằng màn hình (min-h-dvh) báo đúng 900 thay vì co dần theo khung.
  frame.style.height = `${FRAME_MAX}px`
  const height = Math.min(FRAME_MAX, Math.max(FRAME_MIN, Math.ceil(block.getBoundingClientRect().height)))
  frame.style.height = `${height}px`
  // Khung nằm phía trên màn hình đổi cao thì trang phải đứng yên; Safari chưa tự giữ chỗ (overflow-anchor).
  if (before.bottom < 0 && !CSS.supports("overflow-anchor", "auto")) window.scrollBy(0, height - before.height)
}

/** Theo dõi nội dung trong iframe: tải xong, đổi bề ngang, đổi chiều chữ, block tự đổi cao thì khung đổi theo. */
function useFittedFrame(rtl: boolean) {
  const ref = React.useRef<HTMLIFrameElement>(null)
  const observer = React.useRef<ResizeObserver>(null)
  const watch = React.useCallback(() => {
    const frame = ref.current
    const block = frame?.contentDocument?.getElementById("block")
    observer.current?.disconnect()
    if (!frame || !block) return
    observer.current = new ResizeObserver(() => fitFrame(frame))
    observer.current.observe(block)
  }, [])
  React.useEffect(() => {
    // Iframe có thể tải xong trước khi React gắn onLoad.
    watch()
    return () => observer.current?.disconnect()
  }, [watch])
  // Đổi thẳng trong khung, không tải lại: block giữ nguyên chỗ đang xem, nút Quay lại của trình duyệt không thêm bước.
  const turn = React.useCallback(() => {
    const page = ref.current?.contentDocument?.documentElement
    if (rtl) page?.setAttribute("dir", "rtl")
    else page?.removeAttribute("dir")
  }, [rtl])
  React.useEffect(turn, [turn])
  return {
    ref,
    onLoad: () => {
      turn()
      watch()
    },
  }
}

type BlockViewerProps = {
  block: Block
  files: readonly BlockFile[]
  /** Chiều cao block ở cỡ Desktop, đo sẵn (pnpm blocks:heights): khung đúng cỡ ngay từ đầu. Không có: 900. */
  height?: number
  install: React.ReactNode
}

export function BlockViewer({ block, files, height = FRAME_MAX, install }: BlockViewerProps) {
  const [viewport, setViewport] = React.useState<Viewport>("desktop")
  const [file, setFile] = React.useState(files[0]?.path ?? "")
  const current = files.find((f) => f.path === file) ?? files[0]
  const headingId = `${block.name}-title`
  const [rtl, setRtl] = React.useState(false)
  const frame = useFittedFrame(rtl)
  return (
    <section aria-labelledby={headingId} data-slot="block-viewer" data-block={block.name} className="flex scroll-mt-20 flex-col gap-xl" id={block.name}>
      <Tabs defaultValue="preview" className="gap-xl">
        <div className="flex flex-wrap items-center gap-x-2xl gap-y-md">
          <div className="mr-auto flex min-w-0 basis-full flex-col gap-xs desktop:flex-1 desktop:basis-0">
            <h2 id={headingId} className="text-lg font-semibold">
              <a href={`#${block.name}`} className="hover:underline">
                {block.title}
              </a>
            </h2>
            <p className="text-sm text-tertiary">{block.description}</p>
          </div>
          <TabsList type="track-compact" size="sm" aria-label={`${block.title}: xem`} className="w-auto">
            <TabsTrigger value="preview">Xem trước</TabsTrigger>
            <TabsTrigger value="code">Mã</TabsTrigger>
          </TabsList>
          <ToggleGroup
            value={[viewport]}
            onValueChange={(v) => v[0] && setViewport(v[0] as Viewport)}
            aria-label="Bề ngang khung xem"
            className="hidden tablet:flex"
          >
            {(Object.keys(VIEWPORTS) as Viewport[]).map((v) => (
              <ToggleGroupItem key={v} value={v}>
                {VIEWPORTS[v].label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <Toggle size="xs" iconLeading={<FlipHorizontalIcon />} pressed={rtl} onPressedChange={setRtl}>
            Phải sang trái
          </Toggle>
          <Link href={`/view/${block.name}${rtl ? "?dir=rtl" : ""}`} target="_blank" size="sm" iconTrailing={<ArrowUpRightIcon aria-hidden />} newTabLabel="(mở tab mới)">
            Mở riêng
          </Link>
        </div>
        <TabsContent value="preview">
          <div className="flex justify-center overflow-hidden rounded-xl border border-secondary bg-secondary">
            <iframe
              {...frame}
              src={`/view/${block.name}`}
              title={`${block.title}: xem trước`}
              loading="lazy"
              style={{ width: VIEWPORTS[viewport].width, "--block-height": `${Math.max(FRAME_MIN, height)}px` } as React.CSSProperties}
              className={cn("h-[900px] max-w-full bg-primary desktop:h-(--block-height)", viewport !== "desktop" && "border-x border-secondary")}
            />
          </div>
        </TabsContent>
        <TabsContent value="code">
          <div className="flex flex-col gap-md">
            {files.length > 1 ? (
              <ToggleGroup value={[current.path]} onValueChange={(v) => v[0] && setFile(v[0])} aria-label="File">
                {files.map((f) => (
                  <ToggleGroupItem key={f.path} value={f.path} className="font-mono">
                    {f.path}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            ) : null}
            {current ? <CodeBlock code={current.code} /> : null}
          </div>
        </TabsContent>
      </Tabs>
      {install}
    </section>
  )
}
