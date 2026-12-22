"use client"

import * as React from "react"
import { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox"
import { CheckIcon, ChevronDownIcon, MagnifierIcon, XmarkIcon } from "@healing-icons/react"

import { cn } from "@/registry/healing/lib/utils"
import { Kbd } from "@/registry/healing/ui/kbd"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/registry/healing/ui/input-group"

// Combobox theo Figma Combobox 16826:15221 (multiple, size, invalid, state; showShortcut, showDescription) và
// .Select menu item 3281:380429 (docs/mapping/combobox.md, Claude tự duyệt theo CLAUDE.md A13 ngày 17/12/2026).
// Khung shadcn (Base UI Combobox): Root, Input (trong InputGroup), Content (Portal + Positioner + Popup), List, Item,
// Empty, Group, Label, Separator, Chips, Chip, ChipsInput, Value. Khác shadcn: size đặt ở Combobox (ô, chip, menu cùng cỡ);
// ô có icon kính lúp đầu và phím tắt cuối như Figma, mũi tên xuống tắt mặc định; menu tự neo vào cả khung chip.

type ComboboxSize = "xs" | "sm" | "md" | "lg"
const ComboboxSizeContext = React.createContext<ComboboxSize>("md")

type ComboboxProps<Value, Multiple extends boolean | undefined = false> = ComboboxPrimitive.Root.Props<Value, Multiple> & {
  /** xs · sm · md (mặc định) · lg: ô cao 32, 36, 40, 44 như Input, Select; chip Tag sm (xs, sm) hoặc md (md, lg). */
  size?: ComboboxSize
}

/** Ô gõ để lọc danh sách gợi ý rồi chọn một (hoặc nhiều với `multiple`). Truyền `items` để Base UI tự lọc. */
function Combobox<Value, Multiple extends boolean | undefined = false>({
  size = "md",
  ...props
}: ComboboxProps<Value, Multiple>) {
  return (
    <ComboboxSizeContext.Provider value={size}>
      <ComboboxPrimitive.Root {...props} />
    </ComboboxSizeContext.Provider>
  )
}

/**
 * Base UI xoá giá trị (mọi lựa chọn khi `multiple`) lúc bấm Esc mà danh sách đã đóng, và chặn phím đó nên Dialog bên ngoài
 * không đóng. Ở đây Esc chỉ đóng danh sách; đã đóng thì giữ giá trị và để Esc đi ra ngoài.
 */
function keepValueOnEscape(onKeyDown: ComboboxPrimitive.Input.Props["onKeyDown"]): ComboboxPrimitive.Input.Props["onKeyDown"] {
  return (event) => {
    if (event.key === "Escape" && event.currentTarget.getAttribute("aria-expanded") !== "true") event.preventBaseUIHandler()
    onKeyDown?.(event)
  }
}

/** Giá trị đang chọn. Trong ComboboxChips: children là hàm (value) => các ComboboxChip. */
function ComboboxValue(props: ComboboxPrimitive.Value.Props) {
  return <ComboboxPrimitive.Value data-slot="combobox-value" {...props} />
}

type ComboboxInputProps = Omit<ComboboxPrimitive.Input.Props, "size" | "className"> & {
  className?: string
  /** Icon đầu ô (Figma magnifier-outline). Mặc định kính lúp; null để bỏ. */
  icon?: React.ReactNode
  /** Phím tắt cuối ô (Figma showShortcut, shortcut): chữ ("/") hoặc phần tử Kbd (<Kbd mod>K</Kbd> hiện ⌘K hoặc Ctrl K). Chỉ hiển thị, nơi dùng tự bắt phím. */
  shortcut?: React.ReactNode
  /** Nút mũi tên mở danh sách (shadcn mặc định bật; Figma không có nên mặc định tắt). */
  showTrigger?: boolean
  /** Nút X xoá giá trị, hiện khi có giá trị. */
  showClear?: boolean
  /** Tên đọc nút X. */
  clearLabel?: string
  /** Tên đọc nút mũi tên. */
  triggerLabel?: string
}

/**
 * Ô gõ: InputGroup cùng viền, focus, lỗi như Input. Lỗi: aria-invalid hoặc Field cha lỗi (icon cảnh báo tự hiện).
 * Gõ để lọc, mũi tên xuống mở danh sách, Enter chọn, Esc đóng (không xoá giá trị).
 */
function ComboboxInput({
  className,
  icon,
  shortcut,
  showTrigger = false,
  showClear = false,
  clearLabel = "Clear",
  triggerLabel = "Open list",
  disabled,
  onKeyDown,
  ...props
}: ComboboxInputProps) {
  const size = React.useContext(ComboboxSizeContext)
  const leading = icon === undefined ? <MagnifierIcon aria-hidden /> : icon
  return (
    <ComboboxPrimitive.InputGroup
      data-slot="combobox-input-group"
      render={<InputGroup size={size} disabled={disabled} />}
      className={className}
    >
      {leading != null ? (
        <InputGroupAddon align="inline-start" className={size === "sm" ? "[&_svg]:size-4!" : undefined}>
          {leading}
        </InputGroupAddon>
      ) : null}
      <ComboboxPrimitive.Input
        data-slot="combobox-input"
        disabled={disabled}
        // data-slot riêng làm luật pl-md của InputGroup không bắt: tự đặt khoảng icon và chữ 8 như Figma.
        render={<InputGroupInput className={leading != null ? "pl-md" : undefined} />}
        onKeyDown={keepValueOnEscape(onKeyDown)}
        {...props}
      />
      {shortcut != null || showClear || showTrigger ? (
        <InputGroupAddon align="inline-end" className="gap-xs">
          {shortcut != null ? (
            <span aria-hidden className="flex group-has-[[data-slot=combobox-input]:focus]/input-group:hidden">
              {React.isValidElement(shortcut) ? shortcut : <Kbd>{shortcut}</Kbd>}
            </span>
          ) : null}
          {showClear ? (
            <ComboboxPrimitive.Clear data-slot="combobox-clear" aria-label={clearLabel} className={ICON_BUTTON}>
              <XmarkIcon aria-hidden />
            </ComboboxPrimitive.Clear>
          ) : null}
          {showTrigger ? (
            <ComboboxPrimitive.Trigger data-slot="combobox-trigger" aria-label={triggerLabel} className={ICON_BUTTON}>
              <ChevronDownIcon aria-hidden />
            </ComboboxPrimitive.Trigger>
          ) : null}
        </InputGroupAddon>
      ) : null}
    </ComboboxPrimitive.InputGroup>
  )
}

// Nút nhỏ trong ô (X, mũi tên): icon 16, vùng bấm 24.
const ICON_BUTTON = cn(
  "relative flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-sm text-fg-quaternary outline-none",
  "hover:bg-primary-hover hover:text-fg-quaternary-hover focus-visible:shadow-focus-ring",
  "disabled:cursor-not-allowed disabled:hover:bg-transparent [&_svg]:size-4!"
)

// Khung chip: lề như ô (xs 6/8, sm 6/12, md 8/12, lg 10/12), chip cách 6; nhiều chip thì xuống dòng (Figma một dòng).
const CHIPS: Record<ComboboxSize, string> = {
  xs: "min-h-(--control-height-xs) py-xs pr-md",
  sm: "min-h-(--control-height-sm) py-sm pr-xl",
  md: "min-h-(--control-height-md) py-md pr-xl",
  lg: "min-h-(--control-height-lg) py-lg pr-xl",
}

type ComboboxChipsProps = Omit<ComboboxPrimitive.Chips.Props, "className"> & {
  className?: string
  /** Icon đầu khung. Mặc định kính lúp; null để bỏ. */
  icon?: React.ReactNode
  /** Phím tắt cuối khung (Figma showShortcut), như ComboboxInput: chỉ hiển thị, ẩn khi đang gõ. */
  shortcut?: React.ReactNode
  disabled?: boolean
}

/** Khung chọn nhiều (Figma multiple=true): các ComboboxChip rồi ComboboxChipsInput, cùng viền và focus như ô. */
function ComboboxChips({ className, icon, shortcut, disabled, children, ...props }: ComboboxChipsProps) {
  const size = React.useContext(ComboboxSizeContext)
  const leading = icon === undefined ? <MagnifierIcon aria-hidden /> : icon
  return (
    <ComboboxPrimitive.InputGroup
      data-slot="combobox-input-group"
      render={<InputGroup size={size} disabled={disabled} />}
      className={cn("items-start", className)}
    >
      {leading != null ? (
        <InputGroupAddon align="inline-start" className={cn("self-stretch", CHIPS_ICON[size])}>
          {leading}
        </InputGroupAddon>
      ) : null}
      <ComboboxPrimitive.Chips
        data-slot="combobox-chips"
        className={cn("flex min-w-0 flex-1 flex-wrap items-center gap-sm", CHIPS[size], leading != null ? "pl-md" : size === "xs" ? "pl-md" : "pl-xl")}
        {...props}
      >
        {children}
      </ComboboxPrimitive.Chips>
      {shortcut != null ? (
        <InputGroupAddon align="inline-end" className={cn("self-stretch", CHIPS_ICON[size])}>
          <span aria-hidden className="flex group-has-[[data-slot=combobox-chips]_input:focus]/input-group:hidden">
            {React.isValidElement(shortcut) ? shortcut : <Kbd>{shortcut}</Kbd>}
          </span>
        </InputGroupAddon>
      ) : null}
    </ComboboxPrimitive.InputGroup>
  )
}

// Icon đầu khung chip đứng ở dòng đầu (chip xuống dòng thì icon không trôi giữa).
const CHIPS_ICON: Record<ComboboxSize, string> = {
  xs: "items-start pt-sm",
  sm: "items-start pt-sm",
  md: "items-start pt-md",
  lg: "items-start pt-lg",
}

// Chip giống Tag action=x-close: sm (ô xs, sm) cao 20; md (ô md, lg) cao 24.
const CHIP: Record<ComboboxSize, { box: string; remove: string }> = {
  xs: { box: "h-5 rounded-sm py-xxs pr-xxs pl-sm text-xs", remove: "size-4 rounded-xs [&_svg]:size-3" },
  sm: { box: "h-5 rounded-sm py-xxs pr-xxs pl-sm text-xs", remove: "size-4 rounded-xs [&_svg]:size-3" },
  md: { box: "h-6 rounded-md py-xxs pr-xs pl-md text-sm", remove: "size-4 rounded-xs [&_svg]:size-3" },
  lg: { box: "h-6 rounded-md py-xxs pr-xs pl-md text-sm", remove: "size-4 rounded-xs [&_svg]:size-3" },
}

type ComboboxChipProps = ComboboxPrimitive.Chip.Props & {
  /** Avatar hoặc icon đầu chip (Figma Tag icon=avatar). */
  avatar?: React.ReactNode
  /** Hiện nút X (mặc định bật). */
  showRemove?: boolean
  /** Tên đọc nút X. Mặc định "Remove " + nhãn (khi nhãn là chữ). */
  removeLabel?: string
}

/** Một giá trị đã chọn. Backspace ở ô trống xoá chip cuối; mũi tên trái phải đi qua các chip. */
function ComboboxChip({ className, children, avatar, showRemove = true, removeLabel, ...props }: ComboboxChipProps) {
  const size = React.useContext(ComboboxSizeContext)
  const s = CHIP[size]
  const text = typeof children === "string" ? children : undefined
  return (
    <ComboboxPrimitive.Chip
      data-slot="combobox-chip"
      className={cn(
        "inline-flex max-w-full shrink-0 items-center gap-xs border border-primary bg-primary font-medium whitespace-nowrap text-secondary outline-none",
        "focus-visible:shadow-focus-ring-shadow-xs has-[[data-slot=combobox-chip-remove]:hover]:bg-primary-hover",
        "data-disabled:border-(--color-border-disabled-subtle) data-disabled:bg-(--color-bg-disabled-subtle) data-disabled:text-disabled",
        s.box,
        !showRemove && (size === "md" || size === "lg" ? "pr-md" : "pr-sm"),
        avatar != null && (size === "md" || size === "lg" ? "pl-xs" : "pl-xxs"),
        className
      )}
      {...props}
    >
      {avatar != null ? (
        <span aria-hidden className="flex shrink-0">
          {avatar}
        </span>
      ) : null}
      <span data-slot="combobox-chip-label" title={text} className="max-w-40 min-w-0 truncate">
        {children}
      </span>
      {showRemove ? (
        <ComboboxPrimitive.ChipRemove
          data-slot="combobox-chip-remove"
          aria-label={removeLabel ?? (text ? `Remove ${text}` : "Remove")}
          className={cn(
            "relative flex shrink-0 cursor-pointer items-center justify-center p-xxs text-fg-quaternary outline-none",
            "hover:bg-primary-hover hover:text-fg-quaternary-hover before:absolute before:-inset-1",
            s.remove
          )}
        >
          <XmarkIcon aria-hidden />
        </ComboboxPrimitive.ChipRemove>
      ) : null}
    </ComboboxPrimitive.Chip>
  )
}

/** Ô gõ trong ComboboxChips, chiếm phần còn lại của dòng (tối thiểu 64). */
function ComboboxChipsInput({ className, onKeyDown, ...props }: Omit<ComboboxPrimitive.Input.Props, "size">) {
  const size = React.useContext(ComboboxSizeContext)
  return (
    <ComboboxPrimitive.Input
      data-slot="input-group-control"
      className={cn(
        "h-6 min-w-16 flex-1 bg-transparent text-primary outline-none placeholder:text-placeholder disabled:cursor-not-allowed",
        size === "xs" || size === "sm" ? "h-5 text-sm" : "text-md",
        className
      )}
      onKeyDown={keepValueOnEscape(onKeyDown)}
      {...props}
    />
  )
}

// Menu: lùi đều 4 (xs, sm) hoặc 6 (md, lg), bo 10 hoặc 12; cao tối đa 224, 256, 320 rồi cuộn (như Select).
const CONTENT: Record<ComboboxSize, string> = {
  xs: "rounded-lg max-h-[min(14rem,var(--available-height))]",
  sm: "rounded-lg max-h-[min(14rem,var(--available-height))]",
  md: "rounded-xl max-h-[min(16rem,var(--available-height))]",
  lg: "rounded-xl max-h-[min(20rem,var(--available-height))]",
}

type ComboboxContentProps = ComboboxPrimitive.Popup.Props &
  Pick<ComboboxPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset" | "anchor">

/** Danh sách nổi dưới ô, cách 6 px, rộng bằng cả khung ô; nền bg-primary, viền trong border-secondary_alt, shadow-lg. */
function ComboboxContent({
  className,
  side = "bottom",
  sideOffset = 6,
  align = "start",
  alignOffset = 0,
  anchor,
  ...props
}: ComboboxContentProps) {
  const size = React.useContext(ComboboxSizeContext)
  return (
    <ComboboxPrimitive.Portal>
      <ComboboxPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
        className="isolate z-50"
      >
        <ComboboxPrimitive.Popup
          data-slot="combobox-content"
          data-size={size}
          className={cn(
            "relative flex w-(--anchor-width) max-w-(--available-width) min-w-32 origin-(--transform-origin) flex-col overflow-hidden",
            "bg-primary text-primary shadow-lg inset-ring inset-ring-(--color-border-secondary-alt) outline-none",
            "transition-[opacity,scale] duration-100 motion-reduce:transition-none",
            "data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0",
            CONTENT[size],
            className
          )}
          {...props}
        />
      </ComboboxPrimitive.Positioner>
    </ComboboxPrimitive.Portal>
  )
}

/** Vùng cuộn chứa các dòng. children là hàm (item) => ComboboxItem khi Combobox có `items`. */
function ComboboxList({ className, ...props }: ComboboxPrimitive.List.Props) {
  const size = React.useContext(ComboboxSizeContext)
  return (
    <ComboboxPrimitive.List
      data-slot="combobox-list"
      className={cn(
        "min-h-0 flex-1 overflow-y-auto overscroll-contain outline-none [scrollbar-width:thin] data-empty:p-0",
        size === "xs" || size === "sm" ? "p-xs" : "p-sm",
        className
      )}
      {...props}
    />
  )
}

// Dòng menu (.Select menu item): ô xs, sm dùng dòng sm (36, Text sm); md dòng md (40, Text md); lg dòng lg (44).
const ITEM: Record<ComboboxSize, string> = {
  xs: "min-h-9 p-md text-sm",
  sm: "min-h-9 p-md text-sm",
  md: "min-h-10 p-md text-md",
  lg: "min-h-11 py-lg pr-lg pl-md text-md",
}

type ComboboxItemProps = ComboboxPrimitive.Item.Props & {
  /** Chữ phụ sau nhãn, text-tertiary (Figma showDescription). */
  description?: React.ReactNode
}

/** Một gợi ý. Đang trỏ (phím hoặc chuột): nền bg-primary_hover. Đã chọn: dấu check brand bên phải. */
function ComboboxItem({ className, children, description, ...props }: ComboboxItemProps) {
  const size = React.useContext(ComboboxSizeContext)
  return (
    <ComboboxPrimitive.Item
      data-slot="combobox-item"
      className={cn(
        "relative flex w-full cursor-pointer items-center gap-md rounded-sm text-primary outline-none select-none",
        "data-highlighted:bg-primary-hover data-selected:bg-primary-hover",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        "[&_svg:not([class*='size-'])]:size-5 [&_svg]:shrink-0",
        ITEM[size],
        className
      )}
      {...props}
    >
      <span className="flex min-w-0 flex-1 items-center gap-md">
        <span data-slot="combobox-item-text" className="flex min-w-0 items-center gap-md truncate">
          {children}
        </span>
        {description != null ? (
          <span data-slot="combobox-item-description" className="truncate text-tertiary">
            {description}
          </span>
        ) : null}
      </span>
      <ComboboxPrimitive.ItemIndicator data-slot="combobox-item-indicator" className="flex shrink-0 text-fg-brand-primary">
        <CheckIcon aria-hidden="true" className="size-4" />
      </ComboboxPrimitive.ItemIndicator>
    </ComboboxPrimitive.Item>
  )
}

/** Dòng báo không có kết quả; chỉ hiện khi lọc ra rỗng. Đặt trong ComboboxContent, trước ComboboxList. */
function ComboboxEmpty({ className, ...props }: ComboboxPrimitive.Empty.Props) {
  const size = React.useContext(ComboboxSizeContext)
  return (
    <ComboboxPrimitive.Empty
      data-slot="combobox-empty"
      className={cn(
        "text-tertiary empty:hidden",
        size === "xs" || size === "sm" ? "px-lg py-md text-sm" : "px-xl py-lg text-md",
        className
      )}
      {...props}
    />
  )
}

/** Nhóm gợi ý có tên (ComboboxLabel). Với `items` dạng nhóm: bên trong dùng ComboboxCollection. */
function ComboboxGroup({ className, ...props }: ComboboxPrimitive.Group.Props) {
  return <ComboboxPrimitive.Group data-slot="combobox-group" className={cn("flex flex-col", className)} {...props} />
}

/** Tên nhóm: Text xs Semibold text-tertiary. */
function ComboboxLabel({ className, ...props }: ComboboxPrimitive.GroupLabel.Props) {
  return (
    <ComboboxPrimitive.GroupLabel
      data-slot="combobox-label"
      className={cn("px-md pt-md pb-xs text-xs font-semibold text-tertiary", className)}
      {...props}
    />
  )
}

/** Các dòng của một nhóm khi Combobox có `items` dạng nhóm. */
function ComboboxCollection(props: ComboboxPrimitive.Collection.Props) {
  return <ComboboxPrimitive.Collection {...props} />
}

/** Vạch ngăn giữa các nhóm: 1 px border-secondary. */
function ComboboxSeparator({ className, ...props }: ComboboxPrimitive.Separator.Props) {
  return (
    <ComboboxPrimitive.Separator
      data-slot="combobox-separator"
      className={cn("-mx-sm my-xs h-px bg-(--color-border-secondary)", className)}
      {...props}
    />
  )
}

export {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
  ComboboxValue,
}
export type { ComboboxChipProps, ComboboxChipsProps, ComboboxContentProps, ComboboxInputProps, ComboboxItemProps, ComboboxProps, ComboboxSize }
