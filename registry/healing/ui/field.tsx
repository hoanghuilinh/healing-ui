"use client"

import * as React from "react"
import { Field as FieldPrimitive } from "@base-ui/react/field"
import { Fieldset as FieldsetPrimitive } from "@base-ui/react/fieldset"
import { useRender } from "@base-ui/react/use-render"
import CircleCheckIcon from "@healing-icons/react/outline/circle-check"
import CircleInfoIcon from "@healing-icons/react/outline/circle-info"
import CircleWarningIcon from "@healing-icons/react/outline/circle-warning"
import TriangleWarningIcon from "@healing-icons/react/outline/triangle-warning"
import { cva } from "class-variance-authority"

import {
  FieldScopeContext,
  FieldZone,
  firstStop,
  onLeave,
  useFieldDisabled,
  useFieldGroup,
  useGroupRef,
  type FieldScope,
} from "@/registry/healing/lib/field-scope"
import { useFormReset } from "@/registry/healing/lib/form-reset"
import { asWritten } from "@/registry/healing/lib/inline-text"
import { cn } from "@/registry/healing/lib/utils"
import { Label, type LabelProps } from "@/registry/healing/ui/label"

// Field theo Figma Field 16465:7362 và base .Hint text 17185:2753 (docs/mapping/field.md).
// Bọc Base UI Field: tự nối nhãn,
// mô tả, lỗi với control; .Hint text thành FieldDescription (gợi ý) và FieldError (lỗi).

type HintSize = "sm" | "md" | "lg" | "xl"

/** Phần của Field mà nhóm lựa chọn bên trong đặt thay (RadioGroup name="plan" invalid trong Field). */
type GroupState = { name?: string; invalid?: boolean; disabled?: boolean }

type FieldCtx = {
  /** true khi nằm trong Field (Field.Root của Base UI); ChoiceCard đứng riêng tự bọc Field khi chưa có. */
  inRoot?: boolean
  invalid?: boolean
  /** Câu lỗi ô đang tự báo vì chữ gõ vào không đọc được. */
  problem?: string
  size: HintSize
  /** Cỡ mặc định của FieldLabel bên trong (FieldItem trong CheckboxGroup đặt). */
  labelSize?: LabelProps["size"]
  /** Cỡ chữ của FieldItem bên trong (CheckboxGroup đặt). */
  itemSize?: "sm" | "md"
  /** Số FieldError đang hiện: > 0 thì FieldDescription gỡ khỏi trang (không chỉ ẩn, để trình đọc không đọc). */
  errorCount: number
  /** Trong số đó, bao nhiêu dòng viết cho đúng một luật của trình duyệt (match="valueMissing"): > 0 thì dòng chung nhường. */
  exactCount: number
  /** Báo một dòng vừa hiện; trả về hàm báo dòng đó đã đi. */
  addError: (exact: boolean) => () => void
  /** Số nhóm (sao, đoạn, lựa chọn) đang là ô của Field hoặc FieldItem này: > 0 thì nhãn không trỏ tới một ô nào. */
  groups: number
  setGroupState: (state: GroupState) => void
}

const FieldContext = React.createContext<FieldCtx>({
  size: "md",
  errorCount: 0,
  exactCount: 0,
  addError: () => () => undefined,
  groups: 0,
  setGroupState: () => undefined,
})

/** FieldSet bên ngoài đang khoá. */
const FieldSetContext = React.createContext(false)

/** FieldItem ngoài mọi Field: không có ai để báo. */
const alone = () => () => undefined

/** Chỗ đứng cho các component bên trong Field hoặc FieldItem, và số nhóm trong đó. */
function useScope({ kind, disabled, calm, addInner, report }: Omit<FieldScope, "addGroup">) {
  const [groups, setGroups] = React.useState(0)
  const addGroup = React.useCallback(() => {
    setGroups((n) => n + 1)
    return () => setGroups((n) => n - 1)
  }, [])
  const scope = React.useMemo<FieldScope>(
    () => ({ kind, disabled, calm, addGroup, addInner, report }),
    [kind, disabled, calm, addGroup, addInner, report]
  )
  return { groups, scope }
}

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

