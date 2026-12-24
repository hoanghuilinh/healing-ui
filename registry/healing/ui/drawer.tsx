"use client"

import * as React from "react"
import { Drawer as DrawerPrimitive } from "@base-ui/react/drawer"
import { ChevronLeftIcon } from "@healing-icons/react"

import { useLabels } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { ButtonUtility } from "@/registry/healing/ui/button-utility"
import { CloseButton } from "@/registry/healing/ui/close-button"

// Figma: Drawer 17022:6965, Drawer header 13951:5846, Drawer footer 13951:5884 (docs/mapping/drawer.md).
// Hành vi: Base UI Drawer (Dialog có vuốt để đóng): khoá focus, Esc đóng, bấm nền đóng, trả focus về nút mở.
// Hình: default dính cạnh, viền trong border-secondary_alt, shadow-xl; floating cách mép 8, bo 16.

const LABELS = { back: "Back", cancel: "Cancel" }

type DrawerSide = "right" | "left" | "bottom" | "top"
type DrawerSize = "sm" | "md" | "lg"
type DrawerType = "default" | "floating" | "sheet" | "action-sheet"

const SWIPE: Record<DrawerSide, "right" | "left" | "down" | "up"> = { right: "right", left: "left", bottom: "down", top: "up" }

const SideContext = React.createContext<DrawerSide>("right")
// Kiểu ngăn để phần con đổi số đo (Figma Bottom sheet: header lề 16, tiêu đề Text md).
const TypeContext = React.createContext<DrawerType>("default")
// DrawerPanel (Figma type=inline): khung tĩnh trong trang, không phải hộp thoại. Phần con đổi sang thẻ thường (h2, p, div).
const PanelContext = React.createContext<{ titleId: string; descriptionId: string } | null>(null)

type DrawerProps = Omit<DrawerPrimitive.Root.Props, "swipeDirection"> & {
  /** Cạnh trượt ra: right (mặc định, như Figma) · left · bottom · top. Vuốt về phía cạnh này để đóng. */
  side?: DrawerSide
}

