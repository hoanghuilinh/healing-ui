"use client"

import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import CircleWarningIcon from "@healing-icons/react/outline/circle-warning"
import { cva } from "class-variance-authority"

import { FieldSide, FieldZone, useFieldDisabled } from "@/registry/healing/lib/field-scope"
import { rowsStyle, useFieldSizing } from "@/registry/healing/lib/field-sizing"
import { InlineText, ONE_LINE, titleWhenCut } from "@/registry/healing/lib/inline-text"
import { cn } from "@/registry/healing/lib/utils"
import { Button, type ButtonProps, type ButtonSize } from "@/registry/healing/ui/button"
import { IconButton, type IconButtonProps } from "@/registry/healing/ui/icon-button"
import { textareaVariants, type TextareaProps } from "@/registry/healing/ui/textarea"

// Input group theo 8 type có phần đi kèm của Figma Input 1090:57817 (docs/mapping/input-group.md).
// Như shadcn: InputGroup vẽ viền, bóng, vòng focus; ô bên trong bỏ viền. Viền vẽ ở lớp ::after
// nằm trên các phần con, để nút dính cạnh (segment) có nền vẫn không che viền ngoài.

type InputGroupSize = "xs" | "sm" | "md" | "lg"

const InputGroupContext = React.createContext<{ size: InputGroupSize; disabled?: boolean }>({ size: "md" })

// Ô bên trong và thẻ textarea mang data-slot=input-group-control; class viết thẳng chuỗi để Tailwind quét thấy.
const CONTROL = "[data-slot=input-group-control]"

const inputGroupVariants = cva(
  [
    "group/input-group relative isolate flex w-full min-w-0 items-center rounded-md bg-primary text-primary shadow-xs print:break-inside-avoid",
    "transition-[box-shadow] duration-100 motion-reduce:transition-none",
    // Viền 1px trên cùng (như Input: inset-ring, focus lên 2px không đổi kích thước).
    "after:pointer-events-none after:absolute after:inset-0 after:z-10 after:rounded-[inherit] after:content-['']",
    "after:inset-ring after:inset-ring-(--color-border-control) hover:after:inset-ring-(--color-border-control-hover)",
    // Focus khi ô bên trong được focus (cả bấm chuột), không tính nút trong nhóm.
    "has-[[data-slot=input-group-control]:focus]:after:inset-ring-2 has-[[data-slot=input-group-control]:focus]:after:inset-ring-(--color-border-brand) has-[[data-slot=input-group-control]:focus]:shadow-focus-ring-shadow-xs",
    // Select trong addon (Figma leading-dropdown, trailing-dropdown): focus bằng phím thì nhóm hiện viền focus như ô.
    "has-[[data-slot=select-trigger]:focus-visible]:after:inset-ring-2 has-[[data-slot=select-trigger]:focus-visible]:after:inset-ring-(--color-border-brand) has-[[data-slot=select-trigger]:focus-visible]:shadow-focus-ring-shadow-xs",
    // Lỗi: aria-invalid trên ô hoặc Field cha đang lỗi.
    "has-[[data-slot=input-group-control][aria-invalid=true]]:after:inset-ring-(--color-border-error) has-[[data-slot=input-group-control][aria-invalid=true]]:hover:after:inset-ring-(--color-border-error-hover)",
    "has-[[data-slot=input-group-control][aria-invalid=true]]:has-[[data-slot=input-group-control]:focus]:after:inset-ring-(--color-border-error) has-[[data-slot=input-group-control][aria-invalid=true]]:has-[[data-slot=input-group-control]:focus]:shadow-focus-ring-error-shadow-xs",
    "in-data-invalid:after:inset-ring-(--color-border-error) in-data-invalid:hover:after:inset-ring-(--color-border-error-hover)",
    "in-data-invalid:has-[[data-slot=input-group-control]:focus]:after:inset-ring-(--color-border-error) in-data-invalid:has-[[data-slot=input-group-control]:focus]:shadow-focus-ring-error-shadow-xs",
    // Khoá, chỉ đọc theo ô bên trong; trỏ vào không đổi viền (hover-off).
    "has-[[data-slot=input-group-control]:disabled]:cursor-not-allowed has-[[data-slot=input-group-control]:disabled]:opacity-50 has-[[data-slot=input-group-control]:disabled]:hover-off",
    "data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:hover-off",
    "has-[[data-slot=input-group-control][readonly]]:bg-secondary has-[[data-slot=input-group-control][readonly]]:shadow-none has-[[data-slot=input-group-control][readonly]]:hover-off has-[[data-slot=input-group-control][readonly]]:has-[[data-slot=input-group-control]:focus]:shadow-focus-ring",
    // Addon trên, dưới ô: xếp dọc. Có textarea: cao theo nội dung.
    "has-[>[data-align=block-start]]:flex-col has-[>[data-align=block-end]]:flex-col",
    "has-[>[data-align=block-start]]:items-stretch has-[>[data-align=block-end]]:items-stretch",
    // Addon đầu, cuối không phải segment: ô bớt padding phía đó, chừa khoảng 8 px sau icon hoặc chữ; vài cỡ khác 8 đặt --start-gap.
    "has-[>[data-align=inline-start]:not([data-variant=segment])]:[&>[data-slot=input-group-control]]:ps-(--start-gap,var(--spacing-md))",
    "has-[>[data-align=inline-end]:not([data-variant=segment])]:[&>[data-slot=input-group-control]]:pe-md",
  ],
  {
    variants: {
      size: {
        // Cỡ icon mặc định, độ ưu tiên 0: icon có class cỡ riêng, hoặc nằm trong component tự đặt cỡ (Button, Checkbox, Badge), thì giữ nguyên.
        // Máy cảm ứng: chữ gõ là 16 px (typography.css) nên chữ đi kèm cũng 16.
        xs: "text-sm pointer-coarse:text-md [:where(&)_:where(svg:not([class*=size-]))]:size-4 has-[>[data-align=inline-start]>[data-slot=input-group-text]]:[--start-gap:var(--spacing-sm)]",
        sm: "text-sm pointer-coarse:text-md [:where(&)_:where(svg:not([class*=size-]))]:size-4 has-[>[data-align=inline-start]>[data-slot=input-group-text]]:[--start-gap:var(--spacing-sm)]",
        md: "text-md [:where(&)_:where(svg:not([class*=size-]))]:size-5 has-[>[data-align=inline-start]>[data-slot=select-trigger]]:[--start-gap:var(--spacing-lg)]",
        lg: "text-md [:where(&)_:where(svg:not([class*=size-]))]:size-5 has-[>[data-align=inline-start]>[data-slot=select-trigger]]:[--start-gap:var(--spacing-xl)]",
      },
    },
    defaultVariants: { size: "md" },
  }
)

type InputGroupProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** xs · sm · md (mặc định) · lg: cao 32, 36, 40, 44 như Input; truyền xuống ô, chữ, icon, nút. */
  size?: InputGroupSize
  /** Khoá cả nhóm: ô, nút bên trong bị khoá, nhóm có aria-disabled (chữ, icon trong addon cũng thuộc phần bị khoá). */
  disabled?: boolean
  children?: React.ReactNode
}

/**
 * Khung ô nhập có icon, chữ, nút đi kèm. Đặt InputGroupInput (hoặc InputGroupTextarea) và các InputGroupAddon bên trong.
 * Lỗi: icon circle-warning tự hiện cuối ô (trừ ô mật khẩu, chừa chỗ nút mắt). Khoá cả nhóm: prop disabled, hoặc Field đang khoá.
 */
function InputGroup({ className, size = "md", disabled: disabledProp, children, ...props }: InputGroupProps) {
  const disabled = useFieldDisabled(disabledProp)
  const ctx = React.useMemo(() => ({ size, disabled }), [size, disabled])
  return (
    <InputGroupContext.Provider value={ctx}>
      <div
        data-slot="input-group"
        data-size={size}
        role="group"
        aria-disabled={disabled || undefined}
        data-disabled={disabled || undefined}
        className={cn(inputGroupVariants({ size }), className)}
        {...props}
      >
        {children}
        <span
          data-slot="input-group-error-icon"
          aria-hidden="true"
          className={cn(
            "order-1 hidden shrink-0 items-center pe-xl text-fg-error-secondary group-data-[size=xs]/input-group:pe-md",
            "group-has-[[data-slot=input-group-control][aria-invalid=true]]/input-group:flex in-data-invalid:flex",
            "group-has-[>[data-align=inline-end]]/input-group:pe-md",
            "group-has-[input[type=password]]/input-group:hidden!",
            "group-has-[>[data-align=block-start]]/input-group:hidden! group-has-[>[data-align=block-end]]/input-group:hidden!"
          )}
        >
          <CircleWarningIcon className="size-4" />
        </span>
      </div>
    </InputGroupContext.Provider>
  )
}

