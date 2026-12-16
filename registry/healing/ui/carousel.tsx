"use client"

import * as React from "react"
import { ChevronLeftIcon, ChevronRightIcon } from "@healing-icons/react"

import { cn } from "@/registry/healing/lib/utils"

// Carousel theo Figma Carousel 17010:24574, Carousel image 1253:237, Pagination dot group 1111:38
// (docs/mapping/carousel.md, Claude tự duyệt theo CLAUDE.md A13 ngày 17/12/2026).
// Khung shadcn (Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext) nhưng không dùng Embla:
// cuộn ngang bằng CSS scroll-snap (vuốt, cuộn bằng bàn di có sẵn), không thêm thư viện (A3).
// Thêm theo Figma: CarouselIndicators (chấm hoặc vạch, có khung nổi trên ảnh), size md · lg.
// A11y theo W3C APG Carousel: region aria-roledescription="carousel", slide là group aria-roledescription="slide"
// tên "1 of 5"; không tự chạy; nút Trước, Sau và chấm là nút có tên; ← → khi focus trong carousel.

type CarouselSize = "md" | "lg"

type CarouselLabels = {
  previous: string
  next: string
  /** Tên slide, ví dụ "1 of 5". */
  slide: (current: number, total: number) => string
  /** Tên chấm, ví dụ "Go to slide 2". */
  goTo: (n: number) => string
}

const DEFAULT_LABELS: CarouselLabels = {
  previous: "Previous slide",
  next: "Next slide",
  slide: (current, total) => `${current} of ${total}`,
  goTo: (n) => `Go to slide ${n}`,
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
}

type CarouselContextValue = CarouselApi & {
  size: CarouselSize
  labels: CarouselLabels
  viewportRef: React.RefObject<HTMLDivElement | null>
  onScroll: () => void
}

const CarouselContext = React.createContext<CarouselContextValue | null>(null)

function useCarousel() {
  const ctx = React.useContext(CarouselContext)
  if (!ctx) throw new Error("useCarousel phải nằm trong <Carousel>")
  return ctx
}

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
}

type CarouselProps = Omit<React.ComponentProps<"section">, "onSelect"> & {
  /** Cỡ nút mũi tên (36, 44 px) và chấm (6, 8 px). Mặc định md. */
  size?: CarouselSize
  /** Hết slide thì quay về đầu (và ngược lại). Mặc định false. */
  loop?: boolean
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
  loop = false,
  labels: labelsProp,
  onSelect,
  setApi,
  className,
  children,
  onKeyDownCapture,
  "aria-label": ariaLabel,
  ...props
}: CarouselProps) {
  const labels = React.useMemo(() => ({ ...DEFAULT_LABELS, ...labelsProp }), [labelsProp])
  const viewportRef = React.useRef<HTMLDivElement>(null)
  const [state, setState] = React.useState({ selected: 0, count: 0, atStart: true, atEnd: true })
  const [announce, setAnnounce] = React.useState("")
  const frame = React.useRef(0)

  /** Điểm dừng của từng slide (scrollLeft), gộp các điểm trùng ở cuối. */
  const getStops = React.useCallback(() => {
    const vp = viewportRef.current
    if (!vp) return [] as number[]
    const items = Array.from(vp.querySelectorAll<HTMLElement>("[data-slot=carousel-item]"))
    const max = vp.scrollWidth - vp.clientWidth
    const first = items[0]?.offsetLeft ?? 0
    const stops: number[] = []
    for (const el of items) {
      const left = Math.min(Math.max(el.offsetLeft - first, 0), max)
      if (!stops.length || left - stops[stops.length - 1] > 1) stops.push(left)
    }
    return stops
  }, [])

  const measure = React.useCallback(() => {
    const vp = viewportRef.current
    if (!vp) return
    const stops = getStops()
    const items = Array.from(vp.querySelectorAll<HTMLElement>("[data-slot=carousel-item]"))
    items.forEach((el, i) => {
      if (!el.hasAttribute("data-own-label")) el.setAttribute("aria-label", labels.slide(i + 1, items.length))
    })
    const x = vp.scrollLeft
    let selected = 0
    stops.forEach((s, i) => {
      if (Math.abs(s - x) < Math.abs(stops[selected] - x)) selected = i
    })
    const max = vp.scrollWidth - vp.clientWidth
    setState((prev) => {
      const next = { selected, count: stops.length, atStart: x <= 1, atEnd: x >= max - 1 }
      return prev.selected === next.selected && prev.count === next.count && prev.atStart === next.atStart && prev.atEnd === next.atEnd
        ? prev
        : next
    })
  }, [getStops, labels])

  const onScroll = React.useCallback(() => {
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(measure)
  }, [measure])

  React.useLayoutEffect(() => {
    measure()
    const vp = viewportRef.current
    if (!vp || typeof ResizeObserver === "undefined") return
    const ro = new ResizeObserver(() => measure())
    ro.observe(vp)
    return () => ro.disconnect()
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
      vp.scrollTo({ left: stops[i], behavior: prefersReducedMotion() ? "auto" : "smooth" })
      if (speak) setAnnounce(labels.slide(i + 1, stops.length))
    },
    [getStops, labels]
  )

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
    () => ({ selected: state.selected, count: state.count, canPrevious, canNext, scrollTo, scrollPrevious, scrollNext }),
    [state.selected, state.count, canPrevious, canNext, scrollTo, scrollPrevious, scrollNext]
  )

  React.useEffect(() => {
    setApi?.(api)
  }, [api, setApi])

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    onKeyDownCapture?.(event)
    const target = event.target as HTMLElement
    if (event.defaultPrevented || target.closest("input, textarea, select, [contenteditable=true]")) return
    if (event.key === "ArrowLeft") {
      event.preventDefault()
      scrollPrevious()
    } else if (event.key === "ArrowRight") {
      event.preventDefault()
      scrollNext()
    }
  }

  return (
    <CarouselContext.Provider value={{ ...api, size, labels, viewportRef, onScroll }}>
      <section
        data-slot="carousel"
        data-size={size}
        aria-roledescription="carousel"
        aria-label={ariaLabel}
        onKeyDownCapture={handleKeyDown}
        className={cn("group/carousel relative grid grid-cols-1 gap-y-2xl", className)}
        {...props}
      >
        {children}
        <span className="sr-only" aria-live="polite" aria-atomic="true">
          {announce}
        </span>
      </section>
    </CarouselContext.Provider>
  )
}

