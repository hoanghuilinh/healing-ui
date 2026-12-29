"use client"

import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { NumberField as NumberFieldPrimitive } from "@base-ui/react/number-field"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import ChevronDownIcon from "@healing-icons/react/outline/chevron-down"
import MinusIcon from "@healing-icons/react/outline/minus"
import PlusIcon from "@healing-icons/react/outline/plus"

import { DEFAULT_COLOR, normalizeHex } from "@/registry/healing/lib/color"
import {
  FieldOwner,
  FieldPart,
  leftByClosing,
  onLeave,
  useFieldDisabled,
  useFieldGroup,
  useGroupRef,
  usePopupTrigger,
} from "@/registry/healing/lib/field-scope"
import { useFormReset, useFormValue, useFreshInput } from "@/registry/healing/lib/form-reset"
import { asWritten, titleWhenCut } from "@/registry/healing/lib/inline-text"
import { useLabels, useLocale } from "@/registry/healing/lib/labels"
import { usePortalDir } from "@/registry/healing/lib/rtl"
import { cn } from "@/registry/healing/lib/utils"
import { ButtonUtility } from "@/registry/healing/ui/button-utility"
import { ColorPicker, type ColorPickerProps, PICKER_FIT_SCREEN } from "@/registry/healing/ui/color-picker"
import { ColorSwatch } from "@/registry/healing/ui/color-swatch"

// Figma Inline field (18559:307692), bảng ánh xạ docs/mapping/inline-field.md.
// Ô một dòng cho panel thuộc tính: nhãn trong ô bên trái (label thật), giá trị bên phải căn phải.
// Khung vẽ viền bằng inset-ring như Input; focus-within thì viền brand 2 và vòng focus (Figma state=focused).

const LABELS = { decrease: "Decrease", increase: "Increase", numberField: "Number field", colorPicker: "Color picker" }

type InlineFieldSize = "xs" | "sm" | "md"

type InlineFieldContextValue = { size: InlineFieldSize; labelId: string; controlId: string; disabled: boolean }
const InlineFieldContext = React.createContext<InlineFieldContextValue | null>(null)

function useInlineField() {
  const ctx = React.useContext(InlineFieldContext)
  if (!ctx) throw new Error("InlineField parts must be used inside <InlineField>.")
  return ctx
}

// Cao 32, 36, 40; đệm như Input xs, sm, md; giá trị cách nhau 6 (md 8).
// Máy cảm ứng: chữ gõ là 16 px (typography.css) nên nhãn và giá trị cũng 16.
const FRAME: Record<InlineFieldSize, string> = {
  xs: "h-8 px-md text-sm pointer-coarse:text-md",
  sm: "h-9 px-xl text-sm pointer-coarse:text-md",
  md: "h-10 px-xl text-md",
}
const GAP: Record<InlineFieldSize, string> = { xs: "gap-sm", sm: "gap-sm", md: "gap-md" }

type InlineFieldProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Nhãn trong ô (W, H, Opacity, Font). Là thẻ label thật nối với ô giá trị. */
  label: React.ReactNode
  /** xs 32 (mặc định) · sm 36 · md 40. */
  size?: InlineFieldSize
  disabled?: boolean
  /** Một phần giá trị: InlineFieldInput, InlineFieldNumber, InlineFieldColor, hoặc Select có InlineFieldSelectTrigger. */
  children: React.ReactNode
}

/** Trong Field: giá trị, gợi ý, lỗi của ô là của Field; tên thì ô tự có. Nhiều ô chung một tiêu đề (X, Y, W, H) thì dùng FieldSet. */
function InlineField({ label, size = "xs", disabled: disabledProp, className, onPointerDown, children, ...props }: InlineFieldProps) {
  const disabled = useFieldDisabled(disabledProp)
  // Nhãn của Field (nếu có) là tiêu đề đứng trên, không phải tên của ô.
  useFieldGroup()
  const labelId = React.useId()
  const controlId = React.useId()
  return (
    <InlineFieldContext.Provider value={{ size, labelId, controlId, disabled }}>
      <div
        data-slot="inline-field"
        data-size={size}
        data-disabled={disabled || undefined}
        // Bấm vào khoảng trống của khung thì đưa focus vào ô giá trị.
        onPointerDown={(e) => {
          onPointerDown?.(e)
          if (e.defaultPrevented || disabled || e.target !== e.currentTarget) return
          e.preventDefault()
          document.getElementById(controlId)?.focus()
        }}
        className={cn(
          "group/inline-field flex w-full min-w-0 items-center gap-md rounded-md bg-primary shadow-xs print:break-inside-avoid",
          "inset-ring inset-ring-(--color-border-control) transition-[box-shadow] duration-100 motion-reduce:transition-none",
          "not-data-disabled:hover:inset-ring-(--color-border-control-hover)",
          "focus-within:inset-ring-2 focus-within:inset-ring-(--color-border-brand) focus-within:shadow-focus-ring-shadow-xs",
          "not-data-disabled:hover:focus-within:inset-ring-(--color-border-brand)",
          // Field cha đang lỗi: như Input.
          "in-data-invalid:inset-ring-(--color-border-error) in-data-invalid:not-data-disabled:hover:inset-ring-(--color-border-error-hover)",
          "in-data-invalid:focus-within:inset-ring-(--color-border-error) in-data-invalid:focus-within:shadow-focus-ring-error-shadow-xs in-data-invalid:not-data-disabled:hover:focus-within:inset-ring-(--color-border-error)",
          "data-disabled:cursor-not-allowed data-disabled:opacity-50",
          // Chỉ khoá phần giá trị (thư viện form đưa disabled vào đó): cả ô vẫn mờ như khi khoá InlineField.
          "has-[[data-slot=inline-field-value]>[data-disabled]]:cursor-not-allowed has-[[data-slot=inline-field-value]>[data-disabled]]:opacity-50 has-[[data-slot=inline-field-value]>[data-disabled]]:hover-off",
          FRAME[size],
          className,
        )}
        {...props}
      >
        <label
          id={labelId}
          htmlFor={controlId}
          data-slot="inline-field-label"
          className="min-w-0 truncate text-tertiary"
          onPointerEnter={titleWhenCut}
        >
          {asWritten(label)}
        </label>
        {/* Nhãn dài thì nhãn có dấu ba chấm: giá trị giữ ít nhất 2/5 ô, mã màu luôn đủ. */}
        <div
          data-slot="inline-field-value"
          className={cn("flex min-w-2/5 flex-1 items-center justify-end has-data-[slot=inline-field-color]:min-w-max", GAP[size])}
        >
          <FieldPart>{children}</FieldPart>
        </div>
      </div>
    </InlineFieldContext.Provider>
  )
}

