"use client"

import * as React from "react"
import { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox"
import { mergeProps } from "@base-ui/react/merge-props"
import CheckIcon from "@healing-icons/react/outline/check"
import ChevronDownIcon from "@healing-icons/react/outline/chevron-down"
import CircleWarningIcon from "@healing-icons/react/outline/circle-warning"
import MagnifierIcon from "@healing-icons/react/outline/magnifier"
import XmarkIcon from "@healing-icons/react/outline/xmark"

import { localeSigned } from "@/registry/healing/lib/digits"
import { toElement } from "@/registry/healing/lib/element"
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
  splitLeading,
  titleWhenCut,
} from "@/registry/healing/lib/inline-text"
import { useLabels, useLocale } from "@/registry/healing/lib/labels"
import { usePortalDir } from "@/registry/healing/lib/rtl"
import { cn } from "@/registry/healing/lib/utils"
import { checkboxVariants } from "@/registry/healing/ui/checkbox"
import { Kbd } from "@/registry/healing/ui/kbd"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/registry/healing/ui/input-group"
import { selectTriggerVariants } from "@/registry/healing/ui/select"

// Combobox theo Figma Combobox 16826:15221 (multiple, size, invalid, state; showShortcut, showDescription) và
// .Select menu item 3281:380429 (docs/mapping/combobox.md).
// Khung shadcn (Base UI Combobox): Root, Input (trong InputGroup), Content (Portal + Positioner + Popup), List, Item,
// Empty, Group, Label, Separator, Chips, Chip, ChipsInput, Value. Khác shadcn: size đặt ở Combobox (ô, chip, menu cùng cỡ);
// ô có icon kính lúp đầu và phím tắt cuối như Figma, mũi tên xuống tắt mặc định; menu tự neo vào cả khung chip.
// Figma Multi-select 12206:577041 là cùng component: ComboboxTrigger (ô bấm như Select), ComboboxInput đặt trong
// ComboboxContent (ô tìm đầu bảng), ComboboxItem indicator="checkbox", ComboboxFooter (Cancel, Apply).

const LABELS = {
  clear: "Clear",
  open: "Open list",
  remove: (name?: string) => (name ? `Remove ${name}` : "Remove"),
}

type ComboboxSize = "xs" | "sm" | "md" | "lg"
const ComboboxSizeContext = React.createContext<ComboboxSize>("md")

type ComboboxRootContextValue = {
  /** Có ComboboxTrigger: ô gõ nằm trong bảng; bảng cách ô 4 và cao hơn để chứa ô tìm, chân bảng. */
  hasTrigger: boolean
  setHasTrigger: (value: boolean) => void
  /** Dòng đang trỏ do bàn phím: hiện thêm viền focus. */
  keyboard: boolean
  labelOf: (value: unknown) => string
}
const ComboboxRootContext = React.createContext<ComboboxRootContextValue>({
  hasTrigger: false,
  setHasTrigger: () => undefined,
  keyboard: false,
  labelOf: String,
})
/** true khi đang ở trong ComboboxContent. */
const ComboboxPopupContext = React.createContext(false)

/** Một phần tử của items: chuỗi, { value, label } hoặc nhóm { items }. */
type Listed = { value?: unknown; label?: unknown; items?: Listed[] } | null | undefined

// Nhãn của một giá trị, cùng cách Base UI tìm: itemToStringLabel, value.label, rồi items có cùng value.
function resolveLabel(value: unknown, items: unknown, itemToStringLabel?: (value: never) => string): string {
  if (itemToStringLabel && value != null) return itemToStringLabel(value as never)
  if (value !== null && typeof value === "object" && "label" in value) return String(value.label)
  const listed = (Array.isArray(items) ? items : []) as Listed[]
  const flat = listed.flatMap((item) => (Array.isArray(item?.items) ? item.items : [item]))
  return String(flat.find((item) => item?.value === value)?.label ?? value)
}

