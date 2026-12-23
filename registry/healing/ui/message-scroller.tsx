"use client"

import * as React from "react"
import { ArrowDownIcon } from "@healing-icons/react"

import { useLabels } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"
import { IconButton } from "@/registry/healing/ui/icon-button"

// Không có hình Figma: đây là hành vi cuộn của khung chat. API theo shadcn Message Scroller, tự dựng nên không cần gói
// @shadcn/react. Phần cốt lõi:
// - mở ở cuối hội thoại (initialScroll "end") hoặc đầu;
// - autoScroll: đang ở mép cuối thì đi theo nội dung đang dài ra (stream); người đọc cuộn lên, chọn chữ, bấm phím thì dừng;
// - scrollAnchor: hàng mới có scrollAnchor (thường tin của người dùng) được đưa lên gần đỉnh, chừa scrollPreviousItemPeek
//   của hàng trước để giữ ngữ cảnh; phần trống bên dưới là khoảng đệm tự co khi câu trả lời dài ra;
// - MessageScrollerButton: về cuối (hoặc đầu), ẩn khi đã ở đó;
// - useMessageScroller: scrollToEnd, scrollToStart, scrollToItem(messageId).
// Giữ chỗ khi chèn tin cũ lên đầu là việc của trình duyệt (overflow-anchor). Theo dõi tin đã xem thì tự gắn IntersectionObserver.

const LABELS = {
  viewport: "Conversation",
  toEnd: "Scroll to end",
  toStart: "Scroll to start",
}

const EDGE = 2

/** Cuộn êm; người dùng tắt chuyển động thì nhảy thẳng tới nơi. */
const smooth = (): ScrollBehavior =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "instant"
    : "smooth"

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
  /** Người đọc tự cuộn: thôi nhắm hàng, chỉ đi theo tin mới khi đang ở cuối. */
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

