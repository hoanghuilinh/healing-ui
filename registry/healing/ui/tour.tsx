"use client"

import * as React from "react"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"

import { asWritten } from "@/registry/healing/lib/inline-text"
import { useLabels } from "@/registry/healing/lib/labels"
import { smoothScroll } from "@/registry/healing/lib/media-query"
import { usePortalDir } from "@/registry/healing/lib/rtl"
import { focusIsFree, tabStops } from "@/registry/healing/lib/tab-stops"
import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { CloseButton } from "@/registry/healing/ui/close-button"

// Tour theo Figma Tour 17018:4968 (docs/mapping/tour.md).
// shadcn chưa có Tour; Ant Design gọi Tour, Atlassian gọi Spotlight/Onboarding, Material gọi Coachmark.
// Dựng trên Base UI Popover: khung không modal, neo vào phần tử đích của từng bước (Positioner anchor).
// Hành vi: mở thì focus vào nút Next; Esc hoặc Skip kết thúc và trả focus về phần tử đích (đích chỉ là chữ, hình thì về
// nút đã mở tour); không tự chuyển bước;
// bấm ra ngoài không đóng (người dùng có thể đang thao tác thử trên phần tử đích).
// spotlight (như Ant Design Tour mask, Atlassian Spotlight): lớp phủ tối bg-overlay/70 khoét sáng
// quanh phần tử đích, chỉ để nhìn (aria-hidden, không chặn chuột) nên vẫn bấm thử được trên trang.

type TourSide = "top" | "bottom" | "left" | "right"

type TourStep = {
  /** Selector CSS của phần tử đích (ví dụ "#export-button"). */
  target: string
  title: React.ReactNode
  description?: React.ReactNode
  /** Ảnh minh hoạ (Figma showImage): khung 140 px cao, bo 8 px. */
  image?: React.ReactNode
  /** Cạnh đặt khung so với đích (Figma placement). Mặc định "bottom". */
  side?: TourSide
}

type TourLabels = {
  next: string
  back: string
  done: string
  skip: string
  close: string
  /** Chữ bước, ví dụ "1 of 4". */
  step: (current: number, total: number) => string
}

const DEFAULT_LABELS: TourLabels = {
  next: "Next",
  back: "Back",
  done: "Done",
  skip: "Skip",
  close: "Close tour",
  step: (current, total) => `${current} of ${total}`,
}

type TourProps = {
  steps: TourStep[]
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Bước hiện tại, đếm từ 0. */
  step?: number
  defaultStep?: number
  onStepChange?: (step: number) => void
  /** Gọi khi bấm Done ở bước cuối (khác với Skip, Esc hay nút đóng). */
  onFinish?: () => void
  labels?: Partial<TourLabels>
  /** Hiện chữ bước "1 of 4" (Figma step). Mặc định true. */
  showStep?: boolean
  /** Nút đóng ở hàng tiêu đề (Figma showClose). Mặc định true. */
  showClose?: boolean
  /** Nút Skip ở chân (Figma footer). Mặc định true. */
  showSkip?: boolean
  /** Mũi tên chỉ về đích. Mặc định true. */
  arrow?: boolean
  /** Phủ tối trang, chừa sáng phần tử đích (bo radius-lg). Mặc định false. */
  spotlight?: boolean
  /** Khoảng sáng quanh phần tử đích, px. Mặc định 4. */
  spotlightPadding?: number
  className?: string
}

const ARROW = [
  "absolute size-3 rotate-45 border-secondary bg-primary",
  "data-[side=bottom]:-top-1.5 data-[side=bottom]:border-t data-[side=bottom]:border-l",
  "data-[side=top]:-bottom-1.5 data-[side=top]:border-r data-[side=top]:border-b",
  "data-[side=left]:-right-1.5 data-[side=left]:border-t data-[side=left]:border-r",
  "data-[side=right]:-left-1.5 data-[side=right]:border-b data-[side=right]:border-l",
]

