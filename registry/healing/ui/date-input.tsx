"use client"

import * as React from "react"
import CalendarIcon from "@healing-icons/react/outline/calendar"

import { plainDigits } from "@/registry/healing/lib/digits"
import {
  FieldOwner,
  FieldSide,
  leftByClosing,
} from "@/registry/healing/lib/field-scope"
import { useFormReset } from "@/registry/healing/lib/form-reset"
import { useLabels, useLocale } from "@/registry/healing/lib/labels"
import {
  formatTime,
  isoDateText,
  isoRangeText,
  parseTime,
  timeFormatOf,
  toTime,
  useTimeText,
  type TimeFormat,
} from "@/registry/healing/lib/time"
import { cn } from "@/registry/healing/lib/utils"
import type { DateRange } from "@/registry/healing/ui/calendar"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
  type InputGroupInputProps,
} from "@/registry/healing/ui/input-group"

// Figma: Date input 16821:13235 (mode single, range; size xs, sm, md, lg; invalid; state). Bảng ánh xạ: docs/mapping/date-input.md.
// Figma vẽ MM / DD / YYYY như ba đoạn, nhưng dòng A11y của set chốt một textbox (input type=text inputmode=numeric)
// có định dạng gợi ý: code là ô gõ một dòng, tự chèn dấu "/" khi gõ số; đủ 10 ký tự và đúng ngày thì báo giá trị,
// sai thì aria-invalid. range: hai ô (Start date, End date) trong một khung, nối bằng gạch ngắn như Figma.
// showTime (Figma showTimeSelector): ô giờ đứng sau ngày trong cùng khung; đủ ngày và giờ mới có giá trị.
// Thứ tự ngày, tháng, năm theo locale: en-US MM/DD/YYYY (Figma), vi-VN DD/MM/YYYY, ja-JP YYYY/MM/DD.
// Gõ sai thì câu lỗi đặt bằng setCustomValidity: trình duyệt không cho gửi form, FieldError trong Field hiện được câu đó.

const LABELS = {
  start: "Start date",
  end: "End date",
  time: "Time",
  am: "AM",
  pm: "PM",
  /** Chữ gợi ý của từng phần, ghép theo thứ tự của ngôn ngữ. */
  day: "DD",
  month: "MM",
  year: "YYYY",
  /** Câu lỗi, kèm cách gõ đúng ("MM/DD/YYYY", "09:30 AM"). */
  invalidDate: (format: string) => `Enter a date as ${format}`,
  invalidTime: (example: string) => `Enter a time like ${example}`,
  endBeforeStart: "End date can't be before the start date",
}

type DateInputSize = "xs" | "sm" | "md" | "lg"

const pad = (n: number, size = 2) => String(n).padStart(size, "0")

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
  // Tiếng Ả Rập có ký tự ẩn báo hướng chữ đứng trước dấu ngăn.
  const literal = parts
    .find((p) => p.type === "literal")
    ?.value.replace(/[\s\p{Cf}]/gu, "")
  return { order, separator: literal ? literal[0] : "/" }
}

/** Date thành chữ theo locale: "12/23/2026" (en-US), "23/12/2026" (vi-VN), "2026/12/23" (ja-JP). */
function formatDateText(d?: Date, locale = "en-US") {
  if (!d) return ""
  const { order, separator } = datePattern(locale)
  const text = {
    day: pad(d.getDate()),
    month: pad(d.getMonth() + 1),
    year: pad(d.getFullYear(), 4),
  }
  return order.map((p) => text[p]).join(separator)
}

/**
 * Chữ thành Date: đủ ngày, tháng và năm 4 số, theo thứ tự của locale; năm đứng đầu ("2026-03-05") thì đọc là năm, tháng, ngày.
 * Sai định dạng hoặc ngày không có (30 tháng 2) thì null.
 */
function parseDateText(s: string, locale = "en-US"): Date | null {
  const found = s.trim().split(/\D+/)
  if (found.length !== 3) return null
  const order: DatePart[] =
    found[0]!.length === 4
      ? ["year", "month", "day"]
      : datePattern(locale).order
  const part = Object.fromEntries(order.map((p, i) => [p, found[i]])) as Record<
    DatePart,
    string
  >
  if (part.year.length !== 4 || part.month.length > 2 || part.day.length > 2)
    return null
  const [year, month, day] = [part.year, part.month, part.day].map(Number) as [
    number,
    number,
    number,
  ]
  const d = new Date(year, month - 1, day)
  return d.getFullYear() === year &&
    d.getMonth() === month - 1 &&
    d.getDate() === day
    ? d
    : null
}