const VALUE_TEXT = "min-w-0 bg-transparent text-end text-primary outline-none placeholder:text-placeholder disabled:cursor-not-allowed"

/** type=text: ô gõ chữ căn phải. */
function InlineFieldInput({ className, ...props }: Omit<React.ComponentProps<"input">, "id" | "size">) {
  const { controlId, disabled } = useInlineField()
  return (
    <InputPrimitive
      id={controlId}
      data-slot="inline-field-input"
      disabled={disabled}
      autoComplete="off"
      className={cn(VALUE_TEXT, "w-full flex-1", className)}
      {...props}
    />
  )
}

type InlineFieldNumberProps = Omit<NumberFieldPrimitive.Root.Props, "id" | "className" | "render"> & {
  className?: string
  placeholder?: string
  /** Tên nút giảm, tăng. Mặc định Decrease, Increase như Figma. */
  decrementLabel?: string
  incrementLabel?: string
}

/** type=number: số căn phải và hai nút Button utility 4xs tertiary (luôn hiện, tự khoá ở min, max). */
function InlineFieldNumber({
  className,
  placeholder,
  decrementLabel,
  incrementLabel,
  disabled: disabledProp,
  locale,
  value,
  defaultValue,
  onValueChange,
  onValueCommitted,
  onBlur,
  ref,
  ...props
}: InlineFieldNumberProps) {
  const labels = useLabels("inline-field", LABELS)
  const field = useFormValue<number | null, HTMLDivElement>(ref, value, defaultValue, null)
  const fresh = useFreshInput(field.ref)
  const own = useGroupRef(fresh.ref)
  const sharedLocale = useLocale()
  const { controlId, disabled, size } = useInlineField()
  return (
    <NumberFieldPrimitive.Root
      key={fresh.key}
      id={controlId}
      data-slot="inline-field-number"
      disabled={disabled || disabledProp}
      locale={locale ?? sharedLocale}
      className={cn("flex min-w-0 flex-1 items-center justify-end", GAP[size], className)}
      onValueCommitted={(next, details) => {
        if (!leftByClosing(details.event)) onValueCommitted?.(next, details)
      }}
      {...props}
      value={field.value}
      onValueChange={field.change((next, details) => {
        if (leftByClosing(details.event)) details.cancel()
        else onValueChange?.(next, details)
      })}
      ref={own}
      onBlur={onLeave(onBlur)}
    >
      <NumberFieldPrimitive.Input
        placeholder={placeholder}
        aria-roledescription={labels.numberField}
        className={cn(VALUE_TEXT, "w-full flex-1 tabular-nums")}
      />
      <NumberFieldPrimitive.Decrement
        data-slot="inline-field-decrement"
        aria-label={decrementLabel ?? labels.decrease}
        render={<ButtonUtility size="4xs" hierarchy="tertiary" icon={<MinusIcon />} accessibleLabel={decrementLabel ?? labels.decrease} tooltip={false} />}
      />
      <NumberFieldPrimitive.Increment
        data-slot="inline-field-increment"
        aria-label={incrementLabel ?? labels.increase}
        render={<ButtonUtility size="4xs" hierarchy="tertiary" icon={<PlusIcon />} accessibleLabel={incrementLabel ?? labels.increase} tooltip={false} />}
      />
    </NumberFieldPrimitive.Root>
  )
}

