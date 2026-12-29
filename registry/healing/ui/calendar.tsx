"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import ChevronDownIcon from "@healing-icons/react/outline/chevron-down"
import ChevronLeftIcon from "@healing-icons/react/outline/chevron-left"
import ChevronRightIcon from "@healing-icons/react/outline/chevron-right"

import { localeDigits } from "@/registry/healing/lib/digits"
import { FieldOwner, useGroupRef } from "@/registry/healing/lib/field-scope"
import { asWritten, titleWhenCut } from "@/registry/healing/lib/inline-text"
import { useLabels, useLocale } from "@/registry/healing/lib/labels"
import { flowKey } from "@/registry/healing/lib/rtl"
import {
  dateLocale,
  isoDateText,
  isoRangeText,
  weekOfYear,
  type WeekStart,
} from "@/registry/healing/lib/time"
import { ANY_DAY, readToday, useToday } from "@/registry/healing/lib/today"
import { cn } from "@/registry/healing/lib/utils"
import { ButtonUtility } from "@/registry/healing/ui/button-utility"
import { Select, SelectContent, SelectItem } from "@/registry/healing/ui/select"

// Figma: .Date picker calendar (19019:23156), .Date picker cell (7365:57922), Month year selector (14008:26063),
// Month year selector button (19019:22989). Bảng ánh xạ: docs/mapping/calendar.md.
// Lưới chọn ngày (tên Calendar theo shadcn; lịch sự kiện là Event calendar). shadcn dựng trên react-day-picker; Healing tự dựng
// (không thêm thư viện): bảng role=grid theo APG Date Picker Dialog, phím mũi tên, Home, End, PageUp, PageDown (Shift: năm).
// md (mặc định): ô 40, chữ Text sm, rộng 280, cao 344 · sm: ô 32, chữ Text xs, rộng 224, cao 288. Hàng tuần cách 4, luôn 6 tuần.
// Đầu lịch: nút Previous month, Next month (Button utility xs tertiary; sm dùng 3xs), cặp nút chọn tháng, năm (Text sm Semibold,
// cao 32, bo 6, đệm 6 8, mũi tên 16; mở listbox) ở giữa.
// Ô: mặc định chữ text-secondary; hover nền bg-primary_hover, chữ Medium; hôm nay nền bg-secondary, viền border-brand 1;
// chọn (ngày, hai đầu khoảng) nền brand, viền gradient như Button primary; trong khoảng: dải bg-secondary nối liền (Figma
// connector), bo tròn ở đầu, cuối hàng. Ngày ngoài tháng mờ 50%, không bấm được (Figma state=disabled).

const LABELS = {
  previous: "Previous month",
  next: "Next month",
  month: "Month",
  year: "Year",
  /** Tên đọc của ngày có sự kiện. */
  withEvents: (date: string) => `${date}, has events`,
  /** Tên đọc của ngày đang chọn (focus nằm trên nút trong ô nên aria-selected của ô không phải lúc nào cũng được đọc). */
  selected: (date: string) => `${date}, selected`,
  /** Tên cột số tuần, và tên đọc của từng số. */
  week: "Week",
  weekNumber: (week: number) => `Week ${week}`,
  /** Câu lỗi khi khoảng ngày bắt buộc mà mới có ngày đầu. */
  selectEnd: "Select end date",
}

type DateRange = { from?: Date; to?: Date }

type CalendarBaseProps = Omit<
  React.ComponentProps<"div">,
  "onSelect" | "defaultValue"
