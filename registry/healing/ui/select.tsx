"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import CheckIcon from "@healing-icons/react/outline/check"
import ChevronDownIcon from "@healing-icons/react/outline/chevron-down"
import CircleWarningIcon from "@healing-icons/react/outline/circle-warning"
import { cva } from "class-variance-authority"

import {
  FieldScopeContext,
  FieldSide,
  PopupField,
  usePopupFrame,
  usePopupTrigger,
} from "@/registry/healing/lib/field-scope"
import { useFormValue } from "@/registry/healing/lib/form-reset"
import { releasedOnTrigger } from "@/registry/healing/lib/hit-area"
import {
  asWritten,
  InlineText,
  ONE_LINE,
  splitLeading,
  titleWhenCut,
} from "@/registry/healing/lib/inline-text"
import { useLabels } from "@/registry/healing/lib/labels"
import { usePortalDir } from "@/registry/healing/lib/rtl"
import { cn } from "@/registry/healing/lib/utils"

// Select theo Figma Select 3281:377673 và .Select menu item 3281:380429 (docs/mapping/select.md).
// Khung shadcn (Base UI Select): Root, Trigger, Value,
// Content (Portal + Positioner + Popup + List), Item, Group, Label, Separator.
// Khác shadcn: size đặt ở Select (ô và menu cùng cỡ); menu mở dưới ô (không đè lên ô), rộng bằng ô.

const LABELS = { empty: "No options" }

type SelectSize = "xs" | "sm" | "md" | "lg"
const SelectSizeContext = React.createContext<SelectSize>("md")

type SelectProps<Value, Multiple extends boolean | undefined = false> = SelectPrimitive.Root.Props<Value, Multiple> & {
  /** xs · sm · md (mặc định) · lg: ô cao 32, 36, 40, 44 như Input; dòng menu 36 (xs, sm), 40, 44. */
  size?: SelectSize
}

function Select<Value, Multiple extends boolean | undefined = false>({
  size = "md",
  value,
  defaultValue,
  onValueChange,
  inputRef,
  onOpenChange,
  ...props
}: SelectProps<Value, Multiple>) {
  const field = useFormValue(inputRef, value, defaultValue, (props.multiple ? [] : null) as typeof value | null)
  const inField = React.useContext(FieldScopeContext) !== null
  return (
    <SelectSizeContext.Provider value={size}>
      {/* Trong InputGroupAddon (đơn vị cạnh số tiền): giữ tên, giá trị riêng, không lấy của ô nhập. */}
      <FieldSide auto="entry">
        <PopupField>
          <SelectPrimitive.Root
            {...props}
            value={field.value}
            onValueChange={field.change(onValueChange)}
            // Không có name, không ở trong Field thì ô ẩn là type="hidden", trình quản lý mật khẩu bỏ qua. Đưa ref vào là nó thành ô thật.
            inputRef={inField || inputRef || props.name || props.required || props.autoComplete ? field.ref : undefined}
            onOpenChange={(open, details) => {
              if (releasedOnTrigger(details)) details.cancel()
              else onOpenChange?.(open, details)
            }}
          />
        </PopupField>
      </FieldSide>
    </SelectSizeContext.Provider>
  )
}

