"use client"

import * as React from "react"
import ChevronDownIcon from "@healing-icons/react/outline/chevron-down"
import ChevronLeftIcon from "@healing-icons/react/outline/chevron-left"
import ChevronRightIcon from "@healing-icons/react/outline/chevron-right"
import ChevronUpIcon from "@healing-icons/react/outline/chevron-up"
import MediaPauseIcon from "@healing-icons/react/outline/media-pause"
import MediaPlayIcon from "@healing-icons/react/outline/media-play"

import { useLabels } from "@/registry/healing/lib/labels"
import { smoothScroll, useReducedMotion } from "@/registry/healing/lib/media-query"
import { flowKey, isRtl } from "@/registry/healing/lib/rtl"
import { cn } from "@/registry/healing/lib/utils"
import { watchSize } from "@/registry/healing/lib/watch-size"

// Carousel theo Figma Carousel 17010:24574, Pagination dot group 1111:38
// (docs/mapping/carousel.md).
// Khung shadcn (Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext) nhưng không dùng Embla:
// cuộn ngang bằng CSS scroll-snap (vuốt, cuộn bằng bàn di có sẵn), không thêm thư viện.
// Thêm theo Figma: CarouselIndicators (chấm hoặc vạch, có khung nổi trên ảnh), size md · lg.
// A11y theo W3C APG Carousel: region aria-roledescription="carousel", slide là group aria-roledescription="slide"
// tên "1 of 5"; nút Trước, Sau và chấm là nút có tên; ← → (dọc: ↑ ↓) khi focus trong carousel.
// orientation="vertical" (như shadcn) và autoPlay theo APG Auto-rotating carousel: có nút
// CarouselPlayPause, dừng khi rê chuột hoặc focus vào trong, aria-live="off" khi đang chạy, không tự chạy khi
// người dùng bật giảm chuyển động (WCAG 2.2.2).

type CarouselSize = "md" | "lg"
type CarouselOrientation = "horizontal" | "vertical"

type CarouselLabels = {
  previous: string
  next: string
  /** Tên slide, ví dụ "1 of 5". */
  slide: (current: number, total: number) => string
  /** Tên chấm, ví dụ "Go to slide 2". */
  goTo: (n: number) => string
  /** Tên nút tự chạy. */
  play: string
  pause: string
}

const LABELS: CarouselLabels = {
  previous: "Previous slide",
  next: "Next slide",
  slide: (current, total) => `${current} of ${total}`,
  goTo: (n) => `Go to slide ${n}`,
  play: "Start slide rotation",
  pause: "Stop slide rotation",
}

type CarouselApi = {
  /** Vị trí đang xem (đếm từ 0) trên các điểm dừng. */
  selected: number
  /** Số điểm dừng: số slide trừ số slide thấy cùng lúc, cộng 1. */
  count: number
  canPrevious: boolean
  canNext: boolean
  scrollTo: (index: number) => void
  scrollPrevious: () => void
  scrollNext: () => void
  /** Đang tự chạy (có autoPlay, chưa bị dừng bằng nút; rê chuột, focus chỉ tạm dừng). */
  playing: boolean
  setPlaying: (playing: boolean) => void
}

type CarouselContextValue = CarouselApi & {
  /** Đã đo và chỉ có một điểm dừng (hoặc chưa có slide): không có gì để chuyển nên nút và chấm không hiện. */
  still: boolean
  size: CarouselSize
  orientation: CarouselOrientation
  labels: CarouselLabels
  viewportRef: React.RefObject<HTMLDivElement | null>
  onScroll: () => void
}

const CarouselContext = React.createContext<CarouselContextValue | null>(null)

function useCarousel() {
  const ctx = React.useContext(CarouselContext)
  if (!ctx) throw new Error("useCarousel must be used inside <Carousel>.")
  return ctx
}

