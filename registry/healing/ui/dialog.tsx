"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"

import ChevronLeftIcon from "@healing-icons/react/outline/chevron-left"

import { asWritten } from "@/registry/healing/lib/inline-text"
import { useLabels } from "@/registry/healing/lib/labels"
import { usePortalDir } from "@/registry/healing/lib/rtl"
import { useScrollFocus } from "@/registry/healing/lib/scroll-focus"
import { cn } from "@/registry/healing/lib/utils"
import { useVisibleArea, VISIBLE_CENTER, VISIBLE_MAX_HEIGHT } from "@/registry/healing/lib/visible-area"
import { ButtonUtility } from "@/registry/healing/ui/button-utility"
import { CloseButton } from "@/registry/healing/ui/close-button"

// Dialog theo Figma Dialog 15547:11590, Base dialog 18924:12587, Dialog header 13966:13708, Dialog footer 13966:13772
// (docs/mapping/dialog.md). Khung shadcn (Base UI Dialog).
// Hình Figma: lớp phủ bg-overlay mờ 70% (lớp con opacity 70 trong Figma), blur 8; khung kính alpha-white-50 blur 20, padding 4, bo 20; bên trong bo 16, nền bg-primary.
// Header, footer có đường kẻ border-secondary, padding 16 × 20; nút X là Close button 3xs cách góc 16.

const LABELS = { back: "Back" }

type DialogSize = "sm" | "md" | "lg" | "xl"

function Dialog(props: DialogPrimitive.Root.Props) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />
}

function DialogTrigger(props: DialogPrimitive.Trigger.Props) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />
}

function DialogPortal(props: DialogPrimitive.Portal.Props) {
  const dir = usePortalDir()
  return <DialogPrimitive.Portal dir={dir} data-slot="dialog-portal" {...props} />
}

type DialogCloseProps = DialogPrimitive.Close.Props & {
  /** Tên đọc khi không có children (nút X). Mặc định "Close". */
  accessibleLabel?: string
}

/** Đóng hộp thoại. Không có children và render: CloseButton 3xs. Có render (Button Huỷ ở chân): đóng bằng nút đó. */
function DialogClose({ className, children, render, accessibleLabel, ...props }: DialogCloseProps) {
  if (children != null || render != null) {
    return <DialogPrimitive.Close data-slot="dialog-close" className={className} render={render} {...props}>{children}</DialogPrimitive.Close>
  }
  return (
    <DialogPrimitive.Close
      data-slot="dialog-close"
      className={className}
      render={<CloseButton size="3xs" accessibleLabel={accessibleLabel} />}
      {...props}
    />
  )
}

function DialogOverlay({ className, ...props }: DialogPrimitive.Backdrop.Props) {
  return (
    <DialogPrimitive.Backdrop
      data-slot="dialog-overlay"
      className={cn(
        "fixed inset-0 z-50 bg-overlay/70 backdrop-blur-md print:hidden",
        "transition-opacity duration-150 motion-reduce:transition-none data-starting-style:opacity-0 data-ending-style:opacity-0",
        className
      )}
      {...props}
    />
  )
}

/**
 * Bọc quanh khung hộp thoại, báo cho khung biết khoảng màn hình còn thấy khi bàn phím ảo của điện thoại mở (biến
 * `--visible-top`, `--visible-height`, thuộc tính `data-keyboard-open`, `data-short`). Không vẽ gì. DialogContent có sẵn; chỉ cần khi tự
 * dựng khung bằng DialogPrimitive.Popup.
 */
function DialogViewport({ className, ref, ...props }: React.ComponentProps<typeof DialogPrimitive.Viewport>) {
  const own = React.useRef<HTMLDivElement>(null)
  React.useImperativeHandle(ref, () => own.current!, [])
  useVisibleArea(own)
  return <DialogPrimitive.Viewport ref={own} data-slot="dialog-viewport" className={cn("contents", className)} {...props} />
}

// Rộng theo Figma: width-sm 384, width-md 448, width-xl 576, width-3xl 768; màn hẹp thì cách mép 16.
const WIDTH: Record<DialogSize, string> = {
  sm: "w-(--width-sm)",
  md: "w-(--width-md)",
  lg: "w-(--width-xl)",
  xl: "w-(--width-3xl)",
}

// Cột phụ nằm trên nội dung mà bàn phím ảo mở hoặc màn thấp: không đủ chỗ cho cả hai, nên cả khối cuộn chung.
const STACKED = {
  layout:
    "in-data-keyboard-open:@max-lg:overflow-y-auto in-data-keyboard-open:@max-lg:rounded-2xl in-data-short:@max-lg:overflow-y-auto in-data-short:@max-lg:rounded-2xl",
  container:
    "in-data-keyboard-open:@max-lg:flex-none in-data-keyboard-open:@max-lg:overflow-clip in-data-short:@max-lg:flex-none in-data-short:@max-lg:overflow-clip",
  aside: "in-data-keyboard-open:@max-lg:max-h-[none] in-data-short:@max-lg:max-h-[none]",
}

