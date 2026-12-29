"use client"

import * as React from "react"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"
import StarIcon from "@healing-icons/react/fill/star"
import FaceAngryIcon from "@healing-icons/react/outline/face-angry"
import FaceDisappointedIcon from "@healing-icons/react/outline/face-disappointed"
import FaceGrinIcon from "@healing-icons/react/outline/face-grin"
import FaceNeutralIcon from "@healing-icons/react/outline/face-neutral"
import FaceSmileIcon from "@healing-icons/react/outline/face-smile"
import { cva } from "class-variance-authority"

import { FieldPart, FieldSide, onLeave, useFieldDisabled, useFieldGroup, useGroupRef } from "@/registry/healing/lib/field-scope"
import { localeDigits } from "@/registry/healing/lib/digits"
import { useFormValue } from "@/registry/healing/lib/form-reset"
import { asWritten } from "@/registry/healing/lib/inline-text"
import { useLabels, useLocale } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"
import { RIM, RIM_GRADIENT } from "@/registry/healing/ui/button-variants"

// Rating theo Figma Rating 16521:35559 và Rating input 17170:2761 (docs/mapping/rating.md).
// Rating chỉ hiển thị (role img, giá trị lẻ); RatingInput cho người
// dùng chấm (Base UI RadioGroup: role radiogroup, mỗi sao là radio, mũi tên đổi giá trị). Rating field
// là Field + RatingInput (ví dụ trong docs). RatingScale (Figma Rating scale 17170:1086, .Rating scale item
// 17169:1026): thang chọn một mức (NPS 0 đến 10, Likert, mặt cảm xúc), cũng là Base UI RadioGroup.

const LABELS = {
  rated: (value: string, max: number) => `Rated ${value} out of ${max}`,
  reviews: (count: number, text: string) => `${text} ${count === 1 ? "review" : "reviews"}`,
  star: (value: number) => `${value} ${value === 1 ? "star" : "stars"}`,
  /** Chữ của 5 mặt cảm xúc, từ tệ tới tốt. */
  terrible: "Terrible",
  bad: "Bad",
  okay: "Okay",
  good: "Good",
  amazing: "Amazing",
}

type Size = "sm" | "md" | "lg"

// Sao 16, 20, 24 px; Rating: sao cách 2, 2, 4 px; hàng sao cách chữ 6, 6, 8 px (Figma).
const STAR = { sm: "size-4", md: "size-5", lg: "size-6" } as const
const STARS_GAP = { sm: "gap-xxs", md: "gap-xxs", lg: "gap-xs" } as const
const ROW_GAP = { sm: "gap-sm", md: "gap-sm", lg: "gap-md" } as const
const TEXT = { sm: "text-sm", md: "text-sm", lg: "text-md" } as const

// Sao tô: fg-rating (tone default) hoặc fg-primary (neutral); sao rỗng nền bg-quaternary, viền 1 px
// fg-quaternary (Figma star empty; lỗi: viền border-error). Viền là stroke của chính sao, không phình theo cỡ.
const STROKE = "[&_path]:[stroke-width:1] [&_path]:[vector-effect:non-scaling-stroke] [&_path]:[stroke-linejoin:round]"
// Tương phản cao: sao rỗng chỉ còn viền, để khi bị khoá (mọi thứ GrayText) vẫn đọc được điểm.
const EMPTY = cn("text-(--color-bg-quaternary) forced-colors:[&_path]:fill-[Canvas]", STROKE)
const TONE = { default: "text-fg-rating", neutral: "text-fg-primary" } as const

