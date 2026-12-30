"use client"

import * as React from "react"
import { useDirection } from "@base-ui/react/direction-provider"
import { Drawer as DrawerPrimitive } from "@base-ui/react/drawer"
import CheckIcon from "@healing-icons/react/outline/check"
import ChevronLeftIcon from "@healing-icons/react/outline/chevron-left"
import ChevronRightIcon from "@healing-icons/react/outline/chevron-right"

import { asWritten, InlineText } from "@/registry/healing/lib/inline-text"
import { useLabels } from "@/registry/healing/lib/labels"
import { usePortalDir } from "@/registry/healing/lib/rtl"
import { useScrollFocus } from "@/registry/healing/lib/scroll-focus"
import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { ButtonRoot } from "@/registry/healing/ui/button-root"
import { ButtonUtility } from "@/registry/healing/ui/button-utility"
import { CloseButton } from "@/registry/healing/ui/close-button"
import { IconButton } from "@/registry/healing/ui/icon-button"

// Figma: Drawer 17022:6965, Drawer header 13951:5846, Drawer footer 13951:5884; Bottom sheet 18103:549 (header 18103:404),
// Action sheet 16508:83 (docs/mapping/drawer.md).
// Hành vi: Base UI Drawer (Dialog có vuốt để đóng): khoá focus, Esc đóng, bấm nền đóng, trả focus về nút mở.
// Hình: default dính cạnh, viền trong border-secondary_alt, shadow-xl; floating cách mép 8, bo 16.

const LABELS = { back: "Back", cancel: "Cancel", expand: "Expand", collapse: "Collapse" }

type DrawerSide = "right" | "left" | "bottom" | "top"
/** Cạnh theo chiều chữ: cuối dòng là bên phải, trang viết từ phải sang trái thì bên trái. */
type DrawerFlowSide = "inline-start" | "inline-end"
type DrawerSize = "sm" | "md" | "lg"
type DrawerType = "default" | "floating" | "sheet" | "action-sheet"

const SWIPE: Record<DrawerSide, "right" | "left" | "down" | "up"> = { right: "right", left: "left", bottom: "down", top: "up" }

type DrawerSnapPoint = DrawerPrimitive.Root.SnapPoint
type DrawerSnapPointDetails = DrawerPrimitive.Root.SnapPointChangeEventDetails

type DrawerRootValue = {
  side: DrawerSide
  /** false: trang phía sau vẫn dùng được, không có lớp phủ. */
  modal: boolean
  /** Ngăn có nhiều nấc cao: các nấc, nấc đang đứng, hàm đổi nấc của tay nắm. */
  steps?: DrawerSteps
}
type DrawerSteps = {
  points: DrawerSnapPoint[]
  active: DrawerSnapPoint | null
  go: (point: DrawerSnapPoint, event: Event) => void
}
const RootContext = React.createContext<DrawerRootValue>({ side: "right", modal: true })
// Kiểu ngăn để phần con đổi số đo (Figma Bottom sheet: header lề 16, tiêu đề Text md).
const TypeContext = React.createContext<DrawerType>("default")
// DrawerPanel (Figma type=inline): khung tĩnh trong trang, không phải hộp thoại. Phần con đổi sang thẻ thường (h2, p, div).
const PanelContext = React.createContext(false)
// id của DrawerTitle: DrawerPanel, danh sách hành động không có tiêu đề riêng lấy tên từ đây. DrawerTitle được đặt id khác thì báo lại.
const TitleIdContext = React.createContext<{ id: string; set: (id: string | undefined) => void } | null>(null)

function useTitleId() {
  const auto = React.useId()
  const [own, set] = React.useState<string>()
  return React.useMemo(() => ({ id: own ?? auto, set }), [own, auto])
}

type DrawerHeaderType = "default" | "centered" | "featured" | "large-title" | "media"
// DrawerTitle đổi cỡ chữ theo kiểu phần đầu (large-title: Display xs).
const HeaderTypeContext = React.createContext<DrawerHeaderType>("default")

// Nút X do khung ngăn vẽ và đứng cuối (Tab tới nội dung trước). Phần đầu báo lại cách vẽ: overlay khi nằm trên ảnh,
// none khi phần đầu đã có nút Huỷ, Xong hai bên.
type CloseLook = "default" | "overlay" | "none"
type CloseLookValue = { shown: boolean; setLook: (look: CloseLook) => void }
const CloseLookContext = React.createContext<CloseLookValue | null>(null)

function useCloseLook(shown: boolean) {
  const [look, setLook] = React.useState<CloseLook>("default")
  const value = React.useMemo(() => ({ shown, setLook }), [shown])
  return [look, value] as const
}

type DrawerProps = Omit<DrawerPrimitive.Root.Props, "swipeDirection"> & {
  /**
   * Cạnh trượt ra: inline-end (mặc định, như Figma: bên phải, trang viết từ phải sang trái thì bên trái) · inline-start · right ·
   * left · bottom · top. Vuốt về phía cạnh này để đóng.
   */
  side?: DrawerSide | DrawerFlowSide
  /**
   * true (mặc định): có lớp phủ, chỉ dùng được ngăn · false: trang phía sau vẫn bấm, cuộn được, không có lớp phủ; bấm ra ngoài thì
   * ngăn đóng, muốn để yên thì thêm disablePointerDismissal · "trap-focus": như false nhưng phím Tab chỉ đi trong ngăn.
   */
  modal?: boolean | "trap-focus"
  /**
   * Các nấc cao, chỉ cho side bottom: số từ 0 đến 1 là phần của màn hình, số lớn hơn 1 là px, hoặc chuỗi "240px", "30rem".
   * Kéo hoặc bấm tay nắm để đổi nấc.
   */
  snapPoints?: DrawerSnapPoint[]
  /** Nấc đang đứng, khi muốn tự điều khiển (dùng với onSnapPointChange). */
  snapPoint?: DrawerSnapPoint | null
  /** Nấc lúc mở. Mặc định là nấc đầu của snapPoints. */
  defaultSnapPoint?: DrawerSnapPoint | null
}

/** Chi tiết gửi kèm onSnapPointChange khi bấm tay nắm, cùng dạng với chi tiết Base UI gửi khi kéo. */
function pressDetails(event: Event): DrawerSnapPointDetails {
  const details = {
    reason: "none" as const,
    event,
    trigger: undefined,
    isCanceled: false,
    isPropagationAllowed: false,
    cancel: () => {
      details.isCanceled = true
    },
    allowPropagation: () => {
      details.isPropagationAllowed = true
    },
  }
  return details
}

