"use client"

import * as React from "react"
import { CheckboxGroup as CheckboxGroupPrimitive } from "@base-ui/react/checkbox-group"
import { Fieldset as FieldsetPrimitive } from "@base-ui/react/fieldset"
import { cva } from "class-variance-authority"

import { cn } from "@/registry/healing/lib/utils"
import { CheckboxSizeContext } from "@/registry/healing/ui/checkbox"
import { Field, FieldContext } from "@/registry/healing/ui/field"

// Checkbox group theo Figma Checkbox group 17010:1050 (docs/mapping/checkbox-group.md, Linh duyệt trang so sánh
// 13 mục 16/12/2026). Như Base UI (handbook Forms): Field.Root bọc Fieldset vẽ thành CheckboxGroup; mỗi lựa chọn
// là FieldItem (Field.Item) chứa Checkbox và FieldLabel. Nhãn nhóm FieldLegend, gợi ý và lỗi FieldDescription,
// FieldError đặt cuối. invalid, disabled của nhóm Base UI tự áp cho mọi ô.

// Xếp ngang: nhóm rộng bằng hàng ô như Figma (gợi ý dài thì xuống dòng). Nhãn nhóm, gợi ý, lỗi rộng 0 và
// min-width 100% để không cộng bề rộng; margin-right âm bằng khoảng cách ngang để không cộng khoảng cách.
const ROW_FULL =
  "[&>[data-slot=field-legend]]:w-0 [&>[data-slot=field-legend]]:min-w-full [&>[data-slot=field-legend]]:-mr-2xl [&>[data-slot=field-description]]:w-0 [&>[data-slot=field-description]]:min-w-full [&>[data-slot=field-description]]:-mr-2xl [&>[data-slot=field-error]]:w-0 [&>[data-slot=field-error]]:min-w-full [&>[data-slot=field-error]]:-mr-2xl"
const ROW_FULL_SM =
  "sm:[&>[data-slot=field-legend]]:w-0 sm:[&>[data-slot=field-legend]]:min-w-full sm:[&>[data-slot=field-legend]]:-mr-2xl sm:[&>[data-slot=field-description]]:w-0 sm:[&>[data-slot=field-description]]:min-w-full sm:[&>[data-slot=field-description]]:-mr-2xl sm:[&>[data-slot=field-error]]:w-0 sm:[&>[data-slot=field-error]]:min-w-full sm:[&>[data-slot=field-error]]:-mr-2xl"

const checkboxGroupVariants = cva(
  [
    "flex min-w-0 border-0 p-0",
    // Nhãn nhóm, gợi ý, lỗi luôn chiếm cả hàng (khi xếp ngang các mục nằm chung hàng).
    "[&>[data-slot=field-legend]]:basis-full [&>[data-slot=field-description]]:basis-full [&>[data-slot=field-error]]:basis-full",
  ],
  {
    variants: {
      // Figma: dọc cách 12 px (spacing-xl), ngang 16 px (spacing-2xl); nhãn nhóm, khối ô, gợi ý cách 12 px.
      orientation: {
        vertical: "flex-col gap-xl",
        horizontal: ["flex-row flex-wrap items-start gap-x-2xl gap-y-xl", ROW_FULL],
        // Dọc trên màn hình hẹp (Figma: mobile dùng vertical), ngang từ 640 px.
        responsive: ["flex-col gap-xl sm:flex-row sm:flex-wrap sm:items-start sm:gap-x-2xl", ROW_FULL_SM],
      },
    },
    defaultVariants: { orientation: "vertical" },
  }
)

// Cỡ chữ gợi ý, lỗi của nhóm (Figma .Hint text): sm 12 px, md 14 px.
const HINT = { sm: "sm", md: "md" } as const

function ItemSize({ size, children }: { size: "sm" | "md"; children: React.ReactNode }) {
  const ctx = React.useContext(FieldContext)
  const value = React.useMemo(() => ({ ...ctx, itemSize: size }), [ctx, size])
  return <FieldContext.Provider value={value}>{children}</FieldContext.Provider>
}

type CheckboxGroupProps = Omit<CheckboxGroupPrimitive.Props, "className" | "render"> & {
  className?: string
  /** vertical (mặc định) · horizontal · responsive (dọc dưới 640 px, ngang từ 640 px). */
  orientation?: "vertical" | "horizontal" | "responsive"
  /** sm (mặc định) · md: ô 16, 20 px; nhãn Text sm, md; gợi ý 12, 14 px. Truyền xuống mọi Checkbox, FieldItem. */
  size?: "sm" | "md"
  /** Lỗi: mọi ô viền lỗi, FieldError hiện. */
  invalid?: boolean
  /** Tên gửi kèm form (mỗi ô đã chọn gửi value của ô). */
  name?: string
}

/**
 * Nhóm ô chọn nhiều, giữ giá trị mảng: value, defaultValue, onValueChange; allValues cho ô Chọn tất cả
 * (Checkbox parent). Con: FieldLegend, các FieldItem (Checkbox value + FieldLabel), FieldDescription, FieldError.
 */
function CheckboxGroup({
  className,
  orientation = "vertical",
  size = "sm",
  invalid,
  disabled,
  name,
  children,
  ...props
}: CheckboxGroupProps) {
  return (
    <Field name={name} invalid={invalid} disabled={disabled} size={HINT[size]} className="w-auto gap-0">
      <ItemSize size={size}>
        <CheckboxSizeContext.Provider value={size}>
          <FieldsetPrimitive.Root
            data-slot="checkbox-group"
            data-orientation={orientation}
            data-size={size}
            disabled={disabled}
            className={cn(checkboxGroupVariants({ orientation }), className)}
            render={<CheckboxGroupPrimitive disabled={disabled} {...props} />}
          >
            {children}
          </FieldsetPrimitive.Root>
        </CheckboxSizeContext.Provider>
      </ItemSize>
    </Field>
  )
}

export { CheckboxGroup, checkboxGroupVariants }
export type { CheckboxGroupProps }