function formatValue(value: number, locale: string) {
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
  /** Định dạng số (Intl.NumberFormat). Mặc định theo LabelsProvider, không có thì "en-US". */
  locale?: string
  /** Câu đọc thay cho mặc định "Rated 4.5 out of 5, 128 reviews". */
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
  locale: localeProp,
  label,
  className,
  ...props
}: RatingProps) {
  const labels = useLabels("rating", LABELS)
  const locale = useLocale(localeProp)
  const v = Math.min(Math.max(value, 0), max)
  const text = formatValue(v, locale)
  const countText = count === undefined ? undefined : new Intl.NumberFormat(locale).format(count)
  const rated = labels.rated(text, max)
  const name = label ?? (count === undefined || countText === undefined ? rated : `${rated}, ${labels.reviews(count, countText)}`)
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
        // Hai lớp sao chồng nhau: lớp rỗng (nền bg-quaternary, viền fg-quaternary), lớp tô cắt theo phần trăm (đọc được giá trị lẻ).
        <span className="relative inline-flex">
          {/* Lớp rỗng cắt bỏ phần đã tô: viền rỗng không lộ ra mép sao tô. */}
          <span
            className={cn("inline-flex", STARS_GAP[size], EMPTY, "stroke-(--color-fg-quaternary)")}
            style={{ clipPath: `inset(0 0 0 ${(v / max) * 100}%)` }}
          >
            {Array.from({ length: max }, (_, i) => star("", i))}
          </span>
          <span
            data-slot="rating-fill"
            className={cn("absolute inset-y-0 start-0 inline-flex overflow-hidden", STARS_GAP[size], TONE[tone])}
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
  /** Tên từng sao. Mặc định "1 star", "2 stars"… */
  getItemLabel?: (value: number) => string
}

/** Số sao thành giá trị của nhóm radio: 0 sao là chưa chọn. */
const starValue = (count: number) => (count > 0 ? String(count) : null)

/** Chấm sao (Base UI RadioGroup): role radiogroup, mỗi sao là radio, mũi tên đổi giá trị. Cần tên: aria-label hoặc Field + FieldLabel. */
function RatingInput({
  value,
  defaultValue = 0,
  onValueChange,
  max = 5,
  size = "md",
  invalid,
  disabled: disabledProp,
  readOnly,
  getItemLabel,
  className,
  onMouseLeave,
  onBlur,
  ref,
  ...props
}: RatingInputProps) {
  const labels = useLabels("rating", LABELS)
  const field = useFormValue<string | null, HTMLDivElement>(
    ref,
    value === undefined ? undefined : starValue(value),
    starValue(defaultValue),
    null
  )
  const own = useGroupRef(field.ref)
  const current = Number(field.value ?? 0)
  const [hover, setHover] = React.useState<number | null>(null)
  const disabled = useFieldDisabled(disabledProp)
  const interactive = !disabled && !readOnly
  // Khoá giữa lúc đang trỏ thì cũng thôi hiện thử.
  const shown = (interactive ? hover : null) ?? current
  useFieldGroup()

  return (
    <FieldSide auto="entry">
      <RadioGroupPrimitive
        data-slot="rating-input"
        value={field.value}
        onValueChange={field.change((next: string | null) => onValueChange?.(Number(next)))}
        disabled={disabled}
        readOnly={readOnly}
        aria-invalid={invalid ? true : undefined}
        className={cn(ratingInputVariants({ size }), className)}
        onMouseLeave={(e) => {
          onMouseLeave?.(e)
          setHover(null)
        }}
        {...props}
        ref={own}
        onBlur={onLeave(onBlur)}
      >
        {Array.from({ length: max }, (_, i) => {
          const n = i + 1
          const filled = n <= shown
          return (
            <FieldPart key={n}>
              <RadioPrimitive.Root
                value={String(n)}
                aria-label={(getItemLabel ?? labels.star)(n)}
                aria-invalid={invalid ? true : undefined}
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
                    // Lỗi: prop invalid, hoặc Field bên ngoài đang lỗi (Base UI đặt aria-invalid cho từng sao).
                    filled
                      ? "text-fg-rating"
                      : cn(EMPTY, "stroke-(--color-fg-quaternary) group-aria-invalid/star:stroke-(--color-border-error) forced-colors:group-data-disabled/star:stroke-[GrayText]")
                  )}
                />
              </RadioPrimitive.Root>
            </FieldPart>
          )
        })}
      </RadioGroupPrimitive>
    </FieldSide>
  )
}