function Drawer({
  side: sideProp = "inline-end",
  modal = true,
  snapPoints,
  snapPoint,
  defaultSnapPoint = snapPoints?.[0] ?? null,
  onSnapPointChange,
  onOpenChange,
  onOpenChangeComplete,
  ...props
}: DrawerProps) {
  const rtl = useDirection() === "rtl"
  const side = sideProp === "inline-end" ? (rtl ? "left" : "right") : sideProp === "inline-start" ? (rtl ? "right" : "left") : sideProp
  const points = side === "bottom" && snapPoints?.length ? snapPoints : undefined
  // Giữ nấc ở đây, không để Base UI tự giữ: tay nắm cũng đổi được nấc.
  const [own, setOwn] = React.useState(defaultSnapPoint)
  const active = !points ? null : snapPoint !== undefined ? snapPoint : points.some((point) => point === own) ? own : defaultSnapPoint
  const closing = React.useRef(false)

  const go = (point: DrawerSnapPoint, event: Event) => {
    const details = pressDetails(event)
    onSnapPointChange?.(point, details)
    if (!details.isCanceled) setOwn(point)
  }
  return (
    <RootContext.Provider value={{ side, modal: modal === true, steps: points && { points, active, go } }}>
      <DrawerPrimitive.Root
        data-slot="drawer"
        swipeDirection={SWIPE[side]}
        modal={modal}
        snapPoints={points}
        snapPoint={active}
        onSnapPointChange={(point, details) => {
          // Lúc đóng, Base UI bỏ nấc (null) rồi đặt lại nấc đầu ngay khi ngăn mới bắt đầu trượt ra. Giữ nguyên nấc tới khi ngăn khuất
          // hẳn, không thì nội dung nhảy giữa chừng.
          const kept = closing.current || point === null
          closing.current = false
          // Nhấn vào đầu ngăn mà không kéo, Base UI cũng báo "đổi" sang chính nấc đang đứng.
          if (point === active) return
          onSnapPointChange?.(point, details)
          if (!kept && !details.isCanceled) setOwn(point)
        }}
        onOpenChange={(open, details) => {
          onOpenChange?.(open, details)
          closing.current = points !== undefined && !open && !details.isCanceled
        }}
        onOpenChangeComplete={(open) => {
          if (!open) setOwn(defaultSnapPoint)
          onOpenChangeComplete?.(open)
        }}
        {...props}
      />
    </RootContext.Provider>
  )
}

function DrawerTrigger(props: DrawerPrimitive.Trigger.Props) {
  return <DrawerPrimitive.Trigger data-slot="drawer-trigger" {...props} />
}

type DrawerCloseProps = DrawerPrimitive.Close.Props & {
  /** Tên đọc khi không có children (nút X). Mặc định "Close". */
  accessibleLabel?: string
}

/** Đóng ngăn kéo. Không có children và render: Close button 3xs. Có render (Button Huỷ ở chân): đóng bằng nút đó. */
function DrawerClose({ className, children, render, accessibleLabel, ...props }: DrawerCloseProps) {
  if (children != null || render != null) {
    return (
      <DrawerPrimitive.Close data-slot="drawer-close" className={className} render={render} {...props}>
        {children}
      </DrawerPrimitive.Close>
    )
  }
  return (
    <DrawerPrimitive.Close
      data-slot="drawer-close"
      className={className}
      render={<CloseButton size="3xs" accessibleLabel={accessibleLabel} />}
      {...props}
    />
  )
}

// Rộng theo Figma: sm 384 (width-sm), md 448 (width-md), lg 576 (width-xl); màn hẹp chừa 24 để thấy nền.
const WIDTH: Record<DrawerSize, string> = {
  sm: "w-(--width-sm)",
  md: "w-(--width-md)",
  lg: "w-(--width-xl)",
}

// Dời ngăn bằng transform, không dùng translate-* (Tailwind ghi vào thuộc tính translate): khi kéo, Base UI ghi transform thẳng
// lên phần tử, hai thuộc tính cộng dồn thì ngăn đi nhanh gấp đôi ngón tay.
// justify-content là cạnh trái, phải thật của màn hình: justify-end đi theo hướng chữ, ở trang rtl sẽ đặt ngăn sang cạnh kia.
const PLACE: Record<DrawerSide, { viewport: string; popup: string; hidden: string; swipe: string }> = {
  right: {
    viewport: "[justify-content:right]",
    popup: "h-full max-w-[calc(100vw-24px)]",
    hidden: "data-starting-style:[transform:translateX(calc(100%+8px))] data-ending-style:[transform:translateX(calc(100%+8px))]",
    swipe: "[transform:translateX(var(--drawer-swipe-movement-x,0px))]",
  },
  left: {
    viewport: "[justify-content:left]",
    popup: "h-full max-w-[calc(100vw-24px)]",
    hidden: "data-starting-style:[transform:translateX(calc(-100%-8px))] data-ending-style:[transform:translateX(calc(-100%-8px))]",
    swipe: "[transform:translateX(var(--drawer-swipe-movement-x,0px))]",
  },
  bottom: {
    viewport: "items-end",
    popup: "max-h-[calc(100dvh-24px)] w-full",
    hidden: "data-starting-style:[transform:translateY(calc(100%+8px))] data-ending-style:[transform:translateY(calc(100%+8px))]",
    // Ngăn nhiều nấc đứng thấp hơn đáy màn hình --drawer-snap-point-offset (ngăn thường: 0); bàn phím mở thì nhô lên bằng bàn phím.
    swipe:
      "[transform:translateY(calc(max(0px,var(--drawer-snap-point-offset,0px)-var(--drawer-lift))+var(--drawer-swipe-movement-y,0px)))]",
  },
  top: {
    viewport: "items-start",
    popup: "max-h-[calc(100dvh-24px-var(--drawer-lift))] w-full",
    hidden: "data-starting-style:[transform:translateY(calc(-100%-8px))] data-ending-style:[transform:translateY(calc(-100%-8px))]",
    swipe: "[transform:translateY(var(--drawer-swipe-movement-y,0px))]",
  },
}

// Viền là một lớp phủ 1 px nằm trong khung: đệm của nội dung tính từ mép khung như Figma; ảnh, thanh cuộn sát mép không che mất viền.
const LINE = "after:pointer-events-none after:absolute after:border-(--color-border-secondary-alt)"
// default: dính cạnh, viền ở phía giáp trang; floating: cách mép 8, bo 16, viền quanh.
const EDGE: Record<DrawerSide, string> = {
  right: "after:inset-y-0 after:left-0 after:border-l",
  left: "after:inset-y-0 after:right-0 after:border-r",
  bottom: "rounded-t-2xl after:inset-x-0 after:top-0 after:h-2xl after:rounded-t-2xl after:border-t",
  top: "rounded-b-2xl after:inset-x-0 after:bottom-0 after:h-2xl after:rounded-b-2xl after:border-b",
}

// Kéo ngược hướng đóng, ngăn vẫn nhích theo tay một chút (Base UI: căn bậc hai của quãng kéo). Bóng đặc cùng màu nền nối ngăn dài ra ngoài
// mép màn hình 32 để chỗ đó không hở trang phía sau.
const EXTENDED: Record<DrawerSide, string> = {
  right: "shadow-[32px_0_0_var(--color-bg-primary),var(--shadow-xl)]",
  left: "shadow-[-32px_0_0_var(--color-bg-primary),var(--shadow-xl)]",
  bottom: "shadow-[0_32px_0_var(--color-bg-primary),var(--shadow-xl)]",
  top: "shadow-[0_-32px_0_var(--color-bg-primary),var(--shadow-xl)]",
}

