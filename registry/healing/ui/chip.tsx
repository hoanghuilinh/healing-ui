"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group"
import CheckIcon from "@healing-icons/react/outline/check"
import ChevronDownIcon from "@healing-icons/react/outline/chevron-down"
import { cva } from "class-variance-authority"

import { FieldOwner, useGroupRef } from "@/registry/healing/lib/field-scope"
import { useFormValue } from "@/registry/healing/lib/form-reset"
import { localeDigits } from "@/registry/healing/lib/digits"
import { asWritten, SHARE_ROW, titleWhenCut } from "@/registry/healing/lib/inline-text"
import { useLabels, useLocale } from "@/registry/healing/lib/labels"
import { smoothScroll } from "@/registry/healing/lib/media-query"
import { cn } from "@/registry/healing/lib/utils"
import { Badge } from "@/registry/healing/ui/badge"
import { ButtonRoot, type ButtonRootProps } from "@/registry/healing/ui/button-root"
import { CloseButton } from "@/registry/healing/ui/close-button"

// Figma: Chip (13696:6812), Chip group (18142:3093). Bảng ánh xạ: docs/mapping/chip.md.
// Chip là nút bật tắt (Base UI Toggle, aria-pressed) để lọc hoặc chọn nhanh. Chọn: dấu check, chữ 600, viền hoặc nền brand.

const LABELS = { clear: "Clear filter" }

type ChipSize = "3xs" | "xs" | "sm" | "md"
type ChipType = "gray" | "white" | "solid" | "overlay" | "overlay-light"

// Viền gradient của type solid khi chọn: như Button primary (lớp ::before, mask chừa phần viền 2 px).
const RIM_GRADIENT = [
  "data-pressed:before:pointer-events-none data-pressed:before:absolute data-pressed:before:inset-0 data-pressed:before:rounded-[inherit] data-pressed:before:content-['']",
  "data-pressed:before:bg-(image:--gradient-skeuomorphic-border) data-pressed:before:p-xxs",
  "data-pressed:before:[mask-image:linear-gradient(black,black),linear-gradient(black,black)] data-pressed:before:[mask-clip:content-box,border-box] data-pressed:before:[mask-composite:exclude]",
]

// Viền 1 (chưa chọn) và 1,5 (chọn) vẽ bằng inset-ring để không đổi kích thước chip.
const OUTLINED = [
  "inset-ring inset-ring-(--color-border-secondary) text-secondary focus-visible:shadow-focus-ring-shadow-xs",
  "data-pressed:inset-ring-[1.5px] data-pressed:inset-ring-(--color-border-brand) data-pressed:bg-brand-primary-alt data-pressed:text-brand-secondary",
  "data-pressed:hover:bg-brand-secondary data-pressed:active:bg-brand-secondary",
  "[&_[data-slot=chip-icon]]:text-fg-quaternary data-pressed:[&_[data-slot=chip-icon]]:text-fg-brand-secondary",
  "[&_[data-slot=chip-check]]:text-fg-brand-primary hover:not-data-disabled:[&_[data-slot=chip-check]]:text-fg-brand-secondary-hover active:not-data-disabled:[&_[data-slot=chip-check]]:text-fg-brand-secondary-hover",
  "data-disabled:bg-disabled-subtle data-disabled:inset-ring-(--color-border-disabled-subtle) data-disabled:text-disabled",
  "data-disabled:hover:bg-disabled-subtle data-disabled:active:bg-disabled-subtle data-disabled:[&_[data-slot=chip-icon]]:text-fg-disabled data-disabled:[&_[data-slot=chip-check]]:text-fg-disabled",
  // Đã chọn mà khoá: Figma bỏ màu brand (nền, viền 1,5 và chữ disabled), giữ dấu check.
  "data-pressed:data-disabled:bg-disabled-subtle data-pressed:data-disabled:inset-ring-(--color-border-disabled-subtle) data-pressed:data-disabled:text-disabled",
  "data-pressed:data-disabled:hover:bg-disabled-subtle data-pressed:data-disabled:active:bg-disabled-subtle",
  "data-pressed:data-disabled:[&_[data-slot=chip-icon]]:text-fg-disabled",
]

