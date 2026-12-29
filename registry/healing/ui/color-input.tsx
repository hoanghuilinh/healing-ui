"use client"

import * as React from "react"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"

import { BLACK, DEFAULT_COLOR, normalizeHex } from "@/registry/healing/lib/color"
import { FieldOwner, FieldSide, leftByClosing } from "@/registry/healing/lib/field-scope"
import { useFormReset } from "@/registry/healing/lib/form-reset"
import { useLabels } from "@/registry/healing/lib/labels"
import { usePortalDir } from "@/registry/healing/lib/rtl"
import { cn } from "@/registry/healing/lib/utils"
import { ColorPicker, type ColorPickerProps, PICKER_FIT_SCREEN } from "@/registry/healing/ui/color-picker"
import { ColorSwatch } from "@/registry/healing/ui/color-swatch"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/registry/healing/ui/input-group"

// Color input theo Figma Color input 18559:306955 (docs/mapping/color-input.md).
// Ô Input group: đầu ô là nút ô màu mở Color picker (popover), sau là ô gõ mã hex.
// Gõ mã sai: aria-invalid khi rời ô, giữ màu cũ; câu lỗi đặt bằng setCustomValidity nên form không gửi và FieldError hiện được câu đó.
// Figma: size xs · sm · md · lg cùng thang Input; read-only không mở picker.

const LABELS = {
  open: "Open color picker",
  dialog: "Color picker",
  /** Câu lỗi khi mã gõ vào không đọc được, kèm một mã mẫu. */
  invalid: (example: string) => `Enter a color code like ${example}`,
}

type ColorInputSize = "xs" | "sm" | "md" | "lg"

type ColorInputProps = {
  value?: string
  defaultValue?: string
  /** Gọi khi có màu hợp lệ mới: "#RRGGBB" (hoặc "#RRGGBBAA" khi alpha). */
  onValueChange?: (value: string) => void
  size?: ColorInputSize
  /** Cho chỉnh độ trong trong picker. Mặc định false (Figma value là mã 6 số). */
  alpha?: boolean
  /** Hàng màu đã lưu trong picker. */
  swatches?: ColorPickerProps["swatches"]
  invalid?: boolean
  /** Gọi khi mã đang gõ thành hợp lệ hoặc sai (lúc rời ô, Enter), để Field hiện lỗi. */
  onValidityChange?: (valid: boolean) => void
  disabled?: boolean
  readOnly?: boolean
  /** Tên nút ô màu. Mặc định "Open color picker". */
  pickerLabel?: string
  pickerLabels?: ColorPickerProps["labels"]
  id?: string
  name?: string
  placeholder?: string
  className?: string
  /** Ô gõ mã màu, để form đưa focus về khi báo lỗi. */
  ref?: React.Ref<HTMLInputElement>
  /** Focus rời cả khung, kể cả bảng màu đang mở. */
  onBlur?: React.FocusEventHandler<HTMLElement>
  "aria-label"?: string
  "aria-labelledby"?: string
  "aria-describedby"?: string
}

// Figma: ô màu 20 ở mọi cỡ (xs cao 32, đệm 6 vẫn vừa).
const SWATCH: Record<ColorInputSize, string> = { xs: "size-5", sm: "size-5", md: "size-5", lg: "size-5" }

