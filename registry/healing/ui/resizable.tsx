"use client"

import * as React from "react"
import ArrowDownIcon from "@healing-icons/react/outline/arrow-down"
import ArrowLeftIcon from "@healing-icons/react/outline/arrow-left"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"
import ArrowRotateAnticlockwiseIcon from "@healing-icons/react/outline/arrow-rotate-anticlockwise"
import ArrowUpIcon from "@healing-icons/react/outline/arrow-up"
import LayoutBottomIcon from "@healing-icons/react/outline/layout-bottom"
import LayoutTopIcon from "@healing-icons/react/outline/layout-top"
import SidebarLeftHideIcon from "@healing-icons/react/outline/sidebar-left-hide"
import SidebarLeftShowIcon from "@healing-icons/react/outline/sidebar-left-show"
import SidebarRightHideIcon from "@healing-icons/react/outline/sidebar-right-hide"
import SidebarRightShowIcon from "@healing-icons/react/outline/sidebar-right-show"

import { localePercent } from "@/registry/healing/lib/digits"
import { holdPointer } from "@/registry/healing/lib/hold-pointer"
import { useLabels, useLocale } from "@/registry/healing/lib/labels"
import {
  amount,
  atHome,
  cleanLayout,
  declaredPx,
  dragged,
  nudged,
  panelStyle,
  pushed,
  reach,
  recall,
  remember,
  round,
  setTo,
  startOf,
  sumUp,
  toggled,
  toPx,
  type Geometry,
  type PanelNow,
  type PanelSpec,
  type PanelSum,
  type ResizableLayout,
  type ResizableSize,
} from "@/registry/healing/lib/resizable-layout"
import { useScrollFocus } from "@/registry/healing/lib/scroll-focus"
import { focusIsFree } from "@/registry/healing/lib/tab-stops"
import { cn } from "@/registry/healing/lib/utils"
import { watchSize } from "@/registry/healing/lib/watch-size"
import { Menu, MenuContent, MenuItem } from "@/registry/healing/ui/menu"

// Resizable theo Figma Resizable handle 17018:4717 (docs/mapping/resizable.md).
// Tự dựng theo W3C APG Window splitter (không thêm thư viện): tay nắm role separator, aria-valuenow là phần trăm của vùng
// trước. Kéo, dùng phím, hoặc bấm vào tay nắm để mở menu (WCAG 2.5.7: ai không kéo được vẫn đổi cỡ được).
// Panel và Handle phải là con trực tiếp của nhóm trên trang; nằm trong component tự viết cũng được, miễn không có thẻ bọc.

type Direction = "horizontal" | "vertical"
type Side = "left" | "right" | "top" | "bottom"

const LABELS = {
  left: "Move left",
  right: "Move right",
  up: "Move up",
  down: "Move down",
  collapse: (side: Side) => `Collapse ${side} panel`,
  expand: (side: Side) => `Expand ${side} panel`,
  reset: "Reset size",
}
type ResizableLabels = typeof LABELS

/** Những gì đọc được từ trang. */
type View = {
  /** id các vùng, từ đầu tới cuối. */
  order: string[]
  /** Cỡ thật của từng vùng. */
  px: Record<string, number>
  /** Mỗi tay nắm đứng sau vùng thứ mấy. */
  after: Record<string, number>
  /** Tổng cỡ các tay nắm. */
  gutter: number
  rtl: boolean
}

type Panel = PanelSpec & { tell?: (collapsed: boolean) => void }

type GroupContext = {
  vertical: boolean
  sum: PanelSum
  nowOf: (panel: PanelSpec, index?: number) => PanelNow
  register: (panel: Panel) => void
  view: View | null
  /** Nhóm lúc vẽ; read là nhóm ngay lúc gọi. */
  at: Geometry
  read: () => Geometry
  change: (at: Geometry, next: readonly PanelNow[]) => void
  /** Tay nắm đang được kéo. */
  held: string | null
  hold: (handle: string | null) => void
}

const Context = React.createContext<GroupContext | null>(null)