const chipVariants = cva(
  [
    "group/chip relative isolate inline-flex shrink-0 cursor-pointer items-center rounded-full font-medium whitespace-nowrap select-none outline-none",
    "transition-[background-color,color,box-shadow] duration-100 motion-reduce:transition-none",
    "data-pressed:font-semibold data-pressed:forced-highlight data-disabled:cursor-not-allowed",
    "[&_svg]:shrink-0",
  ],
  {
    variants: {
      size: {
        "3xs": "h-6 max-w-40 gap-sm px-lg text-xs [&_:where(svg:not([data-slot=avatar]_svg))]:size-4 has-data-[slot=chip-avatar]:ps-xs",
        xs: "h-8 max-w-50 gap-xs px-xl text-sm [&_:where(svg:not([data-slot=avatar]_svg))]:size-4 has-data-[slot=chip-avatar]:ps-sm",
        sm: "h-9 max-w-50 gap-xs px-xl text-sm [&_:where(svg:not([data-slot=avatar]_svg))]:size-4 has-data-[slot=chip-avatar]:ps-md",
        md: "h-10 max-w-50 gap-sm px-2xl text-md [&_:where(svg:not([data-slot=avatar]_svg))]:size-5 has-data-[slot=chip-avatar]:ps-md",
      },
      type: {
        gray: [
          "bg-secondary hover:bg-secondary-hover active:bg-tertiary",
          ...OUTLINED,
        ],
        white: [
          "bg-primary hover:bg-primary-hover active:bg-tertiary",
          ...OUTLINED,
        ],
        solid: [
          "bg-secondary hover:bg-secondary-hover active:bg-tertiary",
          "inset-ring inset-ring-(--color-border-secondary) text-secondary focus-visible:shadow-focus-ring-shadow-xs",
          "[&_[data-slot=chip-icon]]:text-fg-quaternary",
          "data-pressed:inset-ring-0 data-pressed:bg-brand-solid data-pressed:text-on-brand-solid data-pressed:shadow-xs-skeuomorphic",
          "data-pressed:hover:bg-brand-solid-hover data-pressed:active:bg-brand-solid-hover",
          "data-pressed:focus-visible:shadow-focus-ring-shadow-xs-skeuomorphic data-pressed:[&_[data-slot=chip-icon]]:text-fg-on-brand-solid",
          ...RIM_GRADIENT,
          "data-disabled:bg-disabled-subtle data-disabled:inset-ring data-disabled:inset-ring-(--color-border-disabled-subtle) data-disabled:text-disabled data-disabled:shadow-none data-disabled:before:hidden",
          "data-pressed:data-disabled:bg-disabled-subtle data-pressed:data-disabled:inset-ring-[1.5px] data-pressed:data-disabled:inset-ring-(--color-border-disabled-subtle) data-pressed:data-disabled:text-disabled data-pressed:data-disabled:shadow-none",
          "data-disabled:hover:bg-disabled-subtle data-disabled:active:bg-disabled-subtle data-pressed:data-disabled:hover:bg-disabled-subtle data-pressed:data-disabled:active:bg-disabled-subtle",
          "data-pressed:data-disabled:[&_[data-slot=chip-icon]]:text-fg-disabled data-pressed:data-disabled:[&_[data-slot=chip-check]]:text-fg-disabled",
          "data-disabled:[&_[data-slot=chip-icon]]:text-fg-disabled",
        ],
        overlay: [
          "bg-overlay-control text-white backdrop-blur-lg hover:bg-overlay-control-hover active:bg-overlay-control-pressed",
          "focus-visible:shadow-focus-ring-inverse [&_[data-slot=chip-icon]]:text-fg-white",
          "data-pressed:bg-overlay-control-light data-pressed:text-black data-pressed:hover:bg-overlay-control-light-hover data-pressed:active:bg-overlay-control-light-pressed",
          "data-pressed:[&_[data-slot=chip-icon]]:text-fg-black data-disabled:opacity-50 data-disabled:hover-off",
        ],
        "overlay-light": [
          "bg-overlay-control-light text-black backdrop-blur-lg hover:bg-overlay-control-light-hover active:bg-overlay-control-light-pressed",
          "focus-visible:shadow-focus-ring-inverse [&_[data-slot=chip-icon]]:text-fg-black",
          "data-pressed:bg-overlay-control data-pressed:text-white data-pressed:hover:bg-overlay-control-hover data-pressed:active:bg-overlay-control-pressed",
          "data-pressed:[&_[data-slot=chip-icon]]:text-fg-white data-disabled:opacity-50 data-disabled:hover-off",
        ],
      },
    },
    defaultVariants: { size: "xs", type: "gray" },
  }
)