// Bàn phím ảo của điện thoại: --drawer-keyboard-inset là phần màn hình bị che (Base UI đo, đặt trên khung Viewport).
// Khung ngăn đứng yên, chừa đáy đúng phần đó: thân co lại, chân (nút Lưu, ô soạn tin) nằm ngay trên bàn phím.
// Màn thấp (điện thoại nằm ngang) luôn giữ 16rem cho nội dung: chân nằm sau bàn phím, ô đang gõ vẫn thấy đủ.
// Không thêm transition cho khoảng chừa: Base UI đo ngay sau khi đặt biến để cuộn tới ô đang gõ.
const KEYBOARD_LIFT = "[--drawer-lift:min(var(--drawer-keyboard-inset,0px),max(0px,100dvh-16rem))]"

// Ngăn nhiều nấc cao hết cỡ, phần chưa kéo lên nằm dưới đáy màn hình. Khung chừa đúng phần khuất đó (--drawer-hidden) nên ở nấc nào
// thân cũng cuộn được tới cuối và chân cũng nằm ngay đáy màn hình. Mở và đóng thì trượt đúng phần đang thấy, không co giãn.
// Chuyển động đặt ở hai biến của Base UI (đã khai báo là độ dài) chứ không ở transform: đổi nấc thì êm, còn bàn phím ảo mở thì ngăn nhô
// lên ngay. Base UI đo chỗ của ô đang gõ đúng lúc đó, ngăn còn đang trượt thì đo sai và chân nằm lại sau bàn phím.
const STEPPED = cn(
  "h-[calc(100dvh-24px)] transition-[translate,--drawer-snap-point-offset,--drawer-swipe-movement-y] data-starting-style:duration-0",
  "[--drawer-hidden:calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y,0px))]",
  "[--drawer-away:calc(100%+8px-var(--drawer-snap-point-offset,0px))]",
  "data-starting-style:[translate:0_var(--drawer-away)] data-ending-style:[translate:0_var(--drawer-away)]"
)

// Trên giấy ngăn kéo đứng trong dòng chảy của trang và cao hết nội dung: phần tử fixed bị trình duyệt vẽ lại ở mỗi tờ và chỉ có phần đang
// thấy. Trang phía sau không in khi ngăn có lớp phủ (tokens base.css). Đang đóng dở lúc gọi window.print() thì không in ngăn nữa.
const PRINTED =
  "print:mx-auto print:h-auto print:max-h-[none] print:[transform:none] print:overflow-visible print:pb-0 print:after:hidden print:shadow-none print:data-closed:hidden"

/**
 * Chạm vào ô nhập: Base UI tự đặt focus (để trang không bị đẩy) rồi chỉ bắn lại `click`, chuỗi sự kiện chuột mất.
 * Combobox mở danh sách bằng `mousedown`, nên bắn bù ngay trước `click` đó.
 */
function replayMouseDown({ target, nativeEvent, clientX, clientY }: React.MouseEvent) {
  if (nativeEvent.isTrusted || !(target instanceof HTMLInputElement) || target.role !== "combobox") return
  target.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, cancelable: true, clientX, clientY }))
}

/** Chiều cao thật của một nấc: Base UI không cho nấc cao hơn ngăn. */
function heightOf(point: DrawerSnapPoint, popup: HTMLElement) {
  let px = typeof point === "number" ? point : parseFloat(point)
  if (typeof point === "number" && point <= 1) px *= window.innerHeight
  if (typeof point === "string" && point.trim().endsWith("rem")) px *= parseFloat(getComputedStyle(document.documentElement).fontSize)
  return Math.min(px, popup.offsetHeight)
}

/** Bấm tay nắm thì tới nấc nào: nấc cao hơn liền kề, đang ở nấc cao nhất thì về nấc thấp nhất. Không có nấc nào khác thì undefined. */
function nextStep(grabber: HTMLElement | null, steps: DrawerSteps | undefined) {
  const popup = grabber?.closest<HTMLElement>("[role=dialog], [role=alertdialog]")
  if (!popup || !steps) return undefined
  const heights = steps.points.map((point) => heightOf(point, popup))
  const now = steps.active === null ? popup.offsetHeight : heightOf(steps.active, popup)
  const higher = heights.filter((height) => height > now + 1)
  const target = Math.min(...(higher.length ? higher : heights))
  if (Math.abs(target - now) <= 1) return undefined
  return { point: steps.points[heights.indexOf(target)]!, way: target > now ? ("expand" as const) : ("collapse" as const) }
}

function onResize(notify: () => void) {
  window.addEventListener("resize", notify)
  return () => window.removeEventListener("resize", notify)
}

/**
 * Tay nắm. Ngăn thường: chỉ để trang trí. Ngăn nhiều nấc: là nút, bấm để đổi nấc, nên người không kéo được (bàn phím, tay run, trình đọc
 * màn hình) vẫn dùng đủ các nấc (WCAG 2.5.7).
 */
function DrawerGrabber({ steps, onPhoto }: { steps?: DrawerSteps; onPhoto: boolean }) {
  const labels = useLabels("drawer", LABELS)
  const frame = React.useRef<HTMLDivElement>(null)
  const way = React.useSyncExternalStore(
    onResize,
    () => nextStep(frame.current, steps)?.way,
    () => undefined
  )
  const late = React.useRef(0)
  const press = (event: Event) => {
    window.clearTimeout(late.current)
    const next = nextStep(frame.current, steps)
    if (next) steps?.go(next.point, event)
  }
  const pill = cn(
    "h-[5px] w-9 rounded-full",
    // Trên ảnh: trắng, quầng tối để thấy trên ảnh sáng.
    onPhoto ? "bg-fg-white shadow-[0_0_4px_var(--color-bg-overlay-control)]" : "bg-fg-quaternary"
  )
  return (
    // Header có ảnh (Figma type=media): ảnh phủ tới đỉnh sheet, tay nắm nằm trên ảnh.
    <div
      ref={frame}
      data-slot="drawer-grabber"
      aria-hidden={way ? undefined : true}
      className={cn("flex shrink-0 justify-center pt-md print:hidden", onPhoto && "pointer-events-none absolute inset-x-0 top-0 z-10")}
    >
      {way ? (
        <ButtonRoot
          data-slot="drawer-step"
          aria-label={labels[way]}
          onClick={(event) => press(event.nativeEvent)}
          // Đang gõ trong ngăn mà bấm tay nắm thì con trỏ ở lại trong ô, bàn phím ảo không đóng.
          onMouseDown={(event) => event.preventDefault()}
          onPointerDown={(down) => {
            // Ngón tay thì Base UI cho kéo từ nút. Chuột thì không: nó hỏi trình duyệt dưới con trỏ là gì, gặp nút là thôi. Nên lúc nhấn chuột
            // nút tránh đi để kéo được ngay từ tay nắm.
            if (down.pointerType !== "mouse" || down.button !== 0) return
            const button = down.currentTarget
            button.style.pointerEvents = "none"
            const stop = new AbortController()
            const release = (up: PointerEvent) => {
              stop.abort()
              button.style.pointerEvents = ""
              // Lúc đó Base UI giữ con trỏ nên trình duyệt gửi `click` cho khung ngăn, không cho nút: nhả ra ở chỗ cũ là đã bấm. Trình duyệt
              // nào vẫn gửi cho nút thì `click` tới trước và huỷ lần hẹn này.
              const moved = Math.hypot(up.clientX - down.clientX, up.clientY - down.clientY)
              if (up.type === "pointerup" && moved < 4 && button.isConnected) late.current = window.setTimeout(press, 0, up)
            }
            window.addEventListener("pointerup", release, { signal: stop.signal })
            window.addEventListener("pointercancel", release, { signal: stop.signal })
          }}
          className={cn(
            pill,
            "pointer-events-auto relative z-1 cursor-pointer outline-none focus-visible:shadow-focus-ring",
            !onPhoto && "hover:bg-fg-quaternary-hover",
            // Vùng bấm rộng 68, cao 24 (ngón tay 44) tính từ mép trên của ngăn.
            "before:absolute before:-inset-x-2xl before:-top-md before:h-6 pointer-coarse:before:h-11"
          )}
        />
      ) : (
        <span className={pill} />
      )}
    </div>
  )
}

