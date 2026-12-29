"use client"

import * as React from "react"
import ArrowUpIcon from "@healing-icons/react/outline/arrow-up"
import MediaStopOutlineIcon from "@healing-icons/react/outline/media-stop"
import MicrophoneIcon from "@healing-icons/react/outline/microphone"
import PaperclipIcon from "@healing-icons/react/outline/paperclip"
import MediaStopIcon from "@healing-icons/react/fill/media-stop"

import { rowsStyle, useFieldSizing } from "@/registry/healing/lib/field-sizing"
import { useFormReset } from "@/registry/healing/lib/form-reset"
import { asWritten } from "@/registry/healing/lib/inline-text"
import { useLabels } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"
import { IconButton, type IconButtonProps } from "@/registry/healing/ui/icon-button"

// Figma Prompt input (17011:1433). Bảng ánh xạ: docs/mapping/prompt-input.md.
// Ghép như AI Elements: PromptInput (form) > PromptInputTextarea + PromptInputFooter (PromptInputTools + nút).

type PromptInputLayout = "stacked" | "inline"
type PromptInputVariant = "outline" | "gray" | "elevated" | "glass"
type PromptInputSize = "md" | "lg"

type PromptInputContextValue = {
  layout: PromptInputLayout
  size: PromptInputSize
  value: string
  setValue: (v: string) => void
  disabled: boolean
  listening: boolean
  statusText: string
  formRef: React.RefObject<HTMLFormElement | null>
}

const LABELS = {
  listening: "Listening…",
  placeholder: "Ask anything…",
  message: "Message",
  attach: "Attach file",
  voice: "Voice input",
  stopVoice: "Stop voice input",
  send: "Send message",
  stop: "Stop generating",
}

const PromptInputContext = React.createContext<PromptInputContextValue | null>(null)

function usePromptInput() {
  const ctx = React.useContext(PromptInputContext)
  if (!ctx) throw new Error("PromptInput parts must be used inside <PromptInput>.")
  return ctx
}

// Viền vẽ phía trong (inset-ring) như stroke INSIDE của Figma; focus: viền border-brand 2 px kèm vòng focus.
// Tên class phải viết đủ: Tailwind đọc chữ trong tệp, ghép bằng ${…} thì không sinh CSS.
const FOCUS = "has-[textarea:focus-visible]:inset-ring-2 has-[textarea:focus-visible]:inset-ring-(--color-border-brand)"
// Đang nghe giọng nói thì ô chỉ đọc: trỏ vào không đổi viền, bóng.
const VARIANT: Record<PromptInputVariant, string> = {
  outline: cn(
    "bg-primary shadow-xs inset-ring inset-ring-(--color-border-primary) hover:inset-ring-(--color-border-primary-hover) has-[textarea[readonly]]:hover-off",
    "has-[textarea:focus-visible]:shadow-focus-ring-shadow-xs",
    FOCUS
  ),
  gray: cn("bg-secondary shadow-xs forced-edge has-[textarea:focus-visible]:shadow-focus-ring", FOCUS),
  elevated: cn(
    "bg-primary shadow-md inset-ring inset-ring-(--color-border-image) hover:shadow-lg has-[textarea[readonly]]:hover:shadow-md",
    "has-[textarea:focus-visible]:shadow-focus-ring-shadow-sm",
    FOCUS
  ),
  glass: cn(
    "bg-alpha-white-80 shadow-lg backdrop-blur-lg inset-ring inset-ring-(--color-border-secondary)",
    "has-[textarea:focus-visible]:shadow-[var(--shadow-focus-ring),var(--shadow-lg)]",
    FOCUS
  ),
}
// inline: bo 32 nên một dòng là tròn hẳn; gõ nhiều dòng thì góc vẫn gọn và nút nằm ở đáy.
const FIELD: Record<PromptInputLayout, Record<PromptInputSize, string>> = {
  stacked: { md: "flex-col rounded-xl p-xl", lg: "flex-col rounded-xl p-2xl" },
  inline: { md: "flex-row items-end rounded-5xl p-lg", lg: "flex-row items-end rounded-5xl p-xl" },
}

type PromptInputProps = Omit<React.ComponentProps<"form">, "onSubmit" | "children"> & {
  children?: React.ReactNode
  /** stacked (mặc định): chữ trên, hàng nút dưới · inline: một hàng bo tròn. */
  layout?: PromptInputLayout
  /** Figma style: outline (mặc định) · gray · elevated · glass. */
  variant?: PromptInputVariant
  /** md (mặc định): nút 36, chữ Text md · lg: nút 40, chữ Text lg. */
  size?: PromptInputSize
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Gửi (Enter hoặc nút gửi). Chữ đã cắt khoảng trắng hai đầu; không gọi khi rỗng. */
  onSubmit?: (value: string, event: React.FormEvent<HTMLFormElement>) => void
  /** Xoá chữ sau khi gửi (mặc định true, chỉ khi không điều khiển value). */
  clearOnSubmit?: boolean
  disabled?: boolean
  /** Đang nghe giọng nói (Figma state=listening): ô hiện statusText, nút gửi khoá. */
  listening?: boolean
  statusText?: string
  /** Dòng gợi ý dưới ô (Figma showHint), ví dụ "AI can make mistakes. Check important info." */
  hint?: React.ReactNode
  /** Lớp cho khung ô (Field). className đặt cho form ngoài cùng. */
  fieldClassName?: string
}

