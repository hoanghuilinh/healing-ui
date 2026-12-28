"use client"

import * as React from "react"
import ChevronDownIcon from "@healing-icons/react/outline/chevron-down"

import { asWritten, InlineText, titleWhenCut } from "@/registry/healing/lib/inline-text"
import { useLabels } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"
import { ButtonRoot } from "@/registry/healing/ui/button-root"

// Figma Property field (18561:8443) và .Property value (18561:8442), bảng ánh xạ docs/mapping/property-field.md.
// Một dòng thuộc tính của bản ghi: cột nhãn 128 (icon 20, nhãn, nút thêm), ô giá trị bấm để sửa tại chỗ.

const LABELS = { empty: "Empty" }

const PropertyFieldContext = React.createContext<{ label: React.ReactNode; labelId: string } | null>(null)

function usePropertyField() {
  const ctx = React.useContext(PropertyFieldContext)
  if (!ctx) throw new Error("PropertyFieldValue and PropertyFieldInput must be used inside <PropertyField>.")
  return ctx
}

type PropertyFieldProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Nhãn thuộc tính (Status, Assignee, Due date). Cũng là phần đầu tên của ô giá trị. */
  label: React.ReactNode
  /** Icon 20 trước nhãn (trang trí, ẩn với trình đọc). Figma showIcon, icon. */
  icon?: React.ReactNode
  /** Nút cuối cột nhãn (Figma showAction): ButtonUtility size 3xs tertiary, ví dụ thêm người. */
  action?: React.ReactNode
  /** Ô giá trị: PropertyFieldValue (nút mở picker) hoặc PropertyFieldInput (gõ chữ). */
  children: React.ReactNode
}

function PropertyField({ label, icon, action, className, children, ...props }: PropertyFieldProps) {
  const labelId = React.useId()
  return (
    <PropertyFieldContext.Provider value={{ label, labelId }}>
      <div data-slot="property-field" className={cn("flex w-full min-w-0 items-start gap-md", className)} {...props}>
        <div data-slot="property-field-label" className="flex h-10 w-32 shrink-0 items-center gap-md">
          {icon != null && (
            <span aria-hidden="true" className="flex shrink-0 text-fg-quaternary [&_svg]:size-5">
              {icon}
            </span>
          )}
          <span id={labelId} className="min-w-0 flex-1 truncate text-sm text-tertiary" onPointerEnter={titleWhenCut}>
            {asWritten(label)}
          </span>
          {action}
        </div>
        {children}
      </div>
    </PropertyFieldContext.Provider>
  )
}

// Không viền khi nghỉ, nền bg-primary_hover khi rê, nền bg-primary viền brand 2 và vòng focus khi đang sửa (picker mở).
// Máy cảm ứng: ô gõ là 16 px (typography.css) nên mọi giá trị trong cột cũng 16.
const VALUE_CLASS = [
  "group/property-value flex min-h-10 min-w-0 flex-1 items-center gap-sm rounded-md px-xl py-xs text-start text-sm text-primary outline-none pointer-coarse:text-md",
  "transition-colors duration-100 motion-reduce:transition-none",
  "hover:bg-primary-hover",
  "focus-visible:bg-primary focus-visible:inset-ring-2 focus-visible:inset-ring-(--color-border-brand) focus-visible:shadow-focus-ring-shadow-xs",
  "aria-expanded:bg-primary aria-expanded:inset-ring-2 aria-expanded:inset-ring-(--color-border-brand) aria-expanded:shadow-focus-ring-shadow-xs",
  // Đang giữ focus lúc bị khoá thì nền của vòng focus vẫn đứng yên khi trỏ vào.
  "disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-transparent data-disabled:cursor-not-allowed data-disabled:opacity-50 not-focus-visible:data-disabled:hover:bg-transparent",
]

type PropertyFieldValueProps = Omit<React.ComponentProps<"button">, "type"> & {
  /** select: hiện chevron 16 khi rê, focus, mở; màn cảm ứng thì luôn hiện. Mặc định text (chữ, ngày, status, người, tag). */
  type?: "text" | "select"
  /** Chữ khi trống. Mặc định Empty. */
  placeholder?: string
}

/**
 * Ô giá trị là nút mở picker: đặt làm render của MenuTrigger, PopoverTrigger.
 * Tên nút gồm nhãn và giá trị (ví dụ "Status In progress"); trống đọc chữ placeholder.
 */
function PropertyFieldValue({ type = "text", placeholder, className, children, ...props }: PropertyFieldValueProps) {
  const labels = useLabels("property-field", LABELS)
  const { label } = usePropertyField()
  const empty = children == null || children === "" || (Array.isArray(children) && children.length === 0)
  return (
    <ButtonRoot
      data-slot="property-field-value"
      data-type={type}
      data-empty={empty || undefined}
      className={cn(VALUE_CLASS, className)}
      {...props}
    >
      {/* Không dùng aria-labelledby: chữ tắt trong avatar là trang trí nên sẽ bị báo thiếu trong tên nút (WCAG 2.5.3). */}
      <span className="sr-only">{label} </span>
      <span className={cn("flex min-w-0 flex-1 flex-wrap items-center gap-xs", empty && "text-placeholder")}>
        <InlineText>{empty ? (placeholder ?? labels.empty) : children}</InlineText>
      </span>
      {type === "select" && (
        <ChevronDownIcon
          aria-hidden="true"
          className="hidden size-4 shrink-0 text-fg-quaternary not-group-data-disabled/property-value:group-hover/property-value:block group-focus-visible/property-value:block group-aria-expanded/property-value:block [@media(hover:none)]:block"
        />
      )}
    </ButtonRoot>
  )
}

/** Ô giá trị gõ chữ tại chỗ (type text, date dạng chữ): trông như PropertyFieldValue, focus bằng chuột cũng hiện viền. */
function PropertyFieldInput({ className, placeholder, ...props }: React.ComponentProps<"input">) {
  const labels = useLabels("property-field", LABELS)
  const { labelId } = usePropertyField()
  return (
    <input
      data-slot="property-field-input"
      aria-labelledby={labelId}
      placeholder={placeholder ?? labels.empty}
      autoComplete="off"
      className={cn(
        VALUE_CLASS,
        "w-full bg-transparent placeholder:text-placeholder focus:bg-primary focus:inset-ring-2 focus:inset-ring-(--color-border-brand) focus:shadow-focus-ring-shadow-xs",
        className,
      )}
      {...props}
    />
  )
}

export { PropertyField, PropertyFieldInput, PropertyFieldValue }
export type { PropertyFieldProps, PropertyFieldValueProps }
