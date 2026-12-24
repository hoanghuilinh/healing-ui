"use client"

import * as React from "react"

import { useScrollFocus } from "@/registry/healing/lib/scroll-focus"
import { cn } from "@/registry/healing/lib/utils"

// Resizable theo Figma Resizable handle 17018:4717 (docs/mapping/resizable.md).
// Tự dựng theo W3C APG Window splitter (không thêm thư viện): tay nắm role separator,
// aria-valuenow là phần trăm của vùng trước, phím mũi tên, Home, End, Enter; kéo chuột hoặc chạm.
// Panel và Handle phải là con trực tiếp của ResizablePanelGroup (nhóm lấy thứ tự theo DOM).

type Direction = "horizontal" | "vertical"

type PanelInfo = { id: string; defaultSize?: number; minSize: number; maxSize: number; collapsedSize: number }

type GroupCtx = {
  direction: Direction
  sizes: number[]
  panels: PanelInfo[]
  handleIndex: Record<string, number>
  registry: React.RefObject<Map<string, PanelInfo>>
  resize: (handle: number, delta: number) => void
  resizeTo: (handle: number, sizeA: number) => void
  setPanel: (index: number, size: number) => void
  groupRef: React.RefObject<HTMLDivElement | null>
}

const Ctx = React.createContext<GroupCtx | null>(null)

function useGroup() {
  const ctx = React.useContext(Ctx)
  if (!ctx) throw new Error("ResizablePanel and ResizableHandle must be used inside <ResizablePanelGroup>.")
  return ctx
}

type ResizablePanelGroupProps = React.ComponentProps<"div"> & {
  /** horizontal (mặc định): các vùng nằm ngang, tay nắm là đường dọc · vertical: xếp dọc, tay nắm ngang. */
  direction?: Direction
  /** Gọi khi kích thước đổi (phần trăm theo thứ tự vùng). */
  onLayout?: (sizes: number[]) => void
}

// Kích thước ban đầu: vùng có defaultSize giữ nguyên, vùng không đặt chia đều phần còn lại.
function initialSizes(panels: PanelInfo[]) {
  const given = panels.reduce((sum, p) => sum + (p.defaultSize ?? 0), 0)
  const rest = panels.filter((p) => p.defaultSize === undefined).length
  return panels.map((p) => p.defaultSize ?? (rest ? Math.max(100 - given, 0) / rest : 0))
}

/** Nhóm các vùng đổi kích thước được. Con trực tiếp: ResizablePanel xen ResizableHandle. */
function ResizablePanelGroup({ direction = "horizontal", onLayout, className, children, ref, ...props }: ResizablePanelGroupProps) {
  const groupRef = React.useRef<HTMLDivElement>(null)
  React.useImperativeHandle(ref, () => groupRef.current!, [])
  const registry = React.useRef(new Map<string, PanelInfo>())
  const [panels, setPanels] = React.useState<PanelInfo[]>([])
  const [sizes, setSizes] = React.useState<number[]>([])
  const [handleIndex, setHandleIndex] = React.useState<Record<string, number>>({})

  // Thứ tự vùng, tay nắm lấy theo DOM (con có thể là phần tử lười của Server Component, không đọc được kiểu).
  // Vùng tự ghi cấu hình vào registry trong layout effect của chúng (chạy trước effect của nhóm).
  React.useLayoutEffect(() => {
    const kids = Array.from(groupRef.current?.children ?? []) as HTMLElement[]
    const next: PanelInfo[] = []
    const handles: Record<string, number> = {}
    for (const el of kids) {
      if (el.dataset.slot === "resizable-panel") {
        const info = registry.current.get(el.id)
        if (info) next.push(info)
      } else if (el.dataset.slot === "resizable-handle" && el.dataset.handleId) {
        handles[el.dataset.handleId] = next.length - 1
      }
    }
    if (JSON.stringify(next) !== JSON.stringify(panels)) {
      // Đồng bộ với DOM (hệ ngoài React): chỉ đặt khi thứ tự hoặc cấu hình vùng đổi, không lặp.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPanels(next)
      setSizes(initialSizes(next))
    }
    if (JSON.stringify(handles) !== JSON.stringify(handleIndex)) setHandleIndex(handles)
  }, [children, panels, handleIndex])

  const commit = React.useCallback(
    (next: number[]) => {
      setSizes(next)
      onLayout?.(next)
    },
    [onLayout]
  )

  // Đặt vùng i về sizeA (phần trăm), vùng i + 1 nhận phần còn lại của cặp; giữ trong min, max của cả hai.
  // Tổng của cặp không đổi khi kéo nên gọi từ closure cũ (lúc bắt đầu kéo) vẫn đúng.
  const resizeTo = React.useCallback(
    (handle: number, sizeA: number) => {
      const a = panels[handle]
      const b = panels[handle + 1]
      if (!a || !b) return
      const total = sizes[handle] + sizes[handle + 1]
      const lo = Math.max(a.minSize, total - b.maxSize)
      const hi = Math.min(a.maxSize, total - b.minSize)
      const nextA = Math.min(Math.max(sizeA, lo), hi)
      if (nextA === sizes[handle]) return
      const next = [...sizes]
      next[handle] = nextA
      next[handle + 1] = total - nextA
      commit(next)
    },
    [panels, sizes, commit]
  )
  const resize = React.useCallback(
    (handle: number, delta: number) => resizeTo(handle, (sizes[handle] ?? 0) + delta),
    [resizeTo, sizes]
  )

  const setPanel = React.useCallback(
    (index: number, size: number) => {
      const a = panels[index]
      const b = panels[index + 1]
      if (!a || !b) return
      const total = sizes[index] + sizes[index + 1]
      const nextA = Math.min(Math.max(size, a.collapsedSize), total - b.minSize)
      const next = [...sizes]
      next[index] = nextA
      next[index + 1] = total - nextA
      commit(next)
    },
    [panels, sizes, commit]
  )

  const ctx = React.useMemo(
    () => ({ direction, sizes, panels, handleIndex, registry, resize, resizeTo, setPanel, groupRef }),
    [direction, sizes, panels, handleIndex, resize, resizeTo, setPanel]
  )

  return (
    <Ctx.Provider value={ctx}>
      <div
        ref={groupRef}
        data-slot="resizable-panel-group"
        data-direction={direction}
        className={cn("flex h-full w-full overflow-hidden", direction === "vertical" ? "flex-col" : "flex-row", className)}
        {...props}
      >
        {children}
      </div>
    </Ctx.Provider>
  )
}

