"use client"

import * as React from "react"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"
import ChevronDownIcon from "@healing-icons/react/outline/chevron-down"

import { DEFAULT_COLOR, normalizeHex } from "@/registry/healing/lib/color"
import { FieldOwner, type FieldLink } from "@/registry/healing/lib/field-scope"
import { useFormReset } from "@/registry/healing/lib/form-reset"
import { asWritten, ONE_LINE, titleWhenCut } from "@/registry/healing/lib/inline-text"
import { useLabels } from "@/registry/healing/lib/labels"
import { usePortalDir } from "@/registry/healing/lib/rtl"
import { cn } from "@/registry/healing/lib/utils"
import { ColorPicker, type ColorPickerProps, PICKER_FIT_SCREEN } from "@/registry/healing/ui/color-picker"
import { ColorSwatch } from "@/registry/healing/ui/color-swatch"

// Color picker dropdown theo Figma Color picker dropdown 12424:15898 (docs/mapping/color-picker.md).
// Là khung chứa của ColorPicker: nút mở + popover.
// Figma type: swatch-sm (20), swatch-md (28), swatch-button (nút 36 có chữ), swatch-button-link (chữ dạng link),
// select (ô 36 có nhãn ở trên, như Select sm, chỉ có mã màu). Figma type hex-input là ColorInput (file riêng, đã có).
// A11y (Figma): nút mở có aria-haspopup=dialog, aria-expanded; tên gồm nhãn và màu hiện tại (ví dụ "Theme color" kèm mã màu).
// Trong Field, nhãn của Field đứng đầu tên thay cho label; kiểu select không vẽ thêm nhãn của mình.
// Bảng chỉ chọn một màu nên không có nút X; đóng bằng Esc, bấm ra ngoài hoặc bấm lại nút mở, focus trả về nút mở.
// Bảng có ba tab Solid, Gradient, Image kèm nút X là FillPickerPopover (fill-picker.tsx), dùng chung khung PickerPopover.

const LABELS = { color: "Color" }

type ColorPickerPopoverTrigger = "swatch-sm" | "swatch-md" | "button" | "link" | "select"

/** Phần chung của mọi bảng chọn dạng thả xuống: nút mở và popover. */
type PickerPopoverProps = {
  /** Kiểu nút mở (Figma type). Mặc định swatch-sm. */
  trigger?: ColorPickerPopoverTrigger
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  disabled?: boolean
  /** Cạnh canh popover. Mặc định end (Figma: mép phải bảng thẳng mép phải nút); select là start. */
  align?: "start" | "center" | "end"
  id?: string
  /** Tên khi gửi form. Trong Field có name thì không cần. */
  name?: string
  className?: string
  /** Nút mở. */
  ref?: React.Ref<HTMLButtonElement>
  /** Focus rời cả nút mở lẫn bảng chọn. */
  onBlur?: React.FocusEventHandler<HTMLElement>
}

type ColorPickerPopoverProps = PickerPopoverProps &
  Pick<
    ColorPickerProps,
    "alpha" | "swatches" | "swatchesTitle" | "swatchesAction" | "labels" | "formats" | "defaultFormat" | "variant"
  > & {
    value?: string
    defaultValue?: string
    onValueChange?: (value: string) => void
    /**
     * Nhãn: chữ trên nút (button, link), nhãn trên ô (select), phần đầu tên đọc của mọi kiểu. Mặc định "Color". Trong Field thì nhãn
     * của Field thay cho nhãn trên ô.
     */
    label?: string
    /** Chữ hiện thay mã màu trong ô select và tên đọc, ví dụ "Blue". Mặc định là mã hex. */
    valueLabel?: (hex: string) => string
  }

// Trong Field đang lỗi (hoặc aria-invalid): viền lỗi như Select, Button.
const INVALID =
  "aria-invalid:inset-ring-(--color-border-error) aria-invalid:hover:inset-ring-(--color-border-error-hover) aria-invalid:focus-visible:inset-ring-(--color-border-error) aria-invalid:data-popup-open:inset-ring-(--color-border-error)"