type CarouselProps = Omit<React.ComponentProps<"section">, "onSelect"> & {
  /** Cỡ nút mũi tên (36, 44 px) và chấm (6, 8 px). Mặc định md. */
  size?: CarouselSize
  /** Hướng lướt. vertical: đặt chiều cao cho CarouselContent (ví dụ h-80), nút nằm trên, dưới. Mặc định horizontal. */
  orientation?: CarouselOrientation
  /**
   * Tự chuyển slide: true (5 giây) hoặc số mili giây. Tới slide cuối thì quay về đầu. Dừng khi rê chuột, focus vào
   * trong; không tự chạy khi giảm chuyển động. Nên kèm CarouselPlayPause (APG).
   */
  autoPlay?: boolean | number
  /** Hết slide thì quay về đầu (và ngược lại). Mặc định false. */
  loop?: boolean
  /** Slide mở đầu, đếm từ 0, ví dụ ảnh vừa bấm khi mở trình xem ảnh. Mặc định 0. */
  startIndex?: number
  labels?: Partial<CarouselLabels>
  /** Gọi khi đổi vị trí đang xem. */
  onSelect?: (index: number) => void
  /** Nhận API điều khiển (giống setApi của shadcn). */
  setApi?: (api: CarouselApi) => void
}

/**
 * Vùng carousel. Bố cục lưới: CarouselContent, CarouselPrevious, CarouselNext chồng lên cùng ô (nút canh giữa theo
 * chiều dọc của vùng hiển thị, cách mép 16 px); CarouselIndicators nằm hàng dưới, cách 16 px (Figma controls=both),
 * hoặc nổi trên ảnh khi framed.
 */