// Padding ô theo size: giống inputVariants (input.tsx), không có viền, bóng, vòng focus (nhóm vẽ).
const CONTROL_SIZE: Record<InputGroupSize, string> = {
  xs: "px-md py-[calc((var(--control-height-xs)-1lh)/2)] text-sm",
  sm: "px-xl py-[calc((var(--control-height-sm)-1lh)/2)] text-sm",
  md: "px-xl py-md text-md",
  lg: "px-xl py-lg text-md",
}

// Textarea theo cỡ nhóm: xs, sm chữ Text sm; md, lg chữ Text md.
const TEXTAREA_SIZE = { xs: "sm", sm: "sm", md: "md", lg: "md" } as const

// Ô giữ ít nhất một phần ba khung: chữ đi kèm, nhãn nút dài hơn phần còn lại thì có dấu ba chấm, không đẩy ô ra ngoài.
const CONTROL_BASE =
  "min-w-1/3 flex-1 rounded-[inherit] bg-transparent text-primary outline-none placeholder:text-placeholder disabled:cursor-not-allowed"

type InputGroupInputProps = Omit<InputPrimitive.Props, "className" | "size"> & {
  className?: string
  /** Số ký tự rộng (thuộc tính size của thẻ input). Cỡ lấy từ InputGroup. */
  htmlSize?: number
}

/** Ô nhập bên trong InputGroup. Nhận mọi prop của Input (type, value, aria-invalid...) trừ size. */
function InputGroupInput({ className, htmlSize, disabled, ...props }: InputGroupInputProps) {
  const { size, disabled: groupDisabled } = React.useContext(InputGroupContext)
  return (
    <FieldSide auto="entry">
      <InputPrimitive
        data-slot="input-group-control"
        size={htmlSize}
        disabled={disabled ?? groupDisabled}
        // w-full đi cùng flex-1: không đổi bề rộng, chỉ để ô co được dưới bề rộng mặc định của thẻ input (khoảng 20 chữ),
        // nhờ vậy cột chứa nhóm vừa khung hẹp (WCAG 1.4.10, 320 px). Có htmlSize thì giữ bề rộng theo số ký tự.
        className={cn(CONTROL_BASE, htmlSize === undefined && "w-full", CONTROL_SIZE[size], className)}
        {...props}
      />
    </FieldSide>
  )
}

type InputGroupTextareaProps = Omit<TextareaProps, "size">

/**
 * Ô nhiều dòng bên trong InputGroup (ví dụ có thanh nút dưới). Cùng chữ, padding, chiều cao như Textarea
 * (cao dần theo chữ); không viền, bóng, vòng focus vì khung InputGroup vẽ. Không kéo đổi cỡ.
 */
function InputGroupTextarea({ className, disabled, onValueChange, rows, style, ref, ...props }: InputGroupTextareaProps) {
  const { size, disabled: groupDisabled } = React.useContext(InputGroupContext)
  const box = useFieldSizing(ref)
  return (
    <FieldSide auto="entry">
      <InputPrimitive
        data-slot="input-group-control"
        render={<textarea ref={box} rows={rows} />}
        style={rowsStyle(rows, style)}
        disabled={disabled ?? groupDisabled}
        onValueChange={onValueChange ? (v) => onValueChange(v) : undefined}
        className={cn(CONTROL_BASE, "w-full", textareaVariants({ size: TEXTAREA_SIZE[size], bare: true }), "resize-none", className)}
        {...(props as Omit<InputPrimitive.Props, "className">)}
      />
    </FieldSide>
  )
}