function useGroup() {
  const group = React.useContext(Context)
  if (!group) throw new Error("ResizablePanel and ResizableHandle must be used inside <ResizablePanelGroup>.")
  return group
}

// Cỡ lấy từ CSS chứ không đo khung: nhóm nằm trong chỗ đang phóng to, thu nhỏ (transform) vẫn đúng.
function look(group: HTMLElement, vertical: boolean): View {
  const view: View = { order: [], px: {}, after: {}, gutter: 0, rtl: getComputedStyle(group).direction === "rtl" }
  for (const el of Array.from(group.children) as HTMLElement[]) {
    const { panelId, handleId } = el.dataset
    const size = parseFloat(getComputedStyle(el)[vertical ? "height" : "width"]) || 0
    if (panelId) {
      view.order.push(panelId)
      view.px[panelId] = size
    } else if (handleId) {
      view.after[handleId] = view.order.length - 1
      view.gutter += size
    }
  }
  return view
}

/** Chỉ đổi khi thật sự khác, để không vẽ lại mãi. */
const seen = (next: View) => (last: View | null) => (JSON.stringify(last) === JSON.stringify(next) ? last : next)

const percentOf = (px: number, free: number) => (px / free) * 100

/** Vùng do nơi dùng đóng mở: báo trạng thái đã nhớ để nơi dùng theo. */
function tellRestored(panels: readonly Panel[], restored: ResizableLayout, done: () => void) {
  panels.forEach((panel, i) => {
    const was = restored[panel.name ?? String(i)]?.collapsed
    if (panel.collapsed !== undefined && was !== undefined && was !== panel.collapsed) panel.tell?.(was)
  })
  done()
}

type ResizablePanelGroupProps = React.ComponentProps<"div"> & {
  /** horizontal (mặc định): các vùng nằm ngang, tay nắm là đường dọc · vertical: xếp dọc, tay nắm ngang. */
  direction?: Direction
  /**
   * Nhớ cỡ các vùng trong localStorage của trình duyệt, mỗi nhóm một tên riêng. Vùng ẩn hiện theo điều kiện cần có id.
   * HTML của máy chủ không đọc được localStorage nên hiện cỡ đặt sẵn trước: cần đúng ngay từ đầu thì dùng defaultLayout.
   */
  autoSaveId?: string
  /** Bố cục đã lưu ở nơi khác (cookie, tài khoản người dùng), theo id của từng vùng. */
  defaultLayout?: ResizableLayout
  /** Gọi liên tục khi người dùng đổi cỡ: phần trăm của từng vùng, theo thứ tự. */
  onLayout?: (sizes: number[]) => void
  /** Gọi khi đổi xong (thả tay nắm, sau mỗi lần nhấn phím, đóng mở một vùng), để lưu rồi đưa lại vào defaultLayout. */
  onLayoutCommitted?: (layout: ResizableLayout) => void
}