type ResizablePanelProps = React.ComponentProps<"div"> & {
  /** Kích thước ban đầu (phần trăm). Không đặt thì chia đều phần còn lại. */
  defaultSize?: number
  /** Nhỏ nhất, lớn nhất (phần trăm). Mặc định 10, 100. */
  minSize?: number
  maxSize?: number
  /** Enter trên tay nắm thu vùng về collapsedSize (mặc định 0) rồi khôi phục. */
  collapsible?: boolean
  collapsedSize?: number
}

/** Một vùng trong nhóm; kích thước theo phần trăm của nhóm. */
function ResizablePanel({
  id: idProp,
  defaultSize,
  minSize = 10,
  maxSize = 100,
  collapsible,
  collapsedSize = 0,
  className,
  style,
  ref,
  ...props
}: ResizablePanelProps) {
  const group = useGroup()
  const own = React.useRef<HTMLDivElement>(null)
  React.useImperativeHandle(ref, () => own.current!, [])
  const tabIndex = useScrollFocus(own)
  const autoId = React.useId()
  const id = idProp ?? autoId
  const { registry } = group
  React.useLayoutEffect(() => {
    const map = registry.current
    map.set(id, { id, defaultSize, minSize, maxSize, collapsedSize: collapsible ? collapsedSize : minSize })
    return () => {
      map.delete(id)
    }
  }, [registry, id, defaultSize, minSize, maxSize, collapsible, collapsedSize])
  const index = group.panels.findIndex((p) => p.id === id)
  const size = index >= 0 ? group.sizes[index] : defaultSize
  return (
    <div
      ref={own}
      id={id}
      data-slot="resizable-panel"
      data-size={size === undefined ? undefined : Math.round(size)}
      tabIndex={tabIndex}
      className={cn(
        "min-h-0 min-w-0 overflow-auto outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--color-focus-ring) focus-visible:outline-solid",
        className
      )}
      style={{ flex: size === undefined ? "1 1 0px" : `${size} 1 0px`, ...style }}
      {...props}
    />
  )
}

type ResizableHandleProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Núm 3 chấm ở giữa (Figma showGrip). Mặc định true: đường mảnh chưa đạt 3:1, núm giúp nhận ra tay nắm. */
  withHandle?: boolean
  /** Bước phím mũi tên (phần trăm). Mặc định 5. */
  step?: number
}

