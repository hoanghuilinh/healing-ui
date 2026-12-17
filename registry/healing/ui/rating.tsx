"use client"

import * as React from "react"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"
import { StarIcon } from "@healing-icons/react/fill"
import { StarIcon as StarOutlineIcon } from "@healing-icons/react"
import { cva } from "class-variance-authority"

import { cn } from "@/registry/healing/lib/utils"

// Rating theo Figma Rating 16521:35559 và Rating input 17170:2761 (docs/mapping/rating.md, Claude tự duyệt
// theo CLAUDE.md A13 ngày 17/12/2026). Rating chỉ hiển thị (role img, giá trị lẻ); RatingInput cho người
// dùng chấm (Base UI RadioGroup: role radiogroup, mỗi sao là radio, mũi tên đổi giá trị). Rating field
// là Field + RatingInput (ví dụ trong docs). Rating scale (NPS, cảm xúc) là component khác, làm sau.

type Size = "sm" | "md" | "lg"

// Sao 16, 20, 24 px; Rating: sao cách 2, 2, 4 px; hàng sao cách chữ 6, 6, 8 px (Figma).
const STAR = { sm: "size-4", md: "size-5", lg: "size-6" } as const
const STARS_GAP = { sm: "gap-xxs", md: "gap-xxs", lg: "gap-xs" } as const
const ROW_GAP = { sm: "gap-sm", md: "gap-sm", lg: "gap-md" } as const
const TEXT = { sm: "text-sm", md: "text-sm", lg: "text-md" } as const

// Sao tô: fg-rating (tone default) hoặc fg-primary (neutral); sao rỗng bg-quaternary.
const TONE = { default: "text-fg-rating", neutral: "text-fg-primary" } as const

function formatValue(value: number, locale = "vi-VN") {
  return new Intl.NumberFormat(locale, { maximumFractionDigits: 1, minimumFractionDigits: Number.isInteger(value) ? 0 : 1 }).format(value)
}

type RatingProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Điểm, có thể lẻ (4.3). */
  value: number
  /** Số sao tối đa. Mặc định 5. */
  max?: number
  /** sm (mặc định) · md · lg: sao 16, 20, 24 px. */
  size?: Size
  /** stars (mặc định): hàng sao; compact: một sao + điểm + số lượt (thẻ, danh sách hẹp). */
  type?: "stars" | "compact"
  /** default: sao fg-rating · neutral: sao fg-primary (trang đơn sắc, lời chứng thực). */
  tone?: "default" | "neutral"
  /** Hiện điểm dạng chữ. Mặc định true. */
  showValue?: boolean
  /** Số lượt đánh giá; có thì hiện "(128)" màu text-tertiary. */
  count?: number
  /** Định dạng số (Intl.NumberFormat). Mặc định vi-VN (cố định để server và trình duyệt khớp). */
  locale?: string
  /** Câu đọc thay cho mặc định "Được đánh giá 4,5 trên 5, 128 lượt". */
  label?: string
}

/** Hiển thị điểm đánh giá bằng sao (chỉ đọc). Người dùng chấm điểm: RatingInput. */
function Rating({
  value,
  max = 5,
  size = "sm",
  type = "stars",
  tone = "default",
  showValue = true,
  count,
  locale,
  label,
  className,
  ...props
}: RatingProps) {
  const v = Math.min(Math.max(value, 0), max)
  const text = formatValue(v, locale)
  const countText = count === undefined ? undefined : new Intl.NumberFormat(locale ?? "vi-VN").format(count)
  const name = label ?? `Được đánh giá ${text} trên ${max}${countText ? `, ${countText} lượt` : ""}`
  const star = (cls: string, key?: number) => <StarIcon key={key} aria-hidden className={cn("shrink-0", STAR[size], cls)} />

  return (
    <div
      data-slot="rating"
      data-type={type}
      role="img"
      aria-label={name}
      className={cn("inline-flex items-center", type === "compact" ? "gap-xs" : ROW_GAP[size], TEXT[size], className)}
      {...props}
    >
      {type === "compact" ? (
        star(TONE[tone])
      ) : (
        // Hai lớp sao chồng nhau: lớp rỗng bg-quaternary, lớp tô cắt theo phần trăm (đọc được giá trị lẻ).
        <span className="relative inline-flex">
          <span className={cn("inline-flex", STARS_GAP[size], "text-(--color-bg-quaternary)")}>
            {Array.from({ length: max }, (_, i) => star("", i))}
          </span>
          <span
            data-slot="rating-fill"
            className={cn("absolute inset-y-0 left-0 inline-flex overflow-hidden", STARS_GAP[size], TONE[tone])}
            style={{ width: `${(v / max) * 100}%` }}
          >
            {Array.from({ length: max }, (_, i) => star("", i))}
          </span>
        </span>
      )}
      {showValue && <span className="font-semibold text-primary tabular-nums">{text}</span>}
      {countText !== undefined && <span className="text-tertiary tabular-nums">({countText})</span>}
    </div>
  )
}