// Select đặt trong addon (Figma leading-dropdown "US", trailing-dropdown "USD"): bỏ viền, nền, bóng, padding của ô Select;
// chữ Regular text-tertiary, cỡ theo nhóm, cách mũi tên 2; mũi tên 12 (xs, sm) hoặc 16 (md, lg); icon lỗi để nhóm hiện.
const ADDON_SELECT = [
  "[&>[data-slot=select-trigger]]:h-auto [&>[data-slot=select-trigger]]:w-auto [&>[data-slot=select-trigger]]:gap-xxs [&>[data-slot=select-trigger]]:rounded-sm [&>[data-slot=select-trigger]]:p-0",
  "[&>[data-slot=select-trigger]]:bg-transparent! [&>[data-slot=select-trigger]]:text-[length:inherit] [&>[data-slot=select-trigger]]:leading-[inherit] [&>[data-slot=select-trigger]]:text-tertiary [&>[data-slot=select-trigger]]:shadow-none! [&>[data-slot=select-trigger]]:inset-ring-0!",
  "[&>[data-slot=select-trigger]_[data-slot=select-error-icon]]:hidden!",
  "[&>[data-slot=select-trigger]_[data-slot=select-icon]_svg]:size-4! group-data-[size=xs]/input-group:[&>[data-slot=select-trigger]_[data-slot=select-icon]_svg]:size-3! group-data-[size=sm]/input-group:[&>[data-slot=select-trigger]_[data-slot=select-icon]_svg]:size-3!",
]

const inputGroupAddonVariants = cva(
  [
    "flex min-w-0 cursor-text items-center gap-md text-tertiary select-none",
    // Icon fg-quaternary. Icon có class màu riêng, icon của component khác (nút, Checkbox, Badge) giữ màu của nó.
    "[&_svg]:shrink-0 [&_:where(svg:not([class*='text-'],&_[data-slot]:not([data-slot=input-group-text],[data-slot=spinner],&)_svg))]:text-fg-quaternary",
    "group-has-[[data-slot=input-group-control]:disabled]/input-group:cursor-not-allowed group-data-disabled/input-group:cursor-not-allowed",
    ...ADDON_SELECT,
  ],
  {
    variants: {
      align: {
        "inline-start": "order-first ps-xl group-data-[size=xs]/input-group:ps-md",
        "inline-end": "order-last pe-xl group-data-[size=xs]/input-group:pe-md",
        "block-start": "order-first w-full shrink-0 justify-start px-xl pt-md",
        "block-end": "order-last w-full shrink-0 justify-start px-xl pb-md",
      },
      variant: {
        default: "",
        // Phần tách bằng vạch ngăn như Figma leading-text: padding hai bên, chữ không chen vào ô.
        segment: "self-stretch px-xl group-data-[size=xs]/input-group:px-md",
      },
    },
    compoundVariants: [
      // Addon có nút nằm trong ô: sát mép hơn để nút cân giữa chiều cao ô.
      { variant: "default", align: "inline-start", class: "has-[>button:not([data-slot=select-trigger])]:ps-xs" },
      { variant: "default", align: "inline-end", class: "has-[>button:not([data-slot=select-trigger])]:pe-xs" },
      // Vạch ngăn nằm trong đệm (Figma: chữ, 12, vạch, 12, chữ trong ô).
      {
        variant: "segment",
        align: "inline-start",
        class:
          "border-e border-(--color-border-control) pe-[calc(var(--spacing-xl)-1px)] group-data-[size=xs]/input-group:pe-[calc(var(--spacing-md)-1px)]",
      },
      {
        variant: "segment",
        align: "inline-end",
        class:
          "border-s border-(--color-border-control) ps-[calc(var(--spacing-xl)-1px)] group-data-[size=xs]/input-group:ps-[calc(var(--spacing-md)-1px)]",
      },
    ],
    defaultVariants: { align: "inline-start", variant: "default" },
  }
)

type InputGroupAddonProps = React.ComponentProps<"div"> & {
  /** inline-start (mặc định) · inline-end · block-start · block-end. */
  align?: "inline-start" | "inline-end" | "block-start" | "block-end"
  /** default · segment (vạch ngăn với ô, như Figma leading-text). */
  variant?: "default" | "segment"
}