function PromptInput({
  layout = "stacked",
  variant = "outline",
  size = "md",
  value: valueProp,
  defaultValue = "",
  onValueChange,
  onSubmit,
  clearOnSubmit = true,
  disabled = false,
  listening = false,
  statusText: statusTextProp,
  hint,
  className,
  fieldClassName,
  children,
  ref,
  ...props
}: PromptInputProps) {
  const labels = useLabels("prompt-input", LABELS)
  const statusText = statusTextProp ?? labels.listening
  const [inner, setInner] = React.useState(defaultValue)
  const value = valueProp ?? inner
  const formRef = React.useRef<HTMLFormElement>(null)
  React.useImperativeHandle(ref, () => formRef.current!, [])
  const form = useFormReset(formRef, () => setInner(defaultValue), valueProp)
  const setValue = React.useCallback(
    (v: string) => {
      if (valueProp === undefined) setInner(v)
      onValueChange?.(v)
    },
    [valueProp, onValueChange]
  )
  const ctx = React.useMemo(
    () => ({ layout, size, value, setValue, disabled, listening, statusText, formRef }),
    [layout, size, value, setValue, disabled, listening, statusText]
  )
  return (
    <PromptInputContext.Provider value={ctx}>
      <form
        ref={form}
        data-slot="prompt-input"
        data-layout={layout}
        data-variant={variant}
        data-size={size}
        className={cn("flex w-full flex-col gap-sm", className)}
        onSubmit={(e) => {
          e.preventDefault()
          const text = value.trim()
          if (!text || disabled || listening) return
          onSubmit?.(text, e)
          if (clearOnSubmit && valueProp === undefined) setInner("")
        }}
        {...props}
      >
        <div
          data-slot="prompt-input-field"
          aria-disabled={disabled || undefined}
          className={cn(
            "flex gap-md transition-[box-shadow] duration-100 motion-reduce:transition-none print:break-inside-avoid",
            FIELD[layout][size],
            VARIANT[variant],
            disabled && "pointer-events-none opacity-50",
            fieldClassName
          )}
        >
          {children}
        </div>
        {hint ? (
          <p data-slot="prompt-input-hint" className="text-sm text-tertiary">
            {asWritten(hint)}
          </p>
        ) : null}
        {listening ? (
          <span className="sr-only" aria-live="polite">
            {statusText}
          </span>
        ) : null}
      </form>
    </PromptInputContext.Provider>
  )
}

type PromptInputTextareaProps = Omit<React.ComponentProps<"textarea">, "value" | "defaultValue">

/** Vùng chữ tự giãn: Enter gửi, Shift+Enter xuống dòng. Tối thiểu 2 dòng (stacked), 1 dòng (inline); đổi bằng rows. */
function PromptInputTextarea({ className, placeholder, onKeyDown, onChange, rows: rowsProp, style, ref, ...props }: PromptInputTextareaProps) {
  const labels = useLabels("prompt-input", LABELS)
  const box = useFieldSizing(ref)
  const { layout, size, value, setValue, disabled, listening, statusText, formRef } = usePromptInput()
  const rows = rowsProp ?? (layout === "stacked" ? 2 : 1)
  const shown = listening ? "" : value
  return (
    <textarea
      ref={box}
      data-slot="prompt-input-textarea"
      aria-label={props["aria-labelledby"] ? undefined : (props["aria-label"] ?? labels.message)}
      rows={rows}
      style={rowsStyle(rows, style)}
      placeholder={listening ? statusText : (placeholder ?? labels.placeholder)}
      value={shown}
      readOnly={listening}
      disabled={disabled}
      onChange={(e) => {
        setValue(e.target.value)
        onChange?.(e)
      }}
      onKeyDown={(e) => {
        onKeyDown?.(e)
        // Phím của bộ gõ tiếng Nhật, tiếng Trung: Enter lúc này là chốt chữ, chưa gửi (Safari báo bằng keyCode 229).
        if (e.defaultPrevented || e.nativeEvent.isComposing || e.keyCode === 229) return
        if (e.key === "Enter" && !e.shiftKey) {
          e.preventDefault()
          formRef.current?.requestSubmit()
        }
      }}
      className={cn(
        "block max-h-60 print:max-h-[none] w-full min-w-0 resize-none bg-transparent px-xs text-primary outline-none field-sizing-content",
        listening ? "placeholder:text-tertiary" : "placeholder:text-placeholder",
        // Mỗi đoạn đọc và canh theo ngôn ngữ đang gõ; ô còn trống thì con trỏ đứng ở đầu ô của trang.
        "[unicode-bidi:plaintext] placeholder:[unicode-bidi:plaintext]",
        !shown && "text-left rtl:text-right",
        size === "md" ? "text-md" : "text-lg",
        layout === "stacked" ? "min-h-[calc(var(--rows)*1lh)]" : "min-h-[calc(var(--rows)*1lh+--spacing(3))] flex-1 py-sm",
        className
      )}
      {...props}
    />
  )
}