function Drawer({ side = "right", ...props }: DrawerProps) {
  return (
    <SideContext.Provider value={side}>
      <DrawerPrimitive.Root data-slot="drawer" swipeDirection={SWIPE[side]} {...props} />
    </SideContext.Provider>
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
      render={<CloseButton size="3xs" accessibleLabel={accessibleLabel} className={className} />}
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
const PLACE: Record<DrawerSide, { viewport: string; popup: string; hidden: string; swipe: string }> = {
  right: {
    viewport: "justify-end",
    popup: "h-full max-w-[calc(100vw-24px)]",
    hidden: "data-starting-style:[transform:translateX(calc(100%+8px))] data-ending-style:[transform:translateX(calc(100%+8px))]",
    swipe: "[transform:translateX(var(--drawer-swipe-movement-x,0px))]",
  },
  left: {
    viewport: "justify-start",
    popup: "h-full max-w-[calc(100vw-24px)]",
    hidden: "data-starting-style:[transform:translateX(calc(-100%-8px))] data-ending-style:[transform:translateX(calc(-100%-8px))]",
    swipe: "[transform:translateX(var(--drawer-swipe-movement-x,0px))]",
  },
  bottom: {
    viewport: "items-end",
    popup: "max-h-[calc(100dvh-24px)] w-full",
    hidden: "data-starting-style:[transform:translateY(calc(100%+8px))] data-ending-style:[transform:translateY(calc(100%+8px))]",
    swipe: "[transform:translateY(var(--drawer-swipe-movement-y,0px))]",
  },
  top: {
    viewport: "items-start",
    popup: "max-h-[calc(100dvh-24px-var(--drawer-lift))] w-full",
    hidden: "data-starting-style:[transform:translateY(calc(-100%-8px))] data-ending-style:[transform:translateY(calc(-100%-8px))]",
    swipe: "[transform:translateY(var(--drawer-swipe-movement-y,0px))]",
  },
}

// default: dính cạnh, viền phía trong; floating: cách mép 8, bo 16, viền quanh.
const EDGE: Record<DrawerSide, string> = {
  right: "border-l",
  left: "border-r",
  bottom: "border-t rounded-t-2xl",
  top: "border-b rounded-b-2xl",
}

// Bàn phím ảo của điện thoại: --drawer-keyboard-inset là phần màn hình bị che (Base UI đo, đặt trên khung Viewport).
// Khung ngăn đứng yên, chừa đáy đúng phần đó: thân co lại, chân (nút Lưu, ô soạn tin) nằm ngay trên bàn phím.
// Màn thấp (điện thoại nằm ngang) luôn giữ 16rem cho nội dung: chân nằm sau bàn phím, ô đang gõ vẫn thấy đủ.
// Không thêm transition cho khoảng chừa: Base UI đo ngay sau khi đặt biến để cuộn tới ô đang gõ.
const KEYBOARD_LIFT = "[--drawer-lift:min(var(--drawer-keyboard-inset,0px),max(0px,100dvh-16rem))]"

/**
 * Chạm vào ô nhập: Base UI tự đặt focus (để trang không bị đẩy) rồi chỉ bắn lại `click`, chuỗi sự kiện chuột mất.
 * Combobox mở danh sách bằng `mousedown`, nên bắn bù ngay trước `click` đó.
 */
function replayMouseDown({ target, nativeEvent, clientX, clientY }: React.MouseEvent) {
  if (nativeEvent.isTrusted || !(target instanceof HTMLInputElement) || target.role !== "combobox") return
  target.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, cancelable: true, clientX, clientY }))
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
  /** Tay nắm trên đầu sheet (Figma showGrabber, trang trí). Mặc định true với type sheet. */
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
  const side = React.useContext(SideContext)
  const p = PLACE[side]
  const horizontal = side === "left" || side === "right"
  const sheet = type === "sheet"
  const actionSheet = type === "action-sheet"
  // Action sheet: mở thì focus mục đầu (Figma A11y), như menu.
  const focusFirstAction = React.useCallback(
    () => document.querySelector<HTMLElement>("[data-slot=drawer-content][data-type=action-sheet] [role=menuitem]"),
    []
  )
  return (
    <DrawerPrimitive.VirtualKeyboardProvider>
      <DrawerPrimitive.Portal data-slot="drawer-portal">
        <DrawerPrimitive.Backdrop
          data-slot="drawer-overlay"
          className={cn(
            "fixed inset-0 z-50 bg-overlay/70 backdrop-blur-md opacity-[calc(1-var(--drawer-swipe-progress,0))]",
            "transition-opacity duration-300 ease-out motion-reduce:transition-none data-swiping:duration-0 data-starting-style:opacity-0 data-ending-style:opacity-0",
          )}
        />
        <DrawerPrimitive.Viewport
          data-slot="drawer-viewport"
          className={cn("fixed inset-0 z-50 flex", p.viewport, type === "floating" && "p-md", actionSheet && "justify-center")}
          onClickCapture={replayMouseDown}
        >
          <DrawerPrimitive.Popup
            data-slot="drawer-content"
            data-side={side}
            data-type={type}
            data-size={size}
            initialFocus={initialFocus ?? (actionSheet ? focusFirstAction : undefined)}
            className={cn(
              "relative flex flex-col text-sm text-primary outline-none",
              !actionSheet && "overflow-hidden border-(--color-border-secondary-alt) bg-primary shadow-xl",
              "transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none data-swiping:duration-0 data-swiping:select-none",
              KEYBOARD_LIFT,
              // Ngăn dính cạnh trên thì thấp lại (max-h) thay vì chừa đáy.
              side !== "top" && (type === "floating" ? "pb-[max(0px,var(--drawer-lift)-var(--spacing-md))]" : "pb-(--drawer-lift)"),
              p.popup,
              p.swipe,
              p.hidden,
              horizontal && !sheet && !actionSheet && WIDTH[size],
              type === "floating" && "rounded-2xl border",
              type === "default" && EDGE[side],
              // Sheet: bo trên 20, không viền; chừa vùng an toàn đáy (thanh home của iOS).
              sheet && "rounded-t-3xl pb-[max(env(safe-area-inset-bottom),var(--drawer-lift))]",
              sheet && detent === "large" && "h-[calc(100dvh-69px)]",
              // Action sheet: thẻ và nút Huỷ cách nhau 8, cách mép 8; rộng tối đa 480 trên màn lớn.
              actionSheet && "max-w-[480px] gap-md px-md pb-[max(var(--drawer-lift)+var(--spacing-md),env(safe-area-inset-bottom))]",
              className,
            )}
            {...props}
          >
            <TypeContext.Provider value={type}>
              {sheet && grabber ? (
                <div data-slot="drawer-grabber" aria-hidden className="flex shrink-0 justify-center pt-md">
                  <span className="h-[5px] w-9 rounded-full bg-fg-quaternary" />
                </div>
              ) : null}
              {children}
            </TypeContext.Provider>
            {showCloseButton && !actionSheet ? (
              <DrawerClose
                accessibleLabel={closeLabel}
                className={cn(
                  "absolute",
                  sheet
                    ? cn("right-2xl", grabber ? "top-[calc(var(--spacing-md)+5px+var(--spacing-2xl))]" : "top-2xl")
                    : "top-[calc(var(--spacing-3xl)+2px)] right-3xl"
                )}
              />
            ) : null}
          </DrawerPrimitive.Popup>
        </DrawerPrimitive.Viewport>
      </DrawerPrimitive.Portal>
    </DrawerPrimitive.VirtualKeyboardProvider>
  )
}