type DrawerContentProps = DrawerPrimitive.Popup.Props & {
  /** Rộng khi ở cạnh trái, phải: sm 384 · md 448 (mặc định) · lg 576. */
  size?: DrawerSize
  /**
   * default (dính cạnh, mặc định) · floating (cách mép 8, bo 16; hợp app nền xám, dashboard) ·
   * sheet (Figma Bottom sheet: dùng với side bottom, bo trên 20, tay nắm, lề 16) ·
   * action-sheet (Figma Action sheet: thẻ DrawerActionGroup và nút DrawerCancel tách rời, cách mép 8).
   */
  type?: DrawerType
  /** Chỉ cho type sheet: fit (cao theo nội dung, mặc định) · large (cao gần hết màn hình, như detent large của iOS). */
  detent?: "fit" | "large"
  /** Tay nắm trên đầu (Figma showGrabber) của type sheet và của ngăn có snapPoints. Nhiều nấc thì bấm được để đổi nấc. Mặc định true. */
  grabber?: boolean
  /** Nút X góc trên phải (Figma showClose). Mặc định true. */
  showCloseButton?: boolean
  /** Tên đọc của nút X. Mặc định "Close". */
  closeLabel?: string
}

function DrawerContent({
  className,
  children,
  size = "md",
  type = "default",
  showCloseButton = true,
  closeLabel,
  detent = "fit",
  grabber = true,
  initialFocus,
  ...props
}: DrawerContentProps) {
  const dir = usePortalDir()
  const root = React.useContext(RootContext)
  const { side, modal } = root
  const [closeLook, closeContext] = useCloseLook(showCloseButton)
  const onPhoto = closeLook === "overlay"
  const p = PLACE[side]
  const horizontal = side === "left" || side === "right"
  const sheet = type === "sheet"
  const actionSheet = type === "action-sheet"
  // Action sheet luôn cao theo nội dung.
  const steps = actionSheet ? undefined : root.steps
  const grab = grabber && (sheet || steps !== undefined)
  const titleId = useTitleId()
  const viewport = React.useRef<HTMLDivElement>(null)
  // Sheet có danh sách: mở thì focus mục đang chọn. Action sheet: mục đầu (Figma A11y), như menu. Còn lại là khung ngăn.
  const focusAction = React.useCallback(() => {
    const find = (selector: string) => viewport.current?.querySelector<HTMLElement>(selector)
    return (
      find("[role=menuitemradio][aria-checked=true]") ??
      (actionSheet ? find("[role^=menuitem]") : null) ??
      // Tìm theo vai trò: nơi dùng có thể đặt data-slot khác cho khung (Date picker).
      find("[role=dialog], [role=alertdialog]") ??
      null
    )
  }, [actionSheet])
  return (
    <DrawerPrimitive.VirtualKeyboardProvider>
      <DrawerPrimitive.Portal dir={dir} data-slot="drawer-portal">
        {modal ? (
          <DrawerPrimitive.Backdrop
            data-slot="drawer-overlay"
            className={cn(
              "fixed inset-0 z-50 bg-overlay/70 backdrop-blur-md print:hidden",
              // Nhiều nấc: nấc cao nhất phủ đậm, nấc thấp hơn còn một nửa (Base UI đưa tiến độ về 1 ở nấc thấp).
              steps ? "opacity-[max(0.5,1-var(--drawer-swipe-progress,0))]" : "opacity-[calc(1-var(--drawer-swipe-progress,0))]",
              "transition-opacity duration-300 ease-out motion-reduce:transition-none data-swiping:duration-0 data-starting-style:opacity-0 data-ending-style:opacity-0",
            )}
          />
        ) : null}
        <DrawerPrimitive.Viewport
          ref={viewport}
          data-slot="drawer-viewport"
          className={cn(
            "fixed inset-0 z-50 flex print:static print:block print:p-0",
            !modal && "pointer-events-none",
            p.viewport,
            type === "floating" && "p-md",
            actionSheet && "justify-center"
          )}
          onClickCapture={replayMouseDown}
        >
          <DrawerPrimitive.Popup
            data-slot="drawer-content"
            data-side={side}
            data-type={type}
            data-size={size}
            initialFocus={initialFocus ?? (actionSheet || sheet ? focusAction : undefined)}
            className={cn(
              "relative flex flex-col text-sm text-primary outline-none",
              !actionSheet && cn("overflow-hidden bg-primary", LINE),
              type === "floating" && "shadow-xl",
              (type === "default" || sheet) && EXTENDED[side],
              "transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none data-swiping:duration-0 data-swiping:select-none",
              !modal && "pointer-events-auto",
              KEYBOARD_LIFT,
              // Ngăn dính cạnh trên thì thấp lại (max-h) thay vì chừa đáy.
              side !== "top" &&
                (type === "floating"
                  ? "pb-[max(0px,var(--drawer-lift)-var(--spacing-md),var(--drawer-hidden,0px)-var(--spacing-md))]"
                  : "pb-[max(var(--drawer-lift),var(--drawer-hidden,0px))]"),
              p.popup,
              p.swipe,
              steps ? STEPPED : p.hidden,
              horizontal && !sheet && !actionSheet && WIDTH[size],
              type === "floating" && "rounded-2xl after:inset-0 after:rounded-2xl after:border",
              type === "default" && EDGE[side],
              // Sheet: bo trên 20, không viền; chừa vùng an toàn đáy (thanh home của iOS). Không có lớp phủ, hoặc tương phản cao, thì sheet
              // cùng màu với trang nên kẻ mép trên.
              sheet && "rounded-t-3xl pb-[max(var(--drawer-lift),var(--drawer-hidden,0px)+env(safe-area-inset-bottom))]",
              sheet && "after:inset-x-0 after:top-0 after:h-3xl after:rounded-t-3xl",
              sheet && (modal ? "forced-colors:after:border-t" : "after:border-t"),
              sheet && (!!steps || detent === "large") && "h-[calc(100dvh-69px)]",
              // Action sheet: thẻ và nút Huỷ cách nhau 8, cách mép 8; rộng tối đa 480 trên màn lớn.
              actionSheet && "max-w-[480px] gap-md px-md pb-[max(var(--drawer-lift)+var(--spacing-md),env(safe-area-inset-bottom))]",
              PRINTED,
              className,
            )}
            {...props}
          >
            <TypeContext.Provider value={type}>
              <TitleIdContext.Provider value={titleId}>
                <CloseLookContext.Provider value={closeContext}>
                  {grab ? <DrawerGrabber steps={steps} onPhoto={onPhoto} /> : null}
                  {children}
                </CloseLookContext.Provider>
              </TitleIdContext.Provider>
            </TypeContext.Provider>
            {!showCloseButton || actionSheet || closeLook === "none" ? null : closeLook === "overlay" ? (
              // Trên ảnh (Figma type=media): nút 28 nền phủ, cách mép ảnh 12.
              <DrawerClose
                render={
                  <CloseButton
                    size="2xs"
                    variant="overlay"
                    accessibleLabel={closeLabel}
                    className="absolute top-xl end-xl print:hidden"
                  />
                }
              />
            ) : (
              <DrawerClose
                accessibleLabel={closeLabel}
                className={cn(
                  "absolute print:hidden",
                  sheet
                    ? cn("end-2xl", grab ? "top-[calc(var(--spacing-md)+5px+var(--spacing-2xl))]" : "top-2xl")
                    : cn("end-3xl", grab ? "top-[calc(var(--spacing-md)+5px+var(--spacing-3xl)+2px)]" : "top-[calc(var(--spacing-3xl)+2px)]")
                )}
              />
            )}
          </DrawerPrimitive.Popup>
        </DrawerPrimitive.Viewport>
      </DrawerPrimitive.Portal>
    </DrawerPrimitive.VirtualKeyboardProvider>
  )
}

