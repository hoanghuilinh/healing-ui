"use client"

import * as React from "react"
import { ArrowDownIcon } from "@healing-icons/react"

import { useLabels } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"
import { IconButton } from "@/registry/healing/ui/icon-button"

// Không có hình Figma (bảng mapping: hành vi cuộn chat). API theo shadcn Message Scroller, nhưng tự dựng thay vì thêm gói
// @shadcn/react (luật A3: không thêm thư viện khi chưa duyệt). Làm phần cốt lõi:
// - mở ở cuối hội thoại (initialScroll "end") hoặc đầu;
// - autoScroll: đang ở mép cuối thì đi theo nội dung đang dài ra (stream); người đọc cuộn lên, chọn chữ, bấm phím thì dừng;
// - scrollAnchor: hàng mới có scrollAnchor (thường tin của người dùng) được đưa lên gần đỉnh, chừa scrollPreviousItemPeek
//   của hàng trước để giữ ngữ cảnh; phần trống bên dưới là khoảng đệm tự co khi câu trả lời dài ra;
// - MessageScrollerButton: về cuối (hoặc đầu), ẩn khi đã ở đó;
// - useMessageScroller: scrollToEnd, scrollToStart, scrollToItem(messageId).
// Chưa làm: giữ chỗ khi chèn tin cũ lên đầu (trình duyệt đã có overflow-anchor), theo dõi tin đã xem.

const LABELS = {
  viewport: "Conversation",
  toEnd: "Scroll to end",
  toStart: "Scroll to start",
}

const EDGE = 2

// Ba context tách nhau: giá trị để vẽ (StateCtx), nơi gắn phần tử (ElementCtx, setter của useState), hàm điều khiển
// (ApiCtx, chỉ gọi trong sự kiện, effect). Tách để không đọc ref trong lúc vẽ (luật React Compiler).
type ScrollerState = { atEnd: boolean; atStart: boolean; slack: number }
type ScrollerElements = {
  setViewport: (el: HTMLDivElement | null) => void
  setContent: (el: HTMLDivElement | null) => void
}
type ScrollerApi = {
  registerAnchor: (el: HTMLElement) => void
  scrollToEnd: (behavior?: ScrollBehavior) => void
  scrollToStart: (behavior?: ScrollBehavior) => void
  scrollToItem: (messageId: string, behavior?: ScrollBehavior) => void
  measure: () => void
  release: () => void
}

const StateCtx = React.createContext<ScrollerState | null>(null)
const ElementCtx = React.createContext<ScrollerElements | null>(null)
const ApiCtx = React.createContext<ScrollerApi | null>(null)

function useRequired<T>(ctx: React.Context<T | null>, part: string): T {
  const v = React.useContext(ctx)
  if (!v)
    throw new Error(`${part} must be used inside <MessageScrollerProvider>.`)
  return v
}

type MessageScrollerProviderProps = {
  /** Vị trí khi mở: end (tin mới nhất, mặc định) · start. */
  initialScroll?: "end" | "start"
  /** Đi theo nội dung dài ra khi người đọc đang ở mép cuối. Mặc định true. */
  autoScroll?: boolean
  /** Số px của hàng trước còn thấy phía trên hàng neo mới. Mặc định 64. */
  scrollPreviousItemPeek?: number
  children?: React.ReactNode
}