function Carousel({
  size = "md",
  orientation = "horizontal",
  autoPlay = false,
  loop = false,
  startIndex = 0,
  labels: labelsProp,
  onSelect,
  setApi,
  className,
  children,
  onKeyDown,
  onMouseEnter,
  onMouseLeave,
  onTouchStart,
  onTouchEnd,
  onTouchCancel,
  onFocusCapture,
  onBlurCapture,
  "aria-label": ariaLabel,
  ...props
}: CarouselProps) {
  const vertical = orientation === "vertical"
  const labels = useLabels("carousel", LABELS, labelsProp)
  const viewportRef = React.useRef<HTMLDivElement>(null)
  const [state, setState] = React.useState({ selected: startIndex, count: 0, atStart: true, atEnd: true, measured: false })
  const [announce, setAnnounce] = React.useState("")
  const frame = React.useRef(0)

  /** Chỗ cuộn tới của một điểm dừng. Viết từ phải sang trái thì scrollLeft đi về số âm. */
  const spot = React.useCallback(
    (vp: HTMLElement, stop: number, behavior: ScrollBehavior): ScrollToOptions =>
      vertical ? { top: stop, behavior } : { left: isRtl(vp) ? -stop : stop, behavior },
    [vertical]
  )

  /** Điểm dừng của từng slide: quãng cuộn từ đầu hàng, gộp các điểm trùng ở cuối. */
  const getStops = React.useCallback(() => {
    const vp = viewportRef.current
    if (!vp) return [] as number[]
    const items = Array.from(vp.querySelectorAll<HTMLElement>("[data-slot=carousel-item]"))
    const max = vertical ? vp.scrollHeight - vp.clientHeight : vp.scrollWidth - vp.clientWidth
    // Quãng cách từ đầu dòng: viết từ phải sang trái thì đo từ mép phải.
    const rtl = isRtl(vp)
    const offset = (el: HTMLElement) => (vertical ? el.offsetTop : rtl ? -el.offsetLeft - el.offsetWidth : el.offsetLeft)
    const first = items[0] ? offset(items[0]) : 0
    const stops: number[] = []
    for (const el of items) {
      const stop = Math.min(Math.max(offset(el) - first, 0), max)
      if (!stops.length || stop - stops.at(-1)! > 1) stops.push(stop)
    }
    return stops
  }, [vertical])

  const measure = React.useCallback(() => {
    const vp = viewportRef.current
    if (!vp) return
    const stops = getStops()
    const items = Array.from(vp.querySelectorAll<HTMLElement>("[data-slot=carousel-item]"))
    items.forEach((el, i) => {
      if (!el.hasAttribute("data-own-label")) el.setAttribute("aria-label", labels.slide(i + 1, items.length))
    })
    const x = vertical ? vp.scrollTop : Math.abs(vp.scrollLeft)
    let selected = 0
    stops.forEach((s, i) => {
      if (Math.abs(s - x) < Math.abs(stops[selected]! - x)) selected = i
    })
    const max = vertical ? vp.scrollHeight - vp.clientHeight : vp.scrollWidth - vp.clientWidth
    setState((prev) => {
      const next = { selected, count: stops.length, atStart: x <= 1, atEnd: x >= max - 1, measured: true }
      return prev.measured && prev.selected === next.selected && prev.count === next.count && prev.atStart === next.atStart && prev.atEnd === next.atEnd
        ? prev
        : next
    })
  }, [getStops, labels, vertical])

  const onScroll = React.useCallback(() => {
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(measure)
  }, [measure])

  // Chỉ lúc gắn vào trang: đứng ngay ở slide mở đầu, không cuộn tới.
  React.useLayoutEffect(() => {
    const vp = viewportRef.current
    const stops = startIndex > 0 ? getStops() : []
    if (vp && stops.length) vp.scrollTo?.(spot(vp, stops[Math.min(startIndex, stops.length - 1)]!, "instant"))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  React.useLayoutEffect(() => {
    measure()
    const vp = viewportRef.current
    if (!vp) return
    return watchSize(measure, [vp])
  }, [measure, children])

  const selectedRef = React.useRef(state.selected)
  React.useEffect(() => {
    if (selectedRef.current !== state.selected) onSelect?.(state.selected)
    selectedRef.current = state.selected
  }, [state.selected, onSelect])

  const scrollTo = React.useCallback(
    (index: number, speak = true) => {
      const vp = viewportRef.current
      const stops = getStops()
      if (!vp || !stops.length) return
      const i = Math.min(Math.max(index, 0), stops.length - 1)
      vp.scrollTo?.(spot(vp, stops[i]!, smoothScroll()))
      if (speak) setAnnounce(labels.slide(i + 1, stops.length))
    },
    [getStops, labels, spot]
  )

  // Tự chạy: playing là ý người dùng (nút); hover, focus, ngón tay đặt trên khung chỉ tạm dừng. Giảm chuyển động thì mặc định không chạy.
  const reducedMotion = useReducedMotion()
  const [userPlaying, setUserPlaying] = React.useState<boolean | null>(null)
  const playing = Boolean(autoPlay) && (userPlaying ?? !reducedMotion)
  const [hovered, setHovered] = React.useState(false)
  const [focused, setFocused] = React.useState(false)
  const [touched, setTouched] = React.useState(false)
  const rotating = playing && !hovered && !focused && !touched && state.count > 1
  const delay = typeof autoPlay === "number" ? autoPlay : 5000

  React.useEffect(() => {
    if (!rotating) return
    const id = window.setTimeout(() => {
      scrollTo(state.atEnd ? 0 : state.selected + 1, false)
    }, delay)
    return () => window.clearTimeout(id)
  }, [rotating, delay, scrollTo, state.atEnd, state.selected])

  const setPlaying = React.useCallback((value: boolean) => setUserPlaying(value), [])

  const canPrevious = loop ? state.count > 1 : !state.atStart
  const canNext = loop ? state.count > 1 : !state.atEnd

  const scrollPrevious = React.useCallback(() => {
    if (state.atStart) {
      if (loop) scrollTo(state.count - 1)
      return
    }
    scrollTo(state.selected - 1)
  }, [loop, scrollTo, state.atStart, state.count, state.selected])

  const scrollNext = React.useCallback(() => {
    if (state.atEnd) {
      if (loop) scrollTo(0)
      return
    }
    scrollTo(state.selected + 1)
  }, [loop, scrollTo, state.atEnd, state.selected])

  const api = React.useMemo<CarouselApi>(
    () => ({
      selected: state.selected,
      count: state.count,
      canPrevious,
      canNext,
      scrollTo,
      scrollPrevious,
      scrollNext,
      playing,
      setPlaying,
    }),
    [state.selected, state.count, canPrevious, canNext, scrollTo, scrollPrevious, scrollNext, playing, setPlaying]
  )

  React.useEffect(() => {
    setApi?.(api)
  }, [api, setApi])

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    onKeyDown?.(event)
    const target = event.target as HTMLElement
    // Tabs, Radio, Menu trong slide nhận phím trước: đã dùng phím mũi tên thì slide đứng yên. Khung nổi mở từ slide cũng gửi phím tới đây.
    if (event.defaultPrevented || !event.currentTarget.contains(target)) return
    if (target.closest("input, textarea, select, [contenteditable=true]")) return
    const key = flowKey(event)
    if (key === (vertical ? "ArrowUp" : "ArrowLeft")) {
      event.preventDefault()
      scrollPrevious()
    } else if (key === (vertical ? "ArrowDown" : "ArrowRight")) {
      event.preventDefault()
      scrollNext()
    }
  }

  /** Vuốt không gửi sự kiện chuột: tự đếm ngón tay còn trên khung. Nhấc hết tay thì chờ lại đủ một nhịp mới chuyển. */
  const noteTouch = (event: React.TouchEvent<HTMLElement>) =>
    setTouched(Array.from(event.touches).some((touch) => event.currentTarget.contains(touch.target as Node)))

  return (
    <CarouselContext.Provider value={{ ...api, still: state.measured && state.count < 2, size, orientation, labels, viewportRef, onScroll }}>
      <section
        data-slot="carousel"
        data-size={size}
        data-orientation={orientation}
        aria-roledescription="carousel"
        aria-label={ariaLabel}
        onKeyDown={handleKeyDown}
        onMouseEnter={(e) => {
          onMouseEnter?.(e)
          setHovered(true)
        }}
        onMouseLeave={(e) => {
          onMouseLeave?.(e)
          setHovered(false)
        }}
        onTouchStart={(e) => {
          onTouchStart?.(e)
          noteTouch(e)
        }}
        onTouchEnd={(e) => {
          onTouchEnd?.(e)
          noteTouch(e)
        }}
        onTouchCancel={(e) => {
          onTouchCancel?.(e)
          noteTouch(e)
        }}
        onFocusCapture={(e) => {
          onFocusCapture?.(e)
          setFocused(true)
        }}
        onBlurCapture={(e) => {
          onBlurCapture?.(e)
          if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false)
        }}
        // Trên giấy không lướt được: mọi slide hiện ra, hết chỗ thì xuống dòng, không in nút và chấm.
        className={cn("group/carousel relative grid grid-cols-1 gap-y-2xl print:block", className)}
        {...props}
      >
        {children}
        <span className="sr-only" aria-live={rotating ? "off" : "polite"} aria-atomic="true">
          {announce}
        </span>
      </section>
    </CarouselContext.Provider>
  )
}