type DrawerHeaderProps = React.ComponentProps<"div"> & {
  /**
   * Bố cục phần đầu (Figma .Bottom sheet header type):
   * default: tiêu đề đầu dòng, nút X cuối dòng ·
   * centered: tiêu đề giữa, `leading` (Huỷ) trái, `actions` (Xong) phải; có hai nút này thì ẩn nút X (sheet sửa kiểu iOS) ·
   * featured: `icon` rồi chữ, căn giữa (xác nhận, kết quả) ·
   * large-title: tiêu đề Display xs dưới hàng nút (sheet cao, danh sách dài) ·
   * media: ảnh `media` cao 160 ở trên, nút quay lại và nút X nằm trên ảnh.
   */
  type?: DrawerHeaderType
  /** Đường kẻ dưới (Figma showDivider). Mặc định có ở ngăn kéo, không có ở sheet; sheet bật khi nội dung đã cuộn. */
  divider?: boolean
  /**
   * Icon bên trái chữ (Figma type=left-icon): icon 24 (chỉ tiêu đề, cách chữ 12) hoặc khung tròn 48 như Figma
   * (có mô tả: DrawerHeaderIcon). Type featured: Featured icon md. Truyền node.
   */
  icon?: React.ReactNode
  /** Có hàm là hiện nút quay lại (Figma showBack), chevron-left; dùng cho ngăn nhiều bước. */
  onBack?: () => void
  /** Tên đọc nút quay lại. Mặc định "Back". */
  backLabel?: string
  /** Type centered: nút bên trái (Figma leadingAction: Button sm tertiary, ví dụ Huỷ). */
  leading?: React.ReactNode
  /** Hành động bên phải, trước nút X (Figma showButton: Link sm gray). Type centered: nút Xong (Button sm tertiary). */
  actions?: React.ReactNode
  /** Type media: ảnh hoặc video phủ kín khung rộng hết, cao 160. Ảnh có nội dung cần alt; trang trí thì alt rỗng. */
  media?: React.ReactNode
}

/**
 * Phần đầu: [quay lại] [icon] DrawerTitle, DrawerDescription cách 4 [hành động]; padding 20, chừa phải 60 cho nút X.
 * Cao 68 (chỉ tiêu đề) hoặc 92. Các phần cách 12 (chỉ tiêu đề) hoặc 16 (có mô tả).
 * Trong sheet: lề 16, cao 56 hoặc 80; `type` đổi bố cục.
 */