/** Phần đi kèm ô: icon, chữ, nút. Bấm vào chỗ trống của addon thì focus ô. */
function InputGroupAddon({
  className,
  align = "inline-start",
  variant = "default",
  onClick,
  children,
  ...props
}: InputGroupAddonProps) {
  return (
    <div
      role="group"
      data-slot="input-group-addon"
      data-align={align}
      data-variant={variant}
      className={cn(inputGroupAddonVariants({ align, variant }), className)}
      onClick={(e) => {
        onClick?.(e)
        // Bấm vào nút, Checkbox trong addon thì focus ở lại đó. Khung nổi mở từ addon (Popover, Menu) cũng gửi cú bấm tới đây: bỏ qua.
        const target = e.target as HTMLElement
        if (!e.currentTarget.contains(target) || target.closest("a, button, input, select, textarea, [tabindex]")) return
        e.currentTarget.parentElement?.querySelector<HTMLElement>(CONTROL)?.focus()
      }}
      {...props}
    >
      {/* Ô của Field là ô nhập: Select, Checkbox đặt ở đây tự đứng ngoài Field. */}
      <FieldZone kind="nested">{children}</FieldZone>
    </div>
  )
}

/** Chữ trong addon (tiền tố, hậu tố, đơn vị, phím tắt tạm). Màu text-tertiary, một dòng, dài quá thì có dấu ba chấm. */
function InputGroupText({ className, children, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="input-group-text"
      className={cn("flex min-w-0 items-center gap-md whitespace-nowrap text-tertiary", className)}
      {...props}
    >
      <InlineText className={ONE_LINE} onPointerEnter={titleWhenCut}>{children}</InlineText>
    </span>
  )
}

// Nút nằm trong ô nhỏ hơn ô một bậc (cân giữa, cách mép 2 đến 4 px); nút dính cạnh bằng ô.
const INLINE_SIZE: Record<InputGroupSize, ButtonSize> = { xs: "2xs", sm: "2xs", md: "xs", lg: "sm" }

// Dính cạnh phải (Figma trailing-button): bỏ bóng, bo theo nhóm, chỉ còn vạch ngăn bên trái.
const SEGMENT =
  "order-last h-auto self-stretch rounded-s-none rounded-e-[inherit] shadow-none before:border-y-0 before:border-e-0 before:border-s before:border-(--color-border-control) focus-visible:z-20"

type InputGroupButtonVariant = {
  /** inline (mặc định): nút nằm trong ô, đặt trong InputGroupAddon. segment: dính cạnh phải, con trực tiếp của InputGroup. */
  variant?: "inline" | "segment"
}

type InputGroupButtonProps =
  | (Omit<ButtonProps, "size"> & InputGroupButtonVariant & { icon?: undefined })
  | (Omit<IconButtonProps, "size"> & InputGroupButtonVariant)

/**
 * Nút trong InputGroup: Button (có chữ) hoặc Icon button (truyền icon và accessibleLabel). Cỡ tự theo InputGroup.
 * Mặc định hierarchy tertiary khi inline, secondary khi segment.
 */
function InputGroupButton(props: InputGroupButtonProps) {
  const { size, disabled: groupDisabled } = React.useContext(InputGroupContext)
  const { variant = "inline", className, ...rest } = props
  const btnSize = variant === "segment" ? size : INLINE_SIZE[size]
  const hierarchy = rest.hierarchy ?? (variant === "segment" ? "secondary" : "tertiary")
  // Nút trong ô: icon bằng cỡ icon của nhóm.
  const cls = cn(variant === "segment" ? SEGMENT : size === "xs" || size === "sm" ? "[&_svg]:size-4" : "[&_svg]:size-5", className)
  const shared = { "data-variant": variant, size: btnSize, hierarchy, className: cls, disabled: rest.disabled ?? groupDisabled }
  if ("icon" in rest && rest.icon !== undefined) {
    return <IconButton {...({ ...rest, ...shared } as IconButtonProps)} />
  }
  // Nhãn dài: nút co lại, chữ có dấu ba chấm, ô vẫn giữ một phần ba khung.
  return <Button {...({ ...rest, ...shared, className: cn("min-w-0 shrink", cls) } as ButtonProps)} />
}

export {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
  inputGroupVariants,
}
export type {
  InputGroupAddonProps,
  InputGroupButtonProps,
  InputGroupInputProps,
  InputGroupProps,
  InputGroupSize,
  InputGroupTextareaProps,
}