type DrawerHeaderProps = React.ComponentProps<"div"> & {
  /** Đường kẻ dưới (Figma showDivider). Mặc định true. */
  divider?: boolean
  /**
   * Icon bên trái chữ (Figma type=left-icon): icon 24 (chỉ tiêu đề, cách chữ 12) hoặc khung tròn 48 như Figma
   * (có mô tả: DrawerHeaderIcon). Truyền node.
   */
  icon?: React.ReactNode
  /** Có hàm là hiện nút quay lại (Figma showBack): Button utility 3xs, chevron-left; dùng cho ngăn nhiều bước. */
  onBack?: () => void
  /** Tên đọc nút quay lại. Mặc định "Back". */
  backLabel?: string
  /** Hành động bên phải, trước nút X (Figma showButton: Link sm gray). */
  actions?: React.ReactNode
}

/**
 * Phần đầu: [quay lại] [icon] DrawerTitle, DrawerDescription cách 4 [hành động]; padding 20, chừa phải 60 cho nút X.
 * Cao 68 (chỉ tiêu đề) hoặc 92. Các phần cách 12 (chỉ tiêu đề) hoặc 16 (có mô tả).
 */
function DrawerHeader({
  className,
  divider = true,
  icon,
  onBack,
  backLabel,
  actions,
  children,
  ...props
}: DrawerHeaderProps) {
  const labels = useLabels("drawer", LABELS)
  const sheet = React.useContext(TypeContext) === "sheet"
  return (
    <div
      data-slot="drawer-header"
      className={cn(
        // Figma: chỉ có tiêu đề thì canh giữa, khe 12 (chừa phải 56 cho nút X); có mô tả thì canh trên, khe 16 (chừa 60).
        // Kẻ dưới vẽ phía trong (cao đúng 68, 92 như Figma).
        "flex shrink-0 items-center gap-xl py-3xl pr-14 pl-3xl",
        "has-[[data-slot=drawer-description]]:items-start has-[[data-slot=drawer-description]]:gap-2xl has-[[data-slot=drawer-description]]:pr-15",
        // Sheet (Figma .Bottom sheet header): lề 16, chừa phải 52 cho nút X 24, không kẻ dưới mặc định.
        sheet && "items-start p-2xl pr-13 has-[[data-slot=drawer-description]]:pr-13",
        divider && !sheet && "shadow-[inset_0_-1px_0_var(--color-border-secondary)] forced-colors:border-b",
        className
      )}
      {...props}
    >
      {onBack != null ? (
        <span className="flex h-7 shrink-0 items-center">
          <ButtonUtility
            data-slot="drawer-back"
            size="3xs"
            hierarchy="tertiary"
            icon={<ChevronLeftIcon />}
            accessibleLabel={backLabel ?? labels.back}
            onClick={onBack}
          />
        </span>
      ) : null}
      {icon != null ? (
        // Icon trần (svg) cao bằng dòng tiêu đề 28.
        <span data-slot="drawer-header-icon" className="flex shrink-0 text-fg-quaternary has-[>svg]:h-7 has-[>svg]:items-center [&>svg]:size-6">
          {icon}
        </span>
      ) : null}
      <div className="flex min-w-0 flex-1 flex-col gap-xs">{children}</div>
      {actions != null ? (
        <div data-slot="drawer-header-actions" className="flex shrink-0 items-center gap-xl">
          {actions}
        </div>
      ) : null}
    </div>
  )
}