function DrawerHeader({
  className,
  type = "default",
  divider,
  icon,
  onBack,
  backLabel,
  leading,
  actions,
  media,
  children,
  ...props
}: DrawerHeaderProps) {
  const labels = useLabels("drawer", LABELS)
  const sheet = React.useContext(TypeContext) === "sheet"
  const close = React.useContext(CloseLookContext)
  const setCloseLook = close?.setLook
  const closeLook: CloseLook =
    type === "media" ? "overlay" : type === "centered" && (leading != null || actions != null) ? "none" : "default"
  React.useLayoutEffect(() => {
    if (!setCloseLook || closeLook === "default") return
    setCloseLook(closeLook)
    return () => setCloseLook("default")
  }, [setCloseLook, closeLook])

  const pad = sheet ? "p-2xl" : "p-3xl"
  const backProps = { icon: <ChevronLeftIcon className="rtl:-scale-x-100" />, accessibleLabel: backLabel ?? labels.back, onClick: onBack }
  // Sheet (Figma): nút quay lại 28, tâm ngang với dòng tiêu đề 24 và nút X. Ngăn kéo: 24 trong dòng 28.
  const back =
    onBack == null ? null : type === "media" ? (
      <IconButton data-slot="drawer-back" size="2xs" hierarchy="overlay" {...backProps} />
    ) : (
      <span className={cn("flex shrink-0 items-center", sheet ? "h-6" : "h-7")}>
        <ButtonUtility data-slot="drawer-back" size={sheet ? "2xs" : "3xs"} hierarchy="tertiary" {...backProps} />
      </span>
    )
  const iconFrame =
    icon == null ? null : (
      // Icon trần (svg) cao bằng dòng tiêu đề 28.
      <span
        data-slot="drawer-header-icon"
        className={cn(
          "flex shrink-0 text-fg-tertiary [&>svg]:size-6",
          type === "default" && "has-[>svg]:h-7 has-[>svg]:items-center"
        )}
      >
        {icon}
      </span>
    )
  const actionsRow =
    actions == null ? null : (
      <div data-slot="drawer-header-actions" className="flex shrink-0 items-center gap-xl">
        {actions}
      </div>
    )

  let layout: string
  let body: React.ReactNode
  if (type === "centered") {
    // Hai cột bên rộng bằng nhau để tiêu đề nằm đúng giữa; tiêu đề dài thì xuống dòng, không đè nút.
    layout = cn(
      "grid grid-cols-[minmax(max-content,1fr)_minmax(0,auto)_minmax(max-content,1fr)] items-center gap-xl text-center",
      pad,
      closeLook !== "none" && close?.shown && "px-13"
    )
    body = (
      <>
        <div data-slot="drawer-header-leading" className="flex justify-self-start">
          {leading ?? back}
        </div>
        <div className="flex min-w-0 flex-col gap-xs">{children}</div>
        <div className="flex justify-self-end">{actionsRow}</div>
      </>
    )
  } else if (type === "featured") {
    layout = cn("relative flex flex-col items-center gap-xl text-center", pad)
    body = (
      <>
        {back ? <div className={cn("absolute", sheet ? "top-2xl start-2xl" : "top-3xl start-3xl")}>{back}</div> : null}
        {iconFrame}
        <div className="flex max-w-full min-w-0 flex-col gap-xs">{children}</div>
      </>
    )
  } else if (type === "large-title") {
    layout = cn("flex flex-col gap-md", pad)
    body = (
      <>
        {back || actionsRow || close?.shown ? (
          <div data-slot="drawer-header-bar" className={cn("flex items-center gap-xl", sheet ? "h-6" : "h-7", close?.shown && "pe-9")}>
            {back}
            <span className="flex-1" />
            {actionsRow}
          </div>
        ) : null}
        <div className="flex min-w-0 flex-col gap-xs">{children}</div>
      </>
    )
  } else if (type === "media") {
    layout = "flex flex-col"
    body = (
      <>
        <div
          data-slot="drawer-header-media"
          className="relative h-40 w-full shrink-0 overflow-hidden bg-secondary [&>img]:size-full [&>img]:object-cover [&>video]:size-full [&>video]:object-cover"
        >
          {media}
          {back ? <div className="absolute top-xl start-xl flex">{back}</div> : null}
        </div>
        <div className={cn("flex min-w-0 flex-col gap-xs", pad)}>{children}</div>
      </>
    )
  } else {
    layout = cn(
      // Figma: chỉ có tiêu đề thì canh giữa, khe 12 (chừa phải 56 cho nút X); có mô tả thì canh trên, khe 16 (chừa 60).
      // Kẻ dưới vẽ phía trong (cao đúng 68, 92 như Figma).
      "flex items-center gap-xl py-3xl pe-14 ps-3xl",
      "has-[[data-slot=drawer-description]]:items-start has-[[data-slot=drawer-description]]:gap-2xl has-[[data-slot=drawer-description]]:pe-15",
      // Sheet (Figma .Bottom sheet header): lề 16, khe 12, chừa phải 52 cho nút X 24, không kẻ dưới mặc định.
      sheet && "items-start p-2xl pe-13 has-[[data-slot=drawer-description]]:gap-xl has-[[data-slot=drawer-description]]:pe-13"
    )
    body = (
      <>
        {back}
        {iconFrame}
        <div className="flex min-w-0 flex-1 flex-col gap-xs">{children}</div>
        {actionsRow}
      </>
    )
  }

  return (
    <HeaderTypeContext.Provider value={type}>
      <div
        data-slot="drawer-header"
        data-type={type}
        className={cn(
          "shrink-0",
          layout,
          (divider ?? !sheet) && "shadow-[inset_0_-1px_0_var(--color-border-secondary)] forced-colors:border-b",
          className
        )}
        {...props}
      >
        {body}
      </div>
    </HeaderTypeContext.Provider>
  )
}

/** Khung tròn 48 có viền border-secondary, bóng xs, icon 24 (Figma Key Icons của Drawer header left-icon có mô tả). */
function DrawerHeaderIcon({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="drawer-header-icon-frame"
      className={cn(
        "flex size-12 shrink-0 items-center justify-center rounded-full border border-secondary bg-primary text-fg-tertiary shadow-xs [&>svg]:size-6",
        className
      )}
      {...props}
    />
  )
}

type DrawerTitleProps = DrawerPrimitive.Title.Props & {
  /** Huy hiệu cuối dòng tiêu đề, cách 8 (Figma showNumber: Badge sm outline-pill gray). */
  badge?: React.ReactNode
}

/** Tiêu đề là h2 (Figma: Text lg Medium), Drawer nối aria-labelledby. */
function DrawerTitle({ className, badge, id, children, ...props }: DrawerTitleProps) {
  const panel = React.useContext(PanelContext)
  const titleId = React.useContext(TitleIdContext)
  const setTitleId = titleId?.set
  React.useLayoutEffect(() => {
    setTitleId?.(id)
    return () => setTitleId?.(undefined)
  }, [id, setTitleId])
  const sheet = React.useContext(TypeContext) === "sheet"
  const large = React.useContext(HeaderTypeContext) === "large-title"
  const cls = cn(
    large ? "text-display-xs font-semibold" : sheet ? "text-md font-semibold" : "text-lg font-medium",
    "text-primary",
    badge != null && "min-w-0 flex-1",
    className
  )
  const text = asWritten(children)
  const titleEl = panel ? (
    <h2 data-slot="drawer-title" id={id ?? titleId?.id} className={cls} {...(props as React.ComponentProps<"h2">)}>
      {text}
    </h2>
  ) : (
    <DrawerPrimitive.Title data-slot="drawer-title" id={id ?? titleId?.id} className={cls} {...props}>
      {text}
    </DrawerPrimitive.Title>
  )
  if (badge == null) return titleEl
  return (
    <div className="flex min-w-0 items-center gap-md">
      {titleEl}
      {badge}
    </div>
  )
}

function DrawerDescription({ className, children, ...props }: DrawerPrimitive.Description.Props) {
  const panel = React.useContext(PanelContext)
  const cls = cn("text-sm text-tertiary", className)
  const text = asWritten(children)
  if (panel)
    return (
      <p data-slot="drawer-description" className={cls} {...(props as React.ComponentProps<"p">)}>
        {text}
      </p>
    )
  return (
    <DrawerPrimitive.Description data-slot="drawer-description" className={cls} {...props}>
      {text}
    </DrawerPrimitive.Description>
  )
}

/**
 * Nội dung giữa (Figma slot content): lề 24 (16 dưới 768 px), các khối cách 24, cuộn khi dài.
 * Chọn được chữ bằng chuột mà không kéo đóng ngăn (Base UI Drawer.Content).
 */
function DrawerBody({ className, ref, ...props }: DrawerPrimitive.Content.Props) {
  const own = React.useRef<HTMLDivElement>(null)
  React.useImperativeHandle(ref, () => own.current!, [])
  const tabIndex = useScrollFocus(own)
  const panel = React.useContext(PanelContext)
  const sheet = React.useContext(TypeContext) === "sheet"
  const cls = cn(
    // Thân cuộn được nên phần tử bên trong không co lại khi thiếu chỗ (ô nhập, nút lùn đi trên màn thấp).
    "flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain *:shrink-0",
    panel ? "print-frame-body" : "print:flex-none print:overflow-visible",
    // Chỉ có chữ thì chính nó nhận focus để cuộn bằng phím: viền vẽ trong vì khung cắt phần ngoài.
    "outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--color-focus-ring) focus-visible:outline-solid",
    // Sheet (Figma slot content): lề ngang 16, dọc 8, khe 12.
    sheet ? "gap-xl px-2xl py-md" : "gap-4xl p-2xl tablet:p-4xl",
    className
  )
  if (panel) return <div ref={own} data-slot="drawer-body" tabIndex={tabIndex} className={cls} {...(props as React.ComponentProps<"div">)} />
  return <DrawerPrimitive.Content ref={own} data-slot="drawer-body" tabIndex={tabIndex} className={cls} {...props} />
}