/** Hàng nút dưới chữ (stacked); inline thì các nút nằm cùng hàng với chữ. */
function PromptInputFooter({ className, ...props }: React.ComponentProps<"div">) {
  const { layout } = usePromptInput()
  return (
    <div
      data-slot="prompt-input-footer"
      className={cn(layout === "stacked" ? "flex items-center gap-md" : "contents", className)}
      {...props}
    />
  )
}

/** Nhóm công cụ bên trái (Figma slot tools): nút Attach, Search, Deep research… inline thì đứng trước chữ. */
function PromptInputTools({ className, ...props }: React.ComponentProps<"div">) {
  const { layout } = usePromptInput()
  return (
    <div
      data-slot="prompt-input-tools"
      className={cn("flex items-center gap-xs", layout === "stacked" ? "min-w-0 flex-1" : "order-first", className)}
      {...props}
    />
  )
}

type PromptInputButtonProps = Omit<IconButtonProps, "size"> & { size?: IconButtonProps["size"] }

/** Nút icon trong ô (mặc định tertiary): cỡ theo ô (sm 36, md 40), inline thì tròn. */
function PromptInputButton({ className, hierarchy = "tertiary", disabled, ...props }: PromptInputButtonProps) {
  const ctx = usePromptInput()
  return (
    <IconButton
      size={ctx.size === "md" ? "sm" : "md"}
      className={cn(ctx.layout === "inline" && "rounded-full", className)}
      {...({ hierarchy, ...props } as IconButtonProps)}
      disabled={ctx.disabled || disabled}
    />
  )
}

type PromptInputAttachButtonProps = Omit<PromptInputButtonProps, "icon" | "accessibleLabel"> & {
  accessibleLabel?: string
}

/** Nút đính kèm mặc định của slot tools (paperclip, "Attach file"). */
function PromptInputAttachButton({ accessibleLabel, ...props }: PromptInputAttachButtonProps) {
  const labels = useLabels("prompt-input", LABELS)
  return <PromptInputButton icon={<PaperclipIcon />} accessibleLabel={accessibleLabel ?? labels.attach} {...props} />
}

type PromptInputDictationProps = Omit<PromptInputButtonProps, "icon" | "accessibleLabel" | "hierarchy"> & {
  accessibleLabel?: string
  stopLabel?: string
}

/** Nút giọng nói (Figma Dictate): khi PromptInput listening thì thành nút dừng secondary. */
function PromptInputDictation({ accessibleLabel, stopLabel, ...props }: PromptInputDictationProps) {
  const labels = useLabels("prompt-input", LABELS)
  const { listening } = usePromptInput()
  return listening ? (
    <PromptInputButton hierarchy="secondary" icon={<MediaStopIcon />} accessibleLabel={stopLabel ?? labels.stopVoice} {...props} />
  ) : (
    <PromptInputButton icon={<MicrophoneIcon />} accessibleLabel={accessibleLabel ?? labels.voice} {...props} />
  )
}

type PromptInputSubmitProps = Omit<PromptInputButtonProps, "icon" | "accessibleLabel" | "hierarchy" | "type"> & {
  /** ready (mặc định) · streaming: AI đang trả lời, nút thành Dừng (gọi onStop). */
  status?: "ready" | "streaming"
  onStop?: () => void
  accessibleLabel?: string
  stopLabel?: string
}

/** Nút gửi primary; khoá khi ô rỗng hoặc đang nghe; streaming thì thành nút Dừng. */
function PromptInputSubmit({
  status = "ready",
  onStop,
  accessibleLabel,
  stopLabel,
  disabled = false,
  onClick,
  ...props
}: PromptInputSubmitProps) {
  const labels = useLabels("prompt-input", LABELS)
  const { value, listening } = usePromptInput()
  if (status === "streaming") {
    return (
      <PromptInputButton
        hierarchy="primary"
        type="button"
        icon={<MediaStopOutlineIcon />}
        accessibleLabel={stopLabel ?? labels.stop}
        onClick={(e) => {
          onClick?.(e)
          // Dừng xong là nút này thành nút gửi ngay trong lần bấm đó; không chặn thì trình duyệt gửi luôn chữ đang gõ dở.
          e.preventDefault()
          onStop?.()
        }}
        disabled={disabled}
        {...props}
      />
    )
  }
  return (
    <PromptInputButton
      hierarchy="primary"
      type="submit"
      icon={<ArrowUpIcon />}
      accessibleLabel={accessibleLabel ?? labels.send}
      disabled={disabled || listening || !value.trim()}
      onClick={onClick}
      {...props}
    />
  )
}

export {
  PromptInput,
  PromptInputAttachButton,
  PromptInputButton,
  PromptInputDictation,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputTools,
  usePromptInput,
}
export type {
  PromptInputLayout,
  PromptInputProps,
  PromptInputSize,
  PromptInputSubmitProps,
  PromptInputTextareaProps,
  PromptInputVariant,
}