// Ô: cùng viền, nền, bóng, focus với Input (inset-ring 1 px, focus và đang mở 2 px border-brand).
const selectTriggerVariants = cva(
  [
    "flex w-full min-w-0 cursor-pointer items-center gap-md rounded-md bg-primary text-start text-primary shadow-xs outline-none select-none",
    "inset-ring inset-ring-(--color-border-control) transition-[box-shadow] duration-100",
    "hover:inset-ring-(--color-border-control-hover)",
    "focus-visible:inset-ring-2 focus-visible:inset-ring-(--color-border-brand) focus-visible:shadow-focus-ring-shadow-xs",
    "data-popup-open:inset-ring-2 data-popup-open:inset-ring-(--color-border-brand)",
    // Lỗi: Field cha đang lỗi (data-invalid trên ô) hoặc aria-invalid.
    "data-invalid:inset-ring-(--color-border-error) data-invalid:hover:inset-ring-(--color-border-error-hover)",
    "data-invalid:focus-visible:inset-ring-(--color-border-error) data-invalid:focus-visible:shadow-focus-ring-error-shadow-xs",
    "data-invalid:data-popup-open:inset-ring-(--color-border-error)",
    "aria-invalid:inset-ring-(--color-border-error) aria-invalid:hover:inset-ring-(--color-border-error-hover)",
    "aria-invalid:focus-visible:inset-ring-(--color-border-error) aria-invalid:focus-visible:shadow-focus-ring-error-shadow-xs",
    "aria-invalid:data-popup-open:inset-ring-(--color-border-error)",
    "data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:hover-off",
    "data-readonly:cursor-default data-readonly:bg-secondary data-readonly:shadow-none data-readonly:hover-off",
    "data-readonly:focus-visible:shadow-focus-ring",
  ],
  {
    variants: {
      // Icon đứng trước giá trị: 16 (xs, sm), 20 (md, lg) như Input. Icon có class cỡ riêng, icon của component khác (Avatar, Badge) giữ cỡ của nó.
      size: {
        xs: "h-(--control-height-xs) pe-md ps-md text-sm [&_:where([data-slot=select-value]_svg:not([class*='size-'],[data-slot=select-value]_[data-slot]_svg))]:size-4",
        sm: "h-(--control-height-sm) pe-lg ps-xl text-sm [&_:where([data-slot=select-value]_svg:not([class*='size-'],[data-slot=select-value]_[data-slot]_svg))]:size-4",
        md: "h-(--control-height-md) pe-xl ps-xl text-md [&_:where([data-slot=select-value]_svg:not([class*='size-'],[data-slot=select-value]_[data-slot]_svg))]:size-5",
        lg: "h-(--control-height-lg) pe-xl ps-xl text-md [&_:where([data-slot=select-value]_svg:not([class*='size-'],[data-slot=select-value]_[data-slot]_svg))]:size-5",
      },
    },
    defaultVariants: { size: "md" },
  }
)

/** Ô bấm mở menu: giá trị (SelectValue), icon lỗi khi Field lỗi, mũi tên xuống. Rộng 100% khung cha. */
// Figma Inline select (14485:92421): trong câu văn, tiêu đề; không khung, chữ text-primary, chevron 16 (sm) hoặc 20 (md).
// sm cao 20 Text sm, icon 16; md cao 24 Text md, icon 20. focused: vòng focus-ring góc vuông; mở: chevron quay lên, giữ fg-quaternary.
const INLINE_BASE = [
  "inline-flex w-auto min-w-0 cursor-pointer items-center gap-xxs text-start text-primary outline-none select-none",
  "focus-visible:bg-primary focus-visible:shadow-focus-ring",
  "hover:[&_[data-slot=select-icon]]:text-fg-quaternary-hover data-popup-open:[&_[data-slot=select-icon]]:rotate-180",
  "data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:hover-off data-disabled:[&_[data-slot=select-value]]:text-placeholder",
  "[&_[data-slot=select-value]]:flex-none [&>svg]:shrink-0 [&_:where([data-slot=select-value]_svg:not([class*='text-'],[data-slot=select-value]_[data-slot]_svg))]:text-(--select-icon) [&>:where(svg:not([class*='text-']))]:text-(--select-icon)",
  "[--select-icon:var(--color-fg-quaternary)] hover:[--select-icon:var(--color-fg-quaternary-hover)]",
]
const INLINE_SIZE: Record<SelectSize, string> = {
  xs: "h-5 text-sm [&>svg]:me-xxs [&>svg:not([class*='size-'])]:size-4 [&_[data-slot=select-value]]:gap-xs [&_:where([data-slot=select-value]_svg:not([class*='size-'],[data-slot=select-value]_[data-slot]_svg))]:size-4",
  sm: "h-5 text-sm [&>svg]:me-xxs [&>svg:not([class*='size-'])]:size-4 [&_[data-slot=select-value]]:gap-xs [&_:where([data-slot=select-value]_svg:not([class*='size-'],[data-slot=select-value]_[data-slot]_svg))]:size-4",
  md: "h-6 text-md [&>svg]:me-xs [&>svg:not([class*='size-'])]:size-5 [&_[data-slot=select-value]]:gap-sm [&_:where([data-slot=select-value]_svg:not([class*='size-'],[data-slot=select-value]_[data-slot]_svg))]:size-5",
  lg: "h-6 text-md [&>svg]:me-xs [&>svg:not([class*='size-'])]:size-5 [&_[data-slot=select-value]]:gap-sm [&_:where([data-slot=select-value]_svg:not([class*='size-'],[data-slot=select-value]_[data-slot]_svg))]:size-5",
}

