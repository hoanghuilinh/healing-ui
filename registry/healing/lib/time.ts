import * as React from "react"

import { plainDigits } from "@/registry/healing/lib/digits"

// Giờ trong ngày, dùng chung cho Time picker và Date input: đọc chữ người dùng gõ, viết ra kiểu 12 giờ hoặc 24 giờ.
// Giá trị lưu luôn là chuỗi "HH:mm" 24 giờ như input type=time: gửi máy chủ, so sánh bằng < và > đều được.
// Ngày gửi theo form cũng ở đây: Calendar, Date input, Date picker viết cùng một kiểu.

export type TimeFormat = "12h" | "24h"
type PeriodLabels = { am: string; pm: string }
type Clock = { h: number; min: number }

const pad = (n: number, size = 2) => String(n).padStart(size, "0")

export const toTime = (h: number, min: number) => `${pad(h)}:${pad(min)}`

/** Ngày gửi theo form: "2026-10-08", kèm giờ thì "2026-10-08T10:30", như input type=date và datetime-local; chưa có thì rỗng. */
export function isoDateText(d?: Date, withTime = false) {
  if (!d) return ""
  const day = `${pad(d.getFullYear(), 4)}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
  return withTime ? `${day}T${toTime(d.getHours(), d.getMinutes())}` : day
}

/** Khoảng ngày gửi theo form, viết như ISO 8601: "2026-10-08/2026-10-12"; mới có một đầu thì đầu kia để trống. */
export function isoRangeText(range?: { from?: Date; to?: Date }) {
  return range?.from || range?.to
    ? `${isoDateText(range.from)}/${isoDateText(range.to)}`
    : ""
}

// Lịch có tháng trùng tháng dương lịch, chỉ đếm năm khác: Thái 2569, Nhật 令和8年.
const SAME_MONTHS = ["gregory", "iso8601", "buddhist", "japanese", "roc"]
const dateLocales = new Map<string, string>()

/**
 * Ngôn ngữ để viết tên tháng, năm bên cạnh các ô ngày dương lịch. fa-IR (và ar-SA ở trình duyệt cũ) mặc định theo lịch có tháng
 * khác: "مهر ۱۴۰۵" không phải tháng của các ô ngày đang vẽ, nên đổi sang dương lịch; ngôn ngữ và chữ số giữ nguyên.
 */
export function dateLocale(locale: string) {
  let own = dateLocales.get(locale)
  if (!own) {
    const { calendar } = new Intl.DateTimeFormat(locale).resolvedOptions()
    own = SAME_MONTHS.includes(calendar)
      ? locale
      : new Intl.Locale(locale, { calendar: "gregory" }).toString()
    dateLocales.set(locale, own)
  }
  return own
}

/** Ngày đầu tuần, số như getDay(): 0 Chủ nhật (Mỹ, Nhật, Israel), 1 Thứ hai (Việt Nam, châu Âu), 6 Thứ bảy (Ai Cập, Iraq). */
export type WeekStart = 0 | 1 | 2 | 3 | 4 | 5 | 6

/**
 * Số tuần trong năm của tuần chứa ngày d. Tuần bắt đầu Thứ hai thì theo ISO 8601 (tuần 1 có Thứ năm đầu tiên của năm), bắt đầu
 * ngày khác thì như ở Mỹ, Ai Cập (tuần 1 có ngày 1/1).
 */
export function weekOfYear(d: Date, weekStartsOn: WeekStart = 1) {
  // Ngày quyết định tuần thuộc năm nào: Thứ năm, kiểu kia là ngày cuối tuần. Đếm theo UTC để không lệch vì giờ mùa hè.
  const from = (d.getDay() - weekStartsOn + 7) % 7
  const day = new Date(
    Date.UTC(
      d.getFullYear(),
      d.getMonth(),
      d.getDate() - from + (weekStartsOn === 1 ? 3 : 6)
    )
  )
  const past = day.getTime() - Date.UTC(day.getUTCFullYear(), 0, 1)
  return Math.floor(past / 86400000 / 7) + 1
}

/** "HH:mm" (có giây thì bỏ qua) thành giờ, phút; sai thì null. */
export function parseTime(value: string | null | undefined): Clock | null {
  const m = value ? /^(\d{1,2}):(\d{2})/.exec(value) : null
  if (!m) return null
  const h = Number(m[1])
  const min = Number(m[2])
  return h > 23 || min > 59 ? null : { h, min }
}

/** Kiểu giờ mà ngôn ngữ đó dùng: en-US là 12h, vi-VN và ja-JP là 24h. */
export function timeFormatOf(locale: string): TimeFormat {
  const { hour12 } = new Intl.DateTimeFormat(locale, {
    hour: "numeric",
  }).resolvedOptions()
  return hour12 ? "12h" : "24h"
}

/** Ngôn ngữ viết buổi trước giờ (tiếng Nhật, Trung, Hàn): 午前 09:30. */
export function periodFirst(locale: string) {
  const parts = new Intl.DateTimeFormat(locale, {
    hour: "numeric",
    hour12: true,
  }).formatToParts()
  return (
    parts.findIndex((p) => p.type === "dayPeriod") <
    parts.findIndex((p) => p.type === "hour")
  )
}

/** Viết giá trị ra: "09:30 AM" (12h) hoặc "09:30" (24h); chưa có giá trị thì chuỗi rỗng. */
export function formatTime(
  value: string | null | undefined,
  format: TimeFormat,
  { am, pm }: PeriodLabels = { am: "AM", pm: "PM" },
  locale = "en-US"
) {
  const t = parseTime(value)
  if (!t) return ""
  if (format === "24h") return toTime(t.h, t.min)
  const words = [toTime(t.h % 12 || 12, t.min), t.h < 12 ? am : pm]
  return (periodFirst(locale) ? words.reverse() : words).join(" ")
}

// Chữ đơn vị hay gõ kèm số: 9h30, 9g30, 9 giờ 30 phút, 9u30, 9 Uhr 30, 9時30分.
const UNITS = /giờ|phút|uhr|min|[hgum時分]/g

/**
 * Đọc giờ gõ tay: "930", "9:30", "9.30", "9h30", "9 30 pm", "21:30" đều hiểu; không hiểu thì null.
 * Kiểu 12h mà không ghi buổi: giữ buổi của giờ đang có, chưa có thì buổi sáng; riêng 12 là 12 giờ trưa.
 */
export function readTime(
  text: string,
  {
    format,
    labels = { am: "AM", pm: "PM" },
    current,
  }: { format: TimeFormat; labels?: PeriodLabels; current?: string | null }
): string | null {
  let rest = plainDigits(text).toLowerCase().trim()
  const digits = rest.match(/\d+/g)
  if (!digits || digits.length > 3) return null
  let [hour, minute = "0"] = digits
  if (digits.length === 1 && hour.length > 2) {
    if (hour.length > 4) return null
    minute = hour.slice(-2)
    hour = hour.slice(0, -2)
  }
  if (hour.length > 2 || minute.length > 2) return null

  // Còn lại toàn chữ: tên buổi đứng đầu hoặc cuối ("午後9時", "9h30 CH"), phần thừa chỉ được là đơn vị giờ, phút.
  rest = rest.replace(/[\d\s:.,-]+/g, "")
  const only = (s: string) => s.replace(UNITS, "") === ""
  const says = (label: string, short: string) =>
    [label.toLowerCase().replace(/[\s.]/g, ""), `${short}m`, short].some(
      (word) =>
        (rest.endsWith(word) && only(rest.slice(0, -word.length))) ||
        (rest.startsWith(word) && only(rest.slice(word.length)))
    )
  const pm = says(labels.pm, "p")
  const am = !pm && says(labels.am, "a")
  if (!am && !pm && !only(rest)) return null

  let h = Number(hour)
  const min = Number(minute)
  if (h > 23 || min > 59 || (am && h > 12)) return null
  if (h <= 12 && (am || pm)) h = (h % 12) + (pm ? 12 : 0)
  else if (format === "12h" && h > 0 && h < 12)
    h += (parseTime(current)?.h ?? 0) >= 12 ? 12 : 0
  return toTime(h, min)
}

type TimeTextOptions = {
  value: string | null
  format: TimeFormat
  labels: PeriodLabels
  locale: string
  onChange: (value: string | null) => void
}

/**
 * Chữ trong một ô gõ giờ: giữ nguyên chữ đang gõ, gõ xong (settle) mới nhận giá trị. Chữ không đọc ra giờ thì ở lại trong ô
 * với wrong = true, và ô không còn giá trị cũ.
 */
export function useTimeText({
  value,
  format,
  labels,
  locale,
  onChange,
}: TimeTextOptions) {
  /** null: không gõ gì, ô hiện giá trị. */
  const [draft, setDraft] = React.useState<string | null>(null)
  const [wrong, setWrong] = React.useState(false)
  const [seen, setSeen] = React.useState(value)
  const edit = (text: string | null) => {
    setDraft(text)
    setWrong(false)
    return { value, wrong: false }
  }
  if (seen !== value) {
    setSeen(value)
    // Nơi dùng đưa giờ mới vào thì bỏ chữ đang gõ dở.
    if (value) edit(null)
  }
  /** Giờ của chữ đang gõ; null: chưa gõ, hoặc chữ chưa thành giờ. */
  const typed =
    draft === null ? null : readTime(draft, { format, labels, current: value })
  return {
    value,
    wrong,
    typed,
    text: draft ?? formatTime(value, format, labels, locale),
    editing: draft !== null,
    /** Đổi chữ; null: bỏ chữ đang gõ, ô hiện lại giá trị. */
    edit,
    /** Gõ xong (rời ô, Enter): nhận giờ vừa gõ. Trả về giờ của ô và chữ có sai không. */
    settle: () => {
      if (draft === null) return { value, wrong }
      const bad = !typed && draft.trim() !== ""
      if (!bad) setDraft(null)
      setWrong(bad)
      if (typed !== (value === "" ? null : value)) onChange(typed)
      return { value: typed, wrong: bad }
    },
  }
}
