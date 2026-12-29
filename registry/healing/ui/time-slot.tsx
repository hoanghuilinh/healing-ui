"use client"

import * as React from "react"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"

import { FieldPart, FieldSide, onLeave, useFieldGroup, useGroupRef } from "@/registry/healing/lib/field-scope"
import { useFormValue } from "@/registry/healing/lib/form-reset"
import { asWritten } from "@/registry/healing/lib/inline-text"
import { useLabels } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"
import { RIM, RIM_GRADIENT } from "@/registry/healing/ui/button-variants"

// Figma Time slot (19059:58) và .Time slot group (19061:1446), bảng ánh xạ docs/mapping/time-slot.md.
// Ô giờ đặt hẹn: nhóm là radiogroup, ô là radio; giờ đã kín vẫn hiện (disabled) và đọc "unavailable".

const LABELS = { unavailable: "unavailable" }

type TimeSlotSize = "2xs" | "xs"

const SizeContext = React.createContext<TimeSlotSize>("xs")

type TimeSlotGroupProps = Omit<RadioGroupPrimitive.Props, "className" | "render"> & {
  className?: string
  /** column: một cột ngày, ô xếp dọc rộng Fill · wrap: một buổi, ô xuống dòng (mặc định). */
  type?: "column" | "wrap"
  /** 2xs 28 (danh sách dày) · xs 32 (mặc định, khớp Button xs). */
  size?: TimeSlotSize
  /** Tiêu đề nhóm (buổi hoặc đầu cột ngày), cũng là tên của radiogroup. Không có thì lấy nhãn của Field, hoặc đặt aria-label. */
  label?: React.ReactNode
}

function TimeSlotGroup({
  type = "wrap",
  size = "xs",
  label,
  className,
  value,
  defaultValue,
  onValueChange,
  onBlur,
  ref,
  ...props
}: TimeSlotGroupProps) {
  const labelId = React.useId()
  const field = useFormValue<unknown, HTMLDivElement>(ref, value, defaultValue, null)
  const own = useGroupRef(field.ref)
  useFieldGroup(label == null)
  return (
    <SizeContext.Provider value={size}>
      <div data-slot="time-slot-group" data-type={type} className={cn("flex min-w-0 flex-col gap-md", className)}>
        {label != null && (
          <div id={labelId} data-slot="time-slot-group-label" className={cn(type === "wrap" && "text-sm font-semibold text-secondary")}>
            {asWritten(label)}
          </div>
        )}
        <FieldSide auto="entry">
          <RadioGroupPrimitive
            // Chỉ đặt khi có: viết undefined là xoá mất nhãn của Field.
            {...(label != null && { "aria-labelledby": labelId })}
            className={cn(type === "column" ? "flex flex-col gap-md" : "grid grid-cols-[repeat(auto-fill,minmax(6rem,1fr))] gap-md")}
            {...props}
            value={field.value}
            onValueChange={field.change(onValueChange)}
            ref={own}
            onBlur={onLeave(onBlur)}
          />
        </FieldSide>
      </div>
    </SizeContext.Provider>
  )
}

const SLOT_CLASS = [
  "relative inline-flex w-full min-w-24 items-center justify-center rounded-(--button-radius-md) text-sm font-medium whitespace-nowrap outline-none print:break-inside-avoid",
  "transition-colors duration-100 motion-reduce:transition-none",
  RIM,
  RIM_GRADIENT,
  "forced-edge forced-colors:before:hidden",
  // Chưa chọn: nền trắng, viền border-primary 1 phía trong.
  "bg-primary text-secondary before:border before:border-(--color-border-primary)",
  "not-data-disabled:hover:bg-primary-hover not-data-disabled:hover:text-secondary-hover not-data-disabled:hover:before:border-(--color-border-primary-hover)",
  "focus-visible:shadow-focus-ring",
  // Đang chọn: nền brand, viền gradient 2 và bóng skeuomorphic như Button primary.
  "data-checked:bg-brand-solid data-checked:text-on-brand-solid data-checked:shadow-xs-skeuomorphic data-checked:forced-highlight",
  "data-checked:before:border-0 data-checked:before:bg-(image:--gradient-skeuomorphic-border) data-checked:before:p-xxs",
  "data-checked:not-data-disabled:hover:bg-brand-solid-hover data-checked:not-data-disabled:hover:text-on-brand-solid data-checked:focus-visible:shadow-focus-ring-shadow-xs-skeuomorphic",
  // Đã kín: chữ text-disabled, viền border-disabled_subtle; đang chọn mà kín thì nền bg-disabled.
  "data-disabled:cursor-not-allowed data-disabled:text-disabled data-disabled:before:border-(--color-border-disabled-subtle)",
  "data-checked:data-disabled:bg-disabled data-checked:data-disabled:shadow-none data-checked:data-disabled:before:border data-checked:data-disabled:before:bg-none data-checked:data-disabled:before:p-0 data-checked:data-disabled:before:border-(--color-border-disabled)",
]

type TimeSlotProps = Omit<RadioPrimitive.Root.Props, "className"> & {
  className?: string
  /** Chữ đọc thêm khi giờ đã kín (disabled). Mặc định unavailable. */
  unavailableLabel?: string
}

/** Một ô giờ. value là giờ (ví dụ "09:00"); children là chữ hiện (9:00 AM). */
function TimeSlot({ className, children, disabled, unavailableLabel, ...props }: TimeSlotProps) {
  const labels = useLabels("time-slot", LABELS)
  const size = React.useContext(SizeContext)
  return (
    <FieldPart>
      <RadioPrimitive.Root
        data-slot="time-slot"
        data-size={size}
        disabled={disabled}
        className={cn(SLOT_CLASS, size === "2xs" ? "h-7 px-md" : "h-8 px-lg", className)}
        {...props}
      >
        {asWritten(children)}
        {disabled && <span className="sr-only">({unavailableLabel ?? labels.unavailable})</span>}
      </RadioPrimitive.Root>
    </FieldPart>
  )
}

export { TimeSlot, TimeSlotGroup }
export type { TimeSlotGroupProps, TimeSlotProps, TimeSlotSize }