// Figma Compact select (14485:92143): ô thu gọn chỉ icon, cờ hoặc chữ ngắn; chữ Text sm, icon và chevron 20.
// xs 32 (đệm 6, khe 2, bo 8) · sm 36 (đệm 8, khe 4, bo 8) · md 40 (đệm 10, khe 4, bo 10); chỉ có chữ thì lề trái 10, 12, 12.
// Chỉ icon: đặt icon trước <SelectValue className="sr-only" /> để trình đọc vẫn đọc giá trị.
// hover: nền bg-primary_hover, viền border-control_hover; focused: focus-ring; mở: chevron quay lên; lỗi chỉ đổi viền (ô hẹp, chữ lỗi ở ô cha).
// Đã chọn thì icon fg-primary (Base UI bỏ data-placeholder khi có giá trị).
const COMPACT_BASE = [
  "flex w-auto shrink-0 cursor-pointer items-center bg-primary text-start text-sm text-primary shadow-xs outline-none select-none",
  "inset-ring inset-ring-(--color-border-control) transition-[box-shadow,background-color] duration-100 motion-reduce:transition-none",
  "hover:bg-primary-hover hover:inset-ring-(--color-border-control-hover)",
  "focus-visible:shadow-focus-ring data-popup-open:shadow-focus-ring",
  "data-invalid:inset-ring-(--color-border-error) aria-invalid:inset-ring-(--color-border-error)",
  "data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:hover-off data-disabled:hover:bg-primary",
  "hover:[&_[data-slot=select-icon]]:text-fg-quaternary-hover [&_[data-slot=select-icon]_svg]:size-5",
  "[&_[data-slot=select-value]]:flex-none [&_:where([data-slot=select-value]_svg:not([class*='size-'],[data-slot=select-value]_[data-slot]_svg))]:size-5",
  "[&>svg]:shrink-0 [&>svg:not([class*='size-'])]:size-5 [&>:where(svg:not([class*='text-']))]:text-(--select-icon)",
  "[--select-icon:var(--color-fg-quaternary)] data-placeholder:hover:[--select-icon:var(--color-fg-quaternary-hover)] not-data-placeholder:[--select-icon:var(--color-fg-primary)]",
  "data-popup-open:[&_[data-slot=select-icon]]:rotate-180",
]
const COMPACT_SIZE: Record<SelectSize, string> = {
  xs: "h-(--control-height-xs) gap-xxs rounded-md p-sm [&:not(:has(>svg,>img,[data-slot=select-value]_svg))]:ps-lg",
  sm: "h-(--control-height-sm) gap-xs rounded-md p-md [&:not(:has(>svg,>img,[data-slot=select-value]_svg))]:ps-xl",
  md: "h-(--control-height-md) gap-xs rounded-lg p-lg [&:not(:has(>svg,>img,[data-slot=select-value]_svg))]:ps-xl",
  lg: "h-(--control-height-md) gap-xs rounded-lg p-lg [&:not(:has(>svg,>img,[data-slot=select-value]_svg))]:ps-xl",
}

type SelectTriggerProps = SelectPrimitive.Trigger.Props & {
  /**
   * default: ô chọn trong form · inline: trong câu văn, tiêu đề (Figma Inline select; size sm, md) ·
   * compact: ô thu gọn chỉ icon, cờ hoặc chữ ngắn, cần aria-label (Figma Compact select; size xs, sm, md).
   */
  variant?: "default" | "inline" | "compact"
}

/** onBlur chạy khi focus rời cả ô lẫn danh sách, không chạy lúc danh sách vừa mở. */
function SelectTrigger({ className, children, variant = "default", onFocus, onBlur, ...props }: SelectTriggerProps) {
  const size = React.useContext(SelectSizeContext)
  const frame = usePopupTrigger({ onFocus, onBlur })
  const variantClass =
    variant === "inline"
      ? cn(INLINE_BASE, INLINE_SIZE[size])
      : variant === "compact"
        ? cn(COMPACT_BASE, COMPACT_SIZE[size])
        : selectTriggerVariants({ size })
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={size}
      data-variant={variant}
      className={cn(variantClass, "group/select-trigger", className)}
      {...props}
      {...frame}
    >
      {children}
      {variant === "default" && (
        <CircleWarningIcon
          aria-hidden="true"
          data-slot="select-error-icon"
          className="hidden size-4 shrink-0 text-fg-error-secondary group-data-invalid/select-trigger:block group-aria-invalid/select-trigger:block"
        />
      )}
      <SelectPrimitive.Icon
        data-slot="select-icon"
        className={cn(
          "flex shrink-0 text-fg-quaternary",
          variant === "compact"
            ? ""
            : (size === "lg" && variant === "default") || (variant === "inline" && (size === "md" || size === "lg"))
              ? "[&_svg]:size-5"
              : "[&_svg]:size-4"
        )}
      >
        <ChevronDownIcon aria-hidden="true" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  )
}