/** Giữ số, tự chèn dấu ngăn khi đủ một phần (gõ 10082026 thành 10/08/2026); gõ 1/ thì thành 01/. */
function maskDateText(typed: string, prev: string, locale: string) {
  const raw = plainDigits(typed)
  // Đang xoá thì để nguyên cho người dùng xoá tiếp.
  if (typed.length < prev.length) return raw
  // Dán hoặc trình duyệt điền cả ngày một lúc: "3/5/2026", "2026-03-05T09:30".
  const whole = parseDateText(
    (raw.match(/\d+/g) ?? []).slice(0, 3).join("/"),
    locale
  )
  if (whole) return formatDateText(whole, locale)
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
const timeOf = (d: Date) => toTime(d.getHours(), d.getMinutes())

type DateTextOptions = {
  value?: Date
  locale: string
  onChange: (d: Date | undefined) => void
}

/** Chữ trong một ô gõ ngày: giữ chữ đang gõ, chỉ báo giá trị khi đủ ngày hợp lệ, xoá trắng, hoặc chữ hết là ngày. */
function useDateText({ value, locale, onChange }: DateTextOptions) {
  const [text, setText] = React.useState(formatDateText(value, locale))
  const [wrong, setWrong] = React.useState(false)
  const [seen, setSeen] = React.useState({ value, locale })
  if (!sameDay(seen.value, value) || seen.locale !== locale) {
    setSeen({ value, locale })
    // Nơi dùng đổi ngày hoặc ngôn ngữ thì viết lại chữ; ngày vừa gõ ra thì để nguyên chữ.
    if (
      seen.locale !== locale ||
      !sameDay(parseDateText(text, locale) ?? undefined, value)
    ) {
      setText(formatDateText(value, locale))
      setWrong(false)
    }
  }
  const take = (typed: string, done: boolean) => {
    // Gõ xong mà chữ chỉ có số liền nhau ("10082026") thì chèn dấu ngăn rồi mới đọc.
    const next =
      done && !/\D/.test(typed) ? maskDateText(typed, "", locale) : typed
    const full = done || next === "" || next.length === 10
    const date = full ? (parseDateText(next, locale) ?? undefined) : value
    const bad = full && next !== "" && !date
    setText(full && date ? formatDateText(date, locale) : next)
    setWrong(bad)
    if (!sameDay(date, value)) onChange(date)
    return { value: date, wrong: bad }
  }
  return {
    value,
    wrong,
    text,
    /** Đổi chữ. Bộ gõ (tiếng Nhật) đang ghép chữ thì giữ nguyên, ghép xong mới đọc. */
    edit: (typed: string, composing = false) => {
      if (!composing) return take(maskDateText(typed, text, locale), false)
      setText(typed)
      return { value, wrong: false }
    },
    /** Gõ xong (rời ô, Enter): "2026/3/5" viết đủ thành "2026/03/05"; chữ chưa thành ngày thì báo lỗi. */
    settle: () => take(text, true),
    /** Form nhập lại: bỏ chữ đang gõ dở hay gõ sai, viết lại theo ngày của lúc đầu. */
    restore: (date: Date | undefined) => {
      setText(formatDateText(date, locale))
      setWrong(false)
    },
  }
}

type DateInputBaseProps = {
  /** xs 32 (mặc định, như Figma) · sm 36 · md 40 · lg 44: cao như Input cùng cỡ. */
  size?: DateInputSize
  /** Icon lịch đầu ô (Figma showIconLeading). */
  showIcon?: boolean
  /** Lỗi từ form; chữ gõ sai, ngày cuối trước ngày đầu thì ô tự báo lỗi. */
  invalid?: boolean
  disabled?: boolean
  readOnly?: boolean
  required?: boolean
  /** Thứ tự ngày, tháng, năm và dấu ngăn: "vi-VN" là DD/MM/YYYY. Mặc định theo LabelsProvider, rồi en-US. */
  locale?: string
  /** Phần đi kèm cuối khung: InputGroupAddon có nút trợ giúp (Figma showInputHelpIcon), nút mở lịch… */
  children?: React.ReactNode
  className?: string
  /** Ô gõ ngày (khoảng ngày: ô đầu), để form đưa focus về khi báo lỗi. */
  ref?: React.Ref<HTMLInputElement>
  /** Focus rời cả khung: đi từ ô này sang ô kia trong cùng khung thì chưa tính. */
  onBlur?: React.FocusEventHandler<HTMLElement>
  "aria-describedby"?: string
}

type DateInputSingleProps = DateInputBaseProps & {
  mode?: "single"
  /** null cũng là chưa có ngày, như giá trị trống mà các thư viện form dùng. */
  value?: Date | null
  defaultValue?: Date | null
  onValueChange?: (value: Date | undefined) => void
  /** Thêm ô giờ sau ngày (Figma showTimeSelector). Value gồm cả giờ, và chỉ có khi đã đủ ngày và giờ. */
  showTime?: boolean
  /** Kiểu giờ. Mặc định theo ngôn ngữ: en-US là 12h, vi-VN và ja-JP là 24h. */
  timeFormat?: TimeFormat
  id?: string
  /** Tên khi gửi form: "2026-10-08", có showTime thì "2026-10-08T10:30". */
  name?: string
  /** Mặc định off. Ngày sinh của chính người điền: "bday". */
  autoComplete?: string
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
  /** Tên khi gửi form của ngày đầu, ngày cuối: "2026-10-08". */
  startName?: string
  endName?: string
  /** Tên nhóm hai ô (Figma: fieldset + legend); hoặc aria-labelledby trỏ tới nhãn. */
  "aria-label"?: string
  "aria-labelledby"?: string
}

type DateInputProps = DateInputSingleProps | DateInputRangeProps

/** Ngày hoặc giờ của một ô, và chữ trong ô có sai không. */
type Entry = { value?: Date | string | null; wrong: boolean }

/** Ô gõ ngày (MM/DD/YYYY, hoặc theo locale): một ngày, một ngày kèm giờ, hoặc khoảng ngày. */
function DateInput(props: DateInputProps) {
  const {
    size = "xs",
    showIcon = false,
    invalid = false,
    disabled,
    readOnly,
    required,
    children,
    className,
    ref,
    onBlur,
  } = props
  const labels = useLabels("date-input", LABELS)
  const locale = useLocale(props.locale)
  const range = props.mode === "range" ? props : null
  const single = props.mode === "range" ? null : props
  const showTime = !!single?.showTime
  const timeFormat = single?.timeFormat ?? timeFormatOf(locale)

  const [inner, setInner] = React.useState<Date | DateRange | undefined>(
    props.defaultValue ?? undefined
  )
  const [seen, setSeen] = React.useState(props.value)
  // Nơi dùng đổi value, kể cả xoá về undefined: ô đổi theo.
  if (seen !== props.value) {
    setSeen(props.value)
    setInner(props.value ?? undefined)
  }
  const value = props.value ?? inner
  const commit = (next: Date | DateRange | undefined) => {
    setInner(next)
    ;(
      props.onValueChange as
        ((next: Date | DateRange | undefined) => void) | undefined
    )?.(next)
  }

  const date = single ? (value as Date | undefined) : undefined
  const span = range ? (value as DateRange | undefined) : undefined
  // showTime: mới có ngày hoặc mới có giờ thì chưa thành giá trị, phần đã có giữ ở đây.
  const [half, setHalf] = React.useState<{ day?: Date; time?: string | null }>(
    {}
  )
  if (date && (half.day || half.time)) setHalf({})
  const from = range ? span?.from : (date ?? half.day)
  const time = showTime && date ? timeOf(date) : (half.time ?? null)
  const commitBoth = (day: Date | undefined, clock: string | null) => {
    const t = parseTime(clock)
    if (day && t) {
      const [y, m, d] = [day.getFullYear(), day.getMonth(), day.getDate()]
      commit(new Date(y, m, d, t.h, t.min))
      return
    }
    setHalf({ day, time: clock })
    if (date) commit(undefined)
  }

  const first = useDateText({
    value: from,
    locale,
    onChange: (d) => {
      if (range) commit({ from: d, to: span?.to })
      else if (showTime) commitBoth(d, time)
      else commit(d)
    },
  })
  const second = useDateText({
    value: span?.to,
    locale,
    onChange: (d) => commit({ from, to: d }),
  })
  const clock = useTimeText({
    value: time,
    format: timeFormat,
    labels,
    locale,
    onChange: (t) => commitBoth(from, t),
  })
  const last = showTime ? clock : second

  const firstRef = React.useRef<HTMLInputElement>(null)
  const lastRef = React.useRef<HTMLInputElement>(null)
  // Ô ẩn mang giá trị cho Field; null khi đứng ngoài Field.
  const ownerRef = React.useRef<HTMLInputElement>(null)
  React.useImperativeHandle(ref, () => firstRef.current!, [])

  const { order, separator } = datePattern(locale)
  const pattern = order.map((p) => labels[p]).join(separator)
  const wrongDate = labels.invalidDate(pattern)
  const wrongTime = labels.invalidTime(
    formatTime("09:30", timeFormat, labels, locale)
  )
  /** Câu lỗi của ô đầu và ô cuối. done: đã rời khung (hoặc Enter), nửa còn thiếu của một cặp phải có đủ thành lỗi. */
  const problems = (a: Entry, b: Entry, done: boolean): [string, string] => {
    const pair = showTime || (range && required)
    const lone = pair && done && !a.wrong && !b.wrong
    const backwards = range && a.value && b.value && b.value < a.value
    return [
      a.wrong || (lone && !a.value && b.value) ? wrongDate : "",
      b.wrong || (lone && a.value && !b.value)
        ? showTime
          ? wrongTime
          : wrongDate
        : backwards
          ? labels.endBeforeStart
          : "",
    ]
  }
  const [done, setDone] = React.useState(false)
  const box = useFormReset(firstRef, () => {
    const back =
      (props.value === undefined ? props.defaultValue : props.value) ??
      undefined
    const days: DateRange | undefined = range
      ? (back as DateRange | undefined)
      : { from: back as Date | undefined }
    setInner(back)
    setHalf({})
    setDone(false)
    first.restore(days?.from)
    second.restore(days?.to)
    clock.edit(null)
  })
  const [firstProblem, lastProblem] = problems(first, last, done)
  const report = ([a, b]: [string, string]) => {
    firstRef.current?.setCustomValidity(a)
    ownerRef.current?.setCustomValidity(a || b)
    // Field.Root của Base UI (không có ô ẩn) chỉ xét ô cuối của khung, nên ô cuối mang cả lỗi của ô đầu.
    lastRef.current?.setCustomValidity(b || (ownerRef.current ? "" : a))
  }
  React.useLayoutEffect(() => report([firstProblem, lastProblem]))

  // Sự kiện của hai ô bắt ở khung, ở pha capture: câu lỗi có trước khi Field đọc nó trong cùng sự kiện.
  const edit = (input: EventTarget, text: string, composing = false) => {
    if (input === firstRef.current)
      report(problems(first.edit(text, composing), last, false))
    else if (input === lastRef.current)
      report(problems(first, last.edit(text, composing), false))
    else return
    setDone(false)
  }
  const settle = (from: EventTarget, gone: boolean) => {
    if (from === firstRef.current) report(problems(first.settle(), last, gone))
    else if (from === lastRef.current)
      report(problems(first, last.settle(), gone))
    setDone(gone)
  }
  const shared = {
    type: "text",
    readOnly,
    required,
    autoComplete: "off",
    spellCheck: false,
    onBlur: (e: Parameters<NonNullable<InputGroupInputProps["onBlur"]>>[0]) => {
      // Sang ô kia trong cùng khung mà chữ không sai: Field chưa xét vội, ô kia còn chưa kịp gõ.
      const frame = e.currentTarget.closest("[data-date-input]")
      if (
        frame?.contains(e.relatedTarget) &&
        !e.currentTarget.validity.customError
      )
        e.preventBaseUIHandler()
    },
  } as const
  const hidden = (name: string | undefined, text: string, disabled: boolean) =>
    name ? (
      <input type="hidden" name={name} value={text} disabled={disabled} />
    ) : null

  return (
    <FieldOwner
      id={single?.id}
      aria-label={props["aria-label"]}
      aria-labelledby={props["aria-labelledby"]}
      aria-describedby={props["aria-describedby"]}
      name={single?.name}
      value={range ? isoRangeText(span) : isoDateText(date, showTime)}
      draft={[first.text, range || showTime ? last.text : ""].join(" ").trim()}
      required={required && !readOnly}
      disabled={disabled}
      problem={firstProblem || lastProblem}
      wrong
      inputRef={ownerRef}
      // Form còn lỗi: về đúng ô sai hoặc ô còn trống.
      focus={() =>
        [firstRef.current, lastRef.current].find(
          (input) => input && !(input.value && input.validity.valid)
        ) ?? firstRef.current
      }
      onBlur={onBlur}
    >
      {({ disabled, attrs, typed, input, frame }) => (
        <InputGroup
          {...frame}
          size={size}
          disabled={disabled}
          data-date-input=""
          data-mode={range ? "range" : "single"}
          aria-label={range ? attrs["aria-label"] : undefined}
          aria-labelledby={range ? attrs["aria-labelledby"] : undefined}
          className={cn(readOnly && "bg-secondary shadow-none", className)}
          onChangeCapture={(e) => {
            const input = e.target as HTMLInputElement
            const { isComposing } = e.nativeEvent as InputEvent
            edit(input, input.value, isComposing)
          }}
          onCompositionEndCapture={(e) =>
            edit(e.target, (e.target as HTMLInputElement).value)
          }
          onBlurCapture={(e) => {
            const frame = e.currentTarget
            // Đổi cửa sổ trình duyệt thì ô vẫn là phần tử đang focus: để yên cho gõ tiếp.
            // Phần nằm ngoài khung (lịch mở từ nút trong children) cũng không tính.
            if (
              document.activeElement === e.target ||
              !frame.contains(e.target) ||
              leftByClosing(e.nativeEvent)
            )
              return
            settle(e.target, !frame.contains(e.relatedTarget))
          }}
          onKeyDownCapture={(e) => {
            const typing =
              e.target === firstRef.current || e.target === lastRef.current
            // Enter của bộ gõ là chốt chữ (Safari báo bằng keyCode 229), chưa phải chốt ngày.
            const composing = e.nativeEvent.isComposing || e.keyCode === 229
            if (typing && e.key === "Enter" && !composing)
              settle(e.target, true)
          }}
        >
          {showIcon ? (
            <InputGroupAddon>
              <CalendarIcon aria-hidden />
            </InputGroupAddon>
          ) : null}
          <FieldSide>
            <InputGroupInput
              {...shared}
              {...typed}
              // Khoảng ngày: nhãn là tên của cả nhóm, từng ô có tên riêng.
              {...(range && {
                "aria-label": range.startLabel ?? labels.start,
                "aria-labelledby": undefined,
              })}
              ref={box}
              disabled={disabled}
              autoComplete={single?.autoComplete ?? "off"}
              inputMode="numeric"
              placeholder={pattern}
              value={first.text}
              aria-invalid={
                invalid ||
                !!firstProblem ||
                lastProblem === labels.endBeforeStart ||
                (lastProblem ? undefined : typed["aria-invalid"])
              }
              // Có ô thứ hai: ô đầu rộng vừa chữ. htmlSize là bề rộng ở trình duyệt chưa có field-sizing.
              htmlSize={range || showTime ? 11 : undefined}
              className={
                range || showTime
                  ? "field-sizing-content w-auto min-w-0 flex-none pe-0!"
                  : undefined
              }
            />
          </FieldSide>
          {range || showTime ? (
            <>
              <InputGroupText aria-hidden className="px-md text-quaternary">
                –
              </InputGroupText>
              <FieldSide>
                <InputGroupInput
                  {...shared}
                  ref={lastRef}
                  disabled={disabled}
                  // 12 giờ cần gõ được AM, PM; còn lại bàn phím số là đủ.
                  inputMode={
                    showTime && timeFormat === "12h" ? "text" : "numeric"
                  }
                  placeholder={showTime ? "00:00" : pattern}
                  value={last.text}
                  aria-label={
                    range ? (range.endLabel ?? labels.end) : labels.time
                  }
                  // Trong Field: nhãn của Field là tên ô đầu, ô này giữ tên riêng.
                  aria-labelledby={undefined}
                  aria-describedby={typed["aria-describedby"]}
                  aria-invalid={
                    invalid ||
                    !!lastProblem ||
                    (firstProblem ? undefined : typed["aria-invalid"])
                  }
                  className="ps-0!"
                />
              </FieldSide>
            </>
          ) : null}
          {children}
          {input}
          {hidden(range?.startName, isoDateText(span?.from), disabled)}
          {hidden(range?.endName, isoDateText(span?.to), disabled)}
        </InputGroup>
      )}
    </FieldOwner>
  )
}

export { DateInput, formatDateText, isoDateText, parseDateText }
export type { DateInputProps }