const TRIGGER: Record<ColorPickerPopoverTrigger, string> = {
  // Ô màu trần: vòng mở fg-primary 2 cách ô 2 (Figma Color swatch selected), focus vòng focus-ring ngoài cùng.
  "swatch-sm": "rounded-full data-popup-open:outline-2 data-popup-open:outline-offset-2 data-popup-open:outline-(--color-fg-primary) data-popup-open:outline-solid",
  "swatch-md": "rounded-full data-popup-open:outline-2 data-popup-open:outline-offset-2 data-popup-open:outline-(--color-fg-primary) data-popup-open:outline-solid",
  // Như Button secondary sm: cao 36, đệm 8 · 12, khe 4, chữ sm Semibold text-secondary, viền trong border-primary.
  button: cn(
    "h-9 gap-xs rounded-md bg-primary py-md pe-xl ps-xl text-sm font-semibold text-secondary shadow-xs-skeuomorphic inset-ring inset-ring-(--color-border-primary)",
    "hover:bg-primary-hover hover:text-secondary-hover active:bg-(--color-bg-primary-pressed) focus-visible:shadow-focus-ring-shadow-xs-skeuomorphic",
    "data-popup-open:bg-primary-hover data-disabled:hover:bg-primary data-disabled:hover:text-secondary data-disabled:active:bg-primary",
    INVALID,
    "aria-invalid:focus-visible:shadow-focus-ring-error-shadow-xs-skeuomorphic"
  ),
  // Chữ dạng link: ô màu 16 cách chữ 6, chữ sm Semibold text-tertiary, mũi tên 12 cách chữ 4.
  link: "h-5 gap-sm rounded-xs text-sm font-semibold text-tertiary hover:text-tertiary-hover data-disabled:hover:text-tertiary",
  // Như Select sm: cao 36, đệm 8 · 10 · 8 · 12, khe 8, viền border-control, chữ sm Regular text-primary.
  select: cn(
    "h-9 w-full gap-md rounded-md bg-primary py-md pe-lg ps-xl text-sm text-primary shadow-xs inset-ring inset-ring-(--color-border-control)",
    "hover:inset-ring-(--color-border-control-hover) focus-visible:inset-ring-2 focus-visible:inset-ring-(--color-border-brand) focus-visible:shadow-focus-ring-shadow-xs",
    "data-popup-open:inset-ring-2 data-popup-open:inset-ring-(--color-border-brand)",
    INVALID,
    "aria-invalid:focus-visible:shadow-focus-ring-error-shadow-xs"
  ),
}

type PickerPopoverOwnProps = {
  label: string
  /** Chữ của giá trị hiện tại: trong ô select và cuối tên đọc. */
  shown: string
  /** Giá trị background của ô màu. */
  swatch: string
  children: (close: () => void) => React.ReactNode
}

/** Nút mở kèm popover chứa một bảng chọn; children nhận hàm đóng popover. Trong Field thì nút mở là ô của Field, gửi đi value. */
function PickerPopover({ id, name, value, disabled, onBlur, ...props }: PickerPopoverProps & PickerPopoverOwnProps & { value: string }) {
  return (
    <FieldOwner id={id} name={name} value={value} disabled={disabled} onBlur={onBlur}>
      {(link) => <PickerPopoverParts {...props} link={link} />}
    </FieldOwner>
  )
}