// Size và type do Chip group truyền xuống; prop của Chip vẫn thắng.
const ChipGroupContext = React.createContext<{ size?: ChipSize; type?: ChipType }>({})

type ChipProps = Omit<TogglePrimitive.Props, "className" | "type"> & {
  className?: string
  /** 3xs · xs · sm · md: cao 24, 32, 36, 40 (mặc định xs, hoặc theo Chip group). */
  size?: ChipSize
  /** gray · white (trên nền xám) · solid (chọn nền brand đặc) · overlay · overlay-light (trên ảnh). Mặc định gray. */
  type?: ChipType
  /** Icon 16 (md: 20) trước chữ. */
  icon?: React.ReactNode
  /** Avatar đầu chip (Avatar 16, 20, 24 theo size); thay icon và dấu check. */
  avatar?: React.ReactNode
  /** Dấu check khi chọn (mặc định có): trạng thái chọn không chỉ bằng màu. */
  showCheck?: boolean
  /** Số lượng sau chữ (Badge soft gray sm), ví dụ số kết quả. */
  count?: React.ReactNode
}

/**
 * Chip lọc hoặc chọn nhanh: nút bật tắt có aria-pressed. Dùng một mình (pressed, onPressedChange) hoặc trong ChipGroup
 * (value của nhóm). Chọn có dấu check, chữ 600, viền hoặc nền brand.
 */
function Chip({ className, size, type, icon, avatar, showCheck = true, count, children, ...props }: ChipProps) {
  const group = React.useContext(ChipGroupContext)
  const locale = useLocale()
  const s = size ?? group.size ?? "xs"
  const t = type ?? group.type ?? "gray"
  return (
    <TogglePrimitive
      render={<ButtonRoot />}
      data-slot="chip"
      data-size={s}
      data-type={t}
      className={cn(chipVariants({ size: s, type: t }), className)}
      {...props}
    >
      {avatar ? (
        <span data-slot="chip-avatar" className="flex shrink-0 [&_[data-slot=avatar]]:ring-0">
          {avatar}
        </span>
      ) : (
        <>
          {showCheck && (
            <CheckIcon data-slot="chip-check" aria-hidden="true" className="hidden group-data-pressed/chip:block" />
          )}
          {icon && (
            <span data-slot="chip-icon" aria-hidden="true" className="flex shrink-0">
              {icon}
            </span>
          )}
        </>
      )}
      <span className="min-w-0 truncate" onPointerEnter={titleWhenCut}>{asWritten(children)}</span>
      {count != null && (
        <Badge data-slot="chip-count" size="sm" type="soft" color="gray">
          {typeof count === "number" ? <span suppressHydrationWarning>{localeDigits(count, locale)}</span> : count}
        </Badge>
      )}
    </TogglePrimitive>
  )
}

