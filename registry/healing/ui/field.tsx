"use client"

import * as React from "react"
import { Field as FieldPrimitive } from "@base-ui/react/field"
import { Fieldset as FieldsetPrimitive } from "@base-ui/react/fieldset"
import { useRender } from "@base-ui/react/use-render"
import {
  CircleCheckIcon,
  CircleInfoIcon,
  CircleWarningIcon,
  TriangleWarningIcon,
} from "@healing-icons/react"
import { cva } from "class-variance-authority"

import { cn } from "@/registry/healing/lib/utils"
import { Label, type LabelProps } from "@/registry/healing/ui/label"

// Field theo Figma Field 16465:7362 và base .Hint text 17185:2753 (docs/mapping/field.md).
// Bọc Base UI Field: tự nối nhãn,
// mô tả, lỗi với control; .Hint text thành FieldDescription (gợi ý) và FieldError (lỗi).

type HintSize = "sm" | "md" | "lg" | "xl"

type FieldCtx = {
  /** true khi nằm trong Field (Field.Root của Base UI); ChoiceCard đứng riêng tự bọc Field khi chưa có. */
  inRoot?: boolean
  invalid?: boolean
  size: HintSize
  /** Cỡ mặc định của FieldLabel bên trong (FieldItem trong CheckboxGroup đặt). */
  labelSize?: LabelProps["size"]
  /** Cỡ chữ của FieldItem bên trong (CheckboxGroup đặt). */
  itemSize?: "sm" | "md"
  /** Số FieldError đang hiện: > 0 thì FieldDescription gỡ khỏi trang (không chỉ ẩn, để trình đọc không đọc). */
  errorCount: number
  setErrorCount: React.Dispatch<React.SetStateAction<number>>
}

const FieldContext = React.createContext<FieldCtx>({
  size: "md",
  errorCount: 0,
  setErrorCount: () => {},
})

// Bấm ra ngoài khi đang gõ: ô mất focus ngay lúc nhấn chuột, câu lỗi hiện ra (hoặc mất đi) trước lúc nhả, đẩy nút bên dưới đi chỗ
// khác và cú bấm trượt khỏi nút, phải bấm lại lần nữa. Nên trường giữ nguyên chiều cao tới khi nhả chuột, phần tràn thì cắt đi.
const HELD = "data-held:*:shrink-0 data-held:[clip-path:inset(-8px_-8px_0)]"

function holdHeight({ button, target }: MouseEvent) {
  const field = document.activeElement?.closest<HTMLElement>("[data-slot=field]")
  if (!field || button !== 0 || field.contains(target as Node)) return
  const { height } = field.style
  field.style.height = getComputedStyle(field).height
  field.dataset.held = ""
  const press = new AbortController()
  const release = () => {
    press.abort()
    // Đợi sự kiện click của chính cú bấm này xong.
    setTimeout(() => {
      field.style.height = height
      delete field.dataset.held
    })
  }
  for (const type of ["mouseup", "dragend", "contextmenu"])
    document.addEventListener(type, release, { capture: true, signal: press.signal })
  // Có lúc trang không biết đã nhả chuột (danh sách của hệ điều hành đang mở): không giữ mãi.
  const timer = setTimeout(release, 1000)
  press.signal.addEventListener("abort", () => clearTimeout(timer))
}

let fields = 0

/** Cả trang chỉ cần một chỗ nghe cú bấm, dù có bao nhiêu trường. */
function watchPresses() {
  if (++fields === 1) document.addEventListener("mousedown", holdHeight, true)
  return () => {
    if (--fields === 0) document.removeEventListener("mousedown", holdHeight, true)
  }
}

