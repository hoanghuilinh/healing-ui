"use client"

import { CheckboxGroup as CheckboxGroupPrimitive } from "@base-ui/react/checkbox-group"

import { CheckboxSizeContext } from "@/registry/healing/lib/choice-size"
import { useFormValue } from "@/registry/healing/lib/form-reset"
import { choiceGroupVariants, FieldChoices } from "@/registry/healing/ui/field"

// Checkbox group theo Figma Checkbox group 17010:1050 (docs/mapping/checkbox-group.md).
// Như Base UI (handbook Forms): Fieldset vẽ thành CheckboxGroup (FieldChoices); mỗi lựa chọn
// là FieldItem (Field.Item) chứa Checkbox và FieldLabel. Nhãn nhóm FieldLegend, gợi ý và lỗi FieldDescription,
// FieldError đặt cuối; hoặc đặt cả nhóm trong Field. invalid, disabled của nhóm Base UI tự áp cho mọi ô.

type CheckboxGroupProps = Omit<CheckboxGroupPrimitive.Props, "className" | "render"> & {
  className?: string
  /** vertical (mặc định) · horizontal · responsive (dọc dưới 768 px, ngang từ 768 px). */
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
 * (Checkbox parent). Con: FieldLegend, các FieldItem (Checkbox value + FieldLabel), FieldDescription, FieldError. Trong Field thì
 * nhãn, gợi ý, lỗi, name của Field áp cho cả nhóm.
 */
function CheckboxGroup({
  className,
  orientation = "vertical",
  size = "sm",
  invalid,
  disabled,
  name,
  value,
  defaultValue,
  onValueChange,
  onBlur,
  ref,
  children,
  ...props
}: CheckboxGroupProps) {
  const { ref: box, ...field } = useFormValue<string[], HTMLDivElement>(ref, value, defaultValue, [])
  return (
    <CheckboxSizeContext.Provider value={size}>
      <FieldChoices
        data-slot="checkbox-group"
        name={name}
        invalid={invalid}
        disabled={disabled}
        orientation={orientation}
        size={size}
        className={className}
        ref={box}
        onBlur={onBlur}
        render={(fieldset: Omit<React.ComponentProps<"div">, "defaultValue">) => (
          <CheckboxGroupPrimitive
            {...fieldset}
            disabled={disabled}
            {...props}
            value={field.value}
            onValueChange={field.change(onValueChange)}
          />
        )}
      >
        {children}
      </FieldChoices>
    </CheckboxSizeContext.Provider>
  )
}

/** Giữ tên cũ (Stable): bố cục nhóm nay dùng chung với RadioGroup, ở Field. */
const checkboxGroupVariants = choiceGroupVariants

export { CheckboxGroup, checkboxGroupVariants }
export type { CheckboxGroupProps }