// RatingScale: ô vuông 28, 40, 48 px, bo 6, 8, 10; số Text xs, sm, md Semibold; mặt cảm xúc 16, 20, 24; ô số cách 4 px, ô mặt cảm xúc cách 8 px (Figma).
const SCALE = {
  xs: { tile: "size-7 rounded-md text-xs", icon: "[&_svg]:size-4", labels: "text-xs", gap: "gap-sm" },
  sm: { tile: "size-10 rounded-lg text-sm", icon: "[&_svg]:size-5", labels: "text-sm", gap: "gap-md" },
  md: { tile: "size-12 rounded-xl text-md", icon: "[&_svg]:size-6", labels: "text-sm", gap: "gap-md" },
} as const

type ScaleOption = {
  /** Giá trị gửi đi. */
  value: string
  /** Chữ trong ô (số) hoặc icon mặt cảm xúc. */
  label: React.ReactNode
  /** Tên đọc khi label là icon, và chữ dưới ô khi showCaptions. */
  caption?: string
}

type FaceLabels = Pick<typeof LABELS, "terrible" | "bad" | "okay" | "good" | "amazing">

/** 5 mặt cảm xúc từ @healing-icons (Figma type emoji), giá trị 1 đến 5. */
function faceOptions(labels: FaceLabels): ScaleOption[] {
  return [
    { value: "1", label: <FaceAngryIcon />, caption: labels.terrible },
    { value: "2", label: <FaceDisappointedIcon />, caption: labels.bad },
    { value: "3", label: <FaceNeutralIcon />, caption: labels.okay },
    { value: "4", label: <FaceSmileIcon />, caption: labels.good },
    { value: "5", label: <FaceGrinIcon />, caption: labels.amazing },
  ]
}

/** Năm mặt cảm xúc với chữ tiếng Anh. options="faces" (hoặc truyền đúng hằng này) thì chữ theo LabelsProvider. */
const FACE_OPTIONS: ScaleOption[] = faceOptions(LABELS)

/** Thang số liên tiếp, ví dụ numberOptions(0, 10) cho NPS. locale: chữ số hiện trong ô, giá trị luôn là 0 đến 9. */
function numberOptions(from: number, to: number, locale = "en-US"): ScaleOption[] {
  return Array.from({ length: to - from + 1 }, (_, i) => ({ value: String(from + i), label: localeDigits(from + i, locale) }))
}

type RatingScaleProps = Omit<RadioGroupPrimitive.Props, "className" | "render"> & {
  className?: string
  /** Các ô: mảng tuỳ ý, thang số { from, to } hoặc "faces" (5 mặt cảm xúc). Mặc định NPS { from: 0, to: 10 }. */
  options?: ScaleOption[] | { from: number; to: number } | "faces"
  /** xs (mặc định, ô 28: thang 0 đến 10 vừa điện thoại) · sm 40 · md 48 (từ tablet). */
  size?: "xs" | "sm" | "md"
  /** Chữ hai đầu thang (Figma labelStart, labelEnd); nối vào nhóm bằng aria-describedby. */
  labelStart?: React.ReactNode
  labelEnd?: React.ReactNode
  /** Chữ dưới từng ô (Figma showCaption), nên bật với mặt cảm xúc. */
  showCaptions?: boolean
  invalid?: boolean
}