/** Vùng hiển thị: bo radius-xl, nền bg-tertiary, cuộn ngang có điểm dừng (scroll-snap), ẩn thanh cuộn. */
function CarouselContent({ className, children, ...props }: React.ComponentProps<"div">) {
  const { viewportRef, onScroll } = useCarousel()
  return (
    <div
      ref={viewportRef}
      data-slot="carousel-content"
      // Vùng cuộn nhận focus được (axe scrollable-region-focusable, Safari); focus vào rồi ← → để chuyển.
      tabIndex={0}
      onScroll={onScroll}
      className="col-start-1 row-start-1 snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-x-contain rounded-xl bg-tertiary outline-none focus-visible:shadow-focus-ring [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      <div className={cn("flex", className)} {...props}>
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
      className={cn("min-w-0 shrink-0 grow-0 basis-full snap-start", className)}
      {...props}
    />
  )
}

const ARROW = [
  "z-10 col-start-1 row-start-1 inline-flex items-center justify-center self-center rounded-full p-md",
  "bg-alpha-white-90 text-fg-secondary backdrop-blur-md transition-opacity outline-none",
  "hover:text-fg-secondary-hover focus-visible:shadow-focus-ring aria-disabled:cursor-default aria-disabled:opacity-50",
  "group-data-[size=md]/carousel:size-9 group-data-[size=lg]/carousel:size-11",
  "[&_svg]:shrink-0 group-data-[size=md]/carousel:[&_svg]:size-5 group-data-[size=lg]/carousel:[&_svg]:size-6",
]

type CarouselArrowProps = Omit<React.ComponentProps<"button">, "children"> & { children?: React.ReactNode }

/** Nút Trước: tròn 36 (lg 44), nền alpha-white-90 mờ nền, cách mép trái 16; mờ đi (aria-disabled, vẫn giữ focus) khi ở đầu, trừ loop. */
function CarouselPrevious({ className, children, onClick, ...props }: CarouselArrowProps) {
  const { canPrevious, scrollPrevious, labels } = useCarousel()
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
      className={cn(ARROW, "ml-2xl justify-self-start", className)}
      {...props}
    >
      {children ?? <ChevronLeftIcon aria-hidden />}
    </button>
  )
}

/** Nút Sau: như CarouselPrevious, cách mép phải 16. */
function CarouselNext({ className, children, onClick, ...props }: CarouselArrowProps) {
  const { canNext, scrollNext, labels } = useCarousel()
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
      className={cn(ARROW, "mr-2xl justify-self-end", className)}
      {...props}
    >
      {children ?? <ChevronRightIcon aria-hidden />}
    </button>
  )
}

type CarouselIndicatorsProps = React.ComponentProps<"div"> & {
  /** dot: chấm 6 (lg 8), chấm đang xem dài gấp đôi; line: vạch 40. Mặc định dot (Figma style). */
  variant?: "dot" | "line"
  /** Khung nổi trên ảnh (nền alpha-white-90, mờ nền), đặt ở đáy vùng hiển thị (Figma framed, Carousel image). */
  framed?: boolean
}

/**
 * Chấm chuyển slide (Figma Pagination dot group): mỗi chấm là nút "Go to slide 2", chấm đang xem aria-current.
 * Mỗi nút rộng ít nhất 24 × 24 (WCAG 2.5.8), chấm nằm giữa; nên chấm md cách nhau 18 px thay vì 12 như Figma.
 */
function CarouselIndicators({ variant = "dot", framed = false, className, ...props }: CarouselIndicatorsProps) {
  const { count, selected, scrollTo, labels, size } = useCarousel()
  if (count < 2) return null
  return (
    <div
      data-slot="carousel-indicators"
      data-variant={variant}
      className={cn(
        "flex items-center justify-self-center",
        framed
          ? "z-10 col-start-1 row-start-1 mb-2xl self-end rounded-full bg-alpha-white-90 backdrop-blur-md"
          : "row-start-2",
        framed && (size === "lg" ? "px-sm py-xs" : "px-xs"),
        className
      )}
      {...props}
    >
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
                current
                  ? "bg-fg-brand-primary-alt"
                  : "bg-(--color-bg-quaternary) group-hover/dot:bg-(--color-fg-quaternary)",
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

export { Carousel, CarouselContent, CarouselIndicators, CarouselItem, CarouselNext, CarouselPrevious, useCarousel }
export type { CarouselApi, CarouselIndicatorsProps, CarouselLabels, CarouselProps, CarouselSize }