/** Khung tròn 48 có viền border-secondary, bóng xs, icon 24 (Figma Key Icons của Drawer header left-icon có mô tả). */
function DrawerHeaderIcon({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="drawer-header-icon-frame"
      className={cn(
        "flex size-12 shrink-0 items-center justify-center rounded-full border border-secondary bg-primary text-fg-quaternary shadow-xs [&>svg]:size-6",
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
function DrawerTitle({ className, badge, ...props }: DrawerTitleProps) {
  const panel = React.useContext(PanelContext)
  const sheet = React.useContext(TypeContext) === "sheet"
  const cls = cn(sheet ? "text-md font-semibold" : "text-lg font-medium", "text-primary", badge != null && "min-w-0 flex-1", className)
  const title = panel ? (
    <h2 data-slot="drawer-title" id={panel.titleId} className={cls} {...(props as React.ComponentProps<"h2">)} />
  ) : (
    <DrawerPrimitive.Title data-slot="drawer-title" className={cls} {...props} />
  )
  if (badge == null) return title
  return (
    <div className="flex min-w-0 items-center gap-md">
      {title}
      {badge}
    </div>
  )
}

function DrawerDescription({ className, ...props }: DrawerPrimitive.Description.Props) {
  const panel = React.useContext(PanelContext)
  const cls = cn("text-sm text-tertiary", className)
  if (panel) return <p data-slot="drawer-description" id={panel.descriptionId} className={cls} {...(props as React.ComponentProps<"p">)} />
  return <DrawerPrimitive.Description data-slot="drawer-description" className={cls} {...props} />
}

/**
 * Nội dung giữa (Figma slot content): lề 24 (16 dưới 768 px), các khối cách 24, cuộn khi dài.
 * Chọn được chữ bằng chuột mà không kéo đóng ngăn (Base UI Drawer.Content).
 */
function DrawerBody({ className, ...props }: DrawerPrimitive.Content.Props) {
  const panel = React.useContext(PanelContext)
  const sheet = React.useContext(TypeContext) === "sheet"
  const cls = cn(
    // Thân cuộn được nên phần tử bên trong không co lại khi thiếu chỗ (ô nhập, nút lùn đi trên màn thấp).
    "flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain *:shrink-0",
    // Sheet (Figma slot content): lề ngang 16, dọc 8, khe 12.
    sheet ? "gap-xl px-2xl py-md" : "gap-4xl p-2xl tablet:p-4xl",
    className
  )
  if (panel) return <div data-slot="drawer-body" className={cls} {...(props as React.ComponentProps<"div">)} />
  return <DrawerPrimitive.Content data-slot="drawer-body" className={cls} {...props} />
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
        "flex shrink-0 gap-2xl p-3xl shadow-[inset_0_1px_0_var(--color-border-secondary)] forced-colors:border-t",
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
        "mr-auto flex min-w-0 items-center gap-sm self-center text-sm text-primary [&>svg]:size-5 [&>svg]:shrink-0 [&>svg]:text-fg-quaternary",
        className
      )}
      {...props}
    />
  )
}

type DrawerActionGroupProps = Omit<React.ComponentProps<"div">, "title"> & {
  /** Tiêu đề nhỏ canh giữa (Figma showTitle, Text sm Medium text-tertiary): cũng là tên của hộp thoại. */
  title?: React.ReactNode
  /** Mô tả dưới tiêu đề (Figma showDescription, Text xs). */
  description?: React.ReactNode
  /** Tên đọc của menu khi không có title. */
  "aria-label"?: string
}

/**
 * Thẻ hành động của Action sheet (Figma Actions card): nền bg-secondary bo 16, tiêu đề và kẻ dưới, rồi menu các
 * DrawerActionItem lề ngang 16. Phím mũi tên lên xuống, Home, End chuyển mục như menu (APG).
 */
function DrawerActionGroup({ className, title, description, children, "aria-label": ariaLabel, ...props }: DrawerActionGroupProps) {
  const menuId = React.useId()
  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const items = Array.from(event.currentTarget.querySelectorAll<HTMLElement>("[role=menuitem]:not([disabled])"))
    const i = items.indexOf(document.activeElement as HTMLElement)
    const go = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: items.length - 1 }[event.key]
    if (go == null || items.length === 0) return
    event.preventDefault()
    items[(go + items.length) % items.length]?.focus()
  }
  return (
    <div data-slot="drawer-action-group" className={cn("flex flex-col rounded-2xl bg-secondary forced-edge", className)} {...props}>
      {title != null || description != null ? (
        <div className="flex flex-col items-center gap-xxs px-2xl py-xl text-center shadow-[inset_0_-1px_0_var(--color-border-secondary)] forced-colors:border-b">
          {title != null ? (
            <DrawerPrimitive.Title data-slot="drawer-action-title" className="text-sm font-medium text-tertiary">
              {title}
            </DrawerPrimitive.Title>
          ) : null}
          {description != null ? (
            <DrawerPrimitive.Description data-slot="drawer-action-description" className="text-xs text-tertiary">
              {description}
            </DrawerPrimitive.Description>
          ) : null}
        </div>
      ) : null}
      <div
        id={menuId}
        role="menu"
        aria-label={ariaLabel}
        aria-orientation="vertical"
        onKeyDown={onKeyDown}
        className="flex flex-col px-2xl"
      >
        {children}
      </div>
    </div>
  )
}

