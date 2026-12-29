"use client"

import * as React from "react"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"

import { BLACK, DEFAULT_COLOR, normalizeHex } from "@/registry/healing/lib/color"
import { leftByClosing, useFieldDisabled, useLeave } from "@/registry/healing/lib/field-scope"
import { useFormReset } from "@/registry/healing/lib/form-reset"
import { useLabels } from "@/registry/healing/lib/labels"
import { usePortalDir } from "@/registry/healing/lib/rtl"
import { cn } from "@/registry/healing/lib/utils"
import { ColorPicker, type ColorPickerProps, PICKER_FIT_SCREEN } from "@/registry/healing/ui/color-picker"
import { ColorSwatch } from "@/registry/healing/ui/color-swatch"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/registry/healing/ui/input-group"

// Color input theo Figma Color input 18559:306955 (docs/mapping/color-input.md).
// Ô Input group: đầu ô là nút ô màu mở Color picker (popover), sau là ô gõ mã hex.
// Gõ mã sai: aria-invalid khi rời ô, giữ màu cũ. Figma: size xs · sm · md · lg cùng thang Input; read-only không mở picker.

const LABELS = { open: "Open color picker", dialog: "Color picker" }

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
  disabled: disabledProp,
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
  const frame = useLeave(onBlur)
  const labels = useLabels("color-input", LABELS)
  const disabled = useFieldDisabled(disabledProp)
  const [inner, setInner] = React.useState(() => normalizeHex(defaultValue) ?? BLACK)
  const value = valueProp !== undefined ? (normalizeHex(valueProp) ?? valueProp) : inner
  const [draft, setDraft] = React.useState<string | null>(null)
  const [draftInvalid, setDraftInvalidState] = React.useState(false)
  const setDraftInvalid = (bad: boolean) => {
    if (bad !== draftInvalid) onValidityChange?.(!bad)
    setDraftInvalidState(bad)
  }
  const input = useFormReset(ref, () => {
    setInner(normalizeHex(defaultValue) ?? BLACK)
    setDraft(null)
    setDraftInvalid(false)
  })
  const [open, setOpen] = React.useState(false)

  const commit = (next: string) => {
    if (valueProp === undefined) setInner(next)
    onValueChange?.(next)
  }

  const save = () => {
    if (draft === null) return
    const next = normalizeHex(draft.startsWith("#") ? draft : `#${draft}`)
    if (next) {
      setDraftInvalid(false)
      setDraft(null)
      if (next !== value) commit(next)
    } else {
      setDraftInvalid(true)
    }
  }

  const isInvalid = invalid || draftInvalid

  return (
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
      <InputGroupInput
        ref={input}
        id={id}
        name={name}
        value={draft ?? value}
        placeholder={placeholder}
        readOnly={readOnly}
        spellCheck={false}
        autoComplete="off"
        aria-invalid={isInvalid || undefined}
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
        {...aria}
      />
    </InputGroup>
  )
}

export { ColorInput }
export type { ColorInputProps, ColorInputSize }