// Trên giấy hộp thoại đứng trong dòng chảy của trang, phần cuộn mở hết: phần tử fixed bị trình duyệt vẽ lại ở mỗi tờ và chỉ có phần
// đang thấy. Trang phía sau không in (tokens base.css). Đang đóng dở lúc gọi window.print() thì không in hộp thoại nữa.
const PRINTED = "print:static print:mx-auto print:h-auto print:translate-none print:p-0 print:backdrop-blur-none print:data-closed:hidden"
const PRINTED_FRAME = "print:max-h-[none] print:overflow-visible"

type DialogContentProps = DialogPrimitive.Popup.Props & {
  /** sm 384 · md 448 · lg 576 · xl 768 px. Mặc định md (Figma: "thường dùng md"). */
  size?: DialogSize
  /** Nút X góc trên phải (Figma showClose). Mặc định true. */
  showCloseButton?: boolean
  /** Tên đọc của nút X. Mặc định "Close". */
  closeLabel?: string
  /**
   * Cột bên trái (Figma showAside): DialogAside chứa ảnh, tóm tắt hoặc các bước. Dùng với size lg, xl (phần chính còn 308, 500);
   * hộp thoại hẹp hơn 512 px (điện thoại) thì cột nằm trên nội dung.
   */
  aside?: React.ReactNode
}

function DialogContent({
  className,
  children,
  size = "md",
  showCloseButton = true,
  closeLabel,
  aside,
  ...props
}: DialogContentProps) {
  const container = (
    <div
      data-slot="dialog-container"
      className={cn(
        // Không có DialogBody, hoặc DialogBody đang nhường chỗ cuộn (màn thấp): cả khung cuộn, không mất phần dưới.
        "relative flex flex-col overflow-x-hidden overflow-y-auto rounded-2xl bg-primary text-sm text-primary forced-colors:border",
        aside != null ? ["min-h-0 min-w-0 flex-1", STACKED.container] : VISIBLE_MAX_HEIGHT,
        PRINTED_FRAME
      )}
    >
      {children}
      {showCloseButton ? <DialogClose accessibleLabel={closeLabel} className="absolute top-2xl end-2xl print:hidden" /> : null}
    </div>
  )
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogViewport>
        <DialogPrimitive.Popup
          data-slot="dialog-content"
          data-size={size}
          className={cn(
            "fixed left-1/2 z-50 max-w-[calc(100vw-2rem)] -translate-x-1/2 -translate-y-1/2 outline-none",
            VISIBLE_CENTER,
            "rounded-3xl bg-alpha-white-50 p-xs backdrop-blur-xl",
            "transition-[opacity,scale] duration-150 motion-reduce:transition-none data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0",
            WIDTH[size],
            aside != null && "@container",
            PRINTED,
            className
          )}
          {...props}
        >
          {aside != null ? (
            // Khung kính thành một hàng: cột phụ và phần chính cách nhau 4, cao bằng nhau.
            <div data-slot="dialog-layout" className={cn("flex gap-xs @max-lg:flex-col", VISIBLE_MAX_HEIGHT, STACKED.layout, PRINTED_FRAME)}>
              {aside}
              {container}
            </div>
          ) : (
            container
          )}
        </DialogPrimitive.Popup>
      </DialogViewport>
    </DialogPortal>
  )
}

// Vùng cuộn chỉ có chữ nhận focus để cuộn bằng phím: viền vẽ trong vì khung cắt phần ngoài.
const SCROLL_RING =
  "outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--color-focus-ring) focus-visible:outline-solid"

/**
 * Cột phụ của hộp thoại (Figma slot aside), đặt vào prop `aside` của DialogContent: rộng 256, nền bg-secondary, bo 16, đệm 20,
 * các khối cách 12. Ảnh hoặc video là phần tử duy nhất thì phủ kín cột. Hộp thoại hẹp hơn 512 px thì nằm trên nội dung, cao tối
 * đa 40% màn hình (ảnh cao 160). Chỉ để trang trí thì đặt aria-hidden, hoặc alt rỗng cho ảnh.
 */
