"use client"

import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import { Field, FieldContent, FieldContext, FieldDescription, FieldItem, FieldLabel } from "@/registry/healing/ui/field"

// Figma: Checkbox card (16799:809), Radio card (124:2838), Switch card (17128:16341). Bảng ánh xạ: docs/mapping/choice-card.md.
// Ba set chỉ khác control bên trong: một ChoiceCard bọc Checkbox, RadioGroupItem hoặc Switch (như Field Choice Card của shadcn).
// Dựng trên FieldItem: nhãn nối với control, mô tả nối bằng aria-describedby; nhãn phủ cả thẻ nên bấm đâu cũng chọn.

type ChoiceCardSize = "sm" | "md"

type ChoiceCardProps = Omit<React.ComponentProps<typeof FieldItem>, "children" | "size" | "title"> & {
  /** Control bên trong: <Checkbox />, <RadioGroupItem value="…" /> hoặc <Switch />. */
  control: React.ReactElement
  /** Tiêu đề, là tên đọc của control. */
  title: React.ReactNode
  /** Chữ phụ sau tiêu đề (text-tertiary), ví dụ giá. */
  subtext?: React.ReactNode
  /** Badge sau tiêu đề. */
  badge?: React.ReactNode
  /** Mô tả dưới tiêu đề, nối vào control bằng aria-describedby. */
  description?: React.ReactNode
  /** Phần đầu thẻ: Featured icon md, Avatar md, icon thẻ thanh toán. */
  icon?: React.ReactNode
  /** sm: chữ Text sm, control 16 · md: chữ Text md, control 20 (thường dùng). Mặc định md. */
  size?: ChoiceCardSize
  /** start: control bên trái (mặc định khi không có icon) · end: bên phải (mặc định khi có icon; Switch luôn nên end). */
  controlPosition?: "start" | "end"
}

/**
 * Thẻ chọn: một lựa chọn có tiêu đề, mô tả, icon; cả thẻ là vùng bấm. Chọn: viền border-brand 2.
 * Nhiều thẻ chọn một đặt trong RadioGroup, chọn nhiều trong CheckboxGroup; thẻ bật tắt ngay dùng Switch.
 */
function ChoiceCard({
  className,
  control,
  title,
  subtext,
  badge,
  description,
  icon,
  size = "md",
  controlPosition,
  ...props
}: ChoiceCardProps) {
  const { inRoot } = React.useContext(FieldContext)
  const position = controlPosition ?? (icon ? "end" : "start")
  const ctrl = (
    <span
      data-slot="choice-card-control"
      className={cn(
        "relative z-10 flex shrink-0 items-center",
        size === "md" ? "min-h-6" : "min-h-5",
        // Rê chuột lên thẻ thì control cũng hiện hover (Figma Radio card, Checkbox card state=hover).
        "group-hover/choice-card:[&>:not([data-checked]):not([data-disabled]):not([aria-invalid])]:inset-ring-(--color-border-control-hover)",
        "group-hover/choice-card:[&>[data-checked]:not([data-disabled]):not([aria-invalid])]:bg-brand-control-hover"
      )}
    >
      {React.isValidElement<{ size?: string }>(control) && control.props.size === undefined
        ? React.cloneElement(control, { size: size === "md" ? "md" : "sm" })
        : control}
    </span>
  )
  const card = (
    <FieldItem
      data-slot="choice-card"
      data-size={size}
      size={size}
      className={cn(
        "group/choice-card relative isolate items-start rounded-xl bg-primary p-2xl transition-[box-shadow,background-color] duration-100 motion-reduce:transition-none",
        "inset-ring inset-ring-(--color-border-secondary)",
        "has-data-checked:inset-ring-2 has-data-checked:inset-ring-(--color-border-brand)",
        "has-focus-visible:shadow-focus-ring",
        "data-disabled:bg-disabled-subtle data-disabled:inset-ring-(--color-border-disabled-subtle)",
        "has-data-disabled:bg-disabled-subtle has-data-disabled:inset-ring-(--color-border-disabled-subtle)",
        size === "md" ? "gap-xl" : "gap-md",
        className
      )}
      {...props}
    >
      {position === "start" && ctrl}
      {icon && (
        <span data-slot="choice-card-icon" className="flex shrink-0">
          {icon}
        </span>
      )}
      <FieldContent className={size === "md" ? "gap-xxs" : "gap-0"}>
        <FieldLabel
          subtext={subtext}
          badge={badge}
          // Nhãn phủ cả thẻ (lớp ::after) để bấm chỗ nào cũng chọn; control nằm trên (z-10) vẫn bấm trực tiếp được.
          className="cursor-pointer text-secondary after:absolute after:inset-0 after:rounded-[inherit] after:content-[''] in-data-disabled:cursor-not-allowed"
        >
          {title}
        </FieldLabel>
        {description && <FieldDescription>{description}</FieldDescription>}
      </FieldContent>
      {position === "end" && ctrl}
    </FieldItem>
  )
  // Đứng riêng (thường là Switch card, ngoài CheckboxGroup, RadioGroup): Field.Item cần Field.Root bao ngoài.
  return inRoot ? card : <Field className="w-auto">{card}</Field>
}

export { ChoiceCard }
export type { ChoiceCardProps, ChoiceCardSize }