/** Ô nhập màu: ô màu tròn 20 mở Color picker, mã hex chữ hoa có #. */
function ColorInput({
  value: valueProp,
  defaultValue = DEFAULT_COLOR,
  onValueChange,
  size = "md",
  alpha = false,
  swatches,
  invalid = false,
  onValidityChange,
  disabled = false,
  readOnly = false,
  pickerLabel,
  pickerLabels,
  id,
  name,
  placeholder = BLACK,
  className,
  ref,
  onBlur,
  ...aria
}: ColorInputProps) {
  const dir = usePortalDir()
  const labels = useLabels("color-input", LABELS)
  const [inner, setInner] = React.useState(() => normalizeHex(defaultValue) ?? BLACK)
  const value = valueProp !== undefined ? (normalizeHex(valueProp) ?? valueProp) : inner
  const [draft, setDraft] = React.useState<string | null>(null)
  const [draftInvalid, setDraftInvalidState] = React.useState(false)
  const inputRef = React.useRef<HTMLInputElement>(null)
  // Ô ẩn mang giá trị cho Field; null khi đứng ngoài Field.
  const ownerRef = React.useRef<HTMLInputElement>(null)
  React.useImperativeHandle(ref, () => inputRef.current!, [])
  const problem = draftInvalid ? labels.invalid(DEFAULT_COLOR) : ""
  React.useLayoutEffect(() => inputRef.current?.setCustomValidity(problem), [problem])
  const setDraftInvalid = (bad: boolean) => {
    // Đặt câu lỗi ngay trong sự kiện: Field đọc nó ở cùng sự kiện, trước khi trang vẽ lại.
    for (const box of [inputRef.current, ownerRef.current]) box?.setCustomValidity(bad ? labels.invalid(DEFAULT_COLOR) : "")
    if (bad !== draftInvalid) onValidityChange?.(!bad)
    setDraftInvalidState(bad)
  }
  const box = useFormReset(inputRef, () => {
    setInner(normalizeHex(defaultValue) ?? BLACK)
    setDraft(null)
    setDraftInvalid(false)
  }, valueProp)
  const [open, setOpen] = React.useState(false)

  const commit = (next: string) => {
    if (valueProp === undefined) setInner(next)
    onValueChange?.(next)
  }

  const save = () => {
    if (draft === null) return
    // Gõ rồi xoá về như cũ, kể cả ô vốn đang trống, thì không có gì sai.
    const next = draft === value ? draft : normalizeHex(draft)
    if (next !== null) {
      setDraftInvalid(false)
      setDraft(null)
      if (next !== value) commit(next)
    } else {
      setDraftInvalid(true)
    }
  }

  return (
    <FieldOwner
      {...aria}
      id={id}
      name={name}
      value={value}
      draft={draft ?? ""}
      disabled={disabled}
      problem={problem}
      wrong
      inputRef={ownerRef}
      onBlur={onBlur}
    >
      {({ disabled, typed, input, frame }) => (
        <InputGroup size={size} disabled={disabled} data-slot="color-input" className={className} {...frame}>
          <InputGroupAddon align="inline-start">
            <PopoverPrimitive.Root open={open && !disabled && !readOnly} onOpenChange={setOpen}>
              <PopoverPrimitive.Trigger
                data-slot="color-input-trigger"
                disabled={disabled || readOnly}
                aria-label={pickerLabel ?? labels.open}
                aria-haspopup="dialog"
                // Figma: ô màu cách mép 12 (xs 8), chữ cách ô màu 8. Addon có nút nên đệm 4; nút 24 bọc ô 20 (thừa 2 mỗi bên)
                // nên nút lề trái 6 (xs 2) và ô nhập đệm trái 6 thay vì 8; không dùng lề âm để ô nhập không đè vùng bấm 24.
                className="ms-sm flex size-6 shrink-0 items-center justify-center rounded-full outline-none group-data-[size=xs]/input-group:ms-xxs focus-visible:shadow-focus-ring data-disabled:cursor-not-allowed"
              >
                <ColorSwatch color={normalizeHex(value) ?? "transparent"} className={SWATCH[size]} />
              </PopoverPrimitive.Trigger>
              <PopoverPrimitive.Portal dir={dir}>
                <PopoverPrimitive.Positioner side="bottom" align="start" sideOffset={8} alignOffset={size === "xs" ? -6 : -10} collisionPadding={8} sticky className="isolate z-50 print:hidden">
                  <PopoverPrimitive.Popup
                    data-slot="color-input-content"
                    // Sự kiện trong portal vẫn nổi lên cây React: chặn để InputGroupAddon không đẩy focus về ô nhập.
                    onClick={(e) => e.stopPropagation()}
                    aria-label={pickerLabels?.area ?? labels.dialog}
                    className={cn(
                      "origin-(--transform-origin) outline-none transition-[opacity,scale] duration-100 motion-reduce:transition-none",
                      "data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0"
                    )}
                  >
                    <ColorPicker
                      value={normalizeHex(value) ?? undefined}
                      onValueChange={(next) => {
                        setDraft(null)
                        setDraftInvalid(false)
                        commit(next)
                      }}
                      alpha={alpha}
                      swatches={swatches}
                      labels={pickerLabels}
                      className={PICKER_FIT_SCREEN}
                    />
                  </PopoverPrimitive.Popup>
                </PopoverPrimitive.Positioner>
              </PopoverPrimitive.Portal>
            </PopoverPrimitive.Root>
          </InputGroupAddon>
          <FieldSide>
            <InputGroupInput
              {...typed}
              ref={box}
              value={draft ?? value}
              placeholder={placeholder}
              readOnly={readOnly}
              spellCheck={false}
              autoComplete="off"
              aria-invalid={invalid || draftInvalid || typed["aria-invalid"]}
              onChange={(e) => {
                setDraft(e.target.value)
                setDraftInvalid(false)
              }}
              onBlur={(e) => {
                if (!leftByClosing(e.nativeEvent)) save()
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") save()
              }}
              // Trang viết từ phải sang trái: dấu # vẫn đứng trước mã, mã nằm cạnh ô màu.
              className="ps-sm! uppercase tabular-nums rtl:text-right rtl:[unicode-bidi:plaintext] rtl:placeholder:[unicode-bidi:plaintext]"
            />
          </FieldSide>
          {input}
        </InputGroup>
      )}
    </FieldOwner>
  )
}

export { ColorInput }
export type { ColorInputProps, ColorInputSize }