> & {
  /**
   * md (mặc định): ô 40 · sm: ô 32, dùng cho lịch nhỏ trong panel. Có dayContent thì ô là 48 và 40. Cỡ khác:
   * className="[--cell-size:3.5rem]"; khung hẹp thì ô tự co lại.
   */
  size?: "sm" | "md"
  /** Tháng đang hiện (điều khiển); mặc định tháng của ngày chọn hoặc hôm nay. */
  month?: Date
  defaultMonth?: Date
  onMonthChange?: (month: Date) => void
  /**
   * Số tháng: 1 (mặc định), 2 đứng cạnh nhau (khoảng ngày trên desktop), hoặc nhiều hơn. Xếp dọc trong khung cuộn:
   * header="static" và className="flex-col gap-3xl".
   */
  numberOfMonths?: number
  /** Ngày không chọn được; true là khoá cả lịch. */
  disabled?: boolean | ((date: Date) => boolean)
  /** Ngày đầu tuần: 1 Thứ hai (mặc định, như Figma) · 0 Chủ nhật · 6 Thứ bảy. */
  weekStartsOn?: WeekStart
  /** Ngày có sự kiện: hiện chấm brand dưới số, trình đọc màn hình nghe thêm "has events". */
  hasEvent?: (date: Date) => boolean
  /**
   * Nội dung riêng dưới số ngày: giá phòng, số chỗ còn lại. Trình đọc màn hình nghe sau tên ngày. Viết ngắn, dài hơn ô thì
   * cắt bằng dấu ba chấm.
   */
  dayContent?: (date: Date) => React.ReactNode
  /** Thêm cột số tuần ở đầu mỗi hàng. Tuần bắt đầu Thứ hai theo ISO 8601, bắt đầu Chủ nhật theo kiểu Mỹ. */
  showWeekNumber?: boolean
  /** interactive (mặc định): nút tháng trước, tháng sau và ô chọn tháng, năm · static: chỉ tên tháng (nơi khác điều khiển tháng). */
  header?: "interactive" | "static"
  /**
   * Bấm nút tháng hoặc năm trên đầu lịch: mở bộ chọn của bạn (ví dụ Wheel picker trên điện thoại) thay cho danh sách
   * có sẵn.
   */
  onPeriodClick?: (period: "month" | "year") => void
  /** Hôm nay (để demo, test). Mặc định ngày trên máy người xem, qua nửa đêm thì đổi. */
  today?: Date
  /** Ngôn ngữ tên tháng, thứ (Intl); mặc định theo LabelsProvider, rồi en-US. */
  locale?: string
  /** Khoảng năm xem và chọn được; mặc định hôm nay trừ 100 tới cộng 10. */
  fromYear?: number
  toYear?: number
  /**
   * Tên khi gửi form: "2026-10-08"; nhiều ngày thì cách nhau bằng dấu phẩy, khoảng ngày là "2026-10-08/2026-10-12". Trong Field có
   * name thì không cần.
   */
  name?: string
  /** Bắt buộc chọn ngày (khoảng ngày thì đủ hai đầu). Dùng trong Field: chưa chọn thì Form báo lỗi và đưa focus vào lưới ngày. */
  required?: boolean
}

type CalendarSingleProps = CalendarBaseProps & {
  mode?: "single"
  /** null cũng là chưa chọn ngày nào. */
  selected?: Date | null
  onSelect?: (date: Date) => void
  max?: never
}

type CalendarMultipleProps = CalendarBaseProps & {
  mode: "multiple"
  selected?: Date[]
  /** Danh sách mới, xếp theo ngày; bấm ngày đang chọn là bỏ ngày đó. */
  onSelect?: (dates: Date[]) => void
  /** Số ngày chọn được nhiều nhất. Đủ rồi thì các ngày khác khoá, bỏ bớt một ngày để chọn ngày khác. */
  max?: number
}

type CalendarRangeProps = CalendarBaseProps & {
  mode: "range"
  selected?: DateRange
  onSelect?: (range: DateRange) => void
  max?: never
}

type CalendarProps =
  CalendarSingleProps | CalendarMultipleProps | CalendarRangeProps