/** Vùng hiển thị: bo radius-xl, nền bg-tertiary, cuộn ngang có điểm dừng (scroll-snap), ẩn thanh cuộn. */
function CarouselContent({ className, children, ...props }: React.ComponentProps<"div">) {
  const { viewportRef, onScroll, orientation } = useCarousel()
  const vertical = orientation === "vertical"
  return (
    <div
      ref={viewportRef}
      data-slot="carousel-content"
      // Vùng cuộn nhận focus được (axe scrollable-region-focusable, Safari); focus vào rồi ← → để chuyển.
      tabIndex={0}
      onScroll={onScroll}
      className={cn(
        "col-start-1 row-start-1 snap-mandatory rounded-xl bg-tertiary outline-none focus-visible:shadow-focus-ring [scrollbar-width:none] print:overflow-visible print:bg-transparent [&::-webkit-scrollbar]:hidden",
        vertical
          ? "snap-y overflow-x-hidden overflow-y-auto overscroll-y-contain"
          : "snap-x overflow-x-auto overflow-y-hidden overscroll-x-contain"
      )}
    >
      <div className={cn("flex print:gap-y-5xl", vertical ? "flex-col print:h-auto" : "print:flex-wrap", className)} {...props}>
        {children}
      </div>
    </div>
  )
}

/** Một slide: mặc định rộng bằng vùng hiển thị (basis-full); đổi basis để thấy nhiều slide cùng lúc. */
function CarouselItem({ className, "aria-label": ariaLabel, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="group"
      aria-roledescription="slide"
      aria-label={ariaLabel}
      data-own-label={ariaLabel ? "" : undefined}
      data-slot="carousel-item"
      className={cn("min-w-0 shrink-0 grow-0 basis-full snap-start print:break-inside-avoid", className)}
      {...props}
    />
  )
}