/** Nhóm các vùng đổi cỡ được. Con trực tiếp: ResizablePanel xen ResizableHandle. */
function ResizablePanelGroup({
  direction = "horizontal",
  autoSaveId,
  defaultLayout,
  onLayout,
  onLayoutCommitted,
  className,
  style,
  children,
  ref,
  ...props
}: ResizablePanelGroupProps) {
  const own = React.useRef<HTMLDivElement>(null)
  React.useImperativeHandle(ref, () => own.current!, [])
  const vertical = direction === "vertical"

  const [specs, setSpecs] = React.useState<Record<string, Panel>>({})
  const [view, setView] = React.useState<View | null>(null)
  const [initial] = React.useState(() => cleanLayout(defaultLayout))
  const [saved, setSaved] = React.useState(initial)
  const [restored, setRestored] = React.useState<ResizableLayout>()
  const [changed, setChanged] = React.useState<Record<string, PanelNow>>({})
  const [held, setHeld] = React.useState<string | null>(null)

  // Vùng rời trang vẫn giữ lại khai báo, để cỡ của nó còn trong bố cục được lưu.
  const register = React.useCallback((panel: Panel) => setSpecs((all) => ({ ...all, [panel.id]: panel })), [])

  // Trong HTML của máy chủ chưa vùng nào báo được: đọc cỡ từ con trực tiếp, vùng và tay nắm xen kẽ nhau.
  const kids = React.Children.toArray(children) as React.ReactElement<ResizablePanelProps>[]
  const panels: readonly Panel[] = view
    ? view.order.flatMap((id) => specs[id] ?? [])
    : kids.filter((_, i) => i % 2 === 0).map((kid) => specOf(kid.props ?? {}))

  function nowOf(panel: PanelSpec, index?: number): PanelNow {
    const mine = changed[panel.id]
    return mine ? { ...mine, collapsed: panel.collapsed ?? mine.collapsed } : startOf(panel, saved, index)
  }
  const nows = panels.map((panel, i) => nowOf(panel, view ? i : undefined))

  function geometry(from: View | null): Geometry {
    const px = panels.map((panel) => from?.px[panel.id] ?? 0)
    const free = px.reduce((sum, size) => sum + size, 0)
    // Chưa đo được (nhóm đang ẩn, môi trường test không vẽ gì) thì tính từ khai báo.
    return free > 0 ? { panels, nows, px, free } : { panels, nows, px: declaredPx(panels, nows, 1000), free: 1000 }
  }
  const at = geometry(view)

  // Lúc người dùng đang đổi: các thay đổi chưa kịp vẽ lại, và có cần báo onLayout sau khi vẽ không.
  const live = React.useRef<readonly PanelNow[]>([])
  const moved = React.useRef(false)
  function change(from: Geometry, next: readonly PanelNow[]) {
    const was = live.current
    if (JSON.stringify(next) === JSON.stringify(was)) return
    live.current = next
    moved.current = true
    setChanged((all) => ({ ...all, ...Object.fromEntries(from.panels.map(({ id }, i) => [id, next[i]!])) }))
    from.panels.forEach(({ id }, i) => {
      const { collapsed } = next[i]!
      if (collapsed !== was[i]?.collapsed) specs[id]?.tell?.(collapsed)
    })
  }

  // Sau mỗi lần vẽ, đọc lại thứ tự và cỡ thật từ trang (con có thể là phần tử lười của Server Component, không đọc được kiểu).
  // eslint-disable-next-line react-hooks/exhaustive-deps -- setView chỉ nhận khi thật sự khác, nên không lặp
  React.useLayoutEffect(() => {
    live.current = nows
    const next = look(own.current!, vertical)
    setView(seen(next))
    if (!moved.current) return
    moved.current = false
    const { px, free } = geometry(next)
    onLayout?.(px.map((size) => round(percentOf(size, free), 2)))
  })
  React.useLayoutEffect(() => watchSize(() => setView(seen(look(own.current!, vertical))), [own.current!]), [vertical])

  // localStorage chỉ đọc được sau khi trang chạy.
  const shown = React.useRef(autoSaveId)
  React.useLayoutEffect(() => {
    const was = autoSaveId ? recall(autoSaveId) : undefined
    const other = shown.current !== autoSaveId
    shown.current = autoSaveId
    if (!was && !other) return
    // Đổi sang tên khác (mỗi dự án một bố cục): cỡ của tên cũ không đi theo.
    if (other) setChanged({})
    setSaved(was ?? initial)
    setRestored(was ?? {})
  }, [autoSaveId, initial])

  // Bố cục để lưu: chỉ ghi cỡ người dùng đã đổi, giữ cả phần của vùng đang không có trên trang.
  const layout: ResizableLayout = { ...saved }
  for (const panel of Object.values(specs)) {
    const i = panels.indexOf(panel)
    const key = panel.name ?? (i < 0 ? undefined : String(i))
    if (key === undefined) continue
    const size = changed[panel.id]?.size ?? saved?.[key]?.size
    const folds = panel.foldable || panel.collapsed !== undefined || panel.defaultCollapsed
    if (size === undefined && !folds) continue
    layout[key] = {
      ...(size !== undefined && { size }),
      ...(folds && { collapsed: nowOf(panel, i < 0 ? undefined : i).collapsed }),
    }
  }
  const text = JSON.stringify(layout)
  const stored = React.useRef<string | null>(null)
  // restored về undefined ngay, nên không lặp.
  React.useLayoutEffect(() => {
    if (view && stored.current === null) stored.current = text
    if (!restored) return
    stored.current = null
    tellRestored(panels, restored, () => setRestored(undefined))
  })
  React.useEffect(() => {
    if (held || stored.current === null || stored.current === text) return
    stored.current = text
    if (autoSaveId) remember(autoSaveId, layout)
    onLayoutCommitted?.(layout)
  })

  const gutter = view ? `${view.gutter}px` : `${(kids.length - panels.length) * 1.5}rem`
  return (
    <Context.Provider
      value={{ vertical, sum: sumUp(panels, nows), nowOf, register, view, at, read: () => geometry(look(own.current!, vertical)), change, held, hold: setHeld }}
    >
      <div
        ref={own}
        data-slot="resizable-panel-group"
        data-direction={direction}
        className={cn("print-frame flex h-full w-full overflow-hidden print:overflow-clip", vertical ? "flex-col" : "flex-row", className)}
        style={{ "--resizable-free": `calc(100% - ${gutter})`, ...style } as React.CSSProperties}
        {...props}
      >
        {children}
      </div>
    </Context.Provider>
  )
}