type ChipGroupProps = Omit<ToggleGroupPrimitive.Props, "className"> & {
  className?: string
  /** wrap: xuống dòng · scroll: một hàng cuộn ngang (điện thoại). Mặc định wrap. */
  layout?: "wrap" | "scroll"
  /** Size cho mọi Chip trong nhóm. */
  size?: ChipSize
  /** Type cho mọi Chip trong nhóm (không trộn type trong một nhóm). */
  type?: ChipType
  /** Tên khi gửi form: giá trị của các chip đang chọn nối bằng dấu phẩy. Trong Field có name thì không cần. */
  name?: string
  /** Bắt buộc chọn ít nhất một chip. Dùng trong Field: chưa chọn thì Form báo lỗi và đưa focus về nhóm. */
  required?: boolean
}

/** Hàng cuộn ngang: chip nằm khuất dù chỉ một phần, hoặc sát mép, thì đưa vào giữa hàng. */
function reveal(row: HTMLElement, chip: Element | null, behavior: ScrollBehavior) {
  if (!chip) return
  const r = row.getBoundingClientRect()
  const c = chip.getBoundingClientRect()
  const pad = parseFloat(getComputedStyle(row).paddingLeft)
  if (c.left < r.left + pad || c.right > r.right - pad)
    row.scrollBy?.({ left: c.left + c.width / 2 - r.left - r.width / 2, behavior })
}

/**
 * Nhóm chip (thanh lọc, danh mục), khe 8. multiple: chọn nhiều; mặc định chọn một. Cần aria-label, hoặc đặt trong Field.
 * Mũi tên trái phải di chuyển giữa các chip, Tab vào và ra khỏi nhóm một lần.
 */
function ChipGroup({
  className,
  layout = "wrap",
  size,
  type,
  value,
  defaultValue,
  onValueChange,
  name,
  required,
  disabled: disabledProp,
  onClick,
  onBlur,
  ref,
  children,
  ...props
}: ChipGroupProps) {
  const ctx = React.useMemo(() => ({ size, type }), [size, type])
  const own = React.useRef<HTMLDivElement>(null)
  React.useImperativeHandle(ref, () => own.current!, [])
  const field = useFormValue<readonly string[], HTMLDivElement>(own, value, defaultValue, [])
  const box = useGroupRef(field.ref)
  const scroll = layout === "scroll"
  // Mở ra là thấy chip đang chọn.
  React.useLayoutEffect(() => {
    if (scroll) reveal(own.current!, own.current!.querySelector("[data-pressed]"), "instant")
  }, [scroll])
  return (
    <ChipGroupContext.Provider value={ctx}>
      <FieldOwner
        group
        aria-label={props["aria-label"]}
        aria-labelledby={props["aria-labelledby"]}
        aria-describedby={props["aria-describedby"]}
        name={name}
        value={field.value.join(",")}
        required={required}
        disabled={disabledProp}
        onBlur={onBlur}
      >
        {({ disabled, attrs, input, frame }) => (
          <ToggleGroupPrimitive
            data-slot="chip-group"
            data-layout={layout}
            onClick={(e) => {
              onClick?.(e)
              const chip = (e.target as Element).closest("[data-slot=chip]")
              if (!scroll || !chip) return
              // Chờ vẽ xong: chip vừa chọn có thêm dấu check nên rộng hơn.
              requestAnimationFrame(() => own.current && reveal(own.current, chip, smoothScroll()))
            }}
            className={cn(
              "flex gap-md",
              layout === "wrap"
                ? "flex-wrap"
                : "-mx-2xl scroll-px-2xl overflow-x-auto overscroll-x-contain px-2xl py-xs [scrollbar-width:none] print:flex-wrap print:overflow-visible [&::-webkit-scrollbar]:hidden",
              className
            )}
            {...mergeProps<typeof ToggleGroupPrimitive>(frame, props, attrs)}
            ref={box}
            disabled={disabled}
            value={field.value}
            onValueChange={field.change(onValueChange)}
          >
            {children}
            {input}
          </ToggleGroupPrimitive>
        )}
      </FieldOwner>
    </ChipGroupContext.Provider>
  )
}