const fieldVariants = cva("group/field flex w-full gap-sm data-disabled:cursor-not-allowed", {
  variants: {
    orientation: {
      vertical: "flex-col",
      // Checkbox, Switch có nhãn bên cạnh: nhãn (hoặc FieldContent) giãn hết phần còn lại.
      horizontal: [
        "flex-row items-center gap-md [&>[data-slot=field-label]]:min-w-0 [&>[data-slot=field-label]]:flex-auto has-[>[data-slot=field-content]]:items-start",
        // Checkbox, Radio md, lg: ô cách chữ 12 px (Figma text=true, spacing-xl); sm giữ 8 px.
        "has-[>[data-slot=checkbox][data-size=md]]:gap-xl has-[>[data-slot=checkbox][data-size=lg]]:gap-xl",
        "has-[>[data-slot=radio-group-item][data-size=md]]:gap-xl has-[>[data-slot=radio-group-item][data-size=lg]]:gap-xl",
        "has-[>[data-slot=switch][data-size=md]]:gap-xl has-[>[data-slot=switch][data-size=lg]]:gap-xl",
        // Nhãn dài xuống dòng thì ô vẫn ngang dòng đầu (Figma canh trên, ô lùi 2 px): canh theo chân chữ. Ô không có chữ nên
        // mang thêm một ký tự vô hình rộng 0, cùng cỡ chữ với nhãn (sm, md, lg), làm mốc; nhãn một dòng không đổi vị trí.
        "has-[>[data-slot=field-label]]:has-[>:is([data-slot=checkbox],[data-slot=radio-group-item],[data-slot=switch])]:items-baseline",
        "[&>:is([data-slot=checkbox],[data-slot=radio-group-item],[data-slot=switch])]:before:invisible [&>:is([data-slot=checkbox],[data-slot=radio-group-item],[data-slot=switch])]:before:w-0 [&>:is([data-slot=checkbox],[data-slot=radio-group-item],[data-slot=switch])]:before:content-['x'] [&>:is([data-slot=checkbox],[data-slot=radio-group-item],[data-slot=switch])]:before:text-sm",
        "[&>:is([data-slot=checkbox],[data-slot=radio-group-item],[data-slot=switch])[data-size=md]]:before:text-md [&>:is([data-slot=checkbox],[data-slot=radio-group-item],[data-slot=switch])[data-size=lg]]:before:text-lg",
      ],
      // Dọc trên khung hẹp, ngang khi FieldGroup rộng từ 28rem (container query).
      responsive:
        "flex-col @md/field-group:flex-row @md/field-group:items-center @md/field-group:gap-md @md/field-group:[&>*]:flex-1",
    },
  },
  defaultVariants: { orientation: "vertical" },
})

type FieldProps = Omit<FieldPrimitive.Root.Props, "className"> & {
  className?: string
  /** vertical (mặc định) · horizontal · responsive. */
  orientation?: "vertical" | "horizontal" | "responsive"
  /** Cỡ chữ gợi ý và lỗi bên trong (Figma .Hint text size): sm đi với ô xs, sm; md với ô md, lg. */
  size?: HintSize
}

/** Khung một trường: nhãn, control, gợi ý, lỗi. invalid, disabled, name, validate như Base UI Field. */
function Field({ className, orientation = "vertical", size = "md", invalid, ...props }: FieldProps) {
  const [errorCount, setErrorCount] = React.useState(0)
  const ctx = React.useMemo(() => ({ inRoot: true, invalid, size, errorCount, setErrorCount }), [invalid, size, errorCount])
  React.useEffect(watchPresses, [])
  return (
    <FieldContext.Provider value={ctx}>
      <FieldPrimitive.Root
        data-slot="field"
        data-orientation={orientation}
        invalid={invalid}
        className={cn(fieldVariants({ orientation }), HELD, className)}
        {...props}
      />
    </FieldContext.Provider>
  )
}

/** Nhãn của Field: Label của Healing (size, required, subtext, badge, surface), tự nối với control. */
function FieldLabel({ size, ...props }: LabelProps) {
  const ctx = React.useContext(FieldContext)
  return <FieldPrimitive.Label data-slot="field-label" render={<Label size={size ?? ctx.labelSize} {...props} />} />
}

// Chữ trong một mục của nhóm: nhãn theo cỡ nhóm, mô tả cùng cỡ nhãn (Figma Checkbox text=true).
const ITEM_TEXT = {
  sm: { label: "sm", hint: "md" },
  md: { label: "md", hint: "lg" },
} as const