function useControlled<T>(value: T | undefined, defaultValue: T, onChange?: (v: T) => void) {
  const [inner, setInner] = React.useState(defaultValue)
  const current = value !== undefined ? value : inner
  const set = React.useCallback(
    (next: T) => {
      if (value === undefined) setInner(next)
      onChange?.(next)
    },
    [value, onChange]
  )
  return [current, set] as const
}

function getTarget(selector: string | undefined) {
  if (!selector || typeof document === "undefined") return null
  return document.querySelector<HTMLElement>(selector)
}

type Rect = { top: number; left: number; width: number; height: number }

/** Theo dõi khung của phần tử đích mỗi khung hình (cuộn, đổi cỡ, phần tử di chuyển) khi bật. */
function useTargetRect(selector: string | undefined, enabled: boolean) {
  const [rect, setRect] = React.useState<Rect | null>(null)
  React.useEffect(() => {
    if (!enabled) return
    let frame = 0
    let last = ""
    const tick = () => {
      const el = getTarget(selector)
      const r = el?.getBoundingClientRect()
      const next = r ? { top: r.top, left: r.left, width: r.width, height: r.height } : null
      const key = next ? `${next.top}|${next.left}|${next.width}|${next.height}` : ""
      if (key !== last) {
        last = key
        setRect(next)
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [selector, enabled])
  return enabled ? rect : null
}

/**
 * Tour: chuỗi khung gợi ý neo vào từng phần tử trên trang (Figma Tour). Khung 320 px, padding 12,
 * các phần cách 10 px; chân có Skip (tertiary), Back (secondary), Next/Done (primary), đều size sm.
 */
function Tour({
  steps,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  step: stepProp,
  defaultStep = 0,
  onStepChange,
  onFinish,
  labels: labelsProp,
  showStep = true,
  showClose = true,
  showSkip = true,
  arrow = true,
  spotlight = false,
  spotlightPadding = 4,
  className,
}: TourProps) {
  const dir = usePortalDir()
  const labels = useLabels("tour", DEFAULT_LABELS, labelsProp)
  const [open, setOpen] = useControlled(openProp, defaultOpen, onOpenChange)
  const [rawStep, setStep] = useControlled(stepProp, defaultStep, onStepChange)
  const total = steps.length
  const index = Math.min(Math.max(rawStep, 0), Math.max(total - 1, 0))
  const current = steps[index]
  const isLast = index === total - 1
  const nextRef = React.useRef<HTMLButtonElement>(null)
  const targetRef = React.useRef<HTMLElement | null>(null)
  const rect = useTargetRect(current?.target, open && spotlight)
  // Base UI giữ hàm anchor cũ giữa các lần render: truyền phần tử theo bước để khung đổi neo khi sang bước mới.
  const anchorEl = React.useMemo(() => (open ? getTarget(current?.target) : null), [open, current?.target])

  // Đưa phần tử đích vào tầm nhìn mỗi khi đổi bước.
  React.useEffect(() => {
    if (!open || !current) return
    const el = getTarget(current.target)
    targetRef.current = el
    if (!el) return
    el.scrollIntoView?.({ block: "nearest", inline: "nearest", behavior: smoothScroll() })
  }, [open, current])

  if (!current) return null

  const go = (next: number) => {
    // Nút Back biến mất ở bước đầu: chuyển focus sang Next trước để không rơi về khung.
    if (next === 0) nextRef.current?.focus()
    setStep(next)
  }

  const close = () => setOpen(false)

  const finish = () => {
    onFinish?.()
    close()
  }

  return (
    <PopoverPrimitive.Root
      open={open}
      onOpenChange={(next, details) => {
        // Bấm ra ngoài không kết thúc tour; Esc và nút đóng thì có.
        if (!next && details.reason === "outside-press") return
        setOpen(next)
      }}
    >
      <PopoverPrimitive.Portal dir={dir}>
        {rect ? (
          <div
            aria-hidden
            data-slot="tour-spotlight"
            className="pointer-events-none fixed z-50 rounded-lg print:hidden shadow-[0_0_0_9999px_color-mix(in_srgb,var(--color-bg-overlay)_70%,transparent)] transition-[top,left,width,height] duration-200 motion-reduce:transition-none forced-colors:outline-2 forced-colors:outline-[Highlight] forced-colors:outline-solid"
            style={{
              top: rect.top - spotlightPadding,
              left: rect.left - spotlightPadding,
              width: rect.width + spotlightPadding * 2,
              height: rect.height + spotlightPadding * 2,
            }}
          />
        ) : null}
        <PopoverPrimitive.Positioner
          anchor={anchorEl}
          side={current.side ?? "bottom"}
          align="center"
          sideOffset={arrow ? 12 : 8}
          collisionPadding={16}
          className="isolate z-50 print:hidden"
        >
          <PopoverPrimitive.Popup
            data-slot="tour"
            data-step={index + 1}
            initialFocus={nextRef}
            finalFocus={() => {
              if (!focusIsFree()) return false
              const target = targetRef.current ?? getTarget(current.target)
              const stops = target?.parentElement ? tabStops(target.parentElement) : []
              return stops.find((stop) => target?.contains(stop)) ?? true
            }}
            className={cn(
              "relative flex w-80 max-w-[calc(100vw-2rem)] flex-col gap-lg rounded-xl border border-secondary bg-primary p-xl text-sm text-primary shadow-lg outline-none",
              "origin-(--transform-origin) transition-[opacity,scale] duration-150 motion-reduce:transition-none",
              "data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0",
              className
            )}
          >
            {current.image ? (
              <div data-slot="tour-image" className="h-35 overflow-hidden rounded-lg bg-tertiary [&>img]:size-full [&>img]:object-cover">
                {current.image}
              </div>
            ) : null}
            {showStep ? (
              <p data-slot="tour-step" className="text-xs font-medium text-tertiary">
                {labels.step(index + 1, total)}
              </p>
            ) : null}
            <div data-slot="tour-header" className="flex items-center gap-md">
              <PopoverPrimitive.Title data-slot="tour-title" className="min-w-0 flex-1 text-sm font-semibold text-primary">
                {asWritten(current.title)}
              </PopoverPrimitive.Title>
              {showClose ? (
                <PopoverPrimitive.Close
                  data-slot="tour-close"
                  render={<CloseButton size="3xs" accessibleLabel={labels.close} className="shrink-0 self-start" />}
                />
              ) : null}
            </div>
            {current.description ? (
              <PopoverPrimitive.Description data-slot="tour-description" className="text-sm text-tertiary">
                {asWritten(current.description)}
              </PopoverPrimitive.Description>
            ) : null}
            <div data-slot="tour-footer" className="flex items-center gap-md">
              {showSkip && !isLast ? (
                <Button size="sm" hierarchy="tertiary" onClick={close}>
                  {labels.skip}
                </Button>
              ) : null}
              <span className="flex-1" />
              {index > 0 ? (
                <Button size="sm" hierarchy="secondary" onClick={() => go(index - 1)}>
                  {labels.back}
                </Button>
              ) : null}
              <Button ref={nextRef} size="sm" hierarchy="primary" onClick={() => (isLast ? finish() : go(index + 1))}>
                {isLast ? labels.done : labels.next}
              </Button>
            </div>
            <span className="sr-only" aria-live="polite">
              {labels.step(index + 1, total)}
            </span>
            {arrow ? <PopoverPrimitive.Arrow data-slot="tour-arrow" className={cn(ARROW)} /> : null}
          </PopoverPrimitive.Popup>
        </PopoverPrimitive.Positioner>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}

export { Tour, DEFAULT_LABELS as TOUR_DEFAULT_LABELS }
export type { TourLabels, TourProps, TourSide, TourStep }