const fieldVariants = cva("group/field flex w-full gap-sm data-disabled:cursor-not-allowed print:break-inside-avoid", {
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
        // Cỡ sm: mô tả nằm liền dưới nhãn; md, lg cách 2 px (Figma). Class gap-… đặt ở FieldContent vẫn thắng.
        "has-[>:is([data-slot=checkbox],[data-slot=radio-group-item],[data-slot=switch])[data-size=sm]]:[--field-content-gap:0px]",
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

/**
 * Form nhập lại thì trình duyệt thôi coi ô là sai (:user-invalid), còn Base UI giữ câu lỗi của lần kiểm trước. Nó không có lệnh bỏ
 * lỗi, chỉ có lệnh kiểm lại, và ô không thuộc diện kiểm (willValidate là false) thì không có lỗi: trong lần kiểm này mọi ô của trường
 * trả lời như vậy.
 */
function dropErrors(field: Element, check: () => void) {
  const controls = field.querySelectorAll("input, select, textarea")
  for (const control of controls) Object.defineProperty(control, "willValidate", { value: false, configurable: true })
  check()
  for (const control of controls) Reflect.deleteProperty(control, "willValidate")
}

type FieldProps = Omit<FieldPrimitive.Root.Props, "className"> & {
  className?: string
  /** vertical (mặc định) · horizontal · responsive. */
  orientation?: "vertical" | "horizontal" | "responsive"
  /** Cỡ chữ gợi ý và lỗi bên trong (Figma .Hint text size): sm đi với ô xs, sm; md với ô md, lg. */
  size?: HintSize
}

/**
 * Khung một trường: nhãn, control, gợi ý, lỗi. invalid, disabled, name, validate như Base UI Field; Field nằm trong một Field hoặc
 * FieldSet đang khoá thì khoá theo.
 */
function Field({
  className,
  orientation = "vertical",
  size = "md",
  name: nameProp,
  invalid: invalidProp,
  disabled: disabledProp = false,
  validate,
  validationMode,
  actionsRef,
  ref,
  ...props
}: FieldProps) {
  const [errorCount, setErrorCount] = React.useState(0)
  const [exactCount, setExactCount] = React.useState(0)
  const addError = React.useCallback((exact: boolean) => {
    const count = (by: number) => {
      setErrorCount((n) => n + by)
      if (exact) setExactCount((n) => n + by)
    }
    count(1)
    return () => count(-1)
  }, [])
  const [group, setGroupState] = React.useState<GroupState>({})
  const name = nameProp ?? group.name
  const invalid = invalidProp ?? group.invalid
  const [problem, setProblem] = React.useState("")
  const inFieldSet = React.useContext(FieldSetContext)
  const disabled = useFieldDisabled(disabledProp || !!group.disabled || inFieldSet)
  // Form nhập lại (React tự làm sau mỗi action gửi xong): ô bắt buộc lại trống. Base UI coi đó là người dùng vừa xoá giá trị nên báo
  // thiếu ngay dưới lời cảm ơn. Lượt vẽ đó chỉ kiểm khi rời ô, mà không ai vừa rời ô nào, rồi trở lại như cũ.
  const [calm, setCalm] = React.useState(false)
  const ownActions = React.useRef<FieldPrimitive.Root.Actions>(null)
  const actions = actionsRef ?? ownActions
  const inner = React.useRef(new Set<() => void>())
  const addInner = React.useCallback((check: () => void) => {
    inner.current.add(check)
    return () => void inner.current.delete(check)
  }, [])
  const dropping = React.useRef(false)
  const box = useFormReset(ref, (field) => {
    setCalm(true)
    setTimeout(() => setCalm(false))
    if (!field.hasAttribute("data-invalid")) return
    dropping.current = true
    dropErrors(field, () => {
      actions.current?.validate()
      for (const check of inner.current) check()
    })
    dropping.current = false
  })
  const { groups, scope } = useScope({ kind: "field", disabled, calm, addInner, report: setProblem })
  const ctx = React.useMemo(
    () => ({ inRoot: true, invalid: problem ? true : invalid, problem, size, errorCount, exactCount, addError, groups, setGroupState }),
    [invalid, problem, size, errorCount, exactCount, addError, groups]
  )
  React.useEffect(watchPresses, [])
  return (
    <FieldContext.Provider value={ctx}>
      <FieldScopeContext.Provider value={scope}>
        <FieldPrimitive.Root
          data-slot="field"
          data-orientation={orientation}
          name={name}
          invalid={invalid}
          disabled={disabled}
          className={cn(fieldVariants({ orientation }), HELD, className)}
          {...props}
          {...(problem && { "data-invalid": "", "data-valid": undefined })}
          validate={validate && ((value, all) => (dropping.current ? null : validate(value, all)))}
          validationMode={calm ? "onBlur" : validationMode}
          actionsRef={actions}
          ref={box}
        />
      </FieldScopeContext.Provider>
    </FieldContext.Provider>
  )
}

/**
 * Bấm nhãn chỉ đưa focus tới ô, như <select> của trình duyệt. Thẻ label gửi luôn cú bấm sang ô nó trỏ tới, nên với nút mở danh sách,
 * mở lịch thì phải chặn, không thì phần nổi bật ra. Nhóm (sao, đoạn, ngày) không có một ô để trỏ tới: tìm nhóm mang tên là nhãn này
 * (ô có nhãn riêng như InlineField thì tìm trong cả trường) rồi đưa focus vào phần đầu tiên dừng được. Ô gõ, Checkbox, Switch:
 * trình duyệt tự làm đúng.
 */
function focusFromLabel(event: React.MouseEvent<HTMLLabelElement>, isGroup: boolean) {
  const label = event.currentTarget
  const target = event.target as Element
  // Cú bấm trong khung nổi mở từ nhãn (Popover giải thích) cũng tới đây: không phải bấm nhãn.
  if (event.defaultPrevented || !label.contains(target) || target.closest("a, button, input, select, textarea")) return
  const { control } = label
  if (control && !control.matches("button[aria-haspopup]")) return
  event.preventDefault()
  const box =
    control ??
    document.querySelector<HTMLElement>(`[aria-labelledby~=${JSON.stringify(label.id)}]`) ??
    (isGroup ? label.closest<HTMLElement>("[data-slot=field-item], [data-slot=field]") : null)
  if (!box) return
  const stop = box.tabIndex >= 0 ? box : firstStop(box)
  stop?.focus({ focusVisible: true } as FocusOptions)
}

/** Nhãn của Field: Label của Healing (size, required, subtext, badge, surface), tự nối với control. */
function FieldLabel({ size, onClick, ...props }: LabelProps) {
  const ctx = React.useContext(FieldContext)
  const link = ctx.groups > 0 && props.htmlFor === undefined ? { htmlFor: undefined } : undefined
  return (
    <FieldPrimitive.Label
      data-slot="field-label"
      render={
        <Label
          size={size ?? ctx.labelSize}
          {...props}
          {...link}
          onClick={(event) => {
            onClick?.(event)
            focusFromLabel(event, ctx.groups > 0)
          }}
        />
      }
    />
  )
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
function FieldItem({ className, size, disabled, ...props }: FieldItemProps) {
  const ctx = React.useContext(FieldContext)
  const outer = React.useContext(FieldScopeContext)
  // Trong RadioGroup, CheckboxGroup, mục là một lựa chọn: ô khác đặt cạnh nó không gửi giá trị thay cả nhóm.
  const { groups, scope } = useScope({
    kind: outer?.kind === "choices" ? "choice" : "item",
    disabled: !!disabled || !!outer?.disabled,
    calm: !!outer?.calm,
    addInner: outer?.addInner ?? alone,
    report: outer?.report ?? alone,
  })
  const text = ITEM_TEXT[size ?? ctx.itemSize ?? "sm"]
  const itemCtx = React.useMemo(() => ({ ...ctx, size: text.hint, labelSize: text.label, groups }), [ctx, text, groups])
  return (
    <FieldContext.Provider value={itemCtx}>
      <FieldScopeContext.Provider value={scope}>
        <FieldPrimitive.Item
          data-slot="field-item"
          disabled={disabled}
          className={cn(fieldVariants({ orientation: "horizontal" }), "w-auto max-w-full", className)}
          {...props}
        />
      </FieldScopeContext.Provider>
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
      <span className="min-w-0">{asWritten(children)}</span>
      {aside != null && (
        <HintAside className={ctx.invalid ? "text-error-primary" : undefined}>{aside}</HintAside>
      )}
    </FieldPrimitive.Description>
  )
}

type FieldErrorProps = Omit<FieldPrimitive.Error.Props, "className"> & {
  className?: string
  /**
   * Lỗi do thư viện form trả về: chuỗi, hoặc đối tượng có message (fieldState.error của React Hook Form, field.state.meta.errors của
   * TanStack Form); null là không có lỗi (field.errors của Formisch). Có câu nào thì hiện câu đó, trùng nhau chỉ hiện một lần, từ hai
   * câu thì thành danh sách. Field có invalid={false} thì chưa hiện.
   */
  errors?: readonly (string | { message?: string } | null | undefined)[] | null
  size?: HintSize
  /** Icon circle-warning trước chữ. Mặc định true (Figma bật sẵn). */
  icon?: boolean
  /** Phần canh phải cùng hàng, như FieldDescription aside: bộ đếm ký tự vẫn hiện (màu lỗi) khi dòng lỗi thay gợi ý. */
  aside?: React.ReactNode
}

/** Phần canh phải của dòng gợi ý hoặc lỗi (bộ đếm ký tự). */
function HintAside({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <span data-slot="field-description-aside" className={cn("ms-auto shrink-0 ps-md tabular-nums", className)}>
      {asWritten(children)}
    </span>
  )
}

/** Không có chữ nào để hiện: null, false, "" (viết {error && "Câu lỗi"} thì lúc chưa có lỗi children là một trong ba thứ đó). */
const isBlank = (node: React.ReactNode) => React.Children.toArray(node).every((part) => part === "")

/**
 * Dòng lỗi (Figma .Hint text invalid=true). Hiện khi Field có invalid, khi ô không qua kiểm tra
 * của trình duyệt hoặc validate, hoặc theo match (ví dụ match="valueMissing"). Không có children, errors thì
 * hiện thông báo của trình duyệt, của validate, hoặc của errors trong Form (Base UI) theo name của Field.
 */
function FieldError({ className, errors, size, icon = true, match, aside, children: childrenProp, render, ...props }: FieldErrorProps) {
  const ctx = React.useContext(FieldContext)
  const messages = [...new Set(errors?.map((error) => (typeof error === "string" ? error : error?.message)).filter(Boolean))]
  // Chữ đang gõ không đọc được thì câu của ô đứng trước câu của thư viện: thư viện chỉ biết ô chưa có giá trị.
  const own = isBlank(childrenProp) ? ctx.problem : childrenProp
  const children = !isBlank(own) ? (
    own
  ) : messages.length > 1 ? (
    <ul>
      {messages.map((message) => (
        <li key={message}>{asWritten(message)}</li>
      ))}
    </ul>
  ) : (
    messages[0]
  )
  const invalid = ctx.invalid ?? messages.length > 0
  const exact = typeof match === "string" && match !== "customError"
  // Từ lần gửi đầu, Base UI chạy cả luật của trình duyệt lẫn validate nên hai dòng cùng khớp: để lại câu viết riêng cho luật đó.
  const yields = !exact && match !== true && ctx.exactCount > 0
  return (
    <FieldPrimitive.Error
      data-slot="field-error"
      // Câu ô tự báo cũng là một lỗi customError, chỉ là Base UI chưa đọc tới.
      match={match === "customError" && ctx.problem ? true : (match ?? (invalid ? true : undefined))}
      className={cn(hintVariants({ size: size ?? ctx.size }), "text-error-primary", className)}
      {...props}
      render={({ children: message, ...line }, state) => {
        const text = children ?? message
        // Field đang lỗi mà không ai kèm câu nào: không để lại một dòng chỉ có icon, gợi ý ở lại. Base UI vẫn cần phần tử mang id.
        if (yields || isBlank(text)) return <div ref={line.ref} id={line.id} hidden />
        return (
          <ErrorLine
            {...line}
            exact={exact}
            render={typeof render === "function" ? (div) => render(div, state) : render}
            icon={icon}
            aside={aside}
          >
            {text}
          </ErrorLine>
        )
      }}
    />
  )
}

type ErrorLineProps = useRender.ComponentProps<"div"> & Pick<FieldErrorProps, "icon" | "aside"> & { exact: boolean }

/** Base UI chỉ dựng dòng này khi lỗi đang hiện: báo cho Field để FieldDescription, và dòng chung nếu có, nhường chỗ. */
function ErrorLine({ render, exact, icon, aside, children, ...props }: ErrorLineProps) {
  const { addError } = React.useContext(FieldContext)
  React.useLayoutEffect(() => addError(exact), [addError, exact])
  return useRender({
    defaultTagName: "div",
    render,
    props: {
      ...props,
      children: (
        <>
          {icon && <HintIcon icon={CircleWarningIcon} className="text-fg-error-secondary" />}
          {/* Nhiều câu lỗi (từ errors, validate, Form) là một danh sách ul. */}
          <div className="min-w-0 [&>ul]:flex [&>ul]:list-disc [&>ul]:flex-col [&>ul]:gap-xs [&>ul]:ps-2xl">{asWritten(children)}</div>
          {aside != null && <HintAside>{aside}</HintAside>}
        </>
      ),
    },
  })
}

/** Khối nhãn và gợi ý đặt cạnh Checkbox, Switch trong Field horizontal. */
function FieldContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="field-content" className={cn("flex min-w-0 flex-1 flex-col gap-(--field-content-gap,var(--spacing-xxs))", className)} {...props} />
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
function FieldSet({ className, disabled: disabledProp, ...props }: FieldSetProps) {
  const disabled = React.useContext(FieldSetContext) || !!disabledProp
  return (
    <FieldSetContext.Provider value={disabled}>
      <FieldsetPrimitive.Root
        data-slot="field-set"
        disabled={disabled}
        className={cn("flex min-w-0 flex-col gap-2xl border-0 p-0", className)}
        {...props}
      />
    </FieldSetContext.Provider>
  )
}

type FieldLegendProps = Omit<FieldsetPrimitive.Legend.Props, "className"> & {
  className?: string
  /** legend (mặc định): tiêu đề nhóm Text md Semibold; label: như nhãn Label (Text sm Medium). */
  variant?: "legend" | "label"
}

function FieldLegend({ className, variant = "legend", children, ...props }: FieldLegendProps) {
  return (
    <FieldsetPrimitive.Legend
      data-slot="field-legend"
      data-variant={variant}
      className={cn(
        variant === "legend" ? "text-md font-semibold text-primary" : "text-sm font-medium text-secondary",
        className
      )}
      {...props}
    >
      {asWritten(children)}
    </FieldsetPrimitive.Legend>
  )
}

// Xếp ngang: nhóm rộng bằng hàng ô như Figma (gợi ý dài thì xuống dòng). Nhãn nhóm, gợi ý, lỗi rộng 0 và
// min-width 100% để không cộng bề rộng; margin-right âm bằng khoảng cách ngang để không cộng khoảng cách.
const ROW_FULL =
  "[&>[data-slot=field-legend]]:w-0 [&>[data-slot=field-legend]]:min-w-full [&>[data-slot=field-legend]]:-me-2xl [&>[data-slot=field-description]]:w-0 [&>[data-slot=field-description]]:min-w-full [&>[data-slot=field-description]]:-me-2xl [&>[data-slot=field-error]]:w-0 [&>[data-slot=field-error]]:min-w-full [&>[data-slot=field-error]]:-me-2xl"
const ROW_FULL_TABLET =
  "tablet:[&>[data-slot=field-legend]]:w-0 tablet:[&>[data-slot=field-legend]]:min-w-full tablet:[&>[data-slot=field-legend]]:-me-2xl tablet:[&>[data-slot=field-description]]:w-0 tablet:[&>[data-slot=field-description]]:min-w-full tablet:[&>[data-slot=field-description]]:-me-2xl tablet:[&>[data-slot=field-error]]:w-0 tablet:[&>[data-slot=field-error]]:min-w-full tablet:[&>[data-slot=field-error]]:-me-2xl"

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

/** Cỡ chữ mặc định của các FieldItem bên trong (nhóm lựa chọn đặt); hint: cỡ gợi ý, lỗi của nhóm. */
function FieldItemSize({ size, hint, children }: { size: "sm" | "md"; hint?: HintSize; children: React.ReactNode }) {
  const ctx = React.useContext(FieldContext)
  const value = React.useMemo(() => ({ ...ctx, itemSize: size, size: hint ?? ctx.size }), [ctx, size, hint])
  return <FieldContext.Provider value={value}>{children}</FieldContext.Provider>
}

type FieldChoicesProps = GroupState &
  Pick<React.ComponentProps<"div">, "ref" | "onBlur"> & {
  "data-slot": "checkbox-group" | "radio-group"
  className?: string
  orientation: "vertical" | "horizontal" | "responsive"
  size: "sm" | "md"
  children: React.ReactNode
  /** Nhóm của Base UI, nhận thuộc tính của fieldset. */
  render: (fieldset: Omit<React.ComponentProps<"div">, "defaultValue">) => React.ReactElement
}

/**
 * Khung chung của CheckboxGroup và RadioGroup. Đứng một mình thì nhóm tự là một Field. Đặt thẳng trong một Field có sẵn thì nhóm là ô
 * của Field đó: mang tên là nhãn, đọc kèm gợi ý, gửi giá trị theo name của Field.
 */
function FieldChoices({
  name,
  invalid,
  disabled,
  className,
  orientation,
  size,
  children,
  render,
  onBlur,
  ref,
  ...props
}: FieldChoicesProps) {
  const own = useGroupRef(ref)
  const joined = React.useContext(FieldScopeContext)?.kind === "field"
  const { setGroupState } = React.useContext(FieldContext)
  React.useLayoutEffect(() => {
    if (!joined) return
    setGroupState({ name, invalid, disabled })
    return () => setGroupState({})
  }, [joined, name, invalid, disabled, setGroupState])
  useFieldGroup(joined)
  const group = (
    <FieldItemSize size={size} hint={size}>
      <FieldsetPrimitive.Root
        data-orientation={orientation}
        data-size={size}
        disabled={disabled}
        className={cn(choiceGroupVariants({ orientation }), className)}
        {...props}
        render={({ "aria-labelledby": legendId, ...fieldset }) =>
          render({
            ...fieldset,
            // Không có FieldLegend thì fieldset để trống tên: bỏ hẳn, để nhóm lấy nhãn của Field.
            ...(legendId && { "aria-labelledby": legendId }),
            ref: own,
            onBlur: onLeave(onBlur),
          })
        }
      >
        <FieldZone kind="choices">{children}</FieldZone>
      </FieldsetPrimitive.Root>
    </FieldItemSize>
  )
  if (joined) return group
  return (
    <Field name={name} invalid={invalid} disabled={disabled} className="w-auto gap-0">
      {group}
    </Field>
  )
}

export {
  choiceGroupVariants,
  FieldChoices,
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
