"use client"

import * as React from "react"
import { CalendarIcon } from "@healing-icons/react"

import { cn } from "@/registry/healing/lib/utils"
import type { DateRange } from "@/registry/healing/ui/calendar"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/registry/healing/ui/input-group"

// Figma: Date input 16821:13235 (mode single, range; size xs, sm, md, lg; invalid; state). Bảng ánh xạ: docs/mapping/date-input.md.
// Figma vẽ MM / DD / YYYY như ba đoạn, nhưng dòng A11y của set chốt một textbox (input type=text inputmode=numeric)
// có định dạng gợi ý: code là ô gõ một dòng, tự chèn dấu "/" khi gõ số; đủ 10 ký tự và đúng ngày thì báo giá trị,
// sai thì aria-invalid. range: hai ô (Start date, End date) trong một khung, nối bằng gạch ngắn như Figma.

type DateInputSize = "xs" | "sm" | "md" | "lg"

function pad(n: number) {
  return String(n).padStart(2, "0")
}

/** Date -> "MM/DD/YYYY". */
function formatDateText(d?: Date) {
  return d
    ? `${pad(d.getMonth() + 1)}/${pad(d.getDate())}/${d.getFullYear()}`
    : ""
}

/** "MM/DD/YYYY" -> Date, sai định dạng hoặc ngày không có (02/30) thì null. */
function parseDateText(s: string): Date | null {
  const m = /^\s*(\d{1,2})\/(\d{1,2})\/(\d{4})\s*$/.exec(s)
  if (!m) return null
  const month = Number(m[1]) - 1
  const d = new Date(Number(m[3]), month, Number(m[2]))
  return d.getMonth() === month && d.getDate() === Number(m[2]) ? d : null
}

/** Giữ số, tự chèn "/" sau tháng và ngày (gõ 10082026 thành 10/08/2026). */
function maskDateText(raw: string, prev: string) {
  // Đang xoá dấu "/" thì để nguyên cho người dùng xoá tiếp.
  if (raw.length < prev.length) return raw
  const digits = raw.replace(/\D/g, "").slice(0, 8)
  let out = digits.slice(0, 2)
  if (digits.length > 2 || (digits.length === 2 && raw.endsWith("/")))
    out += "/" + digits.slice(2, 4)
  else if (digits.length === 2) out += "/"
  if (digits.length > 4) out += "/" + digits.slice(4)
  else if (digits.length === 4) out += "/"
  return out
}

const sameDay = (a?: Date, b?: Date) =>
  a && b ? a.toDateString() === b.toDateString() : a === b

type DateTextFieldProps = {
  value?: Date
  onCommit: (d: Date | undefined) => void
  onInvalidChange: (invalid: boolean) => void
  invalid: boolean
  className?: string
} & Omit<
  React.ComponentProps<typeof InputGroupInput>,
  "value" | "defaultValue" | "onChange"
>

/** Một ô gõ ngày: giữ chữ đang gõ, chỉ báo giá trị khi đủ ngày hợp lệ hoặc xoá trắng. */
function DateTextField({
  value,
  onCommit,
  onInvalidChange,
  invalid,
  className,
  onBlur,
  ...props
}: DateTextFieldProps) {
  const [text, setText] = React.useState(formatDateText(value))
  const [prev, setPrev] = React.useState(value)
  if (!sameDay(prev, value)) {
    setPrev(value)
    if (!sameDay(parseDateText(text) ?? undefined, value))
      setText(formatDateText(value))
  }
  return (
    <InputGroupInput
      type="text"
      inputMode="numeric"
      autoComplete="off"
      placeholder="MM/DD/YYYY"
      maxLength={10}
      value={text}
      aria-invalid={invalid || undefined}
      onChange={(e) => {
        const next = maskDateText(e.target.value, text)
        setText(next)
        if (next === "") {
          onInvalidChange(false)
          onCommit(undefined)
        } else if (next.length === 10) {
          const d = parseDateText(next)
          onInvalidChange(!d)
          if (d) onCommit(d)
        } else onInvalidChange(false)
      }}
      onBlur={(e) => {
        // Rời ô khi chưa gõ đủ: báo lỗi định dạng.
        if (text !== "" && !parseDateText(text)) onInvalidChange(true)
        onBlur?.(e)
      }}
      className={className}
      {...props}
    />
  )
}