const ARROW = [
  "z-10 col-start-1 row-start-1 inline-flex items-center justify-center self-center rounded-full p-md print:hidden",
  "bg-alpha-white-90 text-fg-secondary backdrop-blur-md transition-opacity outline-none forced-edge",
  "hover:text-fg-secondary-hover focus-visible:shadow-focus-ring aria-disabled:cursor-default aria-disabled:opacity-50 aria-disabled:hover:text-fg-secondary",
  "disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:text-fg-secondary",
  "group-data-[size=md]/carousel:size-9 group-data-[size=lg]/carousel:size-11",
  "[&_svg]:shrink-0 group-data-[size=md]/carousel:[&_svg]:size-5 group-data-[size=lg]/carousel:[&_svg]:size-6",
]

type CarouselArrowProps = Omit<React.ComponentProps<"button">, "children"> & { children?: React.ReactNode }

/** Vị trí nút theo hướng: ngang thì hai bên giữa chiều cao, dọc thì trên, dưới giữa chiều ngang. */
const PREV_POS = { horizontal: "ms-2xl justify-self-start", vertical: "mt-2xl self-start justify-self-center" }
const NEXT_POS = { horizontal: "me-2xl justify-self-end", vertical: "mb-2xl self-end justify-self-center" }

/** Nút Trước: tròn 36 (lg 44), nền alpha-white-90 mờ nền, cách mép trái 16; mờ đi (aria-disabled, vẫn giữ focus) khi ở đầu, trừ loop. */
function CarouselPrevious({ className, children, onClick, ...props }: CarouselArrowProps) {
  const { canPrevious, scrollPrevious, labels, orientation, still } = useCarousel()
  if (still) return null
  return (
    <button
      type="button"
      data-slot="carousel-previous"
      aria-label={labels.previous}
      aria-disabled={!canPrevious || undefined}
      onClick={(e) => {
        onClick?.(e)
        if (!e.defaultPrevented && canPrevious) scrollPrevious()
      }}
      className={cn(ARROW, PREV_POS[orientation], className)}
      {...props}
    >
      {children ?? (orientation === "vertical" ? <ChevronUpIcon aria-hidden /> : <ChevronLeftIcon aria-hidden className="rtl:-scale-x-100" />)}
    </button>
  )
}

/** Nút Sau: như CarouselPrevious, cách mép phải 16. */
function CarouselNext({ className, children, onClick, ...props }: CarouselArrowProps) {
  const { canNext, scrollNext, labels, orientation, still } = useCarousel()
  if (still) return null
  return (
    <button
      type="button"
      data-slot="carousel-next"
      aria-label={labels.next}
      aria-disabled={!canNext || undefined}
      onClick={(e) => {
        onClick?.(e)
        if (!e.defaultPrevented && canNext) scrollNext()
      }}
      className={cn(ARROW, NEXT_POS[orientation], className)}
      {...props}
    >
      {children ?? (orientation === "vertical" ? <ChevronDownIcon aria-hidden /> : <ChevronRightIcon aria-hidden className="rtl:-scale-x-100" />)}
    </button>
  )
}

/**
 * Nút tự chạy (APG Auto-rotating carousel): cùng hình nút mũi tên, nổi ở góc trên phải vùng hiển thị (dọc: góc trên
 * trái). Đặt trước CarouselContent để đứng đầu thứ tự Tab. Tên đổi theo trạng thái ("Stop slide rotation" khi đang chạy).
 */
function CarouselPlayPause({ className, onClick, ...props }: Omit<React.ComponentProps<"button">, "children">) {
  const { playing, setPlaying, labels, orientation, still } = useCarousel()
  if (still) return null
  return (
    <button
      type="button"
      data-slot="carousel-play-pause"
      aria-label={playing ? labels.pause : labels.play}
      onClick={(e) => {
        onClick?.(e)
        if (!e.defaultPrevented) setPlaying(!playing)
      }}
      className={cn(
        ARROW,
        "mt-2xl self-start",
        orientation === "vertical" ? "ms-2xl justify-self-start" : "me-2xl justify-self-end",
        className
      )}
      {...props}
    >
      {playing ? <MediaPauseIcon aria-hidden /> : <MediaPlayIcon aria-hidden />}
    </button>
  )
}

