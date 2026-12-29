"use client"

import * as React from "react"
import { DirectionProvider } from "@base-ui/react/direction-provider"
import { mergeProps } from "@base-ui/react/merge-props"
import { OTPField as OTPFieldPrimitive } from "@base-ui/react/otp-field"

import { plainDigits } from "@/registry/healing/lib/digits"
import { FieldSide, onLeave, useGroupRef } from "@/registry/healing/lib/field-scope"
import { useFormValue } from "@/registry/healing/lib/form-reset"
import { useLabels } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"

// Input OTP theo Figma Verification code input 1106:66757 và .Mega input field base 1106:66560
// (docs/mapping/input-otp.md). Base UI OTPField: nhóm role group có tên
// theo nhãn, mỗi ô một ký tự, gõ tự sang ô kế, Backspace lùi, dán cả mã tự chia ô, autocomplete one-time-code.
// Tên phần con như shadcn (InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator); không truyền children thì
// tự vẽ đủ ô theo length, length 6 có gạch giữa hai nhóm 3 như Figma.
// Trang viết từ phải sang trái: mã là một con số nên các ô vẫn xếp từ trái sang phải; cả hàng đứng ở đầu dòng của trang.

const LABELS = {
  slot: (n: number, total: number) => `Character ${n} of ${total}`,
}

type InputOTPSize = "sm" | "md" | "lg"

type InputOTPContextValue = {
  size: InputOTPSize
  length: number
  invalid: boolean
  slotLabel: (n: number, total: number) => string
}
const InputOTPContext = React.createContext<InputOTPContextValue>({
  size: "md",
  length: 6,
  invalid: false,
  slotLabel: LABELS.slot,
})

// Ô vuông 46, 80, 96; bo 10, 12, 12; chữ Display sm, lg, xl Medium; khe 8, 12, 12.
// Khung hẹp (điện thoại 320): các ô cùng thu bề ngang, giữ chiều cao; Figma không vẽ trường hợp này.
const SLOT: Record<InputOTPSize, string> = {
  sm: "size-11.5 rounded-lg text-display-sm",
  md: "size-20 rounded-xl text-display-lg",
  lg: "size-24 rounded-xl text-display-xl",
}
const GAP: Record<InputOTPSize, string> = { sm: "gap-md", md: "gap-xl", lg: "gap-xl" }
const SEPARATOR: Record<InputOTPSize, string> = { sm: "w-3.5 text-display-sm", md: "w-7 text-display-xl", lg: "w-7 text-display-xl" }

type PlainDigitProps = Pick<React.ComponentProps<"div">, "onChangeCapture" | "onCompositionEndCapture" | "onPasteCapture">

// Base UI chỉ nhận \d, nên chữ số của bàn phím tiếng Ả Rập, bộ gõ tiếng Nhật đổi về 0 đến 9 trước khi Base UI đọc ô.
const PLAIN_DIGITS: PlainDigitProps = {
  onChangeCapture: (event) => {
    if (!(event.nativeEvent as InputEvent).isComposing) toPlain(event.target)
  },
  onCompositionEndCapture: (event) => toPlain(event.target),
  onPasteCapture: (event) => {
    const text = event.clipboardData.getData("text/plain")
    const plain = plainDigits(text)
    if (plain === text) return
    event.preventDefault()
    event.stopPropagation()
    const clipboardData = new DataTransfer()
    clipboardData.setData("text/plain", plain)
    const again = new ClipboardEvent("paste", { bubbles: true, cancelable: true })
    // Gán thẳng: Firefox bỏ qua clipboardData đưa vào lúc tạo sự kiện.
    Object.defineProperty(again, "clipboardData", { value: clipboardData })
    event.target.dispatchEvent(again)
  },
}
function toPlain(target: EventTarget) {
  const slot = target as HTMLInputElement
  const plain = plainDigits(slot.value)
  if (plain !== slot.value) slot.value = plain
}

type InputOTPProps = Omit<OTPFieldPrimitive.Root.Props, "className"> & {
  className?: string
  /** sm · md · lg: ô 46, 80, 96 px. Mặc định md. */
  size?: InputOTPSize
  /** Giá trị sai: viền và chữ lỗi, aria-invalid. Trong Field invalid thì tự có. */
  invalid?: boolean
  /** Tên ô thứ 2 trở đi (ô đầu lấy tên theo nhãn). Mặc định "Character n of total" như Base UI. */
  slotLabel?: (n: number, total: number) => string
}