/**
 * Giá trị đã chọn; chưa chọn thì hiện placeholder (text-placeholder). Truyền `items` ở Select để hiện nhãn thay cho value;
 * hoặc children là hàm (value) => nội dung, ví dụ icon trước nhãn.
 */
function SelectValue({ className, children, onPointerEnter, ...props }: SelectPrimitive.Value.Props) {
  const oneLine = (content: React.ReactNode) => <InlineText className={ONE_LINE} onPointerEnter={titleWhenCut}>{content}</InlineText>
  return (
    <SelectPrimitive.Value
      data-slot="select-value"
      className={cn(
        // Chỉ có chữ thì là khối để chữ dài kết thúc bằng "…"; có icon, ảnh thì thành hàng.
        "min-w-0 flex-1 truncate has-[>:not(bdi)]:flex has-[>:not(bdi)]:items-center has-[>:not(bdi)]:gap-md data-placeholder:text-placeholder",
        // Chấm trước chữ có khung 1 px mỗi bên như .Dot của Figma.
        "*:data-[slot=dot]:p-px",
        className
      )}
      onPointerEnter={(event) => {
        onPointerEnter?.(event)
        titleWhenCut(event)
      }}
      // Nhãn lấy từ items là chữ do Base UI đặt vào ("+84"): giữ đúng thứ tự như trong danh sách.
      render={(value) => <span {...value}>{asWritten(value.children)}</span>}
      {...props}
    >
      {typeof children === "function" ? (value) => oneLine(children(value)) : children != null ? oneLine(children) : children}
    </SelectPrimitive.Value>
  )
}

// Menu: lùi đều 4 (xs, sm) hoặc 6 (md, lg), bo 10 hoặc 12; cao tối đa 224, 256, 320 rồi cuộn.
const CONTENT: Record<SelectSize, string> = {
  xs: "rounded-lg p-xs max-h-[min(14rem,var(--available-height))]",
  sm: "rounded-lg p-xs max-h-[min(14rem,var(--available-height))]",
  md: "rounded-xl p-sm max-h-[min(16rem,var(--available-height))]",
  lg: "rounded-xl p-sm max-h-[min(20rem,var(--available-height))]",
}

type SelectContentProps = SelectPrimitive.Popup.Props &
  Pick<SelectPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset" | "alignItemWithTrigger">

/** Menu mở dưới ô, cách 4 px, rộng bằng ô; nền bg-primary, viền trong 1 px border-secondary_alt, shadow-lg. */
function SelectContent({
  className,
  children,
  side = "bottom",
  sideOffset = 4,
  align = "start",
  alignOffset = 0,
  alignItemWithTrigger = false,
  ...props
}: SelectContentProps) {
  const dir = usePortalDir()
  const size = React.useContext(SelectSizeContext)
  const labels = useLabels("select", LABELS)
  const frame = usePopupFrame()
  return (
    <SelectPrimitive.Portal dir={dir}>
      <SelectPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        alignItemWithTrigger={alignItemWithTrigger}
        className="isolate z-50 print:hidden"
      >
        <SelectPrimitive.Popup
          data-slot="select-content"
          data-size={size}
          className={cn(
            "relative w-(--anchor-width) min-w-32 origin-(--transform-origin) overflow-x-hidden overflow-y-auto overscroll-contain",
            "bg-primary text-primary shadow-lg inset-ring inset-ring-(--color-border-secondary-alt) outline-none [scrollbar-width:thin]",
            "transition-[opacity,scale] duration-100 motion-reduce:transition-none",
            "data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0",
            CONTENT[size],
            className
          )}
          {...mergeProps<typeof SelectPrimitive.Popup>(frame, props)}
        >
          <SelectPrimitive.List data-slot="select-list" className="peer/list outline-none">
            {children}
          </SelectPrimitive.List>
          {/* Chưa có lựa chọn nào (danh sách rỗng, đang tải): khung không mở ra một vệt trống. */}
          <div
            role="status"
            data-slot="select-empty"
            className={cn("hidden items-center text-tertiary peer-empty/list:flex", ITEM[size])}
          >
            {labels.empty}
          </div>
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  )
}

