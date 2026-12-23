"use client"

import * as React from "react"
import { CalendarIcon } from "@healing-icons/react"

import { useLabels, useLocale } from "@/registry/healing/lib/labels"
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
// Thứ tự ngày, tháng, năm theo locale: en-US MM/DD/YYYY (Figma), vi-VN DD/MM/YYYY, ja-JP YYYY/MM/DD.

const LABELS = {
  start: "Start date",
  end: "End date",
  /** Chữ gợi ý của từng phần, ghép theo thứ tự của ngôn ngữ. */
  day: "DD",
  month: "MM",
  year: "YYYY",
}

type DateInputSize = "xs" | "sm" | "md" | "lg"

function pad(n: number) {
  return String(n).padStart(2, "0")
}

type DatePart = "day" | "month" | "year"

/** Thứ tự ngày, tháng, năm và dấu ngăn mà ngôn ngữ đó dùng. */
function datePattern(locale: string) {
  const parts = new Intl.DateTimeFormat(locale, {
    calendar: "gregory",
    numberingSystem: "latn",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date(2026, 11, 23))
  const order = parts
    .map((p) => p.type)
    .filter((t): t is DatePart => t === "day" || t === "month" || t === "year")
  const literal = parts.find((p) => p.type === "literal")?.value.trim()
  return { order, separator: literal ? literal[0] : "/" }
}

/** Date thành chữ theo locale: "12/23/2026" (en-US), "23/12/2026" (vi-VN), "2026/12/23" (ja-JP). */
function formatDateText(d?: Date, locale = "en-US") {
  if (!d) return ""
  const { order, separator } = datePattern(locale)
  const text = {
    day: pad(d.getDate()),
    month: pad(d.getMonth() + 1),
    year: String(d.getFullYear()),
  }
  return order.map((p) => text[p]).join(separator)
}

/** Chữ theo locale thành Date; sai định dạng hoặc ngày không có (30 tháng 2) thì null. */
function parseDateText(s: string, locale = "en-US"): Date | null {
  const found = s.trim().split(/\D+/)
  if (found.length !== 3) return null
  const part = Object.fromEntries(
    datePattern(locale).order.map((p, i) => [p, found[i]])
  ) as Record<DatePart, string>
  if (part.year.length !== 4 || part.month.length > 2 || part.day.length > 2)
    return null
  const month = Number(part.month) - 1
  const d = new Date(Number(part.year), month, Number(part.day))
  return d.getMonth() === month && d.getDate() === Number(part.day) ? d : null
}

/** Giữ số, tự chèn dấu ngăn khi đủ một phần (gõ 10082026 thành 10/08/2026); gõ 1/ thì thành 01/. */
function maskDateText(raw: string, prev: string, locale: string) {
  // Đang xoá dấu ngăn thì để nguyên cho người dùng xoá tiếp.
  if (raw.length < prev.length) return raw
  const { order, separator } = datePattern(locale)
  const typedSeparator = raw.length === prev.length + 1 && /\D$/.test(raw)
  let rest = raw.replace(/\D/g, "").slice(0, 8)
  let out = ""
  for (const [i, p] of order.entries()) {
    const size = p === "year" ? 4 : 2
    let part = rest.slice(0, size)
    rest = rest.slice(size)
    if (typedSeparator && size === 2 && part.length === 1) part = `0${part}`
    out += part
    if (part.length < size || i === order.length - 1) break
    out += separator
  }
  return out
}

const sameDay = (a?: Date, b?: Date) =>
  a && b ? a.toDateString() === b.toDateString() : a === b

type DateTextFieldProps = {
  value?: Date
  onCommit: (d: Date | undefined) => void
  onInvalidChange: (invalid: boolean) => void
  invalid: boolean
  locale: string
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
  locale,
  className,
  onBlur,
  onKeyDown,
  ...props
}: DateTextFieldProps) {
  const labels = useLabels("date-input", LABELS)
  const [text, setText] = React.useState(formatDateText(value, locale))
  const [prev, setPrev] = React.useState({ value, locale })
  if (!sameDay(prev.value, value) || prev.locale !== locale) {
    setPrev({ value, locale })
    if (
      prev.locale !== locale ||
      !sameDay(parseDateText(text, locale) ?? undefined, value)
    )
      setText(formatDateText(value, locale))
  }
  const { order, separator } = datePattern(locale)
  /** Gõ xong (rời ô, Enter): "2026/3/5" viết đủ thành "2026/03/05"; chữ chưa thành ngày thì báo lỗi định dạng. */
  const settle = () => {
    if (text === "" || text.length === 10) return
    const d = parseDateText(text, locale)
    onInvalidChange(!d)
    if (!d) return
    setText(formatDateText(d, locale))
    onCommit(d)
  }
  return (
    <InputGroupInput
      type="text"
      inputMode="numeric"
      autoComplete="off"
      placeholder={order.map((p) => labels[p]).join(separator)}
      maxLength={10}
      value={text}
      aria-invalid={invalid || undefined}
      onChange={(e) => {
        const next = maskDateText(e.target.value, text, locale)
        setText(next)
        if (next === "") {
          onInvalidChange(false)
          onCommit(undefined)
        } else if (next.length === 10) {
          const d = parseDateText(next, locale)
          onInvalidChange(!d)
          if (d) onCommit(d)
        } else onInvalidChange(false)
      }}
      onBlur={(e) => {
        settle()
        onBlur?.(e)
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter") settle()
        onKeyDown?.(e)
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
  /** Thứ tự ngày, tháng, năm và dấu ngăn: "vi-VN" là DD/MM/YYYY. Mặc định theo LabelsProvider, rồi en-US. */
  locale?: string
  className?: string
  /** Ô gõ ngày (khoảng ngày: ô đầu), để form đưa focus về khi báo lỗi. */
  ref?: React.Ref<HTMLInputElement>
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

/** Ô gõ ngày (MM/DD/YYYY, hoặc theo locale), một ngày hoặc khoảng ngày. */
function DateInput(props: DateInputProps) {
  const {
    size = "xs",
    showIcon = false,
    invalid: invalidProp,
    disabled,
    readOnly,
    required,
    className,
    ref,
  } = props
  const labels = useLabels("date-input", LABELS)
  const locale = useLocale(props.locale)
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
    locale,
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
            ref={ref}
            aria-label={
              (props as DateInputRangeProps).startLabel ?? labels.start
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
            aria-label={(props as DateInputRangeProps).endLabel ?? labels.end}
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
          ref={ref}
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
