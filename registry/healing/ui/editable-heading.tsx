"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { useFieldSizing } from "@/registry/healing/lib/field-sizing"
import { useFormReset } from "@/registry/healing/lib/form-reset"
import { useLabels } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"

// Figma Editable heading (18559:306234): chữ thường, bấm vào thành ô nhập; đệm 4 dọc 8 ngang, bo radius-md.
const editableHeadingVariants = cva(
  [
    "block w-full resize-none field-sizing-content overflow-hidden rounded-md bg-transparent px-md py-xs font-semibold text-primary outline-none",
    "placeholder:text-placeholder transition-colors duration-100 motion-reduce:transition-none",
    "enabled:hover:bg-primary-hover read-only:hover:bg-transparent",
    "focus:bg-primary focus:inset-ring-2 focus:inset-ring-(--color-border-brand) focus:shadow-focus-ring-shadow-xs",
    "disabled:cursor-not-allowed disabled:text-disabled",
  ],
  {
    variants: {
      size: {
        h1: "text-display-sm",
        h2: "text-display-xs",
        h3: "text-xl",
      },
    },
    defaultVariants: { size: "h1" },
  },
)

const LABELS = { placeholder: "Untitled" }

type EditableHeadingProps = Omit<
  React.ComponentProps<"textarea">,
  "value" | "defaultValue" | "onChange" | "size" | "rows"
> &
  VariantProps<typeof editableHeadingVariants> & {
    /** Giá trị đã lưu (điều khiển). */
    value?: string
    defaultValue?: string
    /** Gọi khi lưu (Enter hoặc rời ô) với giá trị đã cắt khoảng trắng; không gọi khi rỗng hay không đổi. */
    onValueChange?: (value: string) => void
    /** Gọi khi Esc huỷ, hoặc rời ô khi trống (giữ giá trị cũ). */
    onCancel?: () => void
    /** Bọc trong thẻ h1 đến h6 để giữ cấu trúc tiêu đề của trang. Bỏ trống thì không bọc. */
    level?: 1 | 2 | 3 | 4 | 5 | 6
  }

function EditableHeading({
  value,
  defaultValue = "",
  onValueChange,
  onCancel,
  size,
  level,
  placeholder,
  className,
  onFocus,
  onKeyDown,
  onBlur,
  ref,
  ...props
}: EditableHeadingProps) {
  const labels = useLabels("editable-heading", LABELS)
  const controlled = value !== undefined
  const [inner, setInner] = React.useState(defaultValue)
  const saved = controlled ? value : inner
  const [draft, setDraft] = React.useState(saved)
  const editing = React.useRef(false)
  const cancelled = React.useRef(false)
  const box = useFieldSizing(
    useFormReset(ref, () => {
      setInner(defaultValue)
      setDraft(controlled ? value : defaultValue)
    }, value)
  )

  // Giá trị lưu đổi từ ngoài khi không đang sửa thì cập nhật chữ hiện.
  React.useEffect(() => {
    if (!editing.current) setDraft(saved)
  }, [saved])

  const commit = () => {
    const next = draft.replace(/\s+/g, " ").trim()
    if (!next) {
      setDraft(saved)
      onCancel?.()
      return
    }
    setDraft(next)
    if (next !== saved) {
      if (!controlled) setInner(next)
      onValueChange?.(next)
    }
  }

  const field = (
    <textarea
      ref={box}
      data-slot="editable-heading"
      data-size={size ?? "h1"}
      rows={1}
      spellCheck
      placeholder={placeholder ?? labels.placeholder}
      value={draft}
      onFocus={(e) => {
        editing.current = true
        onFocus?.(e)
      }}
      onChange={(e) => setDraft(e.target.value.replace(/[\r\n]+/g, " "))}
      onKeyDown={(e) => {
        onKeyDown?.(e)
        // Phím của bộ gõ tiếng Nhật, tiếng Trung: Enter lúc này là chốt chữ (Safari báo bằng keyCode 229).
        if (e.defaultPrevented || e.nativeEvent.isComposing || e.keyCode === 229) return
        if (e.key === "Enter") {
          e.preventDefault()
          e.currentTarget.blur()
        } else if (e.key === "Escape") {
          e.preventDefault()
          // Esc chỉ huỷ sửa, không đóng hộp thoại đang chứa tiêu đề: hộp thoại nghe phím ở cả React lẫn document.
          e.stopPropagation()
          e.nativeEvent.stopImmediatePropagation()
          cancelled.current = true
          setDraft(saved)
          onCancel?.()
          e.currentTarget.blur()
        }
      }}
      onBlur={(e) => {
        editing.current = false
        if (cancelled.current) cancelled.current = false
        else commit()
        onBlur?.(e)
      }}
      className={cn(editableHeadingVariants({ size }), className)}
      {...props}
    />
  )

  if (!level) return field
  const Tag = `h${level}` as const
  return <Tag className="m-0">{field}</Tag>
}

export { EditableHeading, editableHeadingVariants }
export type { EditableHeadingProps }