/** type=select: nút mở danh sách, giá trị căn phải và chevron 16. Đặt trong Select (cùng SelectContent, SelectItem). */
function InlineFieldSelectTrigger({
  className,
  placeholder,
  onFocus,
  onBlur,
  ...props
}: Omit<SelectPrimitive.Trigger.Props, "id"> & { placeholder?: React.ReactNode }) {
  const { controlId, labelId, disabled } = useInlineField()
  const frame = usePopupTrigger({ onFocus, onBlur })
  const valueId = React.useId()
  return (
    <SelectPrimitive.Trigger
      id={controlId}
      data-slot="inline-field-select"
      disabled={disabled}
      aria-labelledby={`${labelId} ${valueId}`}
      className={cn(
        "flex min-w-0 flex-1 items-center justify-end gap-sm text-primary outline-none data-disabled:cursor-not-allowed",
        className,
      )}
      {...props}
      {...frame}
    >
      <SelectPrimitive.Value id={valueId} placeholder={placeholder} className="truncate text-end data-placeholder:text-placeholder" onPointerEnter={titleWhenCut} />
      <ChevronDownIcon aria-hidden="true" className="size-4 shrink-0 text-fg-quaternary" />
    </SelectPrimitive.Trigger>
  )
}

type InlineFieldColorProps = {
  value?: string
  defaultValue?: string
  /** Gọi với "#RRGGBB" (hoặc "#RRGGBBAA" khi alpha) khi chọn màu trong picker. */
  onValueChange?: (value: string) => void
  /** Tên khi gửi form, giá trị là mã màu. Trong Field có name thì không cần. */
  name?: string
  disabled?: boolean
  alpha?: boolean
  swatches?: ColorPickerProps["swatches"]
  pickerLabels?: ColorPickerProps["labels"]
  className?: string
  /** Nút mở Color picker. */
  ref?: React.Ref<HTMLButtonElement>
  /** Focus rời cả ô, kể cả bảng màu đang mở. */
  onBlur?: React.FocusEventHandler<HTMLElement>
}

/** type=color: ô màu 16 và mã hex; bấm mở Color picker. */
function InlineFieldColor({
  value: valueProp,
  defaultValue = DEFAULT_COLOR,
  onValueChange,
  name,
  disabled: ownDisabled,
  alpha = false,
  swatches,
  pickerLabels,
  className,
  ref,
  onBlur,
}: InlineFieldColorProps) {
  const dir = usePortalDir()
  const labels = useLabels("inline-field", LABELS)
  const { controlId, labelId, disabled: fieldDisabled } = useInlineField()
  const hexId = React.useId()
  const [inner, setInner] = React.useState(() => normalizeHex(defaultValue) ?? defaultValue)
  const value = valueProp !== undefined ? (normalizeHex(valueProp) ?? valueProp) : inner
  const own = useFormReset(ref, () => setInner(normalizeHex(defaultValue) ?? defaultValue), valueProp)
  return (
    <FieldOwner id={controlId} aria-labelledby={labelId} name={name} value={value} disabled={fieldDisabled || ownDisabled} onBlur={onBlur}>
      {({ disabled, trigger, input, frame }) => (
        <PopoverPrimitive.Root>
          <PopoverPrimitive.Trigger
            ref={own}
            data-slot="inline-field-color"
            disabled={disabled}
            aria-haspopup="dialog"
            className={cn(
              "flex min-w-0 items-center gap-sm text-primary outline-none data-disabled:cursor-not-allowed",
              className,
            )}
            {...trigger(hexId)}
            {...frame}
          >
            <ColorSwatch color={normalizeHex(value) ?? "transparent"} className="size-4" />
            <span id={hexId} className="uppercase tabular-nums">
              {asWritten(value)}
            </span>
          </PopoverPrimitive.Trigger>
          {input}
          <PopoverPrimitive.Portal dir={dir}>
            <PopoverPrimitive.Positioner side="bottom" align="end" sideOffset={8} collisionPadding={8} sticky className="isolate z-50 print:hidden">
              <PopoverPrimitive.Popup
                data-slot="inline-field-color-content"
                aria-label={pickerLabels?.area ?? labels.colorPicker}
                onFocus={frame.onFocus}
                onBlur={frame.onBlur}
                className={cn(
                  "origin-(--transform-origin) outline-none transition-[opacity,scale] duration-100 motion-reduce:transition-none",
                  "data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0",
                )}
              >
                <ColorPicker
                  value={normalizeHex(value) ?? undefined}
                  onValueChange={(next) => {
                    if (valueProp === undefined) setInner(next)
                    onValueChange?.(next)
                  }}
                  alpha={alpha}
                  swatches={swatches}
                  labels={pickerLabels}
                  className={PICKER_FIT_SCREEN}
                />
              </PopoverPrimitive.Popup>
            </PopoverPrimitive.Positioner>
          </PopoverPrimitive.Portal>
        </PopoverPrimitive.Root>
      )}
    </FieldOwner>
  )
}

export { InlineField, InlineFieldColor, InlineFieldInput, InlineFieldNumber, InlineFieldSelectTrigger }
export type { InlineFieldColorProps, InlineFieldNumberProps, InlineFieldProps, InlineFieldSize }
