"use client"

import * as React from "react"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"
import CircleWarningIcon from "@healing-icons/react/outline/circle-warning"

import { FieldPart, FieldSide, onLeave, useFieldGroup, useGroupRef } from "@/registry/healing/lib/field-scope"
import { useFormValue } from "@/registry/healing/lib/form-reset"
import { asWritten } from "@/registry/healing/lib/inline-text"
import { cn } from "@/registry/healing/lib/utils"
import { ColorSwatch } from "@/registry/healing/ui/color-swatch"
import { labelVariants } from "@/registry/healing/ui/label"

// Figma Color swatch group (18862:8404), bảng ánh xạ docs/mapping/color-swatch-group.md.
// Hàng ô màu chọn một: radiogroup có tên từ nhãn, mỗi ô là radio có tên màu; tự xuống dòng, khe 8.

type ColorSwatchGroupSize = "sm" | "md" | "lg"

// Ô Color swatch md 20 · lg 24 · xl 28.
const SWATCH: Record<ColorSwatchGroupSize, string> = { sm: "size-5", md: "size-6", lg: "size-7" }
const SizeContext = React.createContext<ColorSwatchGroupSize>("sm")

type ColorSwatchGroupProps = Omit<RadioGroupPrimitive.Props, "className" | "render"> & {
  className?: string
  /** sm (ô 20, mặc định) · md (24) · lg (28). */
  size?: ColorSwatchGroupSize
  /** Nhãn trên hàng ô (Figma showLabel); là tên của radiogroup. Không có nhãn thì đặt trong Field có FieldLabel, hoặc aria-label. */
  label?: React.ReactNode
  /** Dòng gợi ý dưới hàng ô (Figma showHint); khi invalid là dòng lỗi có icon. */
  hint?: React.ReactNode
  invalid?: boolean
}

function ColorSwatchGroup({
  size = "sm",
  label,
  hint,
  invalid = false,
  className,
  value,
  defaultValue,
  onValueChange,
  onBlur,
  ref,
  children,
  ...props
}: ColorSwatchGroupProps) {
  const labelId = React.useId()
  const hintId = React.useId()
  const field = useFormValue<unknown, HTMLDivElement>(ref, value, defaultValue, null)
  const own = useGroupRef(field.ref)
  useFieldGroup(label == null)
  return (
    <SizeContext.Provider value={size}>
      <div data-slot="color-swatch-group" data-size={size} data-invalid={invalid || undefined} className={cn("flex min-w-0 flex-col gap-xl", className)}>
        {label != null && (
          <span id={labelId} className={cn(labelVariants({ size: "sm" }), "w-fit")}>
            {asWritten(label)}
          </span>
        )}
        <FieldSide auto="entry">
          <RadioGroupPrimitive
            // Chỉ đặt khi có: viết undefined là xoá mất nhãn của Field.
            {...(label != null && { "aria-labelledby": labelId })}
            {...(hint != null && { "aria-describedby": hintId })}
            aria-invalid={invalid || undefined}
            className="flex flex-wrap gap-md"
            {...props}
            value={field.value}
            onValueChange={field.change(onValueChange)}
            ref={own}
            onBlur={onLeave(onBlur)}
          >
            {children}
          </RadioGroupPrimitive>
        </FieldSide>
        {hint != null && (
          <p id={hintId} className={cn("flex items-start gap-xs text-xs", invalid ? "text-error-primary" : "text-tertiary")}>
            {invalid && (
              <span aria-hidden="true" className="flex h-lh shrink-0 items-center text-fg-error-secondary">
                <CircleWarningIcon className="size-4" />
              </span>
            )}
            <span>{asWritten(hint)}</span>
          </p>
        )}
      </div>
    </SizeContext.Provider>
  )
}

type ColorSwatchGroupItemProps = Omit<RadioPrimitive.Root.Props, "className" | "color"> & {
  className?: string
  /** Màu của ô (biến CSS như var(--color-utility-blue-600) hoặc mã màu). */
  color: string
  /** Tên màu đọc cho trình đọc (Blue). Bắt buộc: màu không là tín hiệu duy nhất. */
  name: string
}

/**
 * Một ô màu (Figma Color swatch type default). hover: quầng alpha-black-10 dày 4 · chọn: vòng fg-primary 2 cách ô 2 ·
 * focus: vòng focus-ring (ngoài vòng chọn khi đã chọn).
 */
function ColorSwatchGroupItem({ color, name, className, ...props }: ColorSwatchGroupItemProps) {
  const size = React.useContext(SizeContext)
  return (
    <FieldPart>
      <RadioPrimitive.Root
        data-slot="color-swatch-group-item"
        aria-label={name}
        className={cn(
          "group/swatch flex shrink-0 items-center justify-center rounded-full outline-none",
          "data-checked:shadow-[0_0_0_2px_var(--color-bg-primary),0_0_0_4px_var(--color-fg-primary)]",
          // Tương phản cao không vẽ bóng: vòng chọn là outline Highlight 2 px, đang focus thì dày 4 px. Viết [2px] vì outline-2
          // khi focus nhường cho vòng focus chung (forced-colors.css), dày đúng bằng vòng chọn nên không thấy khác.
          "forced-colors:data-checked:outline-[2px] forced-colors:data-checked:outline-offset-2 forced-colors:data-checked:outline-solid forced-colors:data-checked:outline-[Highlight]",
          "forced-colors:data-checked:focus-visible:outline-4 forced-colors:data-checked:focus-visible:outline-solid",
          "not-data-checked:not-data-disabled:hover:shadow-[0_0_0_4px_var(--color-alpha-black-10)]",
          "not-data-checked:focus-visible:shadow-focus-ring",
          "data-checked:focus-visible:shadow-[0_0_0_2px_var(--color-bg-primary),0_0_0_4px_var(--color-fg-primary),0_0_0_6px_var(--color-focus-ring)]",
          "data-disabled:cursor-not-allowed data-disabled:opacity-50",
          SWATCH[size],
          className,
        )}
        {...props}
      >
        <ColorSwatch color={color} className="size-full not-group-data-disabled/swatch:group-hover/swatch:after:inset-ring-(--color-alpha-black-20)" />
      </RadioPrimitive.Root>
    </FieldPart>
  )
}

export { ColorSwatchGroup, ColorSwatchGroupItem }
export type { ColorSwatchGroupItemProps, ColorSwatchGroupProps, ColorSwatchGroupSize }