type FieldItemProps = Omit<FieldPrimitive.Item.Props, "className"> & {
  className?: string
  /** Cỡ chữ nhãn và mô tả của mục; mặc định theo CheckboxGroup (sm). */
  size?: keyof typeof ITEM_TEXT
}

/**
 * Một lựa chọn trong nhóm (CheckboxGroup): ô và nhãn xếp ngang như Field horizontal. Dùng Base UI Field.Item
 * nên invalid, disabled, name của nhóm (Field ngoài) áp cho cả mục; FieldLabel nối với ô trong mục.
 */
function FieldItem({ className, size, ...props }: FieldItemProps) {
  const ctx = React.useContext(FieldContext)
  const text = ITEM_TEXT[size ?? ctx.itemSize ?? "sm"]
  const itemCtx = React.useMemo(() => ({ ...ctx, size: text.hint, labelSize: text.label }), [ctx, text])
  return (
    <FieldContext.Provider value={itemCtx}>
      <FieldPrimitive.Item
        data-slot="field-item"
        className={cn(fieldVariants({ orientation: "horizontal" }), "w-auto max-w-full", className)}
        {...props}
      />
    </FieldContext.Provider>
  )
}

const hintVariants = cva("flex items-start", {
  variants: {
    size: {
      sm: "gap-xs text-xs",
      md: "gap-sm text-sm",
      lg: "gap-sm text-md [--hint-icon:20px]",
      xl: "gap-sm text-lg [--hint-icon:20px]",
    },
  },
  defaultVariants: { size: "md" },
})

function HintIcon({ icon: Icon, className }: { icon: typeof CircleInfoIcon; className: string }) {
  // Icon 16 (sm, md) hoặc 20 (lg, xl) như Figma .Hint text, canh giữa dòng chữ đầu (cao 1lh).
  return (
    <span aria-hidden="true" className={cn("flex h-lh shrink-0 items-center", className)}>
      <Icon className="size-(--hint-icon,16px)" />
    </span>
  )
}

const TONE = {
  default: { text: "text-tertiary", icon: "text-fg-quaternary", Icon: CircleInfoIcon },
  warning: { text: "text-warning-primary", icon: "text-fg-warning-secondary", Icon: TriangleWarningIcon },
  success: { text: "text-success-primary", icon: "text-fg-success-secondary", Icon: CircleCheckIcon },
} as const

type FieldDescriptionBaseProps = Omit<FieldPrimitive.Description.Props, "className"> & {
  className?: string
  /** Mặc định theo size của Field. */
  size?: HintSize
  /** Giữ dòng gợi ý khi Field có FieldError đang hiện (mặc định ẩn, dòng lỗi thay chỗ như Figma). */
  keepDescription?: boolean
  /** Phần canh phải cùng hàng, ví dụ bộ đếm ký tự "12/280" (Figma showCharacterCounter). Được đọc kèm gợi ý. */
  aside?: React.ReactNode
}

/** tone khác default luôn có icon (không chỉ dựa vào màu, WCAG 1.4.1); on-brand chỉ đi với tone default. */
type FieldDescriptionProps = FieldDescriptionBaseProps &
  (
    | {
        /** default (text-tertiary) · warning · success. */
        tone?: "default"
        /** Icon circle-info trước chữ. Mặc định false. */
        icon?: boolean
        /** on-brand: trên nền bg-brand-section. */
        surface?: "default" | "on-brand"
      }
    | { tone: "warning" | "success"; icon?: true; surface?: "default" }
  )