// Figma Suggestion chip (18366:7898): nút bấm một lần (gửi lời nhắc, hành động nhanh), không giữ trạng thái chọn.
type SuggestionChipProps = Omit<ButtonRootProps, "className" | "type"> & {
  className?: string
  /** 3xs · xs · sm · md: cao 24, 32, 36, 40 (mặc định xs, hoặc theo nhóm). */
  size?: ChipSize
  /** gray (mặc định) · white (trên nền xám). */
  type?: "gray" | "white"
  /** Icon 16 (md: 20) trước chữ. */
  icon?: React.ReactNode
}

/** Chip gợi ý: button thường (không aria-pressed), tên là chữ trên chip. Nhiều chip đặt trong role="group" có aria-label. */
function SuggestionChip({ className, size, type, icon, children, ...props }: SuggestionChipProps) {
  const group = React.useContext(ChipGroupContext)
  const s = size ?? group.size ?? "xs"
  const t = type ?? (group.type === "white" ? "white" : "gray")
  return (
    <ButtonRoot
      data-slot="suggestion-chip"
      data-size={s}
      data-type={t}
      className={cn(chipVariants({ size: s, type: t }), className)}
      {...props}
    >
      {icon && (
        <span data-slot="chip-icon" aria-hidden="true" className="flex shrink-0">
          {icon}
        </span>
      )}
      <span className="min-w-0 truncate" onPointerEnter={titleWhenCut}>{asWritten(children)}</span>
    </ButtonRoot>
  )
}

// Figma Dropdown chip (18124:19586): chip lọc mở menu giá trị, nền trắng như Chip white.
// Đã có giá trị: viền brand 1,5, nền bg-brand-primary_alt, "tiêu chí" text-secondary + "giá trị" Semibold text-brand-secondary;
// nút xoá thay mũi tên. Mở: nền bg-tertiary, mũi tên quay lên.
// Khung (span) vẽ hình chip; nút mở và nút xoá là hai nút cạnh nhau (không lồng, không chồng). Nút xoá luôn 24 px
// (Figma 16, 20: vùng bấm dưới 24 px, WCAG 2.5.8), icon 12 như Figma; lề phải bù để icon nằm đúng chỗ.
const DROPDOWN_PAD: Record<ChipSize, { start: string; end: string; clear: string; gap: string }> = {
  "3xs": { start: "ps-lg", end: "pe-lg", clear: "me-md", gap: "gap-sm" },
  xs: { start: "ps-xl", end: "pe-xl", clear: "me-lg", gap: "gap-xs" },
  sm: { start: "ps-xl", end: "pe-xl", clear: "me-lg", gap: "gap-xs" },
  md: { start: "ps-2xl", end: "pe-2xl", clear: "me-2xl", gap: "gap-sm" },
}

type DropdownChipProps = Omit<ButtonRootProps, "className" | "type" | "value"> & {
  className?: string
  /** Lớp của khung (span) vẽ hình chip, chứa nút mở và nút xoá. */
  wrapperClassName?: string
  size?: ChipSize
  /** Tên tiêu chí, ví dụ "Trạng thái:". */
  label: React.ReactNode
  /** Giá trị đã chọn (có là chip ở trạng thái chọn). Chọn nhiều thì bỏ value, dùng count. */
  value?: React.ReactNode
  /** Đã có giá trị dù không hiện value. */
  selected?: boolean
  /** Số giá trị đã chọn (Badge strong brand sm). */
  count?: number
  icon?: React.ReactNode
  /** Có hàm và đang chọn: hiện nút xoá thay mũi tên. Bỏ khi tiêu chí luôn phải có giá trị (Sắp xếp: Mới nhất). */
  onClear?: () => void
  /** Tên đọc của nút xoá. Mặc định "Clear filter". */
  clearLabel?: string
}