function DialogAside({ className, ref, ...props }: React.ComponentProps<"div">) {
  const own = React.useRef<HTMLDivElement>(null)
  React.useImperativeHandle(ref, () => own.current!, [])
  const tabIndex = useScrollFocus(own)
  return (
    <div
      ref={own}
      data-slot="dialog-aside"
      tabIndex={tabIndex}
      className={cn(
        SCROLL_RING,
        "relative flex w-64 shrink-0 flex-col gap-xl overflow-y-auto rounded-2xl bg-secondary p-3xl text-sm text-primary forced-colors:border",
        "@max-lg:max-h-[40dvh] @max-lg:w-full @max-lg:has-[>img:only-child]:h-40 @max-lg:has-[>video:only-child]:h-40",
        STACKED.aside,
        PRINTED_FRAME,
        "[&>img:only-child]:absolute [&>img:only-child]:inset-0 [&>img:only-child]:size-full [&>img:only-child]:object-cover",
        "[&>video:only-child]:absolute [&>video:only-child]:inset-0 [&>video:only-child]:size-full [&>video:only-child]:object-cover",
        className
      )}
      {...props}
    />
  )
}

type DialogHeaderProps = React.ComponentProps<"div"> & {
  /** left: chữ căn trái (mặc định) · center: căn giữa · inline: icon bên trái chữ (Figma alignment). */
  alignment?: "left" | "center" | "inline"
  /** Đường kẻ dưới header (Figma showDivider). Mặc định true. */
  divider?: boolean
  /** Icon nổi bật hoặc Avatar (Figma type): trên tiêu đề, hoặc bên trái khi inline; cách chữ 12. */
  icon?: React.ReactNode
  /** Có thì hiện nút quay lại (Figma showBack, Button utility 3xs chevron-left), dùng cho hộp thoại nhiều bước. */
  onBack?: () => void
  /** Tên đọc của nút quay lại. Mặc định "Back". */
  backLabel?: string
}

/**
 * Phần đầu: icon (tuỳ chọn), DialogTitle, DialogDescription cách nhau 2. Chừa phải 56 px cho nút X (Figma left, center
 * để chữ chạy dưới nút X; code chừa chỗ để tiêu đề dài không đè nút).
 */
function DialogHeader({
  className,
  alignment = "left",
  divider = true,
  icon,
  onBack,
  backLabel,
  children,
  ...props
}: DialogHeaderProps) {
  const labels = useLabels("dialog", LABELS)
  const back =
    onBack != null ? (
      <ButtonUtility
        data-slot="dialog-back"
        size="3xs"
        hierarchy="tertiary"
        icon={<ChevronLeftIcon className="rtl:-scale-x-100" />}
        accessibleLabel={backLabel ?? labels.back}
        onClick={onBack}
        className={cn(alignment === "center" ? "absolute top-2xl start-2xl" : alignment === "left" && "mb-lg")}
      />
    ) : null
  const iconNode = icon != null ? <div data-slot="dialog-icon" className={cn("flex shrink-0", alignment !== "inline" && "mb-lg")}>{icon}</div> : null
  return (
    <div
      data-slot="dialog-header"
      data-alignment={alignment}
      className={cn(
        "flex shrink-0 py-2xl",
        alignment === "inline" ? "flex-row items-start gap-xl pe-14 ps-3xl" : "flex-col gap-xxs",
        alignment === "center" && "items-center px-14 text-center",
        alignment === "left" && "items-start pe-14 ps-3xl",
        divider && "border-b border-secondary",
        className
      )}
      {...props}
    >
      {back}
      {iconNode}
      {alignment === "inline" ? <div className="flex min-w-0 flex-1 flex-col gap-xxs">{children}</div> : children}
    </div>
  )
}

function DialogTitle({ className, children, ...props }: DialogPrimitive.Title.Props) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn("max-w-full text-md font-semibold text-primary", className)}
      {...props}
    >
      {asWritten(children)}
    </DialogPrimitive.Title>
  )
}

function DialogDescription({ className, children, ...props }: DialogPrimitive.Description.Props) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn("max-w-full text-sm text-tertiary", className)}
      {...props}
    >
      {asWritten(children)}
    </DialogPrimitive.Description>
  )
}

/**
 * Nội dung giữa: padding 20 ngang như header, cuộn khi dài (header, footer đứng yên). Màn quá thấp (máy nhỏ đang mở bàn phím, phóng
 * to 400%) thì cả hộp thoại cuộn chung.
 */
function DialogBody({ className, ref, ...props }: React.ComponentProps<"div">) {
  const own = React.useRef<HTMLDivElement>(null)
  React.useImperativeHandle(ref, () => own.current!, [])
  const tabIndex = useScrollFocus(own)
  return (
    <div
      ref={own}
      data-slot="dialog-body"
      tabIndex={tabIndex}
      className={cn(
        SCROLL_RING,
        "min-h-0 flex-1 overflow-y-auto px-3xl py-2xl in-data-short:flex-none in-data-short:overflow-visible print:flex-none print:overflow-visible",
        className
      )}
      {...props}
    />
  )
}