type CarouselIndicatorsProps = React.ComponentProps<"div"> & {
  /** dot: chấm 6 (lg 8), chấm đang xem dài gấp đôi; line: vạch 40. Mặc định dot (Figma style). */
  variant?: "dot" | "line"
  /** Khung nổi trên ảnh (nền alpha-white-90, mờ nền), đặt ở đáy vùng hiển thị (Figma framed, Carousel image). */
  framed?: boolean
  /** on-brand: trên nền bg-brand-section, chấm đang xem màu trắng, chấm khác trắng 60%. */
  surface?: "default" | "on-brand"
}

const MARK = {
  default: {
    current: "bg-fg-brand-primary-alt",
    rest: "bg-(--color-bg-quaternary) forced-edge group-hover/dot:bg-(--color-fg-quaternary)",
  },
  "on-brand": {
    current: "bg-(--color-white) forced-colors:bg-[Highlight]",
    rest: "bg-overlay-control-light group-hover/dot:bg-overlay-control-light-hover",
  },
}

/**
 * Chấm chuyển slide (Figma Pagination dot group): mỗi chấm là nút "Go to slide 2", chấm đang xem aria-current.
 * Mỗi nút rộng ít nhất 24 × 24 (WCAG 2.5.8), chấm nằm giữa; nên chấm md cách nhau 18 px thay vì 12 như Figma.
 */
function CarouselIndicators({ variant = "dot", framed = false, surface = "default", className, ...props }: CarouselIndicatorsProps) {
  const { count, selected, scrollTo, labels, size, still } = useCarousel()
  if (still) return null
  // count 0 là chưa đo (HTML từ máy chủ): giữ sẵn chỗ của hàng chấm, trang không nhảy khi JavaScript chạy xong.
  const measuring = count === 0
  return (
    <div
      data-slot="carousel-indicators"
      data-variant={variant}
      aria-hidden={measuring || undefined}
      className={cn(
        "flex items-center justify-self-center print:hidden",
        measuring && "invisible",
        framed
          ? "z-10 col-start-1 row-start-1 mb-2xl self-end rounded-full bg-alpha-white-90 forced-edge backdrop-blur-md"
          : "row-start-2",
        framed && (size === "lg" ? "px-sm py-xs" : "px-xs"),
        // Nút chấm cao 24 (WCAG 2.5.8) nhưng chấm chỉ 6 (lg 8): lề âm để chấm cách ảnh đúng 16 như Figma, hàng chấm cao bằng chấm.
        !framed && (size === "lg" ? "-my-2" : "-my-[9px]"),
        className
      )}
      {...props}
    >
      {measuring ? <span className="h-6" /> : null}
      {Array.from({ length: count }, (_, i) => {
        const current = i === selected
        return (
          <button
            key={i}
            type="button"
            data-slot="carousel-indicator"
            aria-label={labels.goTo(i + 1)}
            aria-current={current ? "true" : undefined}
            onClick={() => scrollTo(i)}
            className="group/dot flex h-6 min-w-6 shrink-0 items-center justify-center rounded-full px-sm outline-none focus-visible:shadow-focus-ring"
          >
            <span
              aria-hidden
              data-slot="carousel-indicator-mark"
              className={cn(
                "block rounded-full transition-[width,background-color] duration-200 motion-reduce:transition-none",
                MARK[surface][current ? "current" : "rest"],
                size === "lg" ? "h-2" : "h-1.5",
                variant === "line" ? "w-10" : size === "lg" ? (current ? "w-4" : "w-2") : current ? "w-3" : "w-1.5"
              )}
            />
          </button>
        )
      })}
    </div>
  )
}

export {
  Carousel,
  CarouselContent,
  CarouselIndicators,
  CarouselItem,
  CarouselNext,
  CarouselPlayPause,
  CarouselPrevious,
  useCarousel,
}
export type { CarouselApi, CarouselIndicatorsProps, CarouselLabels, CarouselOrientation, CarouselProps, CarouselSize }