type DrawerActionItemProps = DrawerPrimitive.Close.Props & {
  /** danger: chữ đỏ (Figma tone=danger), đặt cuối danh sách. */
  tone?: "default" | "danger"
}

/** Một hành động (Figma Mobile dropdown menu item, layout inline): cao 44, Text sm Semibold; bấm là chạy rồi đóng sheet. */
function DrawerActionItem({ className, tone = "default", ...props }: DrawerActionItemProps) {
  return (
    <DrawerPrimitive.Close
      data-slot="drawer-action-item"
      data-tone={tone}
      role="menuitem"
      className={cn(
        "-mx-xs flex min-h-11 cursor-pointer items-center gap-md rounded-md px-xs py-xl text-left text-sm font-semibold outline-none",
        "hover:bg-secondary-hover active:bg-tertiary focus-visible:inset-ring-2 focus-visible:inset-ring-(--color-focus-ring)",
        "disabled:cursor-not-allowed disabled:opacity-50 [&>svg]:size-5 [&>svg]:shrink-0",
        tone === "danger" ? "text-error-primary [&>svg]:text-fg-error-primary" : "text-secondary [&>svg]:text-fg-quaternary",
        className
      )}
      {...props}
    />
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
  /** Cạnh dính vào nội dung trang: right (mặc định, viền trái) · left (viền phải). */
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
  const titleId = React.useId()
  const descriptionId = React.useId()
  const ctx = React.useMemo(() => ({ titleId, descriptionId }), [titleId, descriptionId])
  return (
    <PanelContext.Provider value={ctx}>
      <aside
        data-slot="drawer-panel"
        data-size={size}
        aria-labelledby={titleId}
        className={cn(
          "relative flex h-full max-w-full flex-col border-(--color-border-secondary-alt) bg-primary text-sm text-primary",
          side === "right" ? "border-l" : "border-r",
          WIDTH[size],
          className
        )}
        {...props}
      >
        {children}
        {onClose ? (
          <CloseButton
            size="3xs"
            accessibleLabel={closeLabel}
            onClick={onClose}
            className="absolute top-[calc(var(--spacing-3xl)+2px)] right-3xl"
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
  DrawerSide,
  DrawerSize,
  DrawerType,
}