type ComboboxProps<Value, Multiple extends boolean | undefined = false> = ComboboxPrimitive.Root.Props<Value, Multiple> & {
  /** xs · sm · md (mặc định) · lg: ô cao 32, 36, 40, 44 như Input, Select; chip Tag sm (xs, sm) hoặc md (md, lg). */
  size?: ComboboxSize
}

/** Ô gõ để lọc danh sách gợi ý rồi chọn một (hoặc nhiều với `multiple`). Truyền `items` để Base UI tự lọc. */
function Combobox<Value, Multiple extends boolean | undefined = false>({
  size = "md",
  value,
  defaultValue,
  onValueChange,
  inputRef,
  onItemHighlighted,
  onOpenChange,
  ...props
}: ComboboxProps<Value, Multiple>) {
  const [hasTrigger, setHasTrigger] = React.useState(false)
  const [keyboard, setKeyboard] = React.useState(false)
  const field = useFormValue(inputRef, value, defaultValue, (props.multiple ? [] : null) as typeof value | null)
  const inField = React.useContext(FieldScopeContext) !== null
  const { items, itemToStringLabel } = props
  const context = React.useMemo<ComboboxRootContextValue>(
    () => ({
      hasTrigger,
      setHasTrigger,
      keyboard,
      labelOf: (value) => resolveLabel(value, items, itemToStringLabel),
    }),
    [hasTrigger, keyboard, items, itemToStringLabel]
  )
  return (
    <ComboboxSizeContext.Provider value={size}>
      <ComboboxRootContext.Provider value={context}>
        <FieldSide auto="entry">
          <PopupField>
            <ComboboxPrimitive.Root
              {...props}
              value={field.value}
              onValueChange={field.change(onValueChange)}
              // Không có name, không ở trong Field thì ô ẩn là type="hidden", trình quản lý mật khẩu bỏ qua. Đưa ref vào là nó thành ô thật.
              inputRef={inField || inputRef || props.name || props.required || props.autoComplete ? field.ref : undefined}
              onItemHighlighted={(value, details) => {
                setKeyboard(details.reason === "keyboard")
                onItemHighlighted?.(value, details)
              }}
              onOpenChange={(open, details) => {
                if (releasedOnTrigger(details)) details.cancel()
                else onOpenChange?.(open, details)
              }}
            />
          </PopupField>
        </FieldSide>
      </ComboboxRootContext.Provider>
    </ComboboxSizeContext.Provider>
  )
}

/**
 * Base UI xoá giá trị (mọi lựa chọn khi `multiple`) lúc bấm Esc mà danh sách đã đóng, và chặn phím đó nên Dialog bên ngoài
 * không đóng. Ở đây Esc chỉ đóng danh sách; đã đóng thì giữ giá trị và để Esc đi ra ngoài.
 */
function keepValueOnEscape(onKeyDown: ComboboxPrimitive.Input.Props["onKeyDown"]): ComboboxPrimitive.Input.Props["onKeyDown"] {
  return (event) => {
    if (event.key === "Escape" && !event.currentTarget.hasAttribute("data-popup-open")) event.preventBaseUIHandler()
    onKeyDown?.(event)
  }
}

/**
 * Ô gõ không mang tên của Field: giá trị do ô ẩn của Combobox gửi đi. Hai ô cùng tên thì form nhận hai lần, và đọc theo tên lại ra chữ
 * đang hiện chứ không phải giá trị.
 */
const unnamed = (props: React.ComponentProps<"input">) => <input {...props} name={undefined} />

type ComboboxValueProps = ComboboxPrimitive.Value.Props & {
  /**
   * Chọn nhiều trong ComboboxTrigger: số nhãn hiện ra, phần còn lại gộp thành "+2" (Figma supportingText).
   * Trình đọc vẫn đọc đủ mọi nhãn. Không đặt: hiện tất cả, cách nhau dấu phẩy.
   */
  max?: number
}

/**
 * Giá trị đang chọn. Trong ComboboxChips: children là hàm (value) => các ComboboxChip.
 * Trong ComboboxTrigger: placeholder khi chưa chọn, max để gộp bớt.
 */