/** Dòng gợi ý dưới control (Figma .Hint text invalid=false). Được đọc kèm control qua aria-describedby. */
function FieldDescription({
  className,
  size,
  tone = "default",
  icon,
  surface = "default",
  keepDescription,
  aside,
  children,
  ...props
}: FieldDescriptionProps) {
  const ctx = React.useContext(FieldContext)
  const t = TONE[tone]
  const onBrand = surface === "on-brand"
  const showIcon = tone !== "default" || icon
  if (ctx.errorCount > 0 && !keepDescription) return null
  return (
    <FieldPrimitive.Description
      data-slot="field-description"
      className={cn(
        hintVariants({ size: size ?? ctx.size }),
        onBrand ? "text-tertiary-on-brand" : t.text,
        // HTML từ máy chủ có cả hai dòng (errorCount chỉ có sau khi JavaScript chạy): ẩn sẵn bằng CSS để trang không nhảy.
        !keepDescription && "has-[~[data-slot=field-error]]:hidden [[data-slot=field-error]~&]:hidden",
        className
      )}
      {...props}
    >
      {showIcon && <HintIcon icon={t.Icon} className={onBrand ? "text-tertiary-on-brand" : t.icon} />}
      <span className="min-w-0">{children}</span>
      {aside != null && (
        <HintAside className={ctx.invalid ? "text-error-primary" : undefined}>{aside}</HintAside>
      )}
    </FieldPrimitive.Description>
  )
}

type FieldErrorProps = Omit<FieldPrimitive.Error.Props, "className"> & {
  className?: string
  size?: HintSize
  /** Icon circle-warning trước chữ. Mặc định true (Figma bật sẵn). */
  icon?: boolean
  /** Phần canh phải cùng hàng, như FieldDescription aside: bộ đếm ký tự vẫn hiện (màu lỗi) khi dòng lỗi thay gợi ý. */
  aside?: React.ReactNode
}

/** Phần canh phải của dòng gợi ý hoặc lỗi (bộ đếm ký tự). */
function HintAside({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <span data-slot="field-description-aside" className={cn("ml-auto shrink-0 pl-md tabular-nums", className)}>
      {children}
    </span>
  )
}

/**
 * Dòng lỗi (Figma .Hint text invalid=true). Hiện khi Field có invalid, khi ô không qua kiểm tra
 * của trình duyệt hoặc validate, hoặc theo match (ví dụ match="valueMissing"). Không có children thì
 * hiện thông báo của trình duyệt, của validate, hoặc của errors trong Form (Base UI) theo name của Field.
 */
function FieldError({ className, size, icon = true, match, aside, children, render, ...props }: FieldErrorProps) {
  const ctx = React.useContext(FieldContext)
  return (
    <FieldPrimitive.Error
      data-slot="field-error"
      match={match ?? (ctx.invalid ? true : undefined)}
      className={cn(hintVariants({ size: size ?? ctx.size }), "text-error-primary", className)}
      {...props}
      render={({ children: message, ...line }, state) => (
        <ErrorLine
          {...line}
          render={typeof render === "function" ? (div) => render(div, state) : render}
          icon={icon}
          aside={aside}
        >
          {children ?? message}
        </ErrorLine>
      )}
    />
  )
}

type ErrorLineProps = useRender.ComponentProps<"div"> & Pick<FieldErrorProps, "icon" | "aside">

/** Base UI chỉ dựng dòng này khi lỗi đang hiện: báo cho Field để FieldDescription nhường chỗ. */
function ErrorLine({ render, icon, aside, children, ...props }: ErrorLineProps) {
  const { setErrorCount } = React.useContext(FieldContext)
  React.useLayoutEffect(() => {
    setErrorCount((n) => n + 1)
    return () => setErrorCount((n) => n - 1)
  }, [setErrorCount])
  return useRender({
    defaultTagName: "div",
    render,
    props: {
      ...props,
      children: (
        <>
          {icon && <HintIcon icon={CircleWarningIcon} className="text-fg-error-secondary" />}
          <span className="min-w-0">{children}</span>
          {aside != null && <HintAside>{aside}</HintAside>}
        </>
      ),
    },
  })
}

/** Khối nhãn và gợi ý đặt cạnh Checkbox, Switch trong Field horizontal. */
function FieldContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="field-content" className={cn("flex min-w-0 flex-1 flex-col gap-xxs", className)} {...props} />
}

