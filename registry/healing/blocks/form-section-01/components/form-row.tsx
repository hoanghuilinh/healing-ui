import * as React from "react"

import { SectionLabel } from "@/registry/healing/blocks/form-section-01/components/section-label"

// Một hàng của biểu mẫu: nhãn nhóm rộng 280 bên trái, các trường rộng tối đa 640 bên phải, cách nhau 32. Khối hẹp hơn 896 thì nhãn
// nằm trên các trường.

type FormRowProps = Omit<
  React.ComponentProps<typeof SectionLabel>,
  "titleId" | "size" | "direction" | "className" | "children"
> & {
  /** Tiêu đề có id `${id}-title`. */
  id: string
  /** false: bên trong đã là một nhóm có tên (RadioGroup, CheckboxGroup). */
  group?: boolean
  children: React.ReactNode
}

export function FormRow({
  id,
  group = true,
  children,
  ...label
}: FormRowProps) {
  const titleId = `${id}-title`
  return (
    <div
      role={group ? "group" : undefined}
      aria-labelledby={group ? titleId : undefined}
      className="flex flex-col gap-2xl @4xl:flex-row @4xl:items-start @4xl:gap-5xl"
    >
      <SectionLabel
        titleId={titleId}
        className="@4xl:w-70 @4xl:shrink-0"
        {...label}
      />
      <div className="flex min-w-0 flex-1 flex-col gap-2xl @4xl:max-w-160 @max-4xl:print:basis-auto">
        {children}
      </div>
    </div>
  )
}