const ratingInputVariants = cva(
  [
    "inline-flex w-fit rounded-md outline-none",
    // Vòng focus quanh cả nhóm (Figma state focused, Q79).
    "has-focus-visible:shadow-focus-ring aria-invalid:has-focus-visible:shadow-focus-ring-error",
    "data-disabled:opacity-50",
  ],
  {
    variants: {
      size: { sm: "", md: "", lg: "" },
    },
    defaultVariants: { size: "md" },
  }
)

type RatingInputProps = Omit<RadioGroupPrimitive.Props, "className" | "value" | "defaultValue" | "onValueChange" | "render"> & {
  className?: string
  /** Giá trị 0 đến max, 0 là chưa chấm (có điều khiển). */
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  /** Số sao. Mặc định 5. */
  max?: number
  /** sm · md (mặc định) · lg: sao 16, 20, 24 px, mỗi sao có vùng bấm sao + 4 px. sm dưới 24 px: chỉ dùng trong bảng dày trên desktop. */
  size?: Size
  /** Lỗi: sao rỗng viền border-error, aria-invalid. */
  invalid?: boolean
  /** Tên từng sao. Mặc định "1 sao"… */
  getItemLabel?: (value: number) => string
}

/** Chấm sao (Base UI RadioGroup): role radiogroup, mỗi sao là radio, mũi tên đổi giá trị. Cần tên: aria-label hoặc Field + FieldLabel. */
function RatingInput({
  value,
  defaultValue = 0,
  onValueChange,
  max = 5,
  size = "md",
  invalid,
  disabled,
  readOnly,
  getItemLabel = (n) => `${n} sao`,
  className,
  ...props
}: RatingInputProps) {
  const [inner, setInner] = React.useState(defaultValue)
  const current = value ?? inner
  const [hover, setHover] = React.useState<number | null>(null)
  const shown = hover ?? current
  const interactive = !disabled && !readOnly

  return (
    <RadioGroupPrimitive
      data-slot="rating-input"
      value={current > 0 ? String(current) : null}
      onValueChange={(v) => {
        const n = Number(v)
        if (value === undefined) setInner(n)
        onValueChange?.(n)
      }}
      disabled={disabled}
      readOnly={readOnly}
      aria-invalid={invalid || undefined}
      className={cn(ratingInputVariants({ size }), className)}
      onMouseLeave={() => setHover(null)}
      {...props}
    >
      {Array.from({ length: max }, (_, i) => {
        const n = i + 1
        const filled = n <= shown
        return (
          <RadioPrimitive.Root
            key={n}
            value={String(n)}
            aria-label={getItemLabel(n)}
            aria-invalid={invalid || undefined}
            onMouseEnter={interactive ? () => setHover(n) : undefined}
            className={cn(
              "group/star relative inline-flex cursor-pointer items-center justify-center p-xxs outline-none",
              "data-disabled:cursor-not-allowed data-readonly:cursor-default"
            )}
          >
            <StarIcon
              aria-hidden
              className={cn(
                STAR[size],
                "transition-colors duration-100 motion-reduce:transition-none",
                filled ? "text-fg-rating" : "text-(--color-bg-quaternary)"
              )}
            />
            {/* Luôn vẽ rồi ẩn bằng class: gỡ phần tử ngay khi rê chuột làm mất sự kiện click. */}
            {invalid && (
              <StarOutlineIcon
                aria-hidden
                className={cn("pointer-events-none absolute", STAR[size], "text-(--color-border-error)", filled && "invisible")}
              />
            )}
          </RadioPrimitive.Root>
        )
      })}
    </RadioGroupPrimitive>
  )
}

export { Rating, RatingInput, ratingInputVariants }
export type { RatingInputProps, RatingProps }