/** Xếp nhiều Field (cách nhau spacing-3xl, 20 px); là khung container cho orientation responsive. */
function FieldGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-group"
      className={cn("@container/field-group flex w-full flex-col gap-3xl", className)}
      {...props}
    />
  )
}

type FieldSetProps = Omit<FieldsetPrimitive.Root.Props, "className"> & { className?: string }

/** Nhóm nhiều Field hoặc lựa chọn (thẻ fieldset); tên nhóm là FieldLegend. */
function FieldSet({ className, ...props }: FieldSetProps) {
  return (
    <FieldsetPrimitive.Root
      data-slot="field-set"
      className={cn("flex min-w-0 flex-col gap-2xl border-0 p-0", className)}
      {...props}
    />
  )
}

type FieldLegendProps = Omit<FieldsetPrimitive.Legend.Props, "className"> & {
  className?: string
  /** legend (mặc định): tiêu đề nhóm Text md Semibold; label: như nhãn Label (Text sm Medium). */
  variant?: "legend" | "label"
}

function FieldLegend({ className, variant = "legend", ...props }: FieldLegendProps) {
  return (
    <FieldsetPrimitive.Legend
      data-slot="field-legend"
      data-variant={variant}
      className={cn(
        variant === "legend" ? "text-md font-semibold text-primary" : "text-sm font-medium text-secondary",
        className
      )}
      {...props}
    />
  )
}

// Xếp ngang: nhóm rộng bằng hàng ô như Figma (gợi ý dài thì xuống dòng). Nhãn nhóm, gợi ý, lỗi rộng 0 và
// min-width 100% để không cộng bề rộng; margin-right âm bằng khoảng cách ngang để không cộng khoảng cách.
const ROW_FULL =
  "[&>[data-slot=field-legend]]:w-0 [&>[data-slot=field-legend]]:min-w-full [&>[data-slot=field-legend]]:-mr-2xl [&>[data-slot=field-description]]:w-0 [&>[data-slot=field-description]]:min-w-full [&>[data-slot=field-description]]:-mr-2xl [&>[data-slot=field-error]]:w-0 [&>[data-slot=field-error]]:min-w-full [&>[data-slot=field-error]]:-mr-2xl"
const ROW_FULL_TABLET =
  "tablet:[&>[data-slot=field-legend]]:w-0 tablet:[&>[data-slot=field-legend]]:min-w-full tablet:[&>[data-slot=field-legend]]:-mr-2xl tablet:[&>[data-slot=field-description]]:w-0 tablet:[&>[data-slot=field-description]]:min-w-full tablet:[&>[data-slot=field-description]]:-mr-2xl tablet:[&>[data-slot=field-error]]:w-0 tablet:[&>[data-slot=field-error]]:min-w-full tablet:[&>[data-slot=field-error]]:-mr-2xl"

/** Bố cục nhóm lựa chọn (CheckboxGroup, RadioGroup): Figma dọc cách 12 px, ngang 16 px. */
const choiceGroupVariants = cva(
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
        // Dọc trên màn hình hẹp (Figma: mobile dùng vertical), ngang từ 768 px.
        responsive: ["flex-col gap-xl tablet:flex-row tablet:flex-wrap tablet:items-start tablet:gap-x-2xl", ROW_FULL_TABLET],
      },
    },
    defaultVariants: { orientation: "vertical" },
  }
)

/** Cỡ chữ mặc định của các FieldItem bên trong (nhóm lựa chọn đặt). */
function FieldItemSize({ size, children }: { size: "sm" | "md"; children: React.ReactNode }) {
  const ctx = React.useContext(FieldContext)
  const value = React.useMemo(() => ({ ...ctx, itemSize: size }), [ctx, size])
  return <FieldContext.Provider value={value}>{children}</FieldContext.Provider>
}

export {
  choiceGroupVariants,
  FieldItemSize,
  Field,
  FieldContext,
  FieldItem,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
}
export type { FieldDescriptionProps, FieldErrorProps, FieldProps }