// Dòng menu (.Select menu item): ô xs, sm dùng dòng sm (36, Text sm, icon 16); md dòng md (40, Text md, icon 20); lg dòng lg (44, icon 20).
const ITEM: Record<SelectSize, string> = {
  xs: "min-h-9 p-md text-sm [&_:where(svg:not([class*='size-'],&_[data-slot]:not([data-slot^=select-item],&)_svg))]:size-4",
  sm: "min-h-9 p-md text-sm [&_:where(svg:not([class*='size-'],&_[data-slot]:not([data-slot^=select-item],&)_svg))]:size-4",
  md: "min-h-10 p-md text-md [&_:where(svg:not([class*='size-'],&_[data-slot]:not([data-slot^=select-item],&)_svg))]:size-5",
  lg: "min-h-11 py-lg pe-lg ps-md text-md [&_:where(svg:not([class*='size-'],&_[data-slot]:not([data-slot^=select-item],&)_svg))]:size-5",
}

type SelectItemProps = SelectPrimitive.Item.Props & {
  /** Chữ phụ sau nhãn, text-tertiary (Figma showDescription, description). Không đọc vào giá trị. */
  description?: React.ReactNode
}

/**
 * Một lựa chọn. Rê chuột hoặc mũi tên tới: nền bg-primary_hover; dùng phím thêm viền trong 2 px focus-ring.
 * Đã chọn: nền hover và dấu check brand bên phải. Đặt icon, Dot trước chữ trong children (Figma type).
 */
function SelectItem({ className, children, description, ...props }: SelectItemProps) {
  const size = React.useContext(SelectSizeContext)
  const { leading, text } = splitLeading(children)
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "relative flex w-full cursor-pointer items-center gap-md rounded-sm text-primary outline-none select-none",
        // Base UI đặt data-selected="" nên phải viết data-[selected]: (biến thể data-selected: của shadcn chỉ khớp "true").
        // Nền viết qua biến: tương phản cao chỉ mục đang trỏ có viền, mục đang chọn đã có dấu check.
        "data-highlighted:bg-primary-hover data-[selected]:bg-(--color-bg-primary-hover)",
        "focus-visible:inset-ring-2 focus-visible:inset-ring-(--color-focus-ring)",
        // Khoá: chuột trỏ vào không sáng lên, trừ nền của mục đang chọn; mũi tên tới thì vẫn có nền, viền.
        "data-disabled:cursor-not-allowed data-disabled:opacity-50 not-data-[selected]:data-disabled:hover:bg-transparent",
        "[&_svg]:shrink-0 *:data-[slot=dot]:p-px",
        ITEM[size],
        className
      )}
      {...props}
    >
      {leading}
      {/* Nhãn dài xuống dòng (cắt bằng dấu ba chấm thì hai lựa chọn giống nhau ở đầu câu không phân biệt được); chữ phụ không vừa cùng hàng thì xuống dưới nhãn. */}
      <span className="flex min-w-0 flex-1 flex-wrap items-center gap-x-md">
        <SelectPrimitive.ItemText data-slot="select-item-text" className="flex max-w-full min-w-0 items-center gap-md">
          <InlineText>{text}</InlineText>
        </SelectPrimitive.ItemText>
        {description != null ? (
          <span data-slot="select-item-description" className="max-w-full min-w-0 text-tertiary">
            {asWritten(description)}
          </span>
        ) : null}
      </span>
      <SelectPrimitive.ItemIndicator data-slot="select-item-indicator" className="flex shrink-0 text-fg-brand-primary">
        <CheckIcon aria-hidden="true" className="size-4" />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  )
}

/** Nhóm lựa chọn có tên (SelectLabel). */
function SelectGroup({ className, ...props }: SelectPrimitive.Group.Props) {
  return <SelectPrimitive.Group data-slot="select-group" className={cn("flex flex-col", className)} {...props} />
}

/** Tên nhóm: Text xs Semibold text-tertiary, lùi như dòng menu. */
function SelectLabel({ className, children, ...props }: SelectPrimitive.GroupLabel.Props) {
  return (
    <SelectPrimitive.GroupLabel
      data-slot="select-label"
      className={cn("px-md pt-md pb-xs text-xs font-semibold text-tertiary", className)}
      {...props}
    >
      {asWritten(children)}
    </SelectPrimitive.GroupLabel>
  )
}

/** Vạch ngăn giữa các nhóm: 1 px border-secondary, cách trên dưới 4 px. */
function SelectSeparator({ className, ...props }: SelectPrimitive.Separator.Props) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn("-mx-sm my-xs h-px bg-(--color-border-secondary)", className)}
      {...props}
    />
  )
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
  selectTriggerVariants,
}
export type { SelectContentProps, SelectItemProps, SelectProps, SelectSize, SelectTriggerProps }