/**
 * Chip lọc mở menu: dùng làm trigger, ví dụ <MenuTrigger render={<DropdownChip label="Trạng thái:" />} />.
 * Mọi prop khác (aria-expanded, onClick, ref) vào nút mở; nút xoá là nút riêng cạnh nút mở.
 */
function DropdownChip({
  className,
  wrapperClassName,
  size,
  label,
  value,
  selected,
  count,
  icon,
  onClear,
  clearLabel,
  disabled,
  ...props
}: DropdownChipProps) {
  const labels = useLabels("chip", LABELS)
  const locale = useLocale()
  const group = React.useContext(ChipGroupContext)
  const s = size ?? group.size ?? "xs"
  const on = selected ?? (value != null || (count != null && count > 0))
  const clear = on && onClear
  const pad = DROPDOWN_PAD[s]
  return (
    <span
      data-slot="dropdown-chip"
      data-size={s}
      data-pressed={on ? "" : undefined}
      data-disabled={disabled ? "" : undefined}
      className={cn(
        chipVariants({ size: s, type: "white" }),
        "cursor-default gap-0 px-0 font-medium has-data-popup-open:bg-tertiary data-pressed:has-data-popup-open:bg-brand-secondary",
        // Nút mở là con đầu; không tìm theo data-slot vì MenuTrigger, PopoverTrigger đổi data-slot của nó.
        "has-[>:first-child:focus-visible]:shadow-focus-ring-shadow-xs",
        wrapperClassName
      )}
    >
      <ButtonRoot
        data-slot="dropdown-chip-trigger"
        disabled={disabled}
        className={cn(
          "flex h-full min-w-0 cursor-pointer items-center rounded-full outline-none data-disabled:cursor-not-allowed",
          pad.start,
          clear ? "pe-xs" : pad.end,
          pad.gap,
          className
        )}
        {...props}
      >
        {icon && (
          <span data-slot="chip-icon" aria-hidden="true" className="flex shrink-0">
            {icon}
          </span>
        )}
        <span className={cn(SHARE_ROW, "truncate font-medium text-secondary group-data-disabled/chip:text-disabled")} onPointerEnter={titleWhenCut}>
          {asWritten(label)}
        </span>
        {value != null && (
          <span className={cn(SHARE_ROW, "truncate font-semibold text-brand-secondary group-data-disabled/chip:text-disabled")} onPointerEnter={titleWhenCut}>
            {asWritten(value)}
          </span>
        )}
        {count != null && count > 0 && (
          <Badge data-slot="chip-count" size="sm" type="strong" color="brand">
            <span suppressHydrationWarning>{localeDigits(count, locale)}</span>
          </Badge>
        )}
        {!clear && (
          <ChevronDownIcon
            data-slot="chip-icon"
            aria-hidden="true"
            className="transition-transform duration-100 group-has-data-popup-open/chip:rotate-180 motion-reduce:transition-none"
          />
        )}
      </ButtonRoot>
      {clear && (
        <CloseButton
          data-slot="dropdown-chip-clear"
          size="3xs"
          accessibleLabel={clearLabel ?? labels.clear}
          onClick={onClear}
          disabled={disabled}
          className={cn(
            "shrink-0 rounded-full text-fg-brand-primary hover:text-fg-brand-secondary-hover active:text-fg-brand-secondary-hover data-disabled:text-fg-quaternary",
            "group-has-data-popup-open/chip:text-fg-brand-secondary-hover",
            s !== "md" && "[&_svg]:size-3!",
            pad.clear
          )}
        />
      )}
    </span>
  )
}

export { Chip, ChipGroup, chipVariants, DropdownChip, SuggestionChip }
export type { ChipGroupProps, ChipProps, ChipSize, ChipType, DropdownChipProps, SuggestionChipProps }