type DrawerFooterProps = React.ComponentProps<"div"> & {
  /** stretch: nút chia đều bề ngang (mặc định, Figma stretch) · end: nút ôm chữ canh phải (Figma basic). */
  layout?: "stretch" | "end"
}

/** Chân: 1 đến 3 Button md, nút chính đặt cuối; padding 20, nút cách 16, đường kẻ trên. */
function DrawerFooter({ className, layout = "stretch", ...props }: DrawerFooterProps) {
  const sheet = React.useContext(TypeContext) === "sheet"
  return (
    <div
      data-slot="drawer-footer"
      data-layout={layout}
      className={cn(
        // Kẻ trên vẽ phía trong: cao 80 như Figma.
        "flex shrink-0 gap-2xl p-3xl shadow-[inset_0_1px_0_var(--color-border-secondary)] forced-colors:border-t print:break-inside-avoid",
        // Chữ nút dài không vừa một hàng: xếp hai hàng, nút chính (đặt cuối) nằm trên; có phần trái thì phần trái ở hàng trên.
        "flex-wrap-reverse has-data-[slot=drawer-footer-leading]:flex-wrap",
        layout === "stretch" ? "*:flex-1" : "justify-end",
        // Sheet (Figma Mobile footer): kẻ 1 rồi lề 16, nút cách 12; cao 77 với nút lg.
        sheet && "gap-xl p-2xl pt-[calc(var(--spacing-2xl)+1px)]",
        className,
      )}
      {...props}
    />
  )
}

/**
 * Phần trái của chân (Figma Drawer footer checkbox, toggle, stepper, link-button, information): Checkbox, Switch, chấm bước,
 * Link hoặc icon và chữ gợi ý. Đặt trong DrawerFooter layout="end"; khe 6, icon 20 fg-quaternary, chữ sm text-primary.
 */
function DrawerFooterLeading({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="drawer-footer-leading"
      className={cn(
        "me-auto flex max-w-max min-w-0 flex-[1_1_10rem] items-center gap-sm self-center text-sm text-primary [&>svg]:size-5 [&>svg]:shrink-0 [&>:where(svg:not([class*='text-']))]:text-fg-quaternary",
        className
      )}
      {...props}
    />
  )
}

type DrawerActionVariant = "card" | "plain"
const ActionVariantContext = React.createContext<DrawerActionVariant>("card")

type DrawerActionGroupProps = Omit<React.ComponentProps<"div">, "title"> & {
  /**
   * card (mặc định): thẻ bg-secondary của Action sheet · plain: danh sách phẳng trong DrawerBody của sheet
   * (Figma Bottom sheet type=list), tiêu đề nằm ở DrawerHeader.
   */
  variant?: DrawerActionVariant
  /** Tiêu đề nhỏ canh giữa (Figma showTitle, Text sm Medium text-tertiary): cũng là tên của hộp thoại. */
  title?: React.ReactNode
  /** Mô tả dưới tiêu đề (Figma showDescription, Text xs). */
  description?: React.ReactNode
  /** Tên đọc của danh sách. Không đặt thì lấy tiêu đề ở trên, hoặc DrawerTitle của sheet. */
  "aria-label"?: string
}

/**
 * Thẻ hành động của Action sheet (Figma Actions card): nền bg-secondary bo 16, tiêu đề và kẻ dưới, rồi menu các
 * DrawerActionItem lề ngang 16. Phím mũi tên lên xuống, Home, End chuyển mục như menu (APG).
 */
function DrawerActionGroup({
  className,
  variant = "card",
  title,
  description,
  children,
  "aria-label": ariaLabel,
  ...props
}: DrawerActionGroupProps) {
  const inherited = React.useContext(TitleIdContext)?.id
  const titleId = React.useId()
  const menu = React.useRef<HTMLDivElement>(null)
  // Đổi bước trong sheet đang mở: mục vừa bấm biến mất nên focus rơi ra ngoài. Danh sách vừa hiện, hoặc vừa mất mục đang
  // focus, thì đưa focus vào mục đang chọn (hoặc mục đầu). Lúc sheet mới mở (còn data-starting-style) Base UI lo focus.
  const held = React.useRef(true)
  React.useEffect(() => {
    const list = menu.current
    const popup = list?.closest("[role=dialog], [role=alertdialog]")
    if (!list || !popup) return
    const active = document.activeElement
    const lost = active == null || active === document.body || active === popup
    if (held.current && lost && !popup.hasAttribute("data-starting-style")) {
      const item =
        list.querySelector<HTMLElement>("[role=menuitemradio][aria-checked=true]") ??
        list.querySelector<HTMLElement>("[role^=menuitem]:not([disabled])")
      item?.focus()
    }
    held.current = list.contains(document.activeElement)
  })
  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const items = Array.from(event.currentTarget.querySelectorAll<HTMLElement>("[role^=menuitem]:not([disabled])"))
    const i = items.indexOf(document.activeElement as HTMLElement)
    const go = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: items.length - 1 }[event.key]
    if (go == null || items.length === 0) return
    event.preventDefault()
    items[(go + items.length) % items.length]?.focus()
  }
  return (
    <div
      data-slot="drawer-action-group"
      data-variant={variant}
      // plain: DrawerBody của sheet đệm dọc 8, danh sách Figma đệm 4.
      className={cn("flex flex-col", variant === "card" ? "rounded-2xl bg-secondary forced-edge" : "-my-xs", className)}
      {...props}
    >
      {title != null || description != null ? (
        <div className="flex flex-col items-center gap-xxs px-2xl py-xl text-center shadow-[inset_0_-1px_0_var(--color-border-secondary)] forced-colors:border-b">
          {title != null ? (
            <DrawerPrimitive.Title data-slot="drawer-action-title" id={titleId} className="max-w-full text-sm font-medium text-tertiary">
              {asWritten(title)}
            </DrawerPrimitive.Title>
          ) : null}
          {description != null ? (
            <DrawerPrimitive.Description data-slot="drawer-action-description" className="max-w-full text-xs text-tertiary">
              {asWritten(description)}
            </DrawerPrimitive.Description>
          ) : null}
        </div>
      ) : null}
      <div
        ref={menu}
        role="menu"
        aria-label={ariaLabel}
        aria-labelledby={ariaLabel != null ? undefined : title != null ? titleId : inherited}
        aria-orientation="vertical"
        onFocus={() => {
          held.current = true
        }}
        onBlur={(event) => {
          held.current = event.currentTarget.contains(event.relatedTarget)
        }}
        onKeyDown={onKeyDown}
        className={cn("flex flex-col", variant === "card" && "px-2xl")}
      >
        <ActionVariantContext.Provider value={variant}>{children}</ActionVariantContext.Provider>
      </div>
    </div>
  )
}

