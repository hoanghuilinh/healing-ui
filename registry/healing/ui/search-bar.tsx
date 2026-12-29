"use client"

import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import ArrowLeftIcon from "@healing-icons/react/outline/arrow-left"
import MagnifierIcon from "@healing-icons/react/outline/magnifier"
import MicrophoneIcon from "@healing-icons/react/outline/microphone"
import CircleXmarkIcon from "@healing-icons/react/fill/circle-xmark"

import { FieldSide, useFieldDisabled } from "@/registry/healing/lib/field-scope"
import { useFormReset } from "@/registry/healing/lib/form-reset"
import { useLabels } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"
import { ButtonRoot } from "@/registry/healing/ui/button-root"

// Figma Search bar (16521:36047). Bảng ánh xạ: docs/mapping/search-bar.md.
// Ô tìm kiếm đầu màn hình mobile: iOS (cao 36, bo 10, nút chữ Cancel khi đang gõ) và Android (cao 56, bo tròn, mũi tên quay lại khi đang gõ).

const LABELS = {
  search: "Search",
  cancel: "Cancel",
  back: "Back",
  clear: "Clear search",
  voice: "Voice input",
}

type SearchBarPlatform = "ios" | "android"

const FIELD: Record<SearchBarPlatform, string> = {
  ios: "h-9 gap-sm rounded-lg px-md [&_[data-slot=search-bar-icon]]:size-[18px]",
  android: "h-14 gap-2xl rounded-full px-2xl [&_[data-slot=search-bar-icon]]:size-6",
}
// Nút icon không đệm: vùng bấm nới ra 8 px mỗi phía bằng ::after.
const ICON_BUTTON =
  "relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full outline-none after:absolute after:-inset-md after:content-[''] focus-visible:shadow-focus-ring data-disabled:cursor-not-allowed"

type SearchBarProps = Omit<React.ComponentProps<"input">, "size" | "value" | "defaultValue" | "onChange" | "type"> & {
  /** ios (mặc định) · android. */
  platform?: SearchBarPlatform
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Bấm Cancel (iOS) hoặc mũi tên quay lại (Android). Đã tự xoá chữ và đóng bàn phím ảo. */
  onCancel?: () => void
  /** Có thì hiện nút mic khi không gõ. */
  onVoiceInput?: () => void
  /** Chữ nút Cancel (iOS). */
  cancelLabel?: string
  /** Tên đọc các nút icon. */
  backLabel?: string
  clearLabel?: string
  voiceLabel?: string
  /** Đang gõ (Figma state=focused): hiện Cancel hoặc mũi tên, nút xoá. Tự quản theo focus nếu bỏ trống. */
  active?: boolean
  onActiveChange?: (active: boolean) => void
  /** Tên vùng role search. */
  searchLabel?: string
  className?: string
  inputClassName?: string
}