function ComboboxValue({ max, ...props }: ComboboxValueProps) {
  const { labelOf } = React.useContext(ComboboxRootContext)
  const locale = useLocale()
  if (max === undefined || props.children != null) return <ComboboxPrimitive.Value {...props} />
  return (
    <ComboboxPrimitive.Value>
      {(value: unknown) => {
        const labels = (Array.isArray(value) ? value : value == null ? [] : [value]).map(labelOf)
        if (labels.length === 0) return props.placeholder
        const rest = labels.slice(max)
        return (
          <span className="flex min-w-0 items-center gap-sm">
            <span className="truncate" onPointerEnter={titleWhenCut}>{labels.slice(0, max).join(", ")}</span>
            {rest.length > 0 ? (
              <>
                <span aria-hidden="true" className="shrink-0 font-normal text-tertiary">
                  <bdi suppressHydrationWarning>{localeSigned(rest.length, locale)}</bdi>
                </span>
                <span className="sr-only">, {rest.join(", ")}</span>
              </>
            ) : null}
          </span>
        )
      }}
    </ComboboxPrimitive.Value>
  )
}

type ComboboxTriggerProps = Omit<ComboboxPrimitive.Trigger.Props, "className"> & {
  className?: string
}

/**
 * Ô bấm mở bảng có ô tìm bên trong (Figma Multi-select; shadcn ComboboxTrigger): cùng cỡ, viền, lỗi như Select.
 * children thường là <ComboboxValue placeholder max />. Truyền render (Button, Chip) thì giữ nguyên hình phần tử đó.
 * Bấm, Enter, Space, mũi tên lên xuống đều mở; focus vào ô tìm, đóng thì trả về ô bấm. Cần tên: FieldLabel hoặc aria-label.
 * onBlur chạy khi focus rời cả ô bấm lẫn bảng, không chạy lúc bảng vừa mở.
 */
