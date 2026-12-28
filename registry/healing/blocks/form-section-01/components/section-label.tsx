"use client"

import * as React from "react"
import CircleQuestionIcon from "@healing-icons/react/outline/circle-question"

import { cn } from "@/registry/healing/lib/utils"
import { ButtonUtility } from "@/registry/healing/ui/button-utility"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/healing/ui/popover"

// Nhãn của một nhóm trường trong biểu mẫu, trang cài đặt (Figma Section label 5013:376534): tiêu đề Text Semibold, dấu * cùng
// màu với Label, Help icon 16, mô tả tertiary; link cách mô tả 12 (vertical) hoặc nằm bên phải (horizontal, thiếu chỗ thì xuống
// dòng). Nhóm trường nối với tiêu đề bằng aria-labelledby={titleId}.

type SectionLabelProps = Omit<React.ComponentProps<"div">, "title"> & {
  /** id của tiêu đề, để nhóm trường lấy làm tên. */
  titleId: string
  /** sm: chữ Text sm (mặc định) · md: Text md. */
  size?: "sm" | "md"
  title: string
  description?: React.ReactNode
  /**
   * Hiện dấu * sau tiêu đề: khi tiêu đề là nhãn của chính trường đó (nhóm radio, checkbox). Trường có nhãn riêng thì đặt dấu *
   * ở FieldLabel. Trường vẫn cần thuộc tính required.
   */
  required?: boolean
  /** Giải thích thêm trong Help icon. Mở khi rê chuột, bấm hoặc chạm; điều bắt buộc phải biết thì đặt vào description. */
  help?: React.ReactNode
  /** Một hoặc hai Link cỡ sm. */
  actions?: React.ReactNode
  direction?: "vertical" | "horizontal"
}

export function SectionLabel({
  titleId,
  size = "sm",
  title,
  description,
  required = false,
  help,
  actions,
  direction = "vertical",
  className,
  ...props
}: SectionLabelProps) {
  return (
    <div
      data-slot="section-label"
      className={cn(
        "flex print:break-inside-avoid print:break-after-avoid",
        size === "sm" ? "text-sm" : "text-md",
        direction === "vertical"
          ? "flex-col gap-xl"
          : "flex-wrap justify-between gap-x-2xl gap-y-md",
        className
      )}
      {...props}
    >
      <div className="min-w-0">
        <div className="flex items-center">
          <h3 id={titleId} className="font-semibold text-secondary">
            {title}
            {required && (
              <span aria-hidden="true" className="ms-xxs text-error-required">
                *
              </span>
            )}
          </h3>
          {help != null && (
            <Popover>
              <PopoverTrigger
                openOnHover
                render={
                  <ButtonUtility
                    size="4xs"
                    hierarchy="tertiary"
                    icon={<CircleQuestionIcon />}
                    accessibleLabel={`Help: ${title}`}
                    tooltip={false}
                    // Vùng bấm 24 (WCAG 2.5.8), hình vẫn 20.
                    className="after:absolute after:-inset-xxs after:content-[''] forced-colors:ms-xs"
                  />
                }
              />
              <PopoverContent side="top" className="w-70 gap-xxs">
                <PopoverTitle>{title}</PopoverTitle>
                <PopoverDescription>{help}</PopoverDescription>
              </PopoverContent>
            </Popover>
          )}
        </div>
        {description != null && <p className="text-tertiary">{description}</p>}
      </div>
      {actions != null && (
        // Cao bằng dòng tiêu đề, để link thẳng hàng với tiêu đề khi nằm ngang.
        <div
          className={cn(
            "flex max-w-full flex-wrap items-center gap-x-md gap-y-xs self-start",
            size === "sm" ? "min-h-5" : "min-h-6"
          )}
        >
          {actions}
        </div>
      )}
    </div>
  )
}