function SearchBar({
  platform = "ios",
  value: valueProp,
  defaultValue = "",
  onValueChange,
  onCancel,
  onVoiceInput,
  placeholder: placeholderProp,
  cancelLabel,
  backLabel,
  clearLabel,
  voiceLabel,
  searchLabel,
  className,
  inputClassName,
  active: activeProp,
  onActiveChange,
  onFocus,
  onKeyDown,
  disabled: disabledProp,
  ref,
  ...props
}: SearchBarProps) {
  const labels = useLabels("search-bar", LABELS)
  const placeholder = placeholderProp ?? labels.search
  const disabled = useFieldDisabled(disabledProp)
  const [inner, setInner] = React.useState(defaultValue)
  const value = valueProp ?? inner
  const [innerActive, setInnerActive] = React.useState(false)
  const active = activeProp ?? innerActive
  const setActive = (a: boolean) => {
    if (activeProp === undefined) setInnerActive(a)
    if (a !== active) onActiveChange?.(a)
  }
  const rootRef = React.useRef<HTMLDivElement>(null)
  const inputRef = React.useRef<HTMLInputElement>(null)
  React.useImperativeHandle(ref, () => inputRef.current!, [])
  const input = useFormReset(inputRef, () => setInner(defaultValue), valueProp)

  const setValue = (v: string) => {
    if (valueProp === undefined) setInner(v)
    onValueChange?.(v)
  }
  const cancel = () => {
    setValue("")
    setActive(false)
    // Nút vừa bấm biến mất: focus về khung, bấm Tab là vào lại ô. Về thẳng ô thì thanh lại mở ra như đang gõ.
    rootRef.current?.focus({ preventScroll: true })
    onCancel?.()
  }

  return (
    <div
      ref={rootRef}
      role="search"
      tabIndex={-1}
      aria-label={searchLabel}
      data-slot="search-bar"
      data-platform={platform}
      data-active={active ? "" : undefined}
      // Trong khe accessory của App bar: lề và nền là của thanh, không cộng thêm lần nữa.
      className={cn(
        "flex w-full items-center gap-md bg-primary px-2xl py-md outline-none print:break-inside-avoid in-data-[slot=app-bar-accessory]:bg-transparent in-data-[slot=app-bar-accessory]:p-0",
        className
      )}
      onBlur={(e) => {
        if (!rootRef.current?.contains(e.relatedTarget)) setActive(false)
      }}
    >
      <div data-slot="search-bar-field" className={cn("flex min-w-0 flex-1 items-center bg-tertiary text-fg-quaternary forced-edge", disabled && "opacity-50", FIELD[platform])}>
        {platform === "android" && active ? (
          <ButtonRoot aria-label={backLabel ?? labels.back} className={cn(ICON_BUTTON, "text-fg-secondary")} onClick={cancel}>
            <ArrowLeftIcon data-slot="search-bar-icon" aria-hidden className="rtl:-scale-x-100" />
          </ButtonRoot>
        ) : (
          <MagnifierIcon data-slot="search-bar-icon" aria-hidden className="shrink-0" />
        )}
        <FieldSide auto="entry">
          <InputPrimitive
            ref={input}
            type="search"
            data-slot="search-bar-input"
            // Không có nhãn nào (Field, Label, aria-label) thì trình duyệt lấy placeholder làm tên đọc.
            placeholder={placeholder}
            disabled={disabled}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onFocus={(e) => {
              setActive(true)
              onFocus?.(e)
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape" && value) {
                e.preventDefault()
                // Esc lần đầu chỉ xoá chữ, không đóng hộp thoại đang chứa ô tìm: hộp thoại nghe phím ở cả React lẫn document.
                e.stopPropagation()
                e.nativeEvent.stopImmediatePropagation()
                setValue("")
              }
              onKeyDown?.(e)
            }}
            className={cn(
              "h-6 w-full min-w-0 flex-1 bg-transparent text-md text-primary outline-none placeholder:text-tertiary disabled:cursor-not-allowed",
              "[&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none",
              inputClassName
            )}
            {...props}
          />
        </FieldSide>
        {active ? (
          value ? (
            <ButtonRoot
              aria-label={clearLabel ?? labels.clear}
              className={cn(ICON_BUTTON, platform === "ios" ? "[&_svg]:size-4!" : "[&_svg]:size-5!")}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                setValue("")
                inputRef.current?.focus()
              }}
            >
              <CircleXmarkIcon data-slot="search-bar-icon" aria-hidden />
            </ButtonRoot>
          ) : null
        ) : onVoiceInput ? (
          <ButtonRoot disabled={disabled} aria-label={voiceLabel ?? labels.voice} className={ICON_BUTTON} onClick={onVoiceInput}>
            <MicrophoneIcon data-slot="search-bar-icon" aria-hidden />
          </ButtonRoot>
        ) : null}
      </div>
      {platform === "ios" && active ? (
        // ButtonRoot có sẵn tabindex: Safari chỉ đưa focus vào nút có tabindex. Thiếu thì chạm vào Cancel, ô mất focus trước,
        // thanh đóng và nút biến mất khi chưa kịp nhận bấm.
        <ButtonRoot
          data-slot="search-bar-cancel"
          className="shrink-0 cursor-pointer rounded-xs text-md font-medium text-brand-secondary outline-none hover:text-brand-secondary-hover focus-visible:shadow-focus-ring"
          onClick={cancel}
        >
          {cancelLabel ?? labels.cancel}
        </ButtonRoot>
      ) : null}
    </div>
  )
}

export { SearchBar }
export type { SearchBarPlatform, SearchBarProps }