type ResizablePanelProps = React.ComponentProps<"div"> & {
  /** Cỡ ban đầu: số là phần trăm, "240px" là giữ nguyên khi khung đổi cỡ. Không đặt thì nhận chỗ còn lại. */
  defaultSize?: ResizableSize
  /** Nhỏ nhất, lớn nhất. Mặc định 10, 100 (phần trăm). Khung hẹp hơn tổng các cỡ nhỏ nhất thì các vùng cùng nhỏ lại. */
  minSize?: ResizableSize
  maxSize?: ResizableSize
  /** Tay nắm thu gọn, mở lại được vùng này: Enter, kéo quá nửa cỡ nhỏ nhất, hoặc menu. */
  collapsible?: boolean
  /** Cỡ khi thu gọn. 0 (mặc định) thì vùng ẩn hẳn; "48px" để chừa một dải icon. */
  collapsedSize?: ResizableSize
  /** Đang thu gọn (có điều khiển), để một nút trên trang cũng đóng mở được vùng này. */
  collapsed?: boolean
  defaultCollapsed?: boolean
  /** Gọi khi tay nắm đóng mở vùng; nhóm có autoSaveId thì gọi cả lúc mở trang, với trạng thái đã nhớ. */
  onCollapsedChange?: (collapsed: boolean) => void
}

function specOf({
  id,
  defaultSize,
  minSize = 10,
  maxSize = 100,
  collapsible = false,
  collapsedSize = 0,
  collapsed,
  defaultCollapsed = false,
  onCollapsedChange,
}: ResizablePanelProps): PanelSpec {
  return {
    id: id ?? "",
    name: id,
    size: defaultSize,
    min: minSize,
    max: maxSize,
    closed: collapsedSize,
    // Có collapsed mà không có onCollapsedChange: vùng bị khoá, tay nắm không đổi được.
    foldable: collapsible && (collapsed === undefined || onCollapsedChange !== undefined),
    collapsed,
    defaultCollapsed,
  }
}