/** Tay nắm giữa hai vùng (role separator): kéo, hoặc ← → (↑ ↓), Home, End, Enter. Cần aria-label. */
function ResizableHandle({ withHandle = true, step = 5, className, onKeyDown, onPointerDown, ...props }: ResizableHandleProps) {
  const group = useGroup()
  const handleId = React.useId()
  const index = group.handleIndex[handleId] ?? -1
  const [dragging, setDragging] = React.useState(false)
  const restore = React.useRef<number | null>(null)
  const horizontal = group.direction === "horizontal"
  const panel = group.panels[index]
  const size = group.sizes[index] ?? 0

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    onPointerDown?.(e)
    if (e.defaultPrevented || e.button !== 0) return
    const rect = group.groupRef.current?.getBoundingClientRect()
    if (!rect) return
    e.preventDefault()
    e.currentTarget.focus()
    e.currentTarget.setPointerCapture(e.pointerId)
    setDragging(true)
    const start = horizontal ? e.clientX : e.clientY
    const startSize = size
    const total = horizontal ? rect.width : rect.height
    const el = e.currentTarget
    const move = (ev: PointerEvent) => {
      const pos = horizontal ? ev.clientX : ev.clientY
      group.resizeTo(index, startSize + ((pos - start) / total) * 100)
    }
    const up = () => {
      setDragging(false)
      el.removeEventListener("pointermove", move)
      el.removeEventListener("pointerup", up)
      el.removeEventListener("pointercancel", up)
    }
    el.addEventListener("pointermove", move)
    el.addEventListener("pointerup", up)
    el.addEventListener("pointercancel", up)
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(e)
    if (e.defaultPrevented || !panel) return
    const dec = horizontal ? "ArrowLeft" : "ArrowUp"
    const inc = horizontal ? "ArrowRight" : "ArrowDown"
    let handled = true
    if (e.key === dec) group.resize(index, -step)
    else if (e.key === inc) group.resize(index, step)
    else if (e.key === "Home") group.resize(index, -100)
    else if (e.key === "End") group.resize(index, 100)
    else if (e.key === "Enter") {
      if (restore.current !== null && size <= panel.collapsedSize) {
        group.setPanel(index, restore.current)
        restore.current = null
      } else {
        restore.current = size
        group.setPanel(index, panel.collapsedSize)
      }
    } else handled = false
    if (handled) e.preventDefault()
  }

  return (
    <div
      role="separator"
      tabIndex={0}
      data-slot="resizable-handle"
      data-handle-id={handleId}
      // Trong Drawer: kéo ở đây là đổi cỡ, không phải kéo ngăn.
      data-base-ui-swipe-ignore=""
      data-dragging={dragging || undefined}
      aria-orientation={horizontal ? "vertical" : "horizontal"}
      aria-valuenow={panel ? Math.round(size) : undefined}
      aria-valuemin={Math.round(panel?.collapsedSize ?? 0)}
      aria-valuemax={Math.round(panel?.maxSize ?? 100)}
      aria-controls={panel?.id}
      onPointerDown={handlePointerDown}
      onKeyDown={handleKeyDown}
      className={cn(
        "group/handle relative flex shrink-0 touch-none items-center justify-center outline-none select-none",
        // Vùng bấm 24 px (Figma), đường 1 px ở giữa.
        horizontal ? "w-6 cursor-col-resize self-stretch" : "h-6 cursor-row-resize",
        className
      )}
      {...props}
    >
      <span
        aria-hidden
        className={cn(
          "absolute bg-(--color-border-secondary) transition-colors duration-100 motion-reduce:transition-none",
          // Figma: đường 1 px nằm ở px 12..13 của vùng 24 (không dịch nửa px cho khỏi nhoè); 2 px thì 11..13.
          horizontal ? "inset-y-0 left-1/2 w-px" : "inset-x-0 top-1/2 h-px",
          "group-hover/handle:bg-(--color-border-primary) forced-colors:group-hover/handle:bg-[Highlight]",
          // Focus và đang kéo: đường 2 px border-brand.
          horizontal
            ? "group-focus-visible/handle:w-0.5 group-focus-visible/handle:-translate-x-1/2 group-data-dragging/handle:w-0.5 group-data-dragging/handle:-translate-x-1/2"
            : "group-focus-visible/handle:h-0.5 group-focus-visible/handle:-translate-y-1/2 group-data-dragging/handle:h-0.5 group-data-dragging/handle:-translate-y-1/2",
          "group-focus-visible/handle:bg-(--color-border-brand) group-data-dragging/handle:bg-(--color-border-brand)"
        )}
      />
      {withHandle && (
        <span
          aria-hidden
          className={cn(
            "relative z-10 flex items-center justify-center gap-xxs rounded-full border border-primary bg-primary",
            // Tay nắm rộng 9: lề 1 px để nằm ở px 8..17, cùng tâm với đường (Figma Grip x 8).
            horizontal ? "ml-px flex-col px-xxs py-sm" : "mt-px flex-row px-sm py-xxs",
            "group-focus-visible/handle:border-brand group-focus-visible/handle:shadow-focus-ring group-data-dragging/handle:border-brand"
          )}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="size-[3px] rounded-full bg-fg-quaternary group-data-dragging/handle:bg-fg-brand-primary"
            />
          ))}
        </span>
      )}
    </div>
  )
}

export { ResizableHandle, ResizablePanel, ResizablePanelGroup }
export type { ResizableHandleProps, ResizablePanelGroupProps, ResizablePanelProps }