function PickerPopoverParts({
  link,
  trigger = "swatch-sm",
  label,
  shown,
  swatch,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  align,
  className,
  ref,
  children,
}: Omit<PickerPopoverProps, "id" | "name" | "disabled" | "onBlur"> & PickerPopoverOwnProps & { link: FieldLink }) {
  const dir = usePortalDir()
  const { linked, disabled, input, frame } = link
  const [openState, setOpenState] = React.useState(defaultOpen)
  const open = (openProp ?? openState) && !disabled
  const setOpen = (next: boolean) => {
    if (disabled) return
    setOpenState(next)
    onOpenChange?.(next)
  }
  const isSelect = trigger === "select"
  const isSwatch = trigger === "swatch-sm" || trigger === "swatch-md"
  const labelId = React.useId()
  const valueId = React.useId()
  const names = link.trigger(isSelect ? valueId : undefined)
  const triggerId = names.id
  // Có tên đặt từ ngoài (nhãn của Field, thẻ label trỏ tới nút) đứng trước: ô màu trần chỉ cần góp phần giá trị.
  const outerName = names["aria-labelledby"]
  const ownLabel = isSelect && !linked

  const button = (
    <PopoverPrimitive.Trigger
      ref={ref}
      data-slot="color-picker-popover-trigger"
      data-trigger={trigger}
      disabled={disabled}
      aria-haspopup="dialog"
      {...names}
      // select: tên = nhãn trên ô + giá trị trong ô; các kiểu khác: nhãn và màu (chữ nhìn thấy đứng đầu, WCAG 2.5.3).
      aria-label={ownLabel ? undefined : outerName && (isSwatch || isSelect) ? shown : `${label}, ${shown}`}
      aria-labelledby={outerName ?? (ownLabel ? `${labelId} ${valueId}` : undefined)}
      className={cn(
        "inline-flex max-w-full shrink-0 cursor-pointer items-center outline-none select-none focus-visible:shadow-focus-ring [&_svg]:shrink-0",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:hover-off",
        TRIGGER[trigger],
        // Field xếp dọc kéo mọi ô ra hết khung: nút mở thì giữ bề rộng của mình.
        !isSelect && "[[data-slot=field]>&]:w-max",
        !isSelect && className
      )}
      {...frame}
    >
      {isSwatch ? (
        <ColorSwatch color={swatch} className={trigger === "swatch-md" ? "size-7" : undefined} />
      ) : (
        <>
          {/* Figma select: chỉ có mã màu, không chấm màu. */}
          {isSelect ? null : <ColorSwatch color={swatch} className="size-4" />}
          {trigger === "button" ? (
            <span className={cn(ONE_LINE, "px-xxs")} onPointerEnter={titleWhenCut}>{asWritten(label)}</span>
          ) : trigger === "link" ? (
            <span className="flex min-w-0 items-center gap-xs">
              <span className={ONE_LINE} onPointerEnter={titleWhenCut}>{asWritten(label)}</span>
              <ChevronDownIcon aria-hidden className="size-3 text-fg-quaternary" />
            </span>
          ) : (
            <span id={valueId} className="min-w-0 flex-1 truncate text-start" onPointerEnter={titleWhenCut}>
              {asWritten(shown)}
            </span>
          )}
          {trigger === "button" ? <ChevronDownIcon aria-hidden className="size-4 text-fg-quaternary" /> : null}
          {isSelect ? <ChevronDownIcon aria-hidden className="size-4 text-fg-quaternary" /> : null}
        </>
      )}
    </PopoverPrimitive.Trigger>
  )

  return (
    <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
      {isSelect ? (
        <div data-slot="color-picker-popover" className={cn("flex w-full flex-col gap-sm", linked ? "max-w-full" : "max-w-80", className)}>
          {/* Nhãn như Label sm (Figma Label: sm Medium text-secondary); bấm nhãn thì focus nút. Trong Field đã có nhãn của Field. */}
          {ownLabel ? (
            <label id={labelId} htmlFor={triggerId} className="text-sm font-medium text-secondary">
              {asWritten(label)}
            </label>
          ) : null}
          {button}
          {input}
        </div>
      ) : (
        <>
          {button}
          {input}
        </>
      )}
      <PopoverPrimitive.Portal dir={dir}>
        <PopoverPrimitive.Positioner
          side="bottom"
          align={align ?? (isSelect ? "start" : "end")}
          sideOffset={8}
          collisionPadding={8}
          sticky
          className="isolate z-50 print:hidden"
        >
          <PopoverPrimitive.Popup
            data-slot="color-picker-popover-content"
            aria-label={label}
            onFocus={frame.onFocus}
            onBlur={frame.onBlur}
            className={cn(
              "origin-(--transform-origin) outline-none transition-[opacity,scale] duration-100 motion-reduce:transition-none",
              "data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0"
            )}
          >
            {children(() => setOpen(false))}
          </PopoverPrimitive.Popup>
        </PopoverPrimitive.Positioner>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}

/** Nút mở bảng chọn màu dạng thả xuống (Figma Color picker dropdown). */
function ColorPickerPopover({
  value: valueProp,
  defaultValue = DEFAULT_COLOR,
  onValueChange,
  label: labelProp,
  valueLabel,
  trigger,
  open,
  defaultOpen,
  onOpenChange,
  disabled,
  align,
  id,
  name,
  className,
  ref,
  onBlur,
  ...pickerProps
}: ColorPickerPopoverProps) {
  const label = useLabels("color-picker-popover", LABELS, labelProp === undefined ? undefined : { color: labelProp }).color
  const [state, setState] = React.useState(defaultValue)
  const value = normalizeHex(valueProp ?? state) ?? DEFAULT_COLOR
  const button = useFormReset(ref, () => setState(defaultValue), valueProp)
  return (
    <PickerPopover
      {...{ trigger, open, defaultOpen, onOpenChange, disabled, align, id, name, className, ref: button, onBlur }}
      value={value}
      label={label}
      shown={valueLabel ? valueLabel(value) : value}
      swatch={value}
    >
      {() => (
        <ColorPicker
          value={value}
          onValueChange={(next) => {
            if (valueProp === undefined) setState(next)
            onValueChange?.(next)
          }}
          className={PICKER_FIT_SCREEN}
          {...pickerProps}
        />
      )}
    </PickerPopover>
  )
}

export { ColorPickerPopover, PickerPopover }
export type { ColorPickerPopoverProps, ColorPickerPopoverTrigger, PickerPopoverProps }