function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate())
}
function startOfMonth(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), 1)
}
function addDays(d: Date, n: number) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
}
/** Cộng tháng, giữ ngày trong tháng (31 sang tháng 30 ngày thành 30). */
function addMonths(d: Date, n: number) {
  const first = new Date(d.getFullYear(), d.getMonth() + n, 1)
  const last = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate()
  return new Date(
    first.getFullYear(),
    first.getMonth(),
    Math.min(d.getDate(), last)
  )
}
function sameDay(a?: Date, b?: Date) {
  return (
    !!a &&
    !!b &&
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}
function monthDiff(a: Date, b: Date) {
  return (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth()
}
function dayIndex(d: Date, weekStartsOn: number) {
  return (d.getDay() - weekStartsOn + 7) % 7
}

/** 6 tuần của tháng, bắt đầu từ ngày đầu tuần chứa ngày 1. */
function monthWeeks(month: Date, weekStartsOn: number) {
  const first = startOfMonth(month)
  const start = addDays(first, -dayIndex(first, weekStartsOn))
  return Array.from({ length: 6 }, (_, w) =>
    Array.from({ length: 7 }, (_, i) => addDays(start, w * 7 + i))
  )
}

// Cạnh ô ngày: 40 và 32. Có nội dung riêng dưới số (Figma dayContent) thì 48 và 40, đủ hai dòng chữ.
const CELL_SIZE = {
  md: "[--cell-size:--spacing(10)]",
  sm: "[--cell-size:--spacing(8)]",
}
const CELL_SIZE_TALL = {
  md: "[--cell-size:--spacing(12)]",
  sm: "[--cell-size:--spacing(10)]",
}
// Ô rộng một phần bảy tháng (thêm cột số tuần thì một phần tám): khung hẹp hơn thì co lại mà vẫn vuông.
const CELL = {
  md: "aspect-square w-full text-sm",
  sm: "aspect-square w-full text-xs",
}
const WEEKDAY = { md: "h-10 text-sm", sm: "h-8 text-xs" }

// Nền nối khoảng (Figma connector): ô giữa khoảng phủ đầy; đầu khoảng phủ nửa sau, cuối khoảng nửa trước.
// Tương phản cao: không còn nền nhạt nên dải là hai nét Highlight chạy trên và dưới từ ngày đầu đến ngày cuối.
const BAND_LINES = "forced-colors:border-y forced-colors:border-[Highlight]"
const BAND_FULL = cn("bg-secondary", BAND_LINES)
const BAND_START = cn(
  "bg-[linear-gradient(to_right,transparent_50%,var(--color-bg-secondary)_50%)] rtl:bg-[linear-gradient(to_left,transparent_50%,var(--color-bg-secondary)_50%)]",
  BAND_LINES
)
const BAND_END = cn(
  "bg-[linear-gradient(to_left,transparent_50%,var(--color-bg-secondary)_50%)] rtl:bg-[linear-gradient(to_right,transparent_50%,var(--color-bg-secondary)_50%)]",
  BAND_LINES
)

const SELECTED = [
  "font-medium text-on-brand-solid bg-brand-solid forced-highlight",
  "shadow-xs-skeuomorphic focus-visible:shadow-focus-ring-shadow-xs-skeuomorphic",
  "before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:p-xxs before:content-['']",
  "before:bg-(image:--gradient-skeuomorphic-border)",
  "before:[mask-image:linear-gradient(black,black),linear-gradient(black,black)] before:[mask-clip:content-box,border-box] before:[mask-composite:exclude]",
]

// Số vẽ bằng CSS content: chỉ để nhìn (aria-hidden), không phải chữ cần đủ tương phản.
const OUTSIDE =
  "opacity-50 before:content-[attr(data-label)] forced-colors:text-[GrayText] forced-colors:opacity-100"

const hasNode = (node: React.ReactNode) =>
  node !== null &&
  node !== undefined &&
  typeof node !== "boolean" &&
  node !== ""

// Chừa đúng một dòng nội dung: số của ngày ngoài tháng và số tuần thẳng hàng với số ngày.
const CONTENT_SPACE = "after:h-4 after:content-['']"

function WeekNumber({
  week,
  outside,
  tall,
  label,
  locale,
}: {
  week: number
  outside: boolean
  /** Các ngày cùng hàng có dòng nội dung. */
  tall: boolean
  label: (week: number) => string
  locale: string
}) {
  const look = cn(
    "flex flex-col items-center text-xs font-normal text-quaternary",
    tall && CONTENT_SPACE
  )
  return outside ? (
    <td role="gridcell" aria-hidden className="p-0">
      <span
        data-label={localeDigits(week, locale)}
        className={cn(look, OUTSIDE)}
      />
    </td>
  ) : (
    <th scope="row" aria-label={label(week)} className="p-0">
      <span data-slot="calendar-week-number" className={look}>
        {localeDigits(week, locale)}
      </span>
    </th>
  )
}

function PeriodSelect({
  period,
  size,
  label,
  value,
  options,
  disabled,
  onChange,
  onClick,
}: {
  period: "month" | "year"
  size: "sm" | "md"
  label: string
  value: number
  options: { value: number; label: string }[]
  disabled: boolean
  onChange: (value: number) => void
  /** Có hàm: chỉ là nút, nơi dùng mở bộ chọn của mình. */
  onClick?: (period: "month" | "year") => void
}) {
  const current = options.find((o) => o.value === value)?.label ?? ""
  const button = {
    "data-slot": "calendar-period",
    "data-period": period,
    "aria-label": `${label}: ${current}`,
    className: cn(
      "group/period inline-flex h-8 min-w-0 cursor-pointer items-center gap-xs rounded-(--button-radius-sm) py-sm text-sm font-semibold text-secondary outline-none select-none",
      // Lịch 224 px: "September 2026" không vừa với đệm 8 của Figma, nên đệm 6.
      size === "md" ? "px-md" : "px-sm",
      "transition-colors duration-100 hover:bg-primary-hover focus-visible:shadow-focus-ring data-popup-open:bg-primary-hover motion-reduce:transition-none",
      "disabled:cursor-not-allowed disabled:opacity-50 disabled:hover-off"
    ),
  }
  const chevron = (
    <ChevronDownIcon
      aria-hidden="true"
      className="size-3.5 shrink-0 text-fg-quaternary transition-transform duration-100 group-data-popup-open/period:rotate-180 motion-reduce:transition-none"
    />
  )
  if (onClick) {
    return (
      <button
        type="button"
        disabled={disabled}
        onClick={() => onClick(period)}
        {...button}
      >
        <span className="truncate" onPointerEnter={titleWhenCut}>
          {current}
        </span>
        {chevron}
      </button>
    )
  }
  return (
    <Select
      size="sm"
      items={options}
      disabled={disabled}
      value={value}
      onValueChange={(v) => {
        if (v !== null && v !== undefined) onChange(Number(v))
      }}
    >
      <SelectPrimitive.Trigger {...button}>
        <SelectPrimitive.Value
          className="truncate"
          onPointerEnter={titleWhenCut}
        >
          {() => current}
        </SelectPrimitive.Value>
        {chevron}
      </SelectPrimitive.Trigger>
      <SelectContent className="max-h-72">
        {options.map((o) => (
          <SelectItem key={o.value} value={o.value}>
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

/** Ngày mà phím Tab dừng: form còn lỗi, bấm nhãn, gọi focus() trên ref đều đưa người dùng tới đó. */
const dayToFocus = (box: Element | null) =>
  box?.querySelector<HTMLElement>("[data-day][tabindex='0']")

function Calendar(props: CalendarProps) {
  const {
    // Không đặt mặc định ở đây: TypeScript dựa vào mode để biết selected, onSelect thuộc kiểu nào.
    mode,
    selected,
    onSelect,
    max,
    size = "md",
    month: monthProp,
    defaultMonth,
    onMonthChange,
    numberOfMonths = 1,
    disabled,
    hasEvent,
    dayContent,
    showWeekNumber = false,
    header = "interactive",
    onPeriodClick,
    weekStartsOn = 1,
    today: todayProp,
    locale: localeProp,
    fromYear,
    toYear,
    name,
    required,
    className,
    onBlur,
    ref,
    ...rest
  } = props
  const labels = useLabels("calendar", LABELS)
  const locale = dateLocale(useLocale(localeProp))
  const id = React.useId()
  const today = useToday(todayProp)
  // Chỉ so theo ngày: nơi dùng có thể truyền ngày kèm giờ.
  const day = (d?: Date | null) => (d ? startOfDay(d) : undefined)
  const range: DateRange =
    mode === "range" ? { from: day(selected?.from), to: day(selected?.to) } : {}
  // Các ngày có nền brand: ngày đang chọn, hoặc hai đầu khoảng.
  const picked = (
    mode === "range"
      ? [range.from, range.to]
      : mode === "multiple"
        ? (selected ?? []).map(startOfDay)
        : [day(selected)]
  ).filter((d) => d !== undefined)
  const anchor = picked[0] ?? today
  const isPicked = (d: Date) => picked.some((p) => sameDay(p, d))
  const full = max !== undefined && picked.length >= max

  const [monthState, setMonthState] = React.useState(defaultMonth ?? anchor)
  // Mở ở tháng này: chờ tới khi biết hôm nay, rồi đứng yên ở tháng đó dù qua nửa đêm.
  if (!monthState && anchor) setMonthState(anchor)
  const shown = monthProp ?? monthState
  /** Chưa biết tháng nào (HTML từ máy chủ, không có ngày nào được truyền vào): vẽ khung đúng cỡ, tên tháng và số ngày để trống. */
  const blank = !shown
  const month = startOfMonth(shown ?? ANY_DAY)
  const lastMonth = addMonths(month, numberOfMonths - 1)
  // Tháng đang hiện nằm ngoài khoảng năm (giá trị cũ, nơi dùng tự đặt month) thì nới khoảng tới năm đó.
  const thisYear = (today ?? month).getFullYear()
  const firstYear = Math.min(fromYear ?? thisYear - 100, month.getFullYear())
  const lastYear = Math.max(toYear ?? thisYear + 10, lastMonth.getFullYear())
  const start = new Date(firstYear, 0, 1)
  const end = new Date(lastYear, 11, 1)
  const atStart = !blank && monthDiff(start, month) <= 0
  const atEnd = !blank && monthDiff(lastMonth, end) <= 0
  const setMonth = (m: Date) => {
    const latest = addMonths(end, 1 - numberOfMonths)
    const next = m < start ? start : startOfMonth(m > latest ? latest : m)
    if (!monthProp) setMonthState(next)
    onMonthChange?.(next)
  }
  // Bấm nút tháng trước, tháng sau khi trang vừa hiện, chưa kịp biết hôm nay: hỏi giờ máy ngay lúc đó.
  const turn = (by: 1 | -1) =>
    setMonth(addMonths(blank ? readToday() : month, by))

  // Ô giữ focus (roving tabindex): ngày chọn, hôm nay trong tháng, hoặc ngày 1.
  const [focusDate, setFocusDate] = React.useState<Date | null>(null)
  const gridRef = React.useRef<HTMLDivElement>(null)
  React.useImperativeHandle(ref, () => gridRef.current!, [])
  const box = useGroupRef(gridRef, dayToFocus)
  const wantFocus = React.useRef(false)
  const visible = (d: Date) => {
    const diff = monthDiff(month, d)
    return diff >= 0 && diff < numberOfMonths
  }
  const tabDate =
    focusDate && visible(focusDate)
      ? focusDate
      : ([...picked, today].find((d) => d && visible(d)) ?? month)

  React.useEffect(() => {
    if (!wantFocus.current) return
    wantFocus.current = false
    const key = tabDate.toDateString()
    const day = gridRef.current?.querySelector<HTMLButtonElement>(
      `button[data-day="${key}"]`
    )
    day?.focus()
    // Còn thấy một phần thì Firefox và Safari không cuộn: ngày có thể nằm dưới chân của Date picker.
    day?.scrollIntoView?.({ block: "nearest", inline: "nearest" })
  })

  const isDisabled = (d: Date) =>
    (typeof disabled === "function" && disabled(d)) || (full && !isPicked(d))

  function moveFocus(next: Date) {
    if (next < start || monthDiff(next, end) < 0) return
    setFocusDate(next)
    if (!visible(next))
      setMonth(
        addMonths(
          month,
          monthDiff(month, next) < 0
            ? monthDiff(month, next)
            : monthDiff(month, next) - numberOfMonths + 1
        )
      )
    wantFocus.current = true
  }

  function onKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    date: Date
  ) {
    const k = flowKey(event)
    let next: Date | null = null
    if (k === "ArrowLeft") next = addDays(date, -1)
    else if (k === "ArrowRight") next = addDays(date, 1)
    else if (k === "ArrowUp") next = addDays(date, -7)
    else if (k === "ArrowDown") next = addDays(date, 7)
    else if (k === "Home") next = addDays(date, -dayIndex(date, weekStartsOn))
    else if (k === "End") next = addDays(date, 6 - dayIndex(date, weekStartsOn))
    else if (k === "PageUp") next = addMonths(date, event.shiftKey ? -12 : -1)
    else if (k === "PageDown") next = addMonths(date, event.shiftKey ? 12 : 1)
    if (!next) return
    event.preventDefault()
    moveFocus(next)
  }

  function choose(date: Date) {
    setFocusDate(date)
    if (mode === "multiple") {
      const others = picked.filter((d) => !sameDay(d, date))
      onSelect?.(
        others.length < picked.length
          ? others
          : [...others, date].sort((a, b) => a.getTime() - b.getTime())
      )
    } else if (mode === "range") {
      const { from, to } = range
      if (!from || to) onSelect?.({ from: date, to: undefined })
      else if (date < from) onSelect?.({ from: date, to: from })
      else onSelect?.({ from, to: date })
    } else onSelect?.(date)
  }

  const monthNames = React.useMemo(() => {
    const f = new Intl.DateTimeFormat(locale, { month: "long" })
    return Array.from({ length: 12 }, (_, i) => f.format(new Date(2026, i, 1)))
  }, [locale])
  const weekdays = React.useMemo(() => {
    // 4/1/2026 là Chủ nhật: cộng weekStartsOn để ra ngày đầu tuần.
    const days = Array.from(
      { length: 7 },
      (_, i) => new Date(2026, 0, 4 + weekStartsOn + i)
    )
    const names = (weekday: "short" | "narrow" | "long") => {
      const f = new Intl.DateTimeFormat(locale, { weekday })
      return days.map((d) => f.format(d))
    }
    // Hai chữ như Figma (Mo, Tu). Cắt hai chữ mà trùng nhau thì lấy dạng hẹp: "Th 2", "Th 3" của tiếng Việt thành T2, T3.
    const two = names("short").map((name) => name.slice(0, 2))
    const short = new Set(two).size === 7 ? two : names("narrow")
    return names("long").map((long, i) => ({ short: short[i], long }))
  }, [locale, weekStartsOn])
  const fullDate = React.useMemo(
    () =>
      new Intl.DateTimeFormat(locale, {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
    [locale]
  )
  const titleFormat = React.useMemo(
    () => new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }),
    [locale]
  )
  // Tiếng Nhật, tiếng Trung viết năm trước tháng: hai ô chọn cũng theo thứ tự đó.
  const yearFirst = React.useMemo(() => {
    const types = titleFormat.formatToParts(ANY_DAY).map((p) => p.type)
    return types.indexOf("year") < types.indexOf("month")
  }, [titleFormat])
  const years = React.useMemo(() => {
    const f = new Intl.DateTimeFormat(locale, { year: "numeric" })
    return Array.from({ length: lastYear - firstYear + 1 }, (_, i) => ({
      value: firstYear + i,
      label: f.format(new Date(firstYear + i, 0, 1)),
    }))
  }, [firstYear, lastYear, locale])
  const monthOptions = monthNames.map((label, value) => ({ value, label }))

  const rangeEnd = range.from && range.to && !sameDay(range.from, range.to)
  // Từ ba tháng tĩnh trở lên là danh sách cuộn, nơi dùng đổi month để vẽ tiếp: mỗi tháng giữ nguyên phần tử của nó (focus
  // không mất) và không đọc tên tháng mỗi lần đổi. Còn lại đổi tháng ngay tại chỗ: nút tháng sau giữ focus.
  const list = header === "static" && numberOfMonths > 2

  return (
    <FieldOwner
      group
      aria-label={rest["aria-label"]}
      aria-labelledby={rest["aria-labelledby"]}
      aria-describedby={rest["aria-describedby"]}
      name={name}
      required={required}
      disabled={disabled === true}
      problem={required && range.from && !range.to ? labels.selectEnd : ""}
      value={
        mode === "range"
          ? isoRangeText(range)
          : picked.map((d) => isoDateText(d)).join(",")
      }
      focus={dayToFocus}
      onBlur={onBlur}
    >
      {({ disabled: locked, attrs, input, frame }) => (
        <div
          data-slot="calendar"
          data-size={size}
          className={cn(
            "flex w-fit max-w-full flex-wrap gap-4xl",
            (dayContent ? CELL_SIZE_TALL : CELL_SIZE)[size],
            showWeekNumber
              ? "[--calendar-columns:8]"
              : "[--calendar-columns:7]",
            className
          )}
          ref={box}
          {...mergeProps<"div">(
            {
              // Có tên (nhãn của Field, aria-label) thì mới là một nhóm.
              role:
                attrs["aria-label"] || attrs["aria-labelledby"]
                  ? "group"
                  : undefined,
              ...frame,
            },
            rest,
            attrs
          )}
        >
          {input}
          {Array.from({ length: numberOfMonths }, (_, index) => {
            const m = addMonths(month, index)
            const key = list ? `${m.getFullYear()}-${m.getMonth() + 1}` : index
            const titleId = `${id}-title-${key}`
            const first = index === 0
            const last = index === numberOfMonths - 1
            const periods = [
              <PeriodSelect
                key="month"
                period="month"
                onClick={onPeriodClick}
                size={size}
                label={labels.month}
                value={m.getMonth()}
                options={monthOptions}
                disabled={locked}
                onChange={(v) =>
                  setMonth(addMonths(new Date(m.getFullYear(), v, 1), -index))
                }
              />,
              <PeriodSelect
                key="year"
                period="year"
                onClick={onPeriodClick}
                size={size}
                label={labels.year}
                value={m.getFullYear()}
                options={years}
                disabled={locked}
                onChange={(v) =>
                  setMonth(addMonths(new Date(v, m.getMonth(), 1), -index))
                }
              />,
            ]
            return (
              <div
                key={key}
                data-slot="calendar-month"
                className="flex w-[calc(var(--cell-size)*var(--calendar-columns))] max-w-full min-w-0 flex-col gap-md print:break-inside-avoid"
              >
                {header === "static" ? (
                  <div
                    aria-hidden="true"
                    className={cn(
                      "flex h-8 items-center justify-center text-md font-semibold text-primary",
                      blank && "invisible"
                    )}
                  >
                    {/* Nhiều ngôn ngữ viết tháng bằng chữ thường ("tháng 10 năm 2026"): làm tiêu đề thì viết hoa chữ đầu. */}
                    <span className="block first-letter:uppercase">
                      {titleFormat.format(m)}
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center justify-between">
                    {/* Lịch thứ hai không có nút lùi, lịch đầu không có nút tới (Figma để opacity 0): giữ chỗ để tiêu đề căn giữa. */}
                    {first ? (
                      <ButtonUtility
                        size={size === "md" ? "xs" : "3xs"}
                        hierarchy="tertiary"
                        icon={<ChevronLeftIcon className="rtl:-scale-x-100" />}
                        accessibleLabel={labels.previous}
                        disabled={locked || atStart}
                        focusableWhenDisabled={!locked}
                        onClick={() => turn(-1)}
                      />
                    ) : (
                      <span
                        aria-hidden
                        className={size === "md" ? "size-8" : "size-6"}
                      />
                    )}
                    <div
                      className={cn(
                        "flex min-w-0 items-center",
                        size === "md" ? "gap-md" : "gap-xxs",
                        blank && "invisible"
                      )}
                    >
                      {yearFirst ? periods.reverse() : periods}
                    </div>
                    {last ? (
                      <ButtonUtility
                        size={size === "md" ? "xs" : "3xs"}
                        hierarchy="tertiary"
                        icon={<ChevronRightIcon className="rtl:-scale-x-100" />}
                        accessibleLabel={labels.next}
                        disabled={locked || atEnd}
                        focusableWhenDisabled={!locked}
                        onClick={() => turn(1)}
                      />
                    ) : (
                      <span
                        aria-hidden
                        className={size === "md" ? "size-8" : "size-6"}
                      />
                    )}
                  </div>
                )}
                <div
                  id={titleId}
                  aria-live={list || blank ? undefined : "polite"}
                  className="sr-only"
                >
                  {blank ? null : titleFormat.format(m)}
                </div>
                <table
                  role="grid"
                  aria-labelledby={titleId}
                  aria-multiselectable={
                    mode === "multiple" || mode === "range" || undefined
                  }
                  className="-my-xs w-full table-fixed border-separate border-spacing-x-0 border-spacing-y-xs"
                >
                  <thead>
                    <tr>
                      {showWeekNumber ? (
                        <th scope="col" className="p-0">
                          <span className="sr-only">{labels.week}</span>
                        </th>
                      ) : null}
                      {weekdays.map((w) => (
                        <th
                          key={w.long}
                          scope="col"
                          abbr={w.long}
                          className={cn(
                            WEEKDAY[size],
                            "p-0 text-center font-medium text-secondary"
                          )}
                        >
                          {w.short}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className={blank ? "invisible" : undefined}>
                    {monthWeeks(m, weekStartsOn).map((week, w) => (
                      <tr key={w}>
                        {showWeekNumber ? (
                          <WeekNumber
                            week={weekOfYear(week[0]!, weekStartsOn)}
                            // Tuần cuối có thể nằm hẳn ở tháng sau: mờ như các ngày của nó.
                            outside={week.every(
                              (d) => d.getMonth() !== m.getMonth()
                            )}
                            tall={!!dayContent}
                            label={labels.weekNumber}
                            locale={locale}
                          />
                        ) : null}
                        {week.map((date, col) => {
                          const outside = date.getMonth() !== m.getMonth()
                          if (outside) {
                            return (
                              <td
                                key={col}
                                role="gridcell"
                                aria-hidden
                                className="p-0"
                              >
                                <span
                                  data-label={localeDigits(
                                    date.getDate(),
                                    locale
                                  )}
                                  className={cn(
                                    CELL[size],
                                    "flex flex-col items-center justify-center text-secondary",
                                    OUTSIDE,
                                    dayContent && CONTENT_SPACE
                                  )}
                                />
                              </td>
                            )
                          }
                          const isSelected = isPicked(date)
                          const inRange =
                            !!range.from &&
                            !!range.to &&
                            date > range.from &&
                            date < range.to
                          const isToday = !!today && sameDay(date, today)
                          const off = locked || isDisabled(date)
                          const event = !!hasEvent?.(date)
                          const content = dayContent?.(date)
                          let name = fullDate.format(date)
                          if (event) name = labels.withEvents(name)
                          if (isSelected || inRange)
                            name = labels.selected(name)
                          const lastOfMonth =
                            date.getDate() ===
                            new Date(
                              m.getFullYear(),
                              m.getMonth() + 1,
                              0
                            ).getDate()
                          const rowStart = col === 0 || date.getDate() === 1
                          const rowEnd = col === 6 || lastOfMonth
                          const band = inRange
                            ? cn(
                                BAND_FULL,
                                rowStart &&
                                  (dayContent
                                    ? "rounded-s-lg"
                                    : "rounded-s-full"),
                                rowEnd &&
                                  (dayContent
                                    ? "rounded-e-lg"
                                    : "rounded-e-full")
                              )
                            : rangeEnd && sameDay(date, range.from) && !rowEnd
                              ? BAND_START
                              : rangeEnd && sameDay(date, range.to) && !rowStart
                                ? BAND_END
                                : undefined
                          return (
                            <td
                              key={col}
                              role="gridcell"
                              aria-selected={isSelected || inRange || undefined}
                              className={cn("p-0", band)}
                            >
                              <button
                                type="button"
                                data-day={date.toDateString()}
                                data-today={isToday || undefined}
                                data-selected={isSelected || undefined}
                                data-range-middle={inRange || undefined}
                                tabIndex={sameDay(date, tabDate) ? 0 : -1}
                                aria-label={dayContent ? undefined : name}
                                aria-current={isToday ? "date" : undefined}
                                disabled={locked}
                                aria-disabled={off || undefined}
                                onClick={() => {
                                  if (!off) choose(date)
                                }}
                                onKeyDown={(e) => onKeyDown(e, date)}
                                onFocus={() => setFocusDate(date)}
                                className={cn(
                                  CELL[size],
                                  "relative isolate flex flex-col items-center justify-center text-secondary outline-none",
                                  dayContent ? "rounded-lg" : "rounded-full",
                                  "transition-colors duration-100 focus-visible:shadow-focus-ring motion-reduce:transition-none",
                                  // Ngày khoá đứng yên khi trỏ, kể cả ngày khoá đang được chọn.
                                  off
                                    ? "cursor-not-allowed opacity-50"
                                    : "cursor-pointer hover:bg-primary-hover hover:font-medium hover:text-secondary-hover",
                                  isToday &&
                                    !isSelected &&
                                    "bg-secondary font-medium inset-ring-1 inset-ring-(--color-border-brand)",
                                  inRange && "font-medium hover:bg-transparent",
                                  isSelected && SELECTED,
                                  isSelected &&
                                    !off &&
                                    "hover:bg-brand-solid-hover hover:text-on-brand-solid"
                                )}
                              >
                                {dayContent ? (
                                  <>
                                    {/* Tên ngày đứng trước, nội dung nối theo sau; số ngày đã có trong tên. */}
                                    <span className="sr-only">
                                      {hasNode(content) ? `${name}, ` : name}
                                    </span>
                                    <span aria-hidden="true">
                                      {localeDigits(date.getDate(), locale)}
                                    </span>
                                    <span
                                      data-slot="calendar-day-content"
                                      className={cn(
                                        "h-4 max-w-full truncate text-xs font-normal",
                                        // Trên nền brand thì mọi chữ theo màu trên nền brand, kể cả chữ nơi dùng tự tô màu.
                                        isSelected
                                          ? "**:text-inherit"
                                          : "text-tertiary"
                                      )}
                                      onPointerEnter={titleWhenCut}
                                    >
                                      {asWritten(content)}
                                    </span>
                                  </>
                                ) : (
                                  localeDigits(date.getDate(), locale)
                                )}
                                {event ? (
                                  <span
                                    aria-hidden="true"
                                    data-slot="calendar-event-dot"
                                    className={cn(
                                      "absolute size-1.25 rounded-full",
                                      dayContent
                                        ? "end-1 top-1"
                                        : "left-1/2 -translate-x-1/2",
                                      !dayContent &&
                                        (size === "md"
                                          ? "bottom-1"
                                          : "bottom-px"),
                                      isSelected
                                        ? "bg-fg-on-brand-solid"
                                        : "bg-fg-brand-primary"
                                    )}
                                  />
                                ) : null}
                              </button>
                            </td>
                          )
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          })}
        </div>
      )}
    </FieldOwner>
  )
}

export { Calendar }
export type { CalendarProps, DateRange }