type DateInputBaseProps = {
  /** xs 32 (mặc định, như Figma) · sm 36 · md 40 · lg 44: cao như Input cùng cỡ. */
  size?: DateInputSize
  /** Icon lịch đầu ô (Figma showIconLeading). */
  showIcon?: boolean
  /** Ép trạng thái lỗi (lỗi từ form); lỗi định dạng ô tự bật. */
  invalid?: boolean
  disabled?: boolean
  readOnly?: boolean
  required?: boolean
  className?: string
  "aria-describedby"?: string
}

type DateInputSingleProps = DateInputBaseProps & {
  mode?: "single"
  value?: Date
  defaultValue?: Date
  onValueChange?: (value: Date | undefined) => void
  id?: string
  name?: string
  "aria-label"?: string
  "aria-labelledby"?: string
}

type DateInputRangeProps = DateInputBaseProps & {
  mode: "range"
  value?: DateRange
  defaultValue?: DateRange
  onValueChange?: (value: DateRange) => void
  /** Tên đọc của hai ô (mặc định Start date, End date). */
  startLabel?: string
  endLabel?: string
  /** Tên nhóm hai ô (Figma: fieldset + legend); hoặc aria-labelledby trỏ tới nhãn. */
  "aria-label"?: string
  "aria-labelledby"?: string
}

type DateInputProps = DateInputSingleProps | DateInputRangeProps

/** Ô gõ ngày MM/DD/YYYY, một ngày hoặc khoảng ngày. */
function DateInput(props: DateInputProps) {
  const {
    size = "xs",
    showIcon = false,
    invalid: invalidProp,
    disabled,
    readOnly,
    required,
    className,
  } = props
  const range = props.mode === "range"
  const [inner, setInner] = React.useState<Date | DateRange | undefined>(
    props.defaultValue
  )
  const value = (props.value !== undefined ? props.value : inner) as
    Date | DateRange | undefined
  const commit = (v: Date | DateRange | undefined) => {
    if (props.value === undefined) setInner(v)
    ;(
      props.onValueChange as
        ((v: Date | DateRange | undefined) => void) | undefined
    )?.(v)
  }
  const [badStart, setBadStart] = React.useState(false)
  const [badEnd, setBadEnd] = React.useState(false)
  const r = (range ? value : undefined) as DateRange | undefined
  // range: ngày cuối trước ngày đầu cũng là lỗi.
  const order = !!(r?.from && r?.to && r.to < r.from)
  const shared = {
    disabled,
    readOnly,
    required,
    "aria-describedby": props["aria-describedby"],
  }

  return (
    <InputGroup
      size={size}
      disabled={disabled}
      data-date-input=""
      data-mode={range ? "range" : "single"}
      aria-label={range ? props["aria-label"] : undefined}
      aria-labelledby={range ? props["aria-labelledby"] : undefined}
      className={cn(readOnly && "bg-secondary shadow-none", className)}
    >
      {showIcon ? (
        <InputGroupAddon>
          <CalendarIcon aria-hidden />
        </InputGroupAddon>
      ) : null}
      {range ? (
        <>
          <DateTextField
            {...shared}
            aria-label={
              (props as DateInputRangeProps).startLabel ?? "Start date"
            }
            value={r?.from}
            invalid={!!invalidProp || badStart || order}
            onInvalidChange={setBadStart}
            onCommit={(d) => commit({ from: d, to: r?.to })}
            className="field-sizing-content w-auto flex-none pr-0"
          />
          <InputGroupText aria-hidden className="px-md text-quaternary">
            –
          </InputGroupText>
          <DateTextField
            {...shared}
            aria-label={(props as DateInputRangeProps).endLabel ?? "End date"}
            value={r?.to}
            invalid={!!invalidProp || badEnd || order}
            onInvalidChange={setBadEnd}
            onCommit={(d) => commit({ from: r?.from, to: d })}
            className="pl-0!"
          />
        </>
      ) : (
        <DateTextField
          {...shared}
          id={(props as DateInputSingleProps).id}
          name={(props as DateInputSingleProps).name}
          aria-label={props["aria-label"]}
          aria-labelledby={props["aria-labelledby"]}
          value={value as Date | undefined}
          invalid={!!invalidProp || badStart}
          onInvalidChange={setBadStart}
          onCommit={(d) => commit(d)}
        />
      )}
    </InputGroup>
  )
}

export { DateInput, formatDateText, parseDateText }
export type { DateInputProps }