/** Một vùng trong nhóm. Đặt id khi muốn nhớ cỡ của nó. */
function ResizablePanel({
  defaultSize,
  minSize,
  maxSize,
  collapsible,
  collapsedSize,
  collapsed,
  defaultCollapsed,
  onCollapsedChange,
  id: idProp,
  hidden,
  className,
  style,
  ref,
  ...props
}: ResizablePanelProps) {
  const { register, nowOf, at, view, sum, vertical } = useGroup()
  const own = React.useRef<HTMLDivElement>(null)
  React.useImperativeHandle(ref, () => own.current!, [])
  const tabIndex = useScrollFocus(own)
  const autoId = React.useId()
  const id = idProp ?? autoId

  const spec: PanelSpec = {
    ...specOf({ defaultSize, minSize, maxSize, collapsible, collapsedSize, collapsed, defaultCollapsed, onCollapsedChange }),
    id,
    name: idProp,
  }
  const latest = React.useRef(onCollapsedChange)
  React.useLayoutEffect(() => {
    latest.current = onCollapsedChange
  })
  const text = JSON.stringify(spec)
  React.useLayoutEffect(() => {
    register({ ...(JSON.parse(text) as PanelSpec), tell: (value) => latest.current?.(value) })
  }, [register, text])

  const index = view ? at.panels.findIndex((panel) => panel.id === id) : -1
  const now = nowOf(spec, index < 0 ? undefined : index)
  const gone = now.collapsed && amount(spec.closed) === 0
  // Vùng vừa ẩn mà đang giữ focus (nút "Ẩn" nằm ngay trong vùng): đưa focus sang tay nắm cạnh nó, không để rơi mất.
  React.useLayoutEffect(() => {
    const el = own.current!
    if (!gone || !el.contains(document.activeElement)) return
    const beside = [el.nextElementSibling, el.previousElementSibling] as (HTMLElement | null)[]
    beside.find((near) => near?.dataset.handleId)?.focus({ preventScroll: true })
  }, [gone])

  return (
    <div
      ref={own}
      id={id}
      data-slot="resizable-panel"
      data-panel-id={id}
      data-collapsed={now.collapsed || undefined}
      hidden={gone || hidden}
      tabIndex={tabIndex}
      className={cn(
        "min-h-0 min-w-0 overflow-auto outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--color-focus-ring) focus-visible:outline-solid",
        // Nhóm xếp dọc bỏ chiều cao trên giấy (print:h-auto) thì các vùng cao theo nội dung, không xẹp còn 0.
        vertical && "print:basis-auto!",
        className
      )}
      style={{ ...panelStyle(spec, now, sum, vertical), ...style }}
      {...props}
    />
  )
}

type ResizableHandleProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Núm 3 chấm ở giữa (Figma showGrip). Mặc định true: đường mảnh chưa đạt 3:1, núm giúp nhận ra tay nắm. */
  withHandle?: boolean
  /** Bước của phím mũi tên và của mục Dời trong menu. Mặc định 5 (phần trăm); "16px" cũng được. */
  step?: ResizableSize
  /** Chữ của menu mở ra khi bấm vào tay nắm. */
  labels?: Partial<ResizableLabels>
}

/** Kéo quá chừng này px mới tính là kéo; ít hơn là bấm. */
const SLOP = 3
/** Chuột bấm một lần: chờ xem có bấm lần hai (về cỡ ban đầu) không rồi mới mở menu. */
const DOUBLE_CLICK = 250