/** Giữ trạng thái cuộn của một hội thoại. Bọc MessageScroller và các nút điều khiển. */
function MessageScrollerProvider({
  initialScroll = "end",
  autoScroll = true,
  scrollPreviousItemPeek = 64,
  children,
}: MessageScrollerProviderProps) {
  const [viewportEl, setViewport] = React.useState<HTMLDivElement | null>(null)
  const [contentEl, setContent] = React.useState<HTMLDivElement | null>(null)
  const viewportRef = React.useRef<HTMLDivElement | null>(null)
  const contentRef = React.useRef<HTMLDivElement | null>(null)
  React.useLayoutEffect(() => {
    viewportRef.current = viewportEl
    contentRef.current = contentEl
  }, [viewportEl, contentEl])
  const following = React.useRef(initialScroll === "end")
  const anchor = React.useRef<HTMLElement | null>(null)
  const mounted = React.useRef(false)
  const [atEnd, setAtEnd] = React.useState(true)
  const [atStart, setAtStart] = React.useState(true)
  const [slack, setSlack] = React.useState(0)
  const slackRef = React.useRef(0)

  const measure = React.useCallback(() => {
    const vp = viewportRef.current
    if (!vp) return
    setAtStart(vp.scrollTop <= EDGE)
    setAtEnd(vp.scrollHeight - vp.scrollTop - vp.clientHeight <= EDGE)
  }, [])

  // Khoảng đệm dưới cùng: đủ để hàng neo lên được gần đỉnh; nội dung dài ra thì co lại.
  const computeSlack = React.useCallback(() => {
    const vp = viewportRef.current
    const content = contentRef.current
    const el = anchor.current
    if (!vp || !content || !el || !el.isConnected) return 0
    const contentHeight = content.scrollHeight - slackRef.current
    const below = contentHeight - el.offsetTop
    return Math.max(
      0,
      Math.round(vp.clientHeight - below - scrollPreviousItemPeek)
    )
  }, [scrollPreviousItemPeek])

  const update = React.useCallback(() => {
    const vp = viewportRef.current
    if (!vp) return
    const next = computeSlack()
    if (next !== slackRef.current) {
      slackRef.current = next
      setSlack(next)
    }
    if (autoScroll && following.current) vp.scrollTop = vp.scrollHeight
    measure()
  }, [autoScroll, computeSlack, measure])

  const scrollToEnd = React.useCallback(
    (behavior: ScrollBehavior = "smooth") => {
      const vp = viewportRef.current
      if (!vp) return
      following.current = true
      vp.scrollTo({ top: vp.scrollHeight, behavior })
    },
    []
  )

  const scrollToStart = React.useCallback(
    (behavior: ScrollBehavior = "smooth") => {
      following.current = false
      viewportRef.current?.scrollTo({ top: 0, behavior })
    },
    []
  )

  const scrollToItem = React.useCallback(
    (messageId: string, behavior: ScrollBehavior = "smooth") => {
      const vp = viewportRef.current
      const el = vp?.querySelector<HTMLElement>(
        `[data-message-id="${CSS.escape(messageId)}"]`
      )
      if (!vp || !el) return
      following.current = false
      vp.scrollTo({
        top: Math.max(0, el.offsetTop - scrollPreviousItemPeek),
        behavior,
      })
    },
    [scrollPreviousItemPeek]
  )

  const registerAnchor = React.useCallback(
    (el: HTMLElement) => {
      // Hàng neo có sẵn lúc mở không kéo màn hình: chỉ neo hàng thêm sau.
      if (!mounted.current) return
      const vp = viewportRef.current
      if (!vp) return
      anchor.current = el
      following.current = false
      const next = computeSlack()
      slackRef.current = next
      setSlack(next)
      // Đợi khoảng đệm vẽ xong rồi mới cuộn.
      requestAnimationFrame(() => {
        vp.scrollTo({
          top: Math.max(0, el.offsetTop - scrollPreviousItemPeek),
          behavior: "smooth",
        })
      })
    },
    [computeSlack, scrollPreviousItemPeek]
  )

  const release = React.useCallback(() => {
    const vp = viewportRef.current
    if (!vp) return
    following.current = vp.scrollHeight - vp.scrollTop - vp.clientHeight <= EDGE
  }, [])

  // Lần đầu có vùng cuộn: đặt vị trí mở (một lần).
  React.useLayoutEffect(() => {
    const vp = viewportRef.current
    if (!vp || mounted.current) return
    vp.scrollTop = initialScroll === "end" ? vp.scrollHeight : 0
    measure()
    mounted.current = true
    // Chỉ chạy lúc mở.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [viewportEl])

  React.useEffect(() => {
    if (!contentEl || !viewportEl) return
    const ro = new ResizeObserver(() => update())
    ro.observe(contentEl)
    ro.observe(viewportEl)
    return () => ro.disconnect()
  }, [update, contentEl, viewportEl])

  const state = React.useMemo(
    () => ({ atEnd, atStart, slack }),
    [atEnd, atStart, slack]
  )
  const elements = React.useMemo(() => ({ setViewport, setContent }), [])
  const api = React.useMemo(
    () => ({
      registerAnchor,
      scrollToEnd,
      scrollToStart,
      scrollToItem,
      measure,
      release,
    }),
    [registerAnchor, scrollToEnd, scrollToStart, scrollToItem, measure, release]
  )
  return (
    <ElementCtx.Provider value={elements}>
      <ApiCtx.Provider value={api}>
        <StateCtx.Provider value={state}>{children}</StateCtx.Provider>
      </ApiCtx.Provider>
    </ElementCtx.Provider>
  )
}

/** Khung có kiểu: lấp đầy cha (đặt trong vùng có chiều cao), chứa Viewport và nút cuộn. */
function MessageScroller({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-scroller"
      className={cn(
        "group/message-scroller relative flex size-full min-h-0 flex-col overflow-hidden",
        className
      )}
      {...props}
    />
  )
}

type MessageScrollerViewportProps = React.ComponentProps<"div"> & {
  /** Tên vùng cuộn (cho phím Tab và trình đọc màn hình). Mặc định "Conversation". */
  "aria-label"?: string
}

/** Vùng cuộn: nhận focus để cuộn bằng phím; cuộn lên, chọn chữ, bấm phím thì thôi đi theo tin mới. */
function MessageScrollerViewport({
  className,
  onScroll,
  onWheel,
  onTouchMove,
  onKeyDown,
  onPointerDown,
  "aria-label": ariaLabel,
  ...props
}: MessageScrollerViewportProps) {
  const labels = useLabels("message-scroller", LABELS)
  const { setViewport } = useRequired(ElementCtx, "MessageScrollerViewport")
  const api = useRequired(ApiCtx, "MessageScrollerViewport")
  const userIntent = () => requestAnimationFrame(() => api.release())
  return (
    <div
      ref={setViewport}
      data-slot="message-scroller-viewport"
      role="region"
      aria-label={ariaLabel ?? labels.viewport}
      tabIndex={0}
      className={cn(
        "size-full min-h-0 min-w-0 [scrollbar-gutter:stable] overflow-y-auto overscroll-contain rounded-[inherit] outline-none",
        "focus-visible:shadow-focus-ring",
        className
      )}
      onScroll={(e) => {
        api.measure()
        onScroll?.(e)
      }}
      onWheel={(e) => {
        userIntent()
        onWheel?.(e)
      }}
      onTouchMove={(e) => {
        userIntent()
        onTouchMove?.(e)
      }}
      onKeyDown={(e) => {
        userIntent()
        onKeyDown?.(e)
      }}
      onPointerDown={(e) => {
        userIntent()
        onPointerDown?.(e)
      }}
      {...props}
    />
  )
}

/** Danh sách hàng (role="log": trình đọc màn hình đọc hàng mới thêm, lịch sự). Khoảng đệm cuối để neo hàng mới. */
function MessageScrollerContent({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  const { setContent } = useRequired(ElementCtx, "MessageScrollerContent")
  const { slack } = useRequired(StateCtx, "MessageScrollerContent")
  return (
    <div
      ref={setContent}
      data-slot="message-scroller-content"
      role="log"
      aria-live="polite"
      aria-relevant="additions"
      className={cn("flex h-max min-h-full flex-col gap-5xl", className)}
      {...props}
    >
      {children}
      <div
        aria-hidden
        data-slot="message-scroller-slack"
        className="shrink-0"
        style={{ height: slack }}
      />
    </div>
  )
}

type MessageScrollerItemProps = React.ComponentProps<"div"> & {
  /** Mã của hàng, để useMessageScroller().scrollToItem nhảy tới. */
  messageId?: string
  /** Hàng mở đầu một lượt (thường tin của người dùng): khi thêm mới thì đưa lên gần đỉnh. */
  scrollAnchor?: boolean
}

/** Một hàng của hội thoại (tin nhắn, Marker, dòng đang soạn). Bọc mọi con trực tiếp của Content. */
function MessageScrollerItem({
  className,
  messageId,
  scrollAnchor = false,
  ...props
}: MessageScrollerItemProps) {
  const api = useRequired(ApiCtx, "MessageScrollerItem")
  const ref = React.useRef<HTMLDivElement>(null)
  React.useLayoutEffect(() => {
    if (scrollAnchor && ref.current) api.registerAnchor(ref.current)
    // Chỉ khi hàng mới gắn vào.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <div
      ref={ref}
      data-slot="message-scroller-item"
      data-message-id={messageId}
      data-scroll-anchor={scrollAnchor || undefined}
      className={cn(
        "min-w-0 shrink-0 [contain-intrinsic-size:auto_10rem] [content-visibility:auto]",
        className
      )}
      {...props}
    />
  )
}

type MessageScrollerButtonProps = {
  /** end (về tin mới nhất, mặc định) · start (về đầu). */
  direction?: "end" | "start"
  /** Tên đọc. Mặc định "Scroll to end" hoặc "Scroll to start". */
  accessibleLabel?: string
  className?: string
}

/** Nút tròn nổi giữa đáy (hoặc đỉnh): hiện khi còn nội dung theo hướng đó, bấm thì cuộn tới và đi theo tin mới. */
function MessageScrollerButton({
  direction = "end",
  accessibleLabel,
  className,
}: MessageScrollerButtonProps) {
  const labels = useLabels("message-scroller", LABELS)
  const { atEnd, atStart } = useRequired(StateCtx, "MessageScrollerButton")
  const api = useRequired(ApiCtx, "MessageScrollerButton")
  const active = direction === "end" ? !atEnd : !atStart
  return (
    <IconButton
      size="sm"
      hierarchy="secondary"
      icon={
        <ArrowDownIcon
          className={direction === "start" ? "rotate-180" : undefined}
        />
      }
      accessibleLabel={
        accessibleLabel ?? (direction === "end" ? labels.toEnd : labels.toStart)
      }
      data-slot="message-scroller-button"
      data-direction={direction}
      data-active={active}
      tabIndex={active ? undefined : -1}
      aria-hidden={active ? undefined : true}
      onClick={() =>
        direction === "end" ? api.scrollToEnd() : api.scrollToStart()
      }
      className={cn(
        "absolute left-1/2 z-10 -translate-x-1/2 rounded-full shadow-md transition-[translate,scale,opacity] duration-200 motion-reduce:transition-none",
        direction === "end" ? "bottom-2xl" : "top-2xl",
        active
          ? "translate-y-0 scale-100 opacity-100"
          : cn(
              "pointer-events-none scale-95 opacity-0",
              direction === "end" ? "translate-y-full" : "-translate-y-full"
            ),
        className
      )}
    />
  )
}

/** Điều khiển cuộn từ ngoài: scrollToEnd, scrollToStart, scrollToItem(messageId); atEnd, atStart. */
function useMessageScroller() {
  const { atEnd, atStart } = useRequired(StateCtx, "useMessageScroller")
  const api = useRequired(ApiCtx, "useMessageScroller")
  return {
    scrollToEnd: api.scrollToEnd,
    scrollToStart: api.scrollToStart,
    scrollToItem: api.scrollToItem,
    atEnd,
    atStart,
  }
}

export {
  MessageScrollerProvider,
  MessageScroller,
  MessageScrollerViewport,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerButton,
  useMessageScroller,
}
export type {
  MessageScrollerProviderProps,
  MessageScrollerItemProps,
  MessageScrollerButtonProps,
}
