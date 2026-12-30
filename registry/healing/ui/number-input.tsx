"use client"

import { NumberField as NumberFieldPrimitive } from "@base-ui/react/number-field"
import ChevronDownIcon from "@healing-icons/react/outline/chevron-down"
import ChevronUpIcon from "@healing-icons/react/outline/chevron-up"
import MinusIcon from "@healing-icons/react/outline/minus"
import PlusIcon from "@healing-icons/react/outline/plus"

import { FieldSide, leftByClosing, onLeave, useGroupRef } from "@/registry/healing/lib/field-scope"
import { useFormValue, useFreshInput } from "@/registry/healing/lib/form-reset"
import { useLabels, useLocale } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"
import { ButtonRoot } from "@/registry/healing/ui/button-root"

// Number input theo Figma 16821:36515 (docs/mapping/number-input.md).
// Base UI NumberField: ô textbox (aria-roledescription "Number field"), mũi tên lên xuống, Page Up/Down, Home/End; nút tăng giảm tự khoá ở min, max
// và có tên Increase, Decrease, tabindex -1 (ô số đã nhận phím). Base UI ghi sẵn ba chữ này bằng tiếng Anh nên phải truyền đè.
// Nút vẽ bằng ButtonRoot: trình đọc màn hình đặt focus lên nút, bấm tới min, max thì nút khoá mà focus không rơi.
// controls horizontal: nút − và + hai bên (Icon button tertiary cùng size), số căn giữa.
// controls vertical: hai mũi tên chồng nhau bên phải, ngăn bằng viền border-control.
// Khung như Input: bg-primary, viền border-control, shadow-xs, bo 8; focus viền 2 border-brand và focus ring.

const LABELS = { decrease: "Decrease", increase: "Increase", field: "Number field" }

type NumberInputSize = "xs" | "sm" | "md" | "lg"
type NumberInputControls = "horizontal" | "vertical"

const FRAME = [
  "group/number-input relative flex w-full min-w-0 items-stretch rounded-md bg-primary text-primary shadow-xs",
  "inset-ring inset-ring-(--color-border-control) transition-[box-shadow] duration-100",
  "hover:inset-ring-(--color-border-control-hover)",
  "has-[input:focus]:inset-ring-2 has-[input:focus]:inset-ring-(--color-border-brand) has-[input:focus]:shadow-focus-ring-shadow-xs",
  // Lỗi: invalid, aria-invalid trên ô, hoặc Field cha đang lỗi.
  "data-invalid:inset-ring-(--color-border-error) data-invalid:hover:inset-ring-(--color-border-error-hover)",
  "data-invalid:has-[input:focus]:inset-ring-(--color-border-error) data-invalid:has-[input:focus]:shadow-focus-ring-error-shadow-xs",
  "in-data-invalid:inset-ring-(--color-border-error) in-data-invalid:hover:inset-ring-(--color-border-error-hover)",
  "in-data-invalid:has-[input:focus]:inset-ring-(--color-border-error) in-data-invalid:has-[input:focus]:shadow-focus-ring-error-shadow-xs",
  // Khoá, chỉ đọc: trỏ vào không đổi viền, kể cả vạch ngăn của nút tăng giảm (hover-off).
  "data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:hover-off",
  "data-readonly:bg-secondary data-readonly:shadow-none data-readonly:hover-off",
]

// Cao 32, 36, 40, 44 như Input; chữ sm (xs, sm), md (md, lg).
const HEIGHT: Record<NumberInputSize, string> = { xs: "h-8", sm: "h-9", md: "h-10", lg: "h-11" }
const TEXT: Record<NumberInputSize, string> = { xs: "text-sm", sm: "text-sm", md: "text-md", lg: "text-md" }
const PAD: Record<NumberInputSize, string> = { xs: "px-md", sm: "px-xl", md: "px-xl", lg: "px-xl" }

// Nút − và +: vuông bằng chiều cao, icon 16 (xs), 20 (sm, md, lg) như Icon button, fg-quaternary; hover nền bg-primary_hover.
const SIDE_BUTTON: Record<NumberInputSize, string> = {
  xs: "w-8 [&_svg]:size-4",
  sm: "w-9 [&_svg]:size-5",
  md: "w-10 [&_svg]:size-5",
  lg: "w-11 [&_svg]:size-5",
}

// Cột mũi tên: rộng 28 (lg 30), icon 12 (lg 14). Hai mũi tên quay vào vạch ngăn, cách giữa vạch 2 px (lg 4), như Figma;
// --stack-pad trừ nửa vạch để icon rơi đúng pixel.
const STACK: Record<NumberInputSize, string> = {
  xs: "w-7 [--stack-pad:1.5px] [&_svg]:size-3",
  sm: "w-7 [--stack-pad:1.5px] [&_svg]:size-3",
  md: "w-7 [--stack-pad:1.5px] [&_svg]:size-3",
  lg: "w-7.5 [--stack-pad:3.5px] [&_svg]:size-3.5",
}

const BUTTON = [
  "flex cursor-pointer items-center justify-center text-fg-quaternary outline-none transition-colors",
  "hover:bg-primary-hover hover:text-fg-quaternary-hover",
  "data-disabled:cursor-not-allowed data-disabled:text-fg-disabled data-disabled:hover:bg-transparent data-disabled:hover:text-fg-disabled",
  "group-data-readonly/number-input:pointer-events-none group-data-readonly/number-input:text-fg-disabled",
]