type DialogFooterProps = React.ComponentProps<"div"> & {
  /** Đường kẻ trên footer (Figma showDivider). Mặc định true. */
  divider?: boolean
  /**
   * horizontal: nút ôm chữ, canh phải (mặc định, Figma basic) · vertical: xếp dọc rộng hết, nút chính trên cùng (Figma stretch
   * của Modal footer, vertical của Mobile footer) · stretch (chỉ variant mobile): các nút chia đều một hàng, phần trái nằm trên
   * (Figma Mobile footer stretch, information-vertical, legal).
   */
  orientation?: "horizontal" | "vertical" | "stretch"
  /**
   * dialog (mặc định): chân Modal, padding 16 × 20, dưới 768 px xếp dọc · mobile: chân màn hình ứng dụng di động (Figma Mobile
   * footer): padding 16, nút Button lg, luôn một hàng, đáy chừa vùng an toàn; dùng được ngoài Dialog (đặt cuối màn, sticky).
   */
  variant?: "dialog" | "mobile"
  /** Nền của variant mobile: solid bg-primary (mặc định) · glass kính mờ alpha-white-80, backdrop-blur-lg, shadow-lg. */
  material?: "solid" | "glass"
}

// Chữ nút dài, không đủ chỗ cho một hàng: xếp thành hai hàng, nút chính (đặt cuối) nằm trên như bản xếp dọc. Có phần trái thì
// phần trái xuống dòng trước, còn dưới 160 mới lên hàng riêng phía trên các nút.
const WRAP = "flex-wrap-reverse has-data-[slot=dialog-footer-leading]:flex-wrap"

/**
 * Chân: 1 đến 3 Button md, nút chính đặt cuối; padding 16 × 20, nút cách 12. Dưới 768 px (tablet) tự xếp dọc rộng hết.
 * Phần trái (Figma type checkbox, information, toggle, stepper, link-button, summary, legal): đặt DialogFooterLeading đầu tiên.
 * variant="mobile" là Figma Mobile footer (danger: nút chính tone danger).
 */
function DialogFooter({
  className,
  divider = true,
  orientation = "horizontal",
  variant = "dialog",
  material = "solid",
  ...props
}: DialogFooterProps) {
  const mobile = variant === "mobile"
  return (
    <div
      data-slot="dialog-footer"
      data-orientation={orientation}
      data-variant={variant}
      className={cn(
        "flex shrink-0 gap-xl print:break-inside-avoid",
        mobile
          ? [
              "w-full p-2xl pb-[max(var(--spacing-2xl),env(safe-area-inset-bottom))]",
              material === "glass" ? "bg-alpha-white-80 shadow-lg backdrop-blur-lg" : "bg-primary",
              // Phần trái (DialogFooterLeading) luôn bên trái hàng nút, hoặc nằm trên rộng hết (stretch).
              "*:data-[slot=dialog-footer-leading]:order-none",
              orientation === "horizontal" && [
                WRAP,
                "flex-row items-center justify-end *:data-[slot=dialog-footer-leading]:me-auto",
                "*:data-[slot=dialog-footer-leading]:max-w-max *:data-[slot=dialog-footer-leading]:min-w-0 *:data-[slot=dialog-footer-leading]:flex-[1_1_10rem]",
              ],
              orientation === "vertical" && "flex-col-reverse *:w-full *:data-[slot=dialog-footer-leading]:order-last",
              orientation === "stretch" &&
                "flex-row flex-wrap *:flex-1 *:data-[slot=dialog-footer-leading]:me-0 *:data-[slot=dialog-footer-leading]:basis-full",
            ]
          : [
              "flex-col-reverse px-3xl py-2xl *:w-full",
              orientation === "horizontal" && [
                WRAP,
                "tablet:flex-row tablet:justify-end tablet:*:w-auto",
                "tablet:*:data-[slot=dialog-footer-leading]:max-w-max tablet:*:data-[slot=dialog-footer-leading]:min-w-0 tablet:*:data-[slot=dialog-footer-leading]:flex-[1_1_10rem]",
              ],
            ],
        divider && "border-t border-secondary",
        className
      )}
      {...props}
    />
  )
}

/** Phần trái của footer: Checkbox, Switch, chữ gợi ý kèm icon, chấm bước, Link. Từ tablet đẩy nút sang phải; màn hẹp nằm trên các nút. */
function DialogFooterLeading({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-footer-leading"
      className={cn(
        "flex items-center gap-sm text-sm text-primary max-tablet:order-last tablet:me-auto [&>svg]:size-5 [&>svg]:shrink-0 [&>:where(svg:not([class*='text-']))]:text-fg-quaternary",
        className
      )}
      {...props}
    />
  )
}

export {
  Dialog,
  DialogTrigger,
  DialogPortal,
  DialogOverlay,
  DialogViewport,
  DialogContent,
  DialogAside,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogBody,
  DialogFooter,
  DialogFooterLeading,
  DialogClose,
}
export type { DialogContentProps, DialogHeaderProps, DialogFooterProps, DialogCloseProps, DialogSize }