/** Thang chọn một mức (Base UI RadioGroup): NPS, Likert, mặt cảm xúc. Cần tên: aria-label hoặc Field + FieldLabel. */
function RatingScale({
  options: optionsProp = { from: 0, to: 10 },
  size = "xs",
  labelStart,
  labelEnd,
  showCaptions,
  invalid,
  className,
  value,
  defaultValue,
  onValueChange,
  onBlur,
  ref,
  ...props
}: RatingScaleProps) {
  const labels = useLabels("rating", LABELS)
  const field = useFormValue<unknown, HTMLDivElement>(ref, value, defaultValue, null)
  const own = useGroupRef(field.ref)
  const locale = useLocale()
  const s = SCALE[size]
  const id = React.useId()
  const faces = optionsProp === "faces" || optionsProp === FACE_OPTIONS
  const options =
    optionsProp === "faces" || optionsProp === FACE_OPTIONS
      ? faceOptions(labels)
      : Array.isArray(optionsProp)
        ? optionsProp
        : numberOptions(optionsProp.from, optionsProp.to, locale)
  const hasLabels = labelStart !== undefined || labelEnd !== undefined
  useFieldGroup()
  return (
    <div data-slot="rating-scale" className={cn("inline-flex max-w-full flex-col", s.gap, className)}>
      <FieldSide auto="entry">
        <RadioGroupPrimitive
          aria-describedby={hasLabels ? `${id}-labels` : undefined}
          aria-invalid={invalid ? true : undefined}
          className={cn("flex flex-wrap", faces ? "gap-md" : "gap-xs")}
          {...props}
          value={field.value}
          onValueChange={field.change(onValueChange)}
          ref={own}
          onBlur={onLeave(onBlur)}
        >
          {options.map((o) => (
            <span key={o.value} className="inline-flex flex-col items-center gap-xs">
              <FieldPart>
                <RadioPrimitive.Root
                  suppressHydrationWarning
                  value={o.value}
                  aria-label={o.caption}
                  className={cn(
                    RIM,
                    "relative isolate inline-flex shrink-0 cursor-pointer items-center justify-center font-semibold outline-none",
                    "transition-[background-color,box-shadow] duration-100 motion-reduce:transition-none",
                    s.tile,
                    s.icon,
                    "bg-primary text-secondary inset-ring inset-ring-(--color-border-primary) hover:bg-primary-hover",
                    "focus-visible:shadow-focus-ring",
                    // Chọn: như Button primary (nền brand-solid, viền gradient 2 px, bóng skeuomorphic).
                    "data-checked:bg-brand-solid data-checked:text-on-brand-solid data-checked:inset-ring-0 data-checked:hover:bg-brand-solid-hover data-checked:forced-highlight",
                    "data-checked:shadow-xs-skeuomorphic data-checked:focus-visible:shadow-focus-ring-shadow-xs-skeuomorphic",
                    "data-checked:before:bg-(image:--gradient-skeuomorphic-border) data-checked:before:p-xxs",
                    RIM_GRADIENT,
                    "aria-invalid:inset-ring-(--color-border-error)",
                    // Khoá, chỉ đọc: trỏ vào không đổi nền.
                    "data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:hover:bg-primary data-disabled:data-checked:hover:bg-brand-solid",
                    "data-readonly:cursor-default data-readonly:hover:bg-primary data-readonly:data-checked:hover:bg-brand-solid"
                  )}
                  aria-invalid={invalid ? true : undefined}
                >
                  {asWritten(o.label)}
                </RadioPrimitive.Root>
              </FieldPart>
              {showCaptions && o.caption && (
                <span aria-hidden className="text-xs font-medium text-secondary">
                  {asWritten(o.caption)}
                </span>
              )}
            </span>
          ))}
        </RadioGroupPrimitive>
      </FieldSide>
      {hasLabels && (
        <div id={`${id}-labels`} className={cn("flex justify-between gap-xl text-tertiary", s.labels)}>
          <span>{asWritten(labelStart)}</span>
          <span className="text-end">{asWritten(labelEnd)}</span>
        </div>
      )}
    </div>
  )
}

export { FACE_OPTIONS, numberOptions, Rating, RatingInput, ratingInputVariants, RatingScale }
export type { RatingInputProps, RatingProps, RatingScaleProps, ScaleOption }