function ComboboxTrigger({ className, children, render, onFocus, onBlur, ...props }: ComboboxTriggerProps) {
  const size = React.useContext(ComboboxSizeContext)
  const frame = usePopupTrigger({ onFocus, onBlur })
  const { setHasTrigger } = React.useContext(ComboboxRootContext)
  React.useLayoutEffect(() => {
    setHasTrigger(true)
    return () => setHasTrigger(false)
  }, [setHasTrigger])
  if (render) {
    return (
      <ComboboxPrimitive.Trigger data-slot="combobox-trigger" render={render} className={className} {...props} {...frame}>
        {children}
      </ComboboxPrimitive.Trigger>
    )
  }
  return (
    <ComboboxPrimitive.Trigger
      data-slot="combobox-trigger"
      data-size={size}
      className={cn(selectTriggerVariants({ size }), "group/combobox-trigger", className)}
      {...props}
      {...frame}
    >
      <span
        data-slot="combobox-trigger-value"
        className={cn(
          "min-w-0 flex-1 truncate font-medium has-[>:not(bdi)]:flex has-[>:not(bdi)]:items-center has-[>:not(bdi)]:gap-md [&_svg]:shrink-0 *:data-[slot=dot]:p-px",
          // Icon đứng trước giá trị: 16 (xs, sm), 20 (md, lg) như Select.
          size === "xs" || size === "sm"
            ? "[&_:where(svg:not([class*='size-'],&_[data-slot]_svg))]:size-4"
            : "[&_:where(svg:not([class*='size-'],&_[data-slot]_svg))]:size-5",
          "group-data-placeholder/combobox-trigger:font-normal group-data-placeholder/combobox-trigger:text-placeholder"
        )}
        onPointerEnter={titleWhenCut}
      >
        {asWritten(children)}
      </span>
      <CircleWarningIcon
        aria-hidden="true"
        data-slot="combobox-error-icon"
        className="hidden size-4 shrink-0 text-fg-error-secondary group-data-invalid/combobox-trigger:block group-aria-invalid/combobox-trigger:block"
      />
      <ChevronDownIcon aria-hidden="true" className={cn("shrink-0 text-fg-quaternary", size === "lg" ? "size-5" : "size-4")} />
    </ComboboxPrimitive.Trigger>
  )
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

// Ô tìm đầu bảng (Figma Menu header): cao 44, 44, 44, 48 gồm vạch dưới; icon 16 (xs, sm) hoặc 20, icon trong Kbd giữ cỡ của nó; không khung riêng.
const SEARCH: Record<ComboboxSize, string> = {
  xs: "h-11 pe-md ps-xl text-sm [&_:where(svg:not(&_[data-slot]:not([data-slot=spinner],&)_svg))]:size-4",
  sm: "h-11 pe-md ps-xl text-sm [&_:where(svg:not(&_[data-slot]:not([data-slot=spinner],&)_svg))]:size-4",
  md: "h-11 px-xl text-md [&_:where(svg:not(&_[data-slot]:not([data-slot=spinner],&)_svg))]:size-5",
  lg: "h-12 px-xl text-md [&_:where(svg:not(&_[data-slot]:not([data-slot=spinner],&)_svg))]:size-5",
}

// Bảng có ô tìm là hộp thoại (role dialog): lấy tên theo ô bấm đang mở nó, trừ khi nơi dùng đã đặt tên.
function namePopup(node: HTMLElement | null) {
  const popup = node?.closest("[data-slot=combobox-content]")
  if (!popup?.id || popup.hasAttribute("aria-label") || popup.hasAttribute("aria-labelledby")) return
  const trigger = popup.ownerDocument.querySelector(`[aria-controls=${JSON.stringify(popup.id)}]`)
  for (const name of ["aria-labelledby", "aria-label"]) {
    const value = trigger?.getAttribute(name)
    if (value) return popup.setAttribute(name, value)
  }
}

/**
 * Ô gõ: InputGroup cùng viền, focus, lỗi như Input. Lỗi: aria-invalid hoặc Field cha lỗi (icon cảnh báo tự hiện).
 * Gõ để lọc, mũi tên xuống mở danh sách, Enter chọn, Esc đóng danh sách và không xoá giá trị.
 * Đặt trong ComboboxContent (đi cùng ComboboxTrigger): thành ô tìm đầu bảng, không khung riêng; tên mặc định là placeholder.
 */
function ComboboxInput({
  className,
  icon,
  shortcut,
  showTrigger = false,
  showClear = false,
  clearLabel,
  triggerLabel,
  disabled,
  onKeyDown,
  ...props
}: ComboboxInputProps) {
  const labels = useLabels("combobox", LABELS)
  const size = React.useContext(ComboboxSizeContext)
  const inPopup = React.useContext(ComboboxPopupContext)
  const leading = icon === undefined ? <MagnifierIcon aria-hidden /> : icon
  if (inPopup) {
    return (
      <div
        ref={namePopup}
        data-slot="combobox-search"
        className={cn(
          "flex shrink-0 items-center gap-md border-b border-secondary text-fg-quaternary [&_svg]:shrink-0",
          SEARCH[size],
          className
        )}
      >
        {leading}
        <ComboboxPrimitive.Input
          data-slot="combobox-input"
          disabled={disabled}
          aria-label={props["aria-labelledby"] ? undefined : props.placeholder}
          // Trong Field, Base UI gắn nhãn của Field lên cả ô tìm, đè tên riêng nơi dùng đặt cho nó. Bảng nổi đã mang nhãn của Field.
          {...(props["aria-label"] && { "aria-labelledby": undefined })}
          className="h-full w-full min-w-0 flex-1 bg-transparent text-primary outline-none placeholder:text-placeholder disabled:cursor-not-allowed"
          onKeyDown={onKeyDown}
          {...props}
        />
        {shortcut != null ? (
          <span aria-hidden className="flex shrink-0">
            {toElement(shortcut) ?? <Kbd>{shortcut}</Kbd>}
          </span>
        ) : null}
      </div>
    )
  }
  return (
    <ComboboxPrimitive.InputGroup
      data-slot="combobox-input-group"
      render={<InputGroup size={size} disabled={disabled} />}
      className={className}
    >
      {leading != null ? (
        <InputGroupAddon align="inline-start">
          {leading}
        </InputGroupAddon>
      ) : null}
      {/* Giữ data-slot input-group-control của InputGroupInput: khung dựa vào đó để vẽ viền focus, viền lỗi, khoảng cách icon. */}
      <ComboboxPrimitive.Input
        disabled={disabled}
        render={<InputGroupInput render={unnamed} />}
        onKeyDown={keepValueOnEscape(onKeyDown)}
        {...props}
      />
      {shortcut != null || showClear || showTrigger ? (
        <InputGroupAddon align="inline-end" className="gap-xs">
          {shortcut != null ? (
            <span aria-hidden className="flex group-has-[[data-slot=input-group-control]:focus]/input-group:hidden">
              {toElement(shortcut) ?? <Kbd>{shortcut}</Kbd>}
            </span>
          ) : null}
          {showClear ? (
            <ComboboxPrimitive.Clear data-slot="combobox-clear" aria-label={clearLabel ?? labels.clear} className={ICON_BUTTON}>
              <XmarkIcon aria-hidden />
            </ComboboxPrimitive.Clear>
          ) : null}
          {showTrigger ? (
            <ComboboxPrimitive.Trigger data-slot="combobox-trigger" aria-label={triggerLabel ?? labels.open} className={ICON_BUTTON}>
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
  xs: "min-h-(--control-height-xs) py-xs pe-md",
  sm: "min-h-(--control-height-sm) py-sm pe-xl",
  md: "min-h-(--control-height-md) py-md pe-xl",
  lg: "min-h-(--control-height-lg) py-lg pe-xl",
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
      className={cn("items-start [&>[data-slot=input-group-error-icon]]:h-(--first-row)", FIRST_ROW[size], className)}
    >
      {leading != null ? (
        <InputGroupAddon align="inline-start" className="items-start self-stretch">
          <span className="flex h-(--first-row) items-center">{leading}</span>
        </InputGroupAddon>
      ) : null}
      <ComboboxPrimitive.Chips
        data-slot="combobox-chips"
        className={cn("flex min-w-0 flex-1 flex-wrap items-center gap-sm", CHIPS[size], leading != null ? "ps-md" : size === "xs" ? "ps-md" : "ps-xl")}
        {...props}
      >
        {children}
      </ComboboxPrimitive.Chips>
      {shortcut != null ? (
        <InputGroupAddon align="inline-end" className="items-start self-stretch">
          <span aria-hidden className="flex h-(--first-row) items-center group-has-[[data-slot=combobox-chips]_input:focus]/input-group:hidden">
            {toElement(shortcut) ?? <Kbd>{shortcut}</Kbd>}
          </span>
        </InputGroupAddon>
      ) : null}
    </ComboboxPrimitive.InputGroup>
  )
}

// Icon, phím tắt, icon lỗi nằm giữa dòng chip đầu tiên (chip xuống dòng thì không trôi theo).
const FIRST_ROW: Record<ComboboxSize, string> = {
  xs: "[--first-row:var(--control-height-xs)]",
  sm: "[--first-row:var(--control-height-sm)]",
  md: "[--first-row:var(--control-height-md)]",
  lg: "[--first-row:var(--control-height-lg)]",
}

// Chip giống Tag action=x-close: sm (ô xs, sm) cao 20; md (ô md, lg) cao 24.
// Đệm ngang như Tag, đã gồm viền 1 px.
const CHIP: Record<ComboboxSize, { box: string; remove: string }> = {
  xs: { box: "h-5 rounded-sm py-xxs ps-[calc(var(--spacing-sm)-1px)] pe-[calc(var(--spacing-xxs)-1px)] text-xs", remove: "size-4 rounded-xs [&_svg]:size-3" },
  sm: { box: "h-5 rounded-sm py-xxs ps-[calc(var(--spacing-sm)-1px)] pe-[calc(var(--spacing-xxs)-1px)] text-xs", remove: "size-4 rounded-xs [&_svg]:size-3" },
  md: { box: "h-6 rounded-md py-xxs ps-[calc(var(--spacing-md)-1px)] pe-[calc(var(--spacing-xs)-1px)] text-sm", remove: "size-4 rounded-xs [&_svg]:size-3" },
  lg: { box: "h-6 rounded-md py-xxs ps-[calc(var(--spacing-md)-1px)] pe-[calc(var(--spacing-xs)-1px)] text-sm", remove: "size-4 rounded-xs [&_svg]:size-3" },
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
  const labels = useLabels("combobox", LABELS)
  const size = React.useContext(ComboboxSizeContext)
  const s = CHIP[size]
  const text = typeof children === "string" ? children : undefined
  return (
    <ComboboxPrimitive.Chip
      data-slot="combobox-chip"
      className={cn(
        "inline-flex max-w-full shrink-0 items-center gap-xs border border-primary bg-primary font-medium whitespace-nowrap text-secondary outline-none",
        // Khoá thì cả khung đã mờ, thẻ giữ màu thường.
        "focus-visible:shadow-focus-ring-shadow-xs not-data-disabled:has-[[data-slot=combobox-chip-remove]:hover]:bg-primary-hover",
        s.box,
        !showRemove && (size === "md" || size === "lg" ? "pe-[calc(var(--spacing-md)-1px)]" : "pe-[calc(var(--spacing-sm)-1px)]"),
        avatar != null && (size === "md" || size === "lg" ? "ps-[calc(var(--spacing-xs)-1px)]" : "ps-[calc(var(--spacing-xxs)-1px)]"),
        className
      )}
      {...props}
    >
      {avatar != null ? (
        <span aria-hidden className="flex shrink-0">
          {avatar}
        </span>
      ) : null}
      <span data-slot="combobox-chip-label" dir="auto" className="max-w-40 min-w-0 truncate" onPointerEnter={titleWhenCut}>
        {children}
      </span>
      {showRemove ? (
        <ComboboxPrimitive.ChipRemove
          data-slot="combobox-chip-remove"
          aria-label={removeLabel ?? labels.remove(text)}
          className={cn(
            "relative flex shrink-0 cursor-pointer items-center justify-center p-xxs text-fg-quaternary outline-none",
            "hover:bg-primary-hover hover:text-fg-quaternary-hover before:absolute before:-inset-1",
            // Khung khoá đã giữ màu icon (hover-off); nền thì phải nói riêng ở đây.
            "data-disabled:cursor-not-allowed data-disabled:hover:bg-transparent",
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
        "h-6 w-full min-w-16 flex-1 bg-transparent text-primary outline-none placeholder:text-placeholder disabled:cursor-not-allowed",
        // Máy cảm ứng: chữ gõ là 16/24 (typography.css), hàng thẻ chỉ cao 20 nên ô gõ lấn ra 2 px mỗi bên.
        size === "xs" || size === "sm" ? "h-5 text-sm pointer-coarse:-my-xxs pointer-coarse:h-6" : "text-md",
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
// Bảng có ô tìm và chân bảng (Figma Multi-select): cao tối đa 372, 408, 472.
const CONTENT_SEARCH: Record<ComboboxSize, string> = {
  xs: "max-h-[min(23.25rem,var(--available-height))]",
  sm: "max-h-[min(23.25rem,var(--available-height))]",
  md: "max-h-[min(25.5rem,var(--available-height))]",
  lg: "max-h-[min(29.5rem,var(--available-height))]",
}

type ComboboxContentProps = ComboboxPrimitive.Popup.Props &
  Pick<ComboboxPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset" | "anchor">

/**
 * Danh sách nổi dưới ô, rộng bằng cả khung ô; nền bg-primary, viền trong border-secondary_alt, shadow-lg.
 * Cách ô gõ 6 px, cách ComboboxTrigger 4 px như Select.
 */
function ComboboxContent({
  className,
  children,
  side = "bottom",
  sideOffset,
  align = "start",
  alignOffset = 0,
  anchor,
  ...props
}: ComboboxContentProps) {
  const dir = usePortalDir()
  const size = React.useContext(ComboboxSizeContext)
  const { hasTrigger } = React.useContext(ComboboxRootContext)
  const frame = usePopupFrame()
  return (
    <ComboboxPrimitive.Portal dir={dir}>
      <ComboboxPrimitive.Positioner
        side={side}
        sideOffset={sideOffset ?? (hasTrigger ? 4 : 6)}
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
        className="isolate z-50 print:hidden"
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
            hasTrigger && CONTENT_SEARCH[size],
            className
          )}
          {...mergeProps<typeof ComboboxPrimitive.Popup>(frame, props)}
        >
          <ComboboxPopupContext.Provider value={true}>{children}</ComboboxPopupContext.Provider>
        </ComboboxPrimitive.Popup>
      </ComboboxPrimitive.Positioner>
    </ComboboxPrimitive.Portal>
  )
}

/** Vùng cuộn chứa các dòng. children là hàm (item) => ComboboxItem khi Combobox có `items`. */
function ComboboxList({ className, ...props }: ComboboxPrimitive.List.Props) {
  const size = React.useContext(ComboboxSizeContext)
  const { keyboard } = React.useContext(ComboboxRootContext)
  return (
    <ComboboxPrimitive.List
      data-slot="combobox-list"
      data-keyboard={keyboard || undefined}
      className={cn(
        "min-h-0 flex-1 overflow-y-auto overscroll-contain outline-none [scrollbar-width:thin] data-empty:p-0",
        size === "xs" || size === "sm" ? "p-xs" : "p-sm",
        className
      )}
      {...props}
    />
  )
}

// Dòng menu (.Select menu item): ô xs, sm dùng dòng sm (36, Text sm, icon 16); md dòng md (40, Text md, icon 20); lg dòng lg (44, icon 20).
const ITEM: Record<ComboboxSize, string> = {
  xs: "min-h-9 p-md text-sm [&_:where(svg:not([class*='size-'],&_[data-slot]:not([data-slot^=combobox-item],&)_svg))]:size-4",
  sm: "min-h-9 p-md text-sm [&_:where(svg:not([class*='size-'],&_[data-slot]:not([data-slot^=combobox-item],&)_svg))]:size-4",
  md: "min-h-10 p-md text-md [&_:where(svg:not([class*='size-'],&_[data-slot]:not([data-slot^=combobox-item],&)_svg))]:size-5",
  lg: "min-h-11 py-lg pe-lg ps-md text-md [&_:where(svg:not([class*='size-'],&_[data-slot]:not([data-slot^=combobox-item],&)_svg))]:size-5",
}

type ComboboxItemProps = ComboboxPrimitive.Item.Props & {
  /** Chữ phụ sau nhãn, text-tertiary (Figma showDescription). */
  description?: React.ReactNode
  /** check (mặc định): dấu check brand bên phải · checkbox: ô tick 16 (lg 20) bên trái cho chọn nhiều (Figma .Multi-select menu item). */
  indicator?: "check" | "checkbox"
}

/** Một gợi ý. Đang trỏ: nền bg-primary_hover, trỏ bằng phím thêm viền trong 2 px focus-ring. Đã chọn: dấu check hoặc ô tick. */
function ComboboxItem({ className, children, description, indicator = "check", ...props }: ComboboxItemProps) {
  const size = React.useContext(ComboboxSizeContext)
  const checkbox = indicator === "checkbox"
  const { leading, text } = splitLeading(children)
  return (
    <ComboboxPrimitive.Item
      data-slot="combobox-item"
      className={cn(
        "relative flex w-full cursor-pointer items-center gap-md rounded-sm text-primary outline-none select-none",
        "data-highlighted:bg-primary-hover",
        "in-data-keyboard:data-highlighted:inset-ring-2 in-data-keyboard:data-highlighted:inset-ring-(--color-focus-ring)",
        // Base UI đặt data-selected="" nên phải viết data-[selected]: (biến thể data-selected: của shadcn chỉ khớp "true").
        !checkbox && "data-[selected]:bg-(--color-bg-primary-hover)",
        // Khoá: chuột trỏ vào không sáng lên (trừ nền của mục đang chọn); mũi tên tới thì vẫn có nền, viền.
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        checkbox ? "data-disabled:hover:bg-transparent" : "not-data-[selected]:data-disabled:hover:bg-transparent",
        "[&_svg]:shrink-0 *:data-[slot=dot]:p-px",
        ITEM[size],
        className
      )}
      {...props}
    >
      {checkbox ? (
        <ComboboxPrimitive.ItemIndicator
          keepMounted
          data-slot="combobox-item-checkbox"
          render={(indicatorProps, state) => (
            <span {...indicatorProps} data-checked={state.selected ? "" : undefined}>
              {state.selected ? (
                <CheckIcon aria-hidden="true" strokeWidth={2.5} className={cn("text-fg-on-brand-control", size === "lg" ? "size-3.5" : "size-3")} />
              ) : null}
            </span>
          )}
          className={checkboxVariants({ size: size === "lg" ? "md" : "sm" })}
        />
      ) : null}
      {leading}
      {/* Như SelectItem: nhãn dài xuống dòng, chữ phụ không vừa cùng hàng thì xuống dưới nhãn. */}
      <span className={cn("flex min-w-0 flex-1 flex-wrap items-center", checkbox ? "gap-x-sm" : "gap-x-md")}>
        <span data-slot="combobox-item-text" className={cn("flex max-w-full min-w-0 items-center gap-md", checkbox && "font-medium")}>
          <InlineText>{text}</InlineText>
        </span>
        {description != null ? (
          <span data-slot="combobox-item-description" className="max-w-full min-w-0 text-tertiary">
            {asWritten(description)}
          </span>
        ) : null}
      </span>
      {checkbox ? null : (
        <ComboboxPrimitive.ItemIndicator data-slot="combobox-item-indicator" className="flex shrink-0 text-fg-brand-primary">
          <CheckIcon aria-hidden="true" className="size-4" />
        </ComboboxPrimitive.ItemIndicator>
      )}
    </ComboboxPrimitive.Item>
  )
}

/**
 * Dòng báo không có kết quả; chỉ hiện khi lọc ra rỗng. Đặt trong ComboboxContent, trước ComboboxList.
 * Đặt EmptyState size="xs" vào trong để có icon, tiêu đề, nút xoá chữ tìm (Figma Multi-select no-results).
 */
function ComboboxEmpty({ className, ...props }: ComboboxPrimitive.Empty.Props) {
  const size = React.useContext(ComboboxSizeContext)
  return (
    <ComboboxPrimitive.Empty
      data-slot="combobox-empty"
      className={cn(
        "text-tertiary empty:hidden",
        size === "xs" || size === "sm" ? "px-lg py-md text-sm" : "px-xl py-lg text-md",
        "has-[[data-slot=empty-state]]:px-2xl has-[[data-slot=empty-state]]:py-3xl",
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
function ComboboxLabel({ className, children, ...props }: ComboboxPrimitive.GroupLabel.Props) {
  return (
    <ComboboxPrimitive.GroupLabel
      data-slot="combobox-label"
      className={cn("px-md pt-md pb-xs text-xs font-semibold text-tertiary", className)}
      {...props}
    >
      {asWritten(children)}
    </ComboboxPrimitive.GroupLabel>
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

/** Chân bảng (Figma Menu footer): vạch trên border-secondary_alt, đệm 12; hai nút đứng hai mép (Cancel trái, Apply phải). */
function ComboboxFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="combobox-footer"
      // Vạch trên đè lên 1 px cuối của danh sách nên chân bảng vẫn cao 56, 60 như Figma.
      className={cn("relative -mt-px flex shrink-0 items-center justify-between gap-xl border-t border-secondary-alt p-xl", className)}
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
  ComboboxFooter,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
  ComboboxTrigger,
  ComboboxValue,
}
export type {
  ComboboxChipProps,
  ComboboxChipsProps,
  ComboboxContentProps,
  ComboboxInputProps,
  ComboboxItemProps,
  ComboboxProps,
  ComboboxSize,
  ComboboxTriggerProps,
  ComboboxValueProps,
}