type NumberInputProps = Omit<NumberFieldPrimitive.Root.Props, "className" | "render"> & {
  className?: string
  /** Cách viết số. Mặc định theo LabelsProvider, không có thì "en-US". */
  locale?: NumberFieldPrimitive.Root.Props["locale"]
  /** xs · sm · md · lg: cao 32, 36, 40, 44 như Input. Mặc định md. */
  size?: NumberInputSize
  /** horizontal: nút − và + hai bên (mặc định). vertical: mũi tên lên xuống bên phải. */
  controls?: NumberInputControls
  /** Giá trị sai: viền lỗi, aria-invalid. Kèm aria-describedby trỏ dòng lỗi (Field làm sẵn). */
  invalid?: boolean
  /** Chữ gợi ý khi ô trống. */
  placeholder?: string
  /** Thuộc tính khác của thẻ input (inputMode, autoComplete...). Tên, gợi ý (aria-*) thì đặt thẳng lên NumberInput. */
  inputProps?: NumberFieldPrimitive.Input.Props
  /** Tên nút giảm, tăng. Mặc định Decrease, Increase, hoặc theo LabelsProvider. */
  decrementLabel?: string
  incrementLabel?: string
}

function NumberInput({
  className,
  size = "md",
  controls = "horizontal",
  invalid,
  placeholder,
  inputProps,
  decrementLabel,
  incrementLabel,
  locale,
  value,
  defaultValue,
  onValueChange,
  onValueCommitted,
  "aria-label": label,
  "aria-labelledby": labelledBy,
  "aria-describedby": describedBy,
  onBlur,
  ref,
  ...props
}: NumberInputProps) {
  const labels = useLabels("number-input", LABELS)
  const field = useFormValue<number | null, HTMLDivElement>(ref, value, defaultValue, null)
  const fresh = useFreshInput(field.ref)
  const own = useGroupRef(fresh.ref)
  const sharedLocale = useLocale()
  const horizontal = controls === "horizontal"
  const input = (
    <NumberFieldPrimitive.Input
      data-slot="number-input-control"
      placeholder={placeholder}
      aria-invalid={invalid ? true : undefined}
      aria-roledescription={labels.field}
      aria-label={label}
      aria-describedby={describedBy}
      // Truyền undefined là xoá mất nhãn của Field.
      {...(labelledBy && { "aria-labelledby": labelledBy })}
      {...inputProps}
      className={cn(
        "w-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-placeholder disabled:cursor-not-allowed",
        TEXT[size],
        horizontal ? "px-md text-center" : PAD[size],
        inputProps?.className
      )}
    />
  )
  return (
    <FieldSide auto="entry">
      <NumberFieldPrimitive.Root
        key={fresh.key}
        data-slot="number-input"
        data-size={size}
        data-controls={controls}
        locale={locale ?? sharedLocale}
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
        <NumberFieldPrimitive.Group
          data-slot="number-input-group"
          data-invalid={invalid ? true : undefined}
          className={cn(FRAME, HEIGHT[size], className)}
        >
          {horizontal ? (
            <>
              <NumberFieldPrimitive.Decrement
                data-slot="number-input-decrement"
                render={<ButtonRoot />}
                aria-label={decrementLabel ?? labels.decrease}
                className={cn(BUTTON, SIDE_BUTTON[size], "rounded-s-md")}
              >
                <MinusIcon aria-hidden="true" />
              </NumberFieldPrimitive.Decrement>
              {input}
              <NumberFieldPrimitive.Increment
                data-slot="number-input-increment"
                render={<ButtonRoot />}
                aria-label={incrementLabel ?? labels.increase}
                className={cn(BUTTON, SIDE_BUTTON[size], "rounded-e-md")}
              >
                <PlusIcon aria-hidden="true" />
              </NumberFieldPrimitive.Increment>
            </>
          ) : (
            <>
              {input}
              <span
                data-slot="number-input-stepper"
                className={cn(
                  "flex shrink-0 flex-col border-s border-(--color-border-control) group-hover/number-input:border-(--color-border-control-hover)",
                  STACK[size]
                )}
              >
                <NumberFieldPrimitive.Increment
                  data-slot="number-input-increment"
                  render={<ButtonRoot />}
                  aria-label={incrementLabel ?? labels.increase}
                  className={cn(BUTTON, "flex-1 items-end rounded-se-md pb-(--stack-pad)")}
                >
                  <ChevronUpIcon aria-hidden="true" />
                </NumberFieldPrimitive.Increment>
                <span aria-hidden="true" className="h-px bg-(--color-border-control) group-hover/number-input:bg-(--color-border-control-hover)" />
                <NumberFieldPrimitive.Decrement
                  data-slot="number-input-decrement"
                  render={<ButtonRoot />}
                  aria-label={decrementLabel ?? labels.decrease}
                  className={cn(BUTTON, "flex-1 items-start rounded-ee-md pt-(--stack-pad)")}
                >
                  <ChevronDownIcon aria-hidden="true" />
                </NumberFieldPrimitive.Decrement>
              </span>
            </>
          )}
        </NumberFieldPrimitive.Group>
      </NumberFieldPrimitive.Root>
    </FieldSide>
  )
}

export { NumberInput }
export type { NumberInputProps, NumberInputSize, NumberInputControls }