/** Tay nắm giữa hai vùng (role separator). Cần aria-label. Kéo; phím mũi tên, Home, End, Enter; bấm hoặc Space để mở menu. */
function ResizableHandle({
  withHandle = true,
  step = 5,
  labels: ownLabels,
  className,
  onPointerDown,
  onPointerMove,
  onLostPointerCapture,
  onClick,
  onKeyDown,
  ref,
  ...props
}: ResizableHandleProps) {
  const { vertical, view, at, read, change, held, hold } = useGroup()
  const labels = useLabels("resizable", LABELS, ownLabels)
  const locale = useLocale()
  const own = React.useRef<HTMLDivElement>(null)
  React.useImperativeHandle(ref, () => own.current!, [])
  const handleId = React.useId()
  const index = view?.after[handleId] ?? -1
  const ready = index >= 0 && index + 1 < at.panels.length

  // Trang viết từ phải sang (RTL): vùng trước tay nắm nằm bên phải, sang phải là nhỏ lại.
  const turn = !vertical && view?.rtl ? -1 : 1
  const by = (ahead: boolean) => (ahead ? turn : -turn) * toPx(step, at.free)
  const along = (e: React.PointerEvent) => (vertical ? e.clientY : e.clientX) * turn

  const press = React.useRef<{ from: number; at: Geometry; type: string; moved: boolean } | null>(null)
  const restore = React.useRef<number | null>(null)
  const [menu, setMenu] = React.useState<{ open: boolean; spot?: DOMRect; keyboard?: boolean }>({ open: false })
  const wait = React.useRef<number>(undefined)
  React.useEffect(() => () => window.clearTimeout(wait.current), [])

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    onPointerDown?.(e)
    press.current = null
    if (e.defaultPrevented || e.button !== 0 || !ready) return
    // Không preventDefault: để trình duyệt tự đưa focus vào tay nắm và biết là do chuột, nên không hiện vòng focus.
    holdPointer(e)
    press.current = { from: along(e), at: read(), type: e.pointerType, moved: false }
  }
  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    onPointerMove?.(e)
    const now = press.current
    if (!now || !e.currentTarget.hasPointerCapture?.(e.pointerId)) return
    // Nhóm nằm trong chỗ phóng to, thu nhỏ: đổi quãng kéo trên màn về px của CSS.
    const el = e.currentTarget
    const scale = el.getBoundingClientRect().width / el.offsetWidth || 1
    const distance = (along(e) - now.from) / scale
    if (!now.moved && Math.abs(distance) < SLOP) return
    if (!now.moved) hold(handleId)
    now.moved = true
    change(now.at, dragged(now.at, index, now.at.px[index]! + distance))
  }

  function openMenu(point?: { x: number; y: number }, keyboard = false) {
    const rect = own.current!.getBoundingClientRect()
    const { x, y } = point ?? { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 }
    // Neo vào chỗ vừa bấm và đứng yên ở đó, để bấm Dời nhiều lần liền mà menu không chạy theo. Chừa 28 px cho núm khỏi bị che.
    const spot = vertical ? new DOMRect(x - 14, rect.y, 28, rect.height) : new DOMRect(rect.x, y - 14, rect.width, 28)
    setMenu({ open: true, spot, keyboard })
  }
  function handleClick(e: React.MouseEvent<HTMLDivElement>) {
    onClick?.(e)
    // detail 0: không phải chuột hay ngón tay mà là trình đọc màn hình, điều khiển bằng giọng nói bấm hộ.
    const last = e.detail ? press.current : null
    press.current = null
    window.clearTimeout(wait.current)
    if (e.defaultPrevented || !ready || last?.moved) return
    if (e.detail > 1) {
      const from = read()
      change(from, atHome(from, index))
      return
    }
    const point = last ? { x: e.clientX, y: e.clientY } : undefined
    if (last?.type === "mouse") wait.current = window.setTimeout(() => openMenu(point), DOUBLE_CLICK)
    else openMenu(point)
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(e)
    // Phím kèm Alt, Ctrl, Command là của trình duyệt (Alt ← là quay lại trang trước).
    if (e.defaultPrevented || !ready || e.altKey || e.ctrlKey || e.metaKey) return
    const from = read()
    const [back, ahead] = vertical ? ["ArrowUp", "ArrowDown"] : ["ArrowLeft", "ArrowRight"]
    if (e.key === back || e.key === ahead) change(from, nudged(from, index, by(e.key === ahead)))
    else if (e.key === "Home") change(from, pushed(from, index, "low"))
    else if (e.key === "End") change(from, pushed(from, index, "high"))
    else if (e.key === "Enter") {
      // Đang có vùng thu gọn thì mở nó ra, không thì thu gọn vùng trước, rồi tới vùng sau.
      const folds = [index, index + 1].filter((k) => at.panels[k]!.foldable)
      const k = folds.find((i) => at.nows[i]!.collapsed) ?? folds[0]
      if (k !== undefined) change(from, toggled(from, k))
      else {
        // Không vùng nào thu gọn được: về nhỏ nhất, bấm lần nữa thì trở lại.
        const smallest = pushed(from, index, "low")
        if (smallest !== from.nows) {
          restore.current = from.px[index]! / from.free
          change(from, smallest)
        } else if (restore.current !== null) change(from, setTo(from, index, restore.current * from.free))
      }
    } else if (e.key === " ") openMenu(undefined, true)
    else return
    e.preventDefault()
  }

  const [low, high] = ready ? reach(at, index) : [0, 0]
  const percent = (px = 0) => (ready ? Math.round(percentOf(px, at.free)) : undefined)
  const dragging = held === handleId

  return (
    <>
      <div
        ref={own}
        role="separator"
        tabIndex={0}
        data-slot="resizable-handle"
        data-handle-id={handleId}
        // Trong Drawer: kéo ở đây là đổi cỡ, không phải kéo ngăn.
        data-base-ui-swipe-ignore=""
        data-dragging={dragging || undefined}
        aria-orientation={vertical ? "horizontal" : "vertical"}
        aria-valuenow={percent(at.px[index])}
        aria-valuemin={percent(low)}
        aria-valuemax={percent(high)}
        aria-controls={ready ? at.panels[index]!.id : undefined}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        // Tới sau cả lúc thả tay lẫn lúc trình duyệt ngắt giữa chừng.
        onLostPointerCapture={(e) => {
          onLostPointerCapture?.(e)
          hold(null)
        }}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        className={cn(
          "group/handle relative flex shrink-0 touch-none items-center justify-center outline-none select-none",
          // Vùng bấm 24 px (Figma), đường 1 px ở giữa.
          vertical ? "h-6 cursor-row-resize" : "w-6 cursor-col-resize self-stretch",
          className
        )}
        {...props}
      >
        <span
          aria-hidden
          className={cn(
            "absolute bg-(--color-border-secondary) transition-colors duration-100 motion-reduce:transition-none",
            // Figma: đường 1 px nằm ở px 12..13 của vùng 24 (không dịch nửa px cho khỏi nhoè); 2 px thì 11..13.
            vertical ? "inset-x-0 top-1/2 h-px" : "inset-y-0 start-1/2 w-px",
            "group-hover/handle:bg-(--color-border-primary) forced-colors:group-hover/handle:bg-[Highlight]",
            // Focus và đang kéo: đường 2 px border-brand.
            vertical
              ? "group-focus-visible/handle:h-0.5 group-focus-visible/handle:-translate-y-1/2 group-data-dragging/handle:h-0.5 group-data-dragging/handle:-translate-y-1/2"
              : "group-focus-visible/handle:start-[calc(50%-1px)] group-focus-visible/handle:w-0.5 group-data-dragging/handle:start-[calc(50%-1px)] group-data-dragging/handle:w-0.5",
            "group-focus-visible/handle:bg-(--color-border-brand) group-data-dragging/handle:bg-(--color-border-brand)"
          )}
        />
        {withHandle && (
          <span
            aria-hidden
            className={cn(
              "relative z-10 flex items-center justify-center gap-xxs rounded-full border border-primary bg-primary",
              // Tay nắm rộng 9: lề 1 px để nằm ở px 8..17, cùng tâm với đường (Figma Grip x 8).
              vertical ? "mt-px flex-row px-sm py-xxs" : "ms-px flex-col px-xxs py-sm",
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
      {ready && (
        <HandleMenu
          {...menu}
          name={{ "aria-label": props["aria-label"], "aria-labelledby": props["aria-labelledby"] }}
          onClose={() => setMenu((last) => ({ ...last, open: false }))}
          handle={own}
          index={index}
          by={by}
          turn={turn}
          labels={labels}
          status={localePercent(percent(at.px[index]) ?? 0, locale)}
        />
      )}
    </>
  )
}

const SIDE_ICON: Record<Side, [hide: typeof LayoutTopIcon, show: typeof LayoutTopIcon]> = {
  left: [SidebarLeftHideIcon, SidebarLeftShowIcon],
  right: [SidebarRightHideIcon, SidebarRightShowIcon],
  top: [LayoutTopIcon, LayoutTopIcon],
  bottom: [LayoutBottomIcon, LayoutBottomIcon],
}

/** Mở bằng phím thì đứng sẵn ở mục đầu, như menu có nút mở. */
function FocusOnMount({ target }: { target: React.RefObject<HTMLElement | null> }) {
  React.useEffect(() => target.current?.focus(), [target])
  return null
}

/** Menu của tay nắm: mọi việc kéo được đều làm được bằng cách bấm (WCAG 2.5.7), kể cả đưa về cỡ ban đầu. */
function HandleMenu({
  open,
  spot,
  keyboard,
  name,
  onClose,
  handle,
  index,
  by,
  turn,
  labels,
  status,
}: {
  open: boolean
  spot?: DOMRect
  keyboard?: boolean
  name: Pick<React.AriaAttributes, "aria-label" | "aria-labelledby">
  onClose: () => void
  /** Tay nắm: menu đóng thì focus về đây. */
  handle: React.RefObject<HTMLDivElement | null>
  index: number
  by: (ahead: boolean) => number
  turn: number
  labels: ResizableLabels
  status: string
}) {
  const { vertical, at, read, change } = useGroup()
  const first = React.useRef<HTMLDivElement>(null)
  const run = (next: (from: Geometry) => readonly PanelNow[]) => {
    const from = read()
    change(from, next(from))
  }
  const move = (ahead: boolean, Icon: typeof LayoutTopIcon, text: string) => (
    // Menu ở lại để bấm tiếp.
    <MenuItem
      ref={ahead ? undefined : first}
      closeOnClick={false}
      disabled={nudged(at, index, by(ahead)) === at.nows}
      onClick={() => run((from) => nudged(from, index, by(ahead)))}
    >
      <Icon aria-hidden="true" />
      {text}
    </MenuItem>
  )
  const fold = (k: number, side: Side) => {
    if (!at.panels[k]!.foldable) return null
    const { collapsed } = at.nows[k]!
    const Icon = SIDE_ICON[side][collapsed ? 1 : 0]
    return (
      <MenuItem disabled={toggled(at, k) === at.nows} onClick={() => run((from) => toggled(from, k))}>
        <Icon aria-hidden="true" />
        {collapsed ? labels.expand(side) : labels.collapse(side)}
      </MenuItem>
    )
  }
  const sides: [Side, Side] = vertical ? ["top", "bottom"] : turn > 0 ? ["left", "right"] : ["right", "left"]
  // Đường ngang: menu nằm cạnh con trỏ để không che đường đang dời. Màn hẹp, hai bên đều thiếu chỗ thì mở xuống dưới.
  const beside = vertical && spot !== undefined && Math.max(spot.left, window.innerWidth - spot.right) > 240
  return (
    <>
      <Menu open={open} onOpenChange={(value) => !value && onClose()}>
        <MenuContent
          {...name}
          side={beside ? "inline-end" : "bottom"}
          align="center"
          anchor={spot && { getBoundingClientRect: () => spot }}
          finalFocus={() => focusIsFree() && handle.current}
        >
          {keyboard && <FocusOnMount target={first} />}
          {vertical ? move(false, ArrowUpIcon, labels.up) : move(false, ArrowLeftIcon, labels.left)}
          {vertical ? move(true, ArrowDownIcon, labels.down) : move(true, ArrowRightIcon, labels.right)}
          {fold(index, sides[0])}
          {fold(index + 1, sides[1])}
          <MenuItem disabled={atHome(at, index) === at.nows} onClick={() => run((from) => atHome(from, index))}>
            <ArrowRotateAnticlockwiseIcon aria-hidden="true" />
            {labels.reset}
          </MenuItem>
        </MenuContent>
      </Menu>
      {open && (
        <span role="status" className="sr-only">
          {status}
        </span>
      )}
    </>
  )
}

export { ResizableHandle, ResizablePanel, ResizablePanelGroup }
export type { ResizableHandleProps, ResizableLayout, ResizablePanelGroupProps, ResizablePanelProps, ResizableSize }