function InputOTP({
  className,
  size = "md",
  length,
  invalid,
  slotLabel: slotLabelProp,
  value,
  defaultValue,
  onValueChange,
  onBlur,
  ref,
  children,
  ...props
}: InputOTPProps) {
  const field = useFormValue(ref, value, defaultValue, "")
  const own = useGroupRef(field.ref)
  const { onChangeCapture, onCompositionEndCapture, onPasteCapture } = props
  const plainDigitProps: PlainDigitProps = mergeProps<"div">(PLAIN_DIGITS, {
    onChangeCapture,
    onCompositionEndCapture,
    onPasteCapture,
  })
  const labels = useLabels("input-otp", LABELS)
  const slotLabel = slotLabelProp ?? labels.slot
  const ctx = React.useMemo(() => ({ size, length, invalid: !!invalid, slotLabel }), [size, length, invalid, slotLabel])
  const auto =
    children === undefined ? (
      length === 6 ? (
        <>
          <InputOTPGroup>
            {[0, 1, 2].map((i) => (
              <InputOTPSlot key={i} index={i} />
            ))}
          </InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup>
            {[3, 4, 5].map((i) => (
              <InputOTPSlot key={i} index={i} />
            ))}
          </InputOTPGroup>
        </>
      ) : (
        <InputOTPGroup>
          {Array.from({ length }, (_, i) => (
            <InputOTPSlot key={i} index={i} />
          ))}
        </InputOTPGroup>
      )
    ) : (
      children
    )
  return (
    <InputOTPContext.Provider value={ctx}>
      <FieldSide auto="entry">
        {/* Phím ← → của Base UI đi theo chiều các ô, không theo chiều của trang. */}
        <DirectionProvider direction="ltr">
          <OTPFieldPrimitive.Root
            data-slot="input-otp"
            data-size={size}
            length={length}
            className={cn(
              // start (khác flex-start) là đầu dòng của trang dù hàng bị đảo chiều; justify-center của nơi dùng vẫn thắng.
              "group/input-otp flex max-w-full min-w-0 items-center [justify-content:start] rtl:flex-row-reverse",
              GAP[size],
              className
            )}
            {...props}
            {...(props.validationType !== "none" && plainDigitProps)}
            value={field.value}
            onValueChange={field.change(onValueChange)}
            ref={own}
            onBlur={onLeave(onBlur)}
          >
            {auto}
          </OTPFieldPrimitive.Root>
        </DirectionProvider>
      </FieldSide>
    </InputOTPContext.Provider>
  )
}

function InputOTPGroup({ className, ...props }: React.ComponentProps<"div">) {
  const { size } = React.useContext(InputOTPContext)
  return <div dir="ltr" data-slot="input-otp-group" className={cn("flex min-w-0 items-center", GAP[size], className)} {...props} />
}

type InputOTPSlotProps = Omit<OTPFieldPrimitive.Input.Props, "className"> & {
  className?: string
  /** Vị trí ô (0 là ô đầu), để đặt tên "Character n of total". */
  index: number
}

function InputOTPSlot({ className, index, ...props }: InputOTPSlotProps) {
  const { size, length, invalid, slotLabel } = React.useContext(InputOTPContext)
  return (
    <OTPFieldPrimitive.Input
      data-slot="input-otp-slot"
      // Ô đầu lấy tên theo nhãn (Field, label for); Base UI bỏ aria-label ở ô đầu.
      aria-label={index === 0 ? undefined : slotLabel(index + 1, length)}
      placeholder="0"
      {...(invalid ? { "aria-invalid": true } : {})}
      className={cn(
        "min-w-0 shrink bg-primary p-0 text-center font-medium text-primary shadow-xs outline-none",
        "inset-ring inset-ring-(--color-border-control) transition-[box-shadow] duration-100",
        // Ô trống: không hiện chữ gợi ý; ô đang focus hiện "0" màu brand nhạt (Figma focused).
        "placeholder:text-transparent focus:placeholder:text-brand-tertiary-alt",
        // Đã nhập: viền 2 px border-control (Figma filled).
        "not-placeholder-shown:inset-ring-2",
        "focus:inset-ring-2 focus:inset-ring-(--color-border-brand) focus:shadow-focus-ring-shadow-xs",
        "aria-invalid:text-error-primary aria-invalid:inset-ring-(--color-border-error) aria-invalid:focus:shadow-focus-ring-error-shadow-xs",
        "disabled:cursor-not-allowed disabled:opacity-50",
        SLOT[size],
        className
      )}
      {...props}
    />
  )
}

function InputOTPSeparator({ className, ...props }: React.ComponentProps<"div">) {
  const { size } = React.useContext(InputOTPContext)
  return (
    <div
      data-slot="input-otp-separator"
      aria-hidden="true"
      className={cn("shrink-0 text-center font-medium text-quaternary", SEPARATOR[size], className)}
      {...props}
    >
      -
    </div>
  )
}

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator }
export type { InputOTPProps, InputOTPSlotProps, InputOTPSize }