/** Báo phần tử cho provider, đồng thời trả ref cho nơi dùng. */
function useElement(
  set: (el: HTMLDivElement | null) => void,
  ref: React.Ref<HTMLDivElement> | undefined
) {
  const own = React.useRef<HTMLDivElement>(null)
  React.useImperativeHandle(ref, () => own.current!, [])
  React.useLayoutEffect(() => {
    set(own.current)
    return () => set(null)
  }, [set])
  return own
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
  // Hàng đang cuộn tới (null: tới nơi rồi, hoặc người đọc đã tự cuộn). Hàng chưa từng hiện chỉ có chiều cao tạm
  // (content-visibility) nên đích còn đổi trên đường đi; ready là lúc bắt đầu cuộn được.
  const aim = React.useRef<{
    el: HTMLElement
    behavior: ScrollBehavior
    ready: boolean
  } | null>(null)
  const mounted = React.useRef(false)
  const [atEnd, setAtEnd] = React.useState(true)
  const [atStart, setAtStart] = React.useState(true)
  const [slack, setSlack] = React.useState(0)

  const topOf = React.useCallback(
    (el: HTMLElement) => Math.max(0, el.offsetTop - scrollPreviousItemPeek),
    [scrollPreviousItemPeek]
  )

  const measure = React.useCallback(() => {
    const vp = viewportRef.current
    if (!vp) return
    const end = () => vp.scrollHeight - vp.clientHeight
    const target = aim.current
    // Hàng sát cuối không lên gần đỉnh được: cuộn hết cỡ là tới nơi.
    const there = () =>
      !target ||
      (target.ready &&
        Math.abs(vp.scrollTop - Math.min(topOf(target.el), end())) <= EDGE)
    setAtStart(vp.scrollTop <= EDGE)
    // Đang cuộn tới một hàng thì chờ tới nơi, để nút về cuối không nháy.
    if (!there()) return
    setAtEnd(end() - vp.scrollTop <= EDGE)
    if (!target) return
    // Hàng vừa lộ ra còn có thể đổi chiều cao: đứng yên một nhịp mới thôi nhắm.
    window.setTimeout(() => {
      if (aim.current === target && there()) aim.current = null
    }, 100)
  }, [topOf])

  /** Đi theo nội dung hoặc cuộn tiếp tới hàng đang nhắm, rồi đo lại hai mép. */
  const sync = React.useCallback(() => {
    const vp = viewportRef.current
    if (!vp) return
    if (autoScroll && following.current) vp.scrollTop = vp.scrollHeight
    if (aim.current?.ready) {
      const { el, behavior } = aim.current
      vp.scrollTo({ top: topOf(el), behavior })
    }
    measure()
  }, [autoScroll, measure, topOf])

  // Khoảng đệm dưới cùng: đủ để hàng neo lên được gần đỉnh; nội dung dài ra thì co lại. Đo từ hàng neo tới khoảng đệm, không
  // lấy scrollHeight vì hội thoại ngắn vẫn cao bằng khung.
  const computeSlack = React.useCallback(() => {
    const vp = viewportRef.current
    const content = contentRef.current
    const el = anchor.current
    if (!vp || !content || !el?.isConnected) return 0
    const spacer = content.lastElementChild as HTMLElement
    const below =
      spacer.offsetTop -
      el.offsetTop +
      parseFloat(getComputedStyle(content).paddingBottom)
    return Math.max(
      0,
      Math.round(vp.clientHeight - below - scrollPreviousItemPeek)
    )
  }, [scrollPreviousItemPeek])

  const update = React.useCallback(() => {
    const spacer = contentRef.current?.lastElementChild as HTMLElement | null
    if (!spacer) return
    const next = computeSlack()
    // Khoảng đệm sắp đổi thì đợi vẽ xong (effect dưới đây), cuộn trước là lệch một dòng rồi giật lại.
    if (next === spacer.offsetHeight) sync()
    else setSlack(next)
  }, [computeSlack, sync])

  React.useLayoutEffect(sync, [slack, sync])

  const scrollToEnd = React.useCallback(
    (behavior: ScrollBehavior = smooth()) => {
      const vp = viewportRef.current
      if (!vp) return
      following.current = true
      aim.current = null
      vp.scrollTo({ top: vp.scrollHeight, behavior })
    },
    []
  )

  const scrollToStart = React.useCallback(
    (behavior: ScrollBehavior = smooth()) => {
      following.current = false
      aim.current = null
      viewportRef.current?.scrollTo({ top: 0, behavior })
    },
    []
  )

  const scrollToItem = React.useCallback(
    (messageId: string, behavior: ScrollBehavior = smooth()) => {
      const el = viewportRef.current?.querySelector<HTMLElement>(
        `[data-message-id="${CSS.escape(messageId)}"]`
      )
      if (!el) return
      following.current = false
      aim.current = { el, behavior, ready: true }
      sync()
    },
    [sync]
  )

  const registerAnchor = React.useCallback(
    (el: HTMLElement) => {
      // Hàng neo có sẵn lúc mở không kéo màn hình: chỉ neo hàng thêm sau.
      if (!mounted.current) return
      anchor.current = el
      following.current = false
      aim.current = { el, behavior: smooth(), ready: false }
      // Qua khung hình đầu thì hàng mới có chiều cao thật.
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          if (aim.current?.el !== el) return
          aim.current.ready = true
          update()
        })
      )
    },
    [update]
  )

  const release = React.useCallback(() => {
    const vp = viewportRef.current
    if (!vp) return
    aim.current = null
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
  ref,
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
  const { atEnd } = useRequired(StateCtx, "MessageScrollerViewport")
  const api = useRequired(ApiCtx, "MessageScrollerViewport")
  const own = useElement(setViewport, ref)
  const userIntent = () => requestAnimationFrame(() => api.release())
  return (
    <div
      ref={own}
      data-slot="message-scroller-viewport"
      role="region"
      aria-label={ariaLabel ?? labels.viewport}
      tabIndex={0}
      className={cn(
        "size-full min-h-0 min-w-0 [scrollbar-gutter:stable] overflow-y-auto overscroll-contain rounded-[inherit] outline-none",
        // Vòng focus vẽ phía trong, đè lên tin: khung ngoài cắt phần tràn ra.
        "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--color-focus-ring) focus-visible:outline-solid",
        // Đang ở cuối thì component tự giữ vị trí; để trình duyệt giữ thêm thì mỗi dòng mới giật một khung hình.
        atEnd && "[overflow-anchor:none]",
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
  ref,
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  const { setContent } = useRequired(ElementCtx, "MessageScrollerContent")
  const { slack } = useRequired(StateCtx, "MessageScrollerContent")
  const own = useElement(setContent, ref)
  return (
    <div
      ref={own}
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
  ref,
  className,
  messageId,
  scrollAnchor = false,
  ...props
}: MessageScrollerItemProps) {
  const api = useRequired(ApiCtx, "MessageScrollerItem")
  const own = React.useRef<HTMLDivElement>(null)
  React.useImperativeHandle(ref, () => own.current!, [])
  React.useLayoutEffect(() => {
    if (scrollAnchor && own.current) api.registerAnchor(own.current)
    // Chỉ khi hàng mới gắn vào.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <div
      ref={own}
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