type DrawerActionItemProps = Omit<DrawerPrimitive.Close.Props, "className" | "style"> & {
  className?: string
  style?: React.CSSProperties
  /** danger: chữ đỏ (Figma tone=danger), đặt cuối danh sách. */
  tone?: "default" | "danger"
  /** Chữ phụ (Figma showDescription): Text xs Medium, đọc sau nhãn. */
  description?: React.ReactNode
  /** inline (mặc định): chữ phụ ở cuối hàng, cao 44 · stacked: chữ phụ dưới nhãn, tự xuống dòng, cao 62. */
  layout?: "inline" | "stacked"
  /**
   * Danh sách chọn một: true là mục đang chọn (dấu check màu brand), false là mục còn lại. Có prop này thì mục là
   * menuitemradio, mở sheet là focus vào mục đang chọn.
   */
  selected?: boolean
  /** Mũi tên cuối hàng, cho mục mở bước tiếp theo trong cùng sheet: chạm không đóng sheet (Figma showChevron). */
  chevron?: boolean
}

/**
 * Một hành động (Figma Mobile dropdown menu item): cao 44, Text sm Semibold, icon 20 đặt trước chữ trong children;
 * bấm là chạy rồi đóng sheet.
 */
function DrawerActionItem({
  className,
  tone = "default",
  description,
  layout = "inline",
  selected,
  chevron = false,
  children,
  ...props
}: DrawerActionItemProps) {
  const variant = React.useContext(ActionVariantContext)
  const Item = chevron ? ButtonRoot : DrawerPrimitive.Close
  const secondary = description == null ? null : (
    <span
      data-slot="drawer-action-item-description"
      className={cn(
        // Đang chạm, rê chuột: nền đậm hơn nên chữ phụ cũng đậm hơn một bậc (Figma state=active).
        "text-xs font-medium text-quaternary not-group-data-disabled/item:group-hover/item:text-tertiary not-group-data-disabled/item:group-active/item:text-tertiary",
        layout === "stacked" ? "group-has-[>span>svg]/label:ps-7" : "max-w-1/2 shrink-0 pe-xs text-end"
      )}
    >
      {asWritten(description)}
    </span>
  )
  return (
    <Item
      data-slot="drawer-action-item"
      data-tone={tone}
      role={selected == null ? "menuitem" : "menuitemradio"}
      aria-checked={selected}
      className={cn(
        "group/item -mx-xs flex min-h-11 cursor-pointer items-center gap-xs rounded-md px-xs py-xl text-start text-sm font-semibold outline-none",
        variant === "card" ? "hover:bg-secondary-hover" : "hover:bg-primary-hover",
        "active:bg-tertiary focus-visible:inset-ring-2 focus-visible:inset-ring-(--color-focus-ring)",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:hover:bg-transparent data-disabled:active:bg-transparent",
        tone === "danger" ? "text-error-primary" : "text-secondary",
        className
      )}
      {...props}
    >
      <span className="group/label flex min-w-0 flex-1 flex-col gap-xxs">
        <span
          className={cn(
            "flex items-center gap-md [&>svg]:size-5 [&>svg]:shrink-0",
            tone === "danger" ? "[&>:where(svg:not([class*='text-']))]:text-fg-error-primary" : "[&>:where(svg:not([class*='text-']))]:text-fg-quaternary"
          )}
        >
          <InlineText>{children}</InlineText>
        </span>
        {layout === "stacked" ? secondary : null}
      </span>
      {layout === "inline" ? secondary : null}
      {selected ? <CheckIcon className="size-5 shrink-0 text-fg-brand-primary" /> : null}
      {chevron ? <ChevronRightIcon className="size-5 shrink-0 text-fg-quaternary rtl:-scale-x-100" /> : null}
    </Item>
  )
}

/** Nút Huỷ tách rời dưới thẻ (Figma Cancel button: Button xl secondary, rộng hết). Mặc định chữ "Cancel". */
function DrawerCancel({ className, children, ...props }: DrawerPrimitive.Close.Props) {
  const labels = useLabels("drawer", LABELS)
  return (
    <DrawerPrimitive.Close
      data-slot="drawer-cancel"
      render={<Button size="xl" hierarchy="secondary" className={cn("w-full", className)} />}
      {...props}
    >
      {children ?? labels.cancel}
    </DrawerPrimitive.Close>
  )
}

type DrawerPanelProps = Omit<React.ComponentProps<"aside">, "title"> & {
  /** Rộng: sm 384 · md 448 (mặc định) · lg 576. */
  size?: DrawerSize
  /** Cạnh dính vào nội dung trang: right (mặc định, viền trái) · left (viền phải). Trang viết từ phải sang trái thì đổi bên. */
  side?: "right" | "left"
  /** Có hàm là hiện nút X (Figma showClose), ví dụ ẩn khung. */
  onClose?: () => void
  /** Tên đọc nút X. Mặc định "Close". */
  closeLabel?: string
}

/**
 * Figma Drawer type=inline: khung bên cạnh nội dung trang (bảng chi tiết, bộ lọc), không phủ nền, không khoá focus.
 * Là aside có tên theo DrawerTitle (không phải hộp thoại); dùng chung DrawerHeader, DrawerBody, DrawerFooter.
 */
function DrawerPanel({ className, size = "md", side = "right", onClose, closeLabel, children, ...props }: DrawerPanelProps) {
  const titleId = useTitleId()
  const [closeLook, closeContext] = useCloseLook(onClose != null)
  return (
    <PanelContext.Provider value>
      <aside
        data-slot="drawer-panel"
        data-size={size}
        aria-labelledby={titleId.id}
        className={cn(
          "relative print-frame flex h-full max-w-full flex-col bg-primary text-sm text-primary",
          LINE,
          side === "right" ? "after:inset-y-0 after:start-0 after:border-s" : "after:inset-y-0 after:end-0 after:border-e",
          WIDTH[size],
          className
        )}
        {...props}
      >
        <TitleIdContext.Provider value={titleId}>
          <CloseLookContext.Provider value={closeContext}>{children}</CloseLookContext.Provider>
        </TitleIdContext.Provider>
        {onClose && closeLook !== "none" ? (
          <CloseButton
            size={closeLook === "overlay" ? "2xs" : "3xs"}
            variant={closeLook === "overlay" ? "overlay" : "base"}
            accessibleLabel={closeLabel}
            onClick={onClose}
            className={cn("absolute", closeLook === "overlay" ? "top-xl end-xl" : "top-[calc(var(--spacing-3xl)+2px)] end-3xl")}
          />
        ) : null}
      </aside>
    </PanelContext.Provider>
  )
}

export {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerHeaderIcon,
  DrawerTitle,
  DrawerDescription,
  DrawerBody,
  DrawerFooter,
  DrawerFooterLeading,
  DrawerClose,
  DrawerPanel,
  DrawerActionGroup,
  DrawerActionItem,
  DrawerCancel,
}
export type {
  DrawerProps,
  DrawerContentProps,
  DrawerHeaderProps,
  DrawerTitleProps,
  DrawerFooterProps,
  DrawerCloseProps,
  DrawerPanelProps,
  DrawerActionGroupProps,
  DrawerActionItemProps,
  DrawerActionVariant,
  DrawerHeaderType,
  DrawerSide,
  DrawerSize,
  DrawerType,
}
