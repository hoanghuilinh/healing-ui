"use client"

import * as React from "react"
import ArrowLeftIcon from "@healing-icons/react/outline/arrow-left"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"
import MagnifierIcon from "@healing-icons/react/outline/magnifier"
import PlusIcon from "@healing-icons/react/outline/plus"

import { localeDigits, localeSigned } from "@/registry/healing/lib/digits"
import {
  asWritten,
  OWN_NAME,
  titleWhenCut,
} from "@/registry/healing/lib/inline-text"
import { useLabels, useLocale } from "@/registry/healing/lib/labels"
import {
  dateLocale,
  weekOfYear,
  type WeekStart,
} from "@/registry/healing/lib/time"
import {
  ANY_DAY,
  readToday,
  useNow,
  useToday,
} from "@/registry/healing/lib/today"
import { usePrintScroll } from "@/registry/healing/lib/print-scroll"
import { cn } from "@/registry/healing/lib/utils"
import { Badge } from "@/registry/healing/ui/badge"
import { Button } from "@/registry/healing/ui/button"
import { ButtonRoot } from "@/registry/healing/ui/button-root"
import { Calendar } from "@/registry/healing/ui/calendar"
import {
  ButtonGroup,
  ButtonGroupItem,
} from "@/registry/healing/ui/button-group"
import { IconButton } from "@/registry/healing/ui/icon-button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/registry/healing/ui/popover"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/healing/ui/segmented-control"

// Figma: Event calendar 8022:24550 (type month-view, week-view, day-view, agenda-view; breakpoint desktop, mobile),
// .Calendar header, .Calendar date icon, .Calendar cell/Month view, .Calendar event/Month view 7991:78181,
// .Calendar agenda item. Bảng ánh xạ: docs/mapping/event-calendar.md.
// Đủ bốn view: month, week, day, agenda; nút trong Segmented control lấy theo prop `views`.
// Bố cục mobile (Figma: tablet dùng mobile): màn dưới 1024, hoặc khung lịch hẹp hơn 640 trên màn rộng (lịch trong cột phụ).
// Ô tháng chỉ còn chấm màu, chọn ngày thì danh sách sự kiện hiện dưới lưới.
// Hai bố cục đều có trong HTML, CSS ẩn phần không dùng: trang vẽ đúng ngay từ máy chủ, không nhảy khi JavaScript chạy xong.

type EventColor =
  | "gray"
  | "brand"
  | "green"
  | "blue"
  | "indigo"
  | "purple"
  | "pink"
  | "orange"
  | "yellow"
  | "teal"
type EventCalendarView = "day" | "week" | "month" | "agenda"

type CalendarEvent = {
  id: string
  title: string
  start: Date
  end?: Date
  /** Màu phân loại (Figma color), mặc định gray. brand: lịch của tôi. */
  color?: EventColor
  /** Chữ phụ ở agenda (nơi họp, ghi chú). */
  description?: string
  /** Chấm màu trước tên trong ô tháng (Figma showDot). */
  dot?: boolean
  /** Người tham gia ở agenda desktop (thường AvatarGroup sm). */
  attendees?: React.ReactNode
  /** Cả ngày: nằm ở hàng All day của week, day; không hiện giờ. */
  allDay?: boolean
}

// Class viết thẳng chuỗi để Tailwind quét thấy. Chip: nền 50, viền 200, chữ 700; chọn: nền 700, chữ 50.
const CHIP: Record<EventColor, string> = {
  gray: "bg-utility-neutral-50 text-utility-neutral-700 inset-ring-utility-neutral-200 hover:bg-utility-neutral-100 aria-pressed:bg-utility-neutral-700 aria-pressed:text-utility-neutral-50 aria-pressed:hover:bg-utility-neutral-800",
  brand:
    "bg-utility-brand-50 text-utility-brand-700 inset-ring-utility-brand-200 hover:bg-utility-brand-100 aria-pressed:bg-utility-brand-700 aria-pressed:text-utility-brand-50 aria-pressed:hover:bg-utility-brand-800",
  green:
    "bg-utility-green-50 text-utility-green-700 inset-ring-utility-green-200 hover:bg-utility-green-100 aria-pressed:bg-utility-green-700 aria-pressed:text-utility-green-50 aria-pressed:hover:bg-utility-green-800",
  blue: "bg-utility-blue-50 text-utility-blue-700 inset-ring-utility-blue-200 hover:bg-utility-blue-100 aria-pressed:bg-utility-blue-700 aria-pressed:text-utility-blue-50 aria-pressed:hover:bg-utility-blue-800",
  indigo:
    "bg-utility-indigo-50 text-utility-indigo-700 inset-ring-utility-indigo-200 hover:bg-utility-indigo-100 aria-pressed:bg-utility-indigo-700 aria-pressed:text-utility-indigo-50 aria-pressed:hover:bg-utility-indigo-800",
  purple:
    "bg-utility-purple-50 text-utility-purple-700 inset-ring-utility-purple-200 hover:bg-utility-purple-100 aria-pressed:bg-utility-purple-700 aria-pressed:text-utility-purple-50 aria-pressed:hover:bg-utility-purple-800",
  pink: "bg-utility-pink-50 text-utility-pink-700 inset-ring-utility-pink-200 hover:bg-utility-pink-100 aria-pressed:bg-utility-pink-700 aria-pressed:text-utility-pink-50 aria-pressed:hover:bg-utility-pink-800",
  orange:
    "bg-utility-orange-50 text-utility-orange-700 inset-ring-utility-orange-200 hover:bg-utility-orange-100 aria-pressed:bg-utility-orange-700 aria-pressed:text-utility-orange-50 aria-pressed:hover:bg-utility-orange-800",
  yellow:
    "bg-utility-yellow-50 text-utility-yellow-700 inset-ring-utility-yellow-200 hover:bg-utility-yellow-100 aria-pressed:bg-utility-yellow-700 aria-pressed:text-utility-yellow-50 aria-pressed:hover:bg-utility-yellow-800",
  teal: "bg-utility-teal-50 text-utility-teal-700 inset-ring-utility-teal-200 hover:bg-utility-teal-100 aria-pressed:bg-utility-teal-700 aria-pressed:text-utility-teal-50 aria-pressed:hover:bg-utility-teal-800",
}
const DOT: Record<EventColor, string> = {
  gray: "bg-utility-neutral-500",
  brand: "bg-utility-brand-500",
  green: "bg-utility-green-500",
  blue: "bg-utility-blue-500",
  indigo: "bg-utility-indigo-500",
  purple: "bg-utility-purple-500",
  pink: "bg-utility-pink-500",
  orange: "bg-utility-orange-500",
  yellow: "bg-utility-yellow-500",
  teal: "bg-utility-teal-500",
}
const BAR: Record<EventColor, string> = {
  gray: "bg-utility-neutral-600",
  brand: "bg-utility-brand-600",
  green: "bg-utility-green-600",
  blue: "bg-utility-blue-600",
  indigo: "bg-utility-indigo-600",
  purple: "bg-utility-purple-600",
  pink: "bg-utility-pink-600",
  orange: "bg-utility-orange-600",
  yellow: "bg-utility-yellow-600",
  teal: "bg-utility-teal-600",
}

const MAX_CHIPS = 3
// Lưới giờ (Figma .Calendar cell/Day and week view): mỗi giờ 96, hai ô 30 phút cao 48; sự kiện cách mép ô 6.
const HOUR = 96
const EVENT_INSET = 6
const HOURS = Array.from({ length: 24 }, (_, h) => h)

const WIDE_HIDDEN = "desktop:@[640px]/calendar:hidden"
const NARROW_HIDDEN = "max-desktop:hidden @max-[640px]/calendar:hidden"
/** Khung còn nguyên, chữ bên trong chưa hiện. */
const BLANK = "*:invisible"
/** Phần tử chỉ hiện ở bố cục có dùng tới nó. */
const shownIn = (wide: boolean, narrow: boolean) =>
  cn(!wide && WIDE_HIDDEN, !narrow && NARROW_HIDDEN)

const minutesOf = (d: Date) => d.getHours() * 60 + d.getMinutes()

/** Chia cột cho sự kiện chồng giờ trong một ngày: lane và số lane của cụm. */
function layoutDay(list: readonly CalendarEvent[]) {
  const items = list
    .map((e) => {
      const start = minutesOf(e.start)
      const endRaw = e.end
        ? sameDay(e.start, e.end)
          ? minutesOf(e.end)
          : 24 * 60
        : start + 30
      return { e, start, end: Math.max(endRaw, start + 30) }
    })
    .sort((a, b) => a.start - b.start || b.end - a.end)
  const out: {
    e: CalendarEvent
    start: number
    end: number
    lane: number
    lanes: number
  }[] = []
  let cluster: typeof out = []
  let clusterEnd = -1
  const flush = () => {
    const lanes = Math.max(1, ...cluster.map((c) => c.lane + 1))
    for (const c of cluster) c.lanes = lanes
    out.push(...cluster)
    cluster = []
  }
  for (const it of items) {
    if (it.start >= clusterEnd && cluster.length) flush()
    const laneEnds: number[] = []
    for (const c of cluster)
      laneEnds[c.lane] = Math.max(laneEnds[c.lane] ?? -1, c.end)
    let lane = laneEnds.findIndex((end) => end <= it.start)
    if (lane === -1) lane = laneEnds.length
    cluster.push({ ...it, lane, lanes: 1 })
    clusterEnd = Math.max(clusterEnd, it.end)
  }
  if (cluster.length) flush()
  return out
}
const LABELS = {
  day: "Day",
  week: "Week",
  month: "Month",
  agenda: "Agenda",
  view: "View",
  navigate: "Navigate",
  previousDay: "Previous day",
  previousWeek: "Previous week",
  previousMonth: "Previous month",
  nextDay: "Next day",
  nextWeek: "Next week",
  nextMonth: "Next month",
  today: "Today",
  tomorrow: "Tomorrow",
  weekNumber: (week: number) => `Week ${week}`,
  /** Dòng phụ của agenda: bắt đầu từ ngày nào. */
  from: (date: string) => `From ${date}`,
  search: "Search events",
  add: "Add event",
  allDay: "All day",
  /** Chữ ẩn trước giờ kết thúc. */
  to: "to",
  timeGrid: "Time grid",
  details: "Details",
  /** Tên đọc của một ngày trong lưới tháng. */
  dayWithEvents: (date: string, count: number) =>
    `${date}, ${count} ${count === 1 ? "event" : "events"}`,
  more: (count: number) => `+${count} more`,
  moreOn: (count: number, date: string) =>
    `+${count} more ${count === 1 ? "event" : "events"} on ${date}`,
  empty: "No events",
  noUpcoming: "No upcoming events",
}

const startOfDay = (d: Date) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate())
const addDays = (d: Date, n: number) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
const sameDay = (a: Date, b: Date) => a.toDateString() === b.toDateString()
const dayKey = (d: Date) => d.toDateString()

type EventCalendarProps = {
  events: readonly CalendarEvent[]
  view?: EventCalendarView
  /** View mở đầu. Mặc định month, không có month trong views thì view đầu tiên. */
  defaultView?: EventCalendarView
  onViewChange?: (view: EventCalendarView) => void
  /** Các view có trong Segmented control. Mặc định day, week, month, agenda (như Figma); một view thì không hiện Segmented control. */
  views?: readonly EventCalendarView[]
  /** Ngày đang xem (tháng của lưới, ngày bắt đầu của agenda, ngày chọn ở mobile). Mặc định hôm nay. */
  date?: Date
  defaultDate?: Date
  onDateChange?: (date: Date) => void
  /** Sự kiện đang mở chi tiết (Figma selected): aria-pressed, nền đậm. */
  selectedEventId?: string
  onEventSelect?: (event: CalendarEvent) => void
  /** Có thì hiện nút Add event. */
  onAddEvent?: () => void
  /** Có thì hiện nút tìm (Icon button). */
  onSearch?: () => void
  /** Hôm nay (để demo, test). Mặc định ngày trên máy người xem, qua nửa đêm thì đổi. */
  today?: Date
  locale?: string
  /** Ngày đầu tuần: 1 Thứ hai (mặc định, như Figma) · 0 Chủ nhật · 6 Thứ bảy. */
  weekStartsOn?: WeekStart
  /** Giờ hiện tại cho vạch giờ ở week, day (demo, test); mặc định giờ máy, tự cập nhật. */
  now?: Date
  /** Giờ cuộn tới khi mở week, day. Mặc định 8. */
  scrollToHour?: number
  /** Cột phải của day view desktop, dưới lịch nhỏ (Figma slot Aside: chi tiết sự kiện). */
  aside?: React.ReactNode
  className?: string
}

/** Lịch sự kiện: header (ngày, tháng, điều hướng, chọn view), lưới tháng hoặc danh sách agenda. */
function EventCalendar({
  events,
  view: viewProp,
  defaultView,
  onViewChange,
  views = ["day", "week", "month", "agenda"],
  date: dateProp,
  defaultDate,
  onDateChange,
  selectedEventId,
  onEventSelect,
  onAddEvent,
  onSearch,
  today: todayProp,
  locale: localeProp,
  weekStartsOn = 1,
  now: nowProp,
  scrollToHour = 8,
  aside,
  className,
}: EventCalendarProps) {
  const labels = useLabels("event-calendar", LABELS)
  const locale = dateLocale(useLocale(localeProp))
  const now = useNow(nowProp)
  const today = useToday(todayProp)
  const gridRef = React.useRef<HTMLDivElement>(null)
  const scrollRef = React.useRef<HTMLDivElement>(null)
  const [viewInner, setViewInner] = React.useState(
    defaultView ?? (views.includes("month") ? "month" : (views[0] ?? "month"))
  )
  const view = viewProp ?? viewInner
  // Mở week, day: cuộn tới scrollToHour (Figma bắt đầu ở 8 AM).
  const timeView = view === "day" || view === "week"
  React.useEffect(() => {
    if (timeView && scrollRef.current)
      scrollRef.current.scrollTop = scrollToHour * HOUR - 8
  }, [timeView, scrollToHour])
  usePrintScroll(scrollRef)
  const setView = (v: EventCalendarView) => {
    if (viewProp === undefined) setViewInner(v)
    onViewChange?.(v)
  }
  const [dateState, setDateState] = React.useState(defaultDate ?? today)
  // Mở ở hôm nay: chờ tới khi biết hôm nay, rồi đứng yên ở ngày đó dù qua nửa đêm.
  if (!dateState && today) setDateState(today)
  const shownDate = dateProp ?? dateState
  /** Chưa biết ngày nào (HTML từ máy chủ, không có ngày nào được truyền vào): vẽ khung đúng cỡ, phần theo ngày để trống. */
  const blank = !shownDate
  const date = startOfDay(shownDate ?? ANY_DAY)
  const setDate = (d: Date) => {
    if (dateProp === undefined) setDateState(d)
    onDateChange?.(d)
  }

  const titleId = React.useId()
  const fmt = React.useMemo(
    () => ({
      month: new Intl.DateTimeFormat(locale, {
        month: "long",
        year: "numeric",
      }),
      monthShort: new Intl.DateTimeFormat(locale, { month: "short" }),
      date: new Intl.DateTimeFormat(locale, {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      full: new Intl.DateTimeFormat(locale, {
        weekday: "long",
        month: "long",
        day: "numeric",
      }),
      dayHeading: new Intl.DateTimeFormat(locale, {
        weekday: "long",
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      weekday: new Intl.DateTimeFormat(locale, { weekday: "long" }),
      weekdayShort: new Intl.DateTimeFormat(locale, { weekday: "short" }),
      weekdayNarrow: new Intl.DateTimeFormat(locale, { weekday: "narrow" }),
      time: new Intl.DateTimeFormat(locale, {
        hour: "numeric",
        minute: "2-digit",
      }),
      hour: new Intl.DateTimeFormat(locale, { hour: "numeric" }),
      long: new Intl.DateTimeFormat(locale, {
        month: "long",
        day: "numeric",
        year: "numeric",
      }),
    }),
    [locale]
  )

  // Sự kiện theo ngày: cả ngày trước, rồi theo giờ bắt đầu.
  const byDay = React.useMemo(() => {
    const map = new Map<string, CalendarEvent[]>()
    if (blank) return map
    for (const e of [...events].sort(
      (a, b) =>
        Number(!!b.allDay) - Number(!!a.allDay) ||
        a.start.getTime() - b.start.getTime()
    )) {
      const k = dayKey(e.start)
      map.set(k, [...(map.get(k) ?? []), e])
    }
    return map
  }, [events, blank])

  // Tên đọc lấy từ chữ đang hiện (WCAG 2.5.3 Label in Name), thêm ngày đầy đủ bằng chữ ẩn sr-only.
  const srDate = (e: CalendarEvent) => (
    <span className="sr-only">{fmt.full.format(e.start)}</span>
  )

  // Lưới tháng: bắt đầu từ đầu tuần chứa ngày 1, đủ 5 hoặc 6 tuần (Figma showSixthWeek).
  const first = new Date(date.getFullYear(), date.getMonth(), 1)
  const last = new Date(date.getFullYear(), date.getMonth() + 1, 0)
  const gridStart = addDays(first, -((first.getDay() - weekStartsOn + 7) % 7))
  const weeks = Math.ceil(
    (((first.getDay() - weekStartsOn + 7) % 7) + last.getDate()) / 7
  )
  const days = Array.from({ length: weeks * 7 }, (_, i) =>
    addDays(gridStart, i)
  )

  // Week: desktop 7 ngày của tuần chứa ngày đang xem; mobile 3 ngày từ ngày đang xem (Figma week-view mobile).
  // Lưới có đủ ngày của cả hai, mỗi ngày ghi rõ nó thuộc bố cục nào.
  const fromWeekStart = (date.getDay() - weekStartsOn + 7) % 7
  const weekStart = addDays(date, -fromWeekStart)
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i))
  const gridDays =
    view === "day"
      ? [{ day: date, wide: true, narrow: true }]
      : Array.from({ length: Math.max(7, fromWeekStart + 3) }, (_, i) => ({
          day: addDays(weekStart, i),
          wide: i < 7,
          narrow: i >= fromWeekStart && i < fromWeekStart + 3,
        }))

  // Bấm mũi tên thì đi đúng số ngày đang thấy trên lưới.
  const shownDays = () =>
    gridRef.current
      ? Number(getComputedStyle(gridRef.current).getPropertyValue("--ec-days"))
      : 7
  const step = (dir: -1 | 1) => {
    // Bấm khi trang vừa hiện, chưa kịp biết hôm nay: hỏi giờ máy ngay lúc đó.
    const from = blank ? readToday() : date
    setDate(
      view === "month"
        ? new Date(from.getFullYear(), from.getMonth() + dir, 1)
        : view === "day"
          ? addDays(from, dir)
          : view === "week"
            ? addDays(from, dir * shownDays())
            : addDays(from, dir * 7)
    )
  }
  const [previousLabel, nextLabel] =
    view === "month"
      ? [labels.previousMonth, labels.nextMonth]
      : view === "day"
        ? [labels.previousDay, labels.nextDay]
        : [labels.previousWeek, labels.nextWeek]

  const title = view === "day" ? fmt.long.format(date) : fmt.month.format(date)
  const supporting =
    view === "month"
      ? `${fmt.date.format(first)} – ${fmt.date.format(last)}`
      : view === "week"
        ? [
            { from: weekStart, to: addDays(weekStart, 6), wide: true },
            { from: date, to: addDays(date, 2), wide: false },
          ].map(({ from, to, wide }) => (
            <span key={String(wide)} className={shownIn(wide, !wide)}>
              {`${fmt.date.format(from)} – ${fmt.date.format(to)}`}
            </span>
          ))
        : view === "day"
          ? fmt.weekday.format(date)
          : labels.from(fmt.date.format(date))
  const weekNumber = weekOfYear(
    view !== "month"
      ? date
      : today && today >= first && today <= last
        ? today
        : first,
    weekStartsOn
  )

  const chip = (e: CalendarEvent, outside = false) => {
    const color = e.color ?? "gray"
    return (
      <ButtonRoot
        key={e.id}
        data-slot="event-calendar-event"
        aria-pressed={selectedEventId === e.id}
        onClick={() => onEventSelect?.(e)}
        className={cn(
          "group/event flex h-6 w-full min-w-0 cursor-pointer items-center gap-xs rounded-sm px-md text-xs inset-ring outline-none",
          "transition-colors duration-100 hover:forced-hover focus-visible:shadow-focus-ring aria-pressed:forced-highlight motion-reduce:transition-none",
          CHIP[color],
          outside && "opacity-50 forced-colors:opacity-100"
        )}
      >
        {e.dot ? (
          <span
            aria-hidden
            className={cn(
              "size-1.5 shrink-0 rounded-full forced-color-adjust-none group-aria-pressed/event:bg-current",
              DOT[color]
            )}
          />
        ) : null}
        <span
          dir="auto"
          className={cn(OWN_NAME, "min-w-0 flex-1 font-semibold")}
          onPointerEnter={titleWhenCut}
        >
          {e.title}
        </span>
        {e.allDay ? null : (
          <span className="hidden shrink-0 @min-[140px]:inline">
            {fmt.time.format(e.start)}
          </span>
        )}
        {srDate(e)}
      </ButtonRoot>
    )
  }

  const agendaItem = (e: CalendarEvent) => {
    const color = e.color ?? "gray"
    return (
      <li key={e.id} className="print:break-inside-avoid">
        <ButtonRoot
          data-slot="event-calendar-agenda-item"
          aria-pressed={selectedEventId === e.id}
          onClick={() => onEventSelect?.(e)}
          className={cn(
            "flex w-full cursor-pointer items-center gap-xl rounded-md bg-primary px-xl py-md text-start outline-none",
            "transition-colors duration-100 hover:bg-primary-hover focus-visible:shadow-focus-ring aria-pressed:forced-highlight aria-pressed:bg-secondary motion-reduce:transition-none"
          )}
        >
          <span className="flex w-18 shrink-0 flex-col gap-xxs text-xs font-medium">
            <span className="text-secondary">
              {e.allDay ? labels.allDay : fmt.time.format(e.start)}
            </span>
            {e.end && !e.allDay ? (
              <span className="text-tertiary">
                <span className="sr-only">{labels.to} </span>
                {fmt.time.format(e.end)}
              </span>
            ) : null}
          </span>
          <span
            aria-hidden
            className={cn("h-9.5 w-1 shrink-0 rounded-full", BAR[color])}
          />
          <span className="flex min-w-0 flex-1 flex-col gap-xxs">
            <span
              dir="auto"
              className={cn(OWN_NAME, "text-sm font-medium text-primary")}
              onPointerEnter={titleWhenCut}
            >
              {e.title}
            </span>
            {e.description ? (
              <span
                dir="auto"
                className={cn(OWN_NAME, "text-xs text-tertiary")}
                onPointerEnter={titleWhenCut}
              >
                {e.description}
              </span>
            ) : null}
          </span>
          {srDate(e)}
          {e.attendees ? (
            <span aria-hidden className="hidden shrink-0 @[640px]:flex">
              {e.attendees}
            </span>
          ) : null}
        </ButtonRoot>
      </li>
    )
  }

  // Sự kiện trong lưới giờ (Figma .Calendar event/Day and week view): cao theo thời lượng, cách mép ô 6.
  const timedEvent = (it: ReturnType<typeof layoutDay>[number]) => {
    const { e, start, end, lane, lanes } = it
    const color = e.color ?? "gray"
    const height = ((end - start) * HOUR) / 60 - EVENT_INSET * 2
    // Cao thêm thì tên được thêm dòng (mỗi dòng 18), chừa padding 12, khoảng cách 2 và dòng giờ.
    const lines = Math.max(1, Math.floor((height - 32) / 18))
    return (
      <ButtonRoot
        key={e.id}
        data-slot="event-calendar-event"
        aria-pressed={selectedEventId === e.id}
        onClick={() => onEventSelect?.(e)}
        style={{
          top: (start * HOUR) / 60 + EVENT_INSET,
          height,
          insetInlineStart: `calc(${(lane / lanes) * 100}% + ${EVENT_INSET}px)`,
          width: `calc(${100 / lanes}% - ${EVENT_INSET * 2}px)`,
        }}
        className={cn(
          "group/event @container absolute flex min-w-0 cursor-pointer flex-col items-stretch gap-xxs overflow-hidden rounded-sm px-md py-sm text-start text-xs inset-ring outline-none",
          "transition-colors duration-100 hover:forced-hover focus-visible:z-10 focus-visible:shadow-focus-ring aria-pressed:forced-highlight motion-reduce:transition-none",
          CHIP[color]
        )}
      >
        <span className="flex min-w-0 items-start gap-xxs">
          {/* Nhiều sự kiện cùng giờ, ô còn quá hẹp: một dòng có dấu ba chấm, không bẻ tên thành từng mẩu vài chữ cái. */}
          <span
            dir="auto"
            className={cn(
              OWN_NAME,
              "min-w-0 flex-1 font-semibold",
              lines > 1 &&
                "@[48px]:line-clamp-(--ec-lines) @[48px]:whitespace-normal"
            )}
            onPointerEnter={titleWhenCut}
            style={{ "--ec-lines": lines } as React.CSSProperties}
          >
            {e.title}
          </span>
          {e.dot ? (
            <span aria-hidden className="flex h-lh shrink-0 items-center">
              <span
                className={cn(
                  "size-1.5 rounded-full forced-color-adjust-none group-aria-pressed/event:bg-current",
                  DOT[color]
                )}
              />
            </span>
          ) : null}
        </span>
        {height >= 46 ? (
          // Giờ hiện đủ hoặc không hiện: "9:…" không cho biết gì.
          <span
            className="truncate opacity-0 @[56px]:opacity-100"
            onPointerEnter={titleWhenCut}
          >
            {fmt.time.format(e.start)}
          </span>
        ) : (
          <span className="sr-only">{fmt.time.format(e.start)}</span>
        )}
        {srDate(e)}
      </ButtonRoot>
    )
  }

  const timeGrid = () => {
    const columns = "var(--ec-label) repeat(var(--ec-days), minmax(0, 1fr))"
    // Cột cuối của mỗi bố cục không có viền phải.
    const lastWide = gridDays.map((g) => g.wide).lastIndexOf(true)
    const lastNarrow = gridDays.map((g) => g.narrow).lastIndexOf(true)
    const columnEdge = (i: number) =>
      cn(
        "border-e border-secondary",
        i === lastWide && "desktop:@[640px]/calendar:border-e-0",
        i === lastNarrow &&
          "max-desktop:border-e-0 @max-[640px]/calendar:border-e-0"
      )
    const nowMin = now ? minutesOf(now) : 0
    const nowDay = now ? gridDays.find((g) => sameDay(g.day, now)) : undefined
    // Nhãn giờ hiện tại nằm cùng cột với nhãn giờ tròn: cách nhau dưới 10 phút (16 px) thì đè lên nhau, nên ẩn nhãn giờ tròn.
    const underNow = (h: number) =>
      nowDay && Math.abs(nowMin - h * 60) < 10
        ? shownIn(!nowDay.wide, !nowDay.narrow)
        : undefined
    const allDay = gridDays.map((g) => ({
      ...g,
      list: (byDay.get(dayKey(g.day)) ?? []).filter((e) => e.allDay),
    }))
    const hasAllDay = allDay.some((g) => g.list.length)
    // Mobile day view: dải 7 ngày của tuần để đổi ngày (Figma day-view mobile).
    const headerDays =
      view === "day"
        ? weekDays.map((day) => ({ day, wide: true, narrow: true }))
        : gridDays
    return (
      <div
        ref={gridRef}
        data-slot="event-calendar-time-grid"
        className={cn(
          "print-frame-body flex min-h-0 flex-1 flex-col [--ec-label:--spacing(14)] desktop:@[640px]/calendar:[--ec-label:--spacing(18)]",
          view === "day"
            ? "[--ec-days:1]"
            : "[--ec-days:3] desktop:@[640px]/calendar:[--ec-days:7]"
        )}
      >
        <div className="print-frame-body flex min-h-0 flex-1">
          <div className="flex min-h-0 min-w-0 flex-1 flex-col">
            <div
              className={cn(
                "grid shrink-0 [scrollbar-gutter:stable] overflow-y-hidden shadow-[inset_0_-1px_0_var(--color-border-secondary)] print:overflow-clip forced-colors:border-b",
                view === "day" && WIDE_HIDDEN
              )}
              style={{
                gridTemplateColumns:
                  view === "day" ? "repeat(7, minmax(0, 1fr))" : columns,
              }}
            >
              <div
                aria-hidden
                className={cn(
                  "border-e border-secondary",
                  view === "day" && "hidden"
                )}
              />
              {headerDays.map(({ day: d, ...at }, i) => {
                const isToday = !!today && sameDay(d, today)
                const selected = view === "day" && !blank && sameDay(d, date)
                const label = (
                  <>
                    <span
                      className={cn(
                        "text-xs font-medium whitespace-nowrap text-quaternary",
                        // Ba ngày ở màn hẹp bắt đầu từ ngày đang xem: chưa biết ngày thì chưa biết là thứ mấy.
                        blank &&
                          view === "week" &&
                          "max-desktop:invisible @max-[640px]/calendar:invisible"
                      )}
                    >
                      {fmt.weekdayShort.format(d)}
                    </span>
                    <span
                      className={cn(
                        "flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-secondary",
                        (selected || (view !== "day" && isToday)) &&
                          "forced-highlight bg-brand-solid text-on-brand-solid",
                        blank && "invisible"
                      )}
                    >
                      {localeDigits(d.getDate(), locale)}
                    </span>
                  </>
                )
                const cls = cn(
                  "flex min-w-0 flex-col items-center justify-center gap-xs p-md desktop:@[640px]/calendar:h-10 desktop:@[640px]/calendar:flex-row desktop:@[640px]/calendar:gap-md",
                  view === "day"
                    ? i < 6 && "border-e border-secondary"
                    : columnEdge(i),
                  shownIn(at.wide, at.narrow)
                )
                return view === "day" ? (
                  <button
                    key={i}
                    type="button"
                    aria-pressed={selected}
                    aria-current={isToday ? "date" : undefined}
                    aria-label={blank ? undefined : fmt.full.format(d)}
                    onClick={() => blank || setDate(d)}
                    className={cn(
                      cls,
                      "cursor-pointer outline-none hover:bg-primary-hover focus-visible:shadow-focus-ring"
                    )}
                  >
                    {label}
                  </button>
                ) : (
                  <div
                    key={i}
                    aria-current={isToday ? "date" : undefined}
                    className={cls}
                  >
                    {label}
                  </div>
                )
              })}
            </div>
            {hasAllDay ? (
              <div
                className={cn(
                  "grid shrink-0 [scrollbar-gutter:stable] overflow-y-hidden shadow-[inset_0_-1px_0_var(--color-border-secondary)] print:overflow-clip forced-colors:border-b",
                  shownIn(
                    allDay.some((g) => g.wide && g.list.length),
                    allDay.some((g) => g.narrow && g.list.length)
                  )
                )}
                style={{ gridTemplateColumns: columns }}
              >
                <div className="flex items-start justify-center border-e border-secondary bg-secondary py-md text-xs font-medium text-quaternary">
                  {labels.allDay}
                </div>
                {allDay.map((g, i) => (
                  <div
                    key={dayKey(g.day)}
                    className={cn(
                      "@container flex min-w-0 flex-col gap-xxs p-xs",
                      columnEdge(i),
                      shownIn(g.wide, g.narrow)
                    )}
                  >
                    {g.list.map((e) => chip(e))}
                  </div>
                ))}
              </div>
            ) : null}
            {/* Viền focus vẽ ở lớp trên cùng của khung bọc: nền cột giờ, sự kiện không che mất cạnh nào. */}
            <div className="relative print-frame-body flex min-h-0 flex-1 flex-col after:pointer-events-none after:absolute after:inset-0 after:z-20 has-[>:focus-visible]:after:inset-ring-2 has-[>:focus-visible]:after:inset-ring-(--color-focus-ring)">
              <div
                ref={scrollRef}
                tabIndex={0}
                role="region"
                aria-label={labels.timeGrid}
                className="relative print-frame-body min-h-0 flex-1 [scrollbar-gutter:stable] overflow-y-auto outline-none"
              >
                {/* print:flex: Firefox đẩy cả lưới một hàng sang tờ sau khi phần còn lại của tờ không đủ, hàng flex thì chia được. */}
                <div
                  className="relative grid pt-md print:flex"
                  style={{ gridTemplateColumns: columns }}
                >
                  <div
                    aria-hidden
                    className="border-e border-secondary bg-secondary print:w-(--ec-label) print:shrink-0"
                  >
                    {HOURS.map((h) => (
                      <div
                        key={h}
                        className="relative"
                        style={{ height: HOUR }}
                      >
                        {h > 0 ? (
                          <span
                            className={cn(
                              "absolute end-md -top-2 text-xs font-medium whitespace-nowrap text-quaternary",
                              underNow(h)
                            )}
                          >
                            {fmt.hour.format(new Date(2000, 0, 1, h))}
                          </span>
                        ) : null}
                      </div>
                    ))}
                  </div>
                  {gridDays.map((g, i) => (
                    <div
                      key={dayKey(g.day)}
                      className={cn(
                        "relative bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_47px,var(--color-border-secondary)_47px,var(--color-border-secondary)_48px)]",
                        // Tương phản cao bỏ gradient: giữ lại đường giờ, còn sự kiện bên trong vẫn đổi màu như thường.
                        "forced-color-adjust-none *:forced-color-adjust-auto",
                        // Ngày không có sự kiện là ô trống, tokens giữ ô trống nguyên khối: cột cao 24 giờ thì phải chia được.
                        "print:min-w-0 print:flex-1 print:break-inside-auto",
                        columnEdge(i),
                        shownIn(g.wide, g.narrow)
                      )}
                      style={{ height: HOUR * 24 }}
                    >
                      {layoutDay(
                        (byDay.get(dayKey(g.day)) ?? []).filter(
                          (e) => !e.allDay
                        )
                      ).map(timedEvent)}
                    </div>
                  ))}
                  {nowDay ? (
                    <div
                      data-slot="event-calendar-now"
                      aria-hidden
                      className={cn(
                        "pointer-events-none absolute inset-x-0 z-10 grid items-center",
                        shownIn(nowDay.wide, nowDay.narrow)
                      )}
                      style={{
                        top: (nowMin * HOUR) / 60 + 8 - 8,
                        height: 16,
                        gridTemplateColumns: columns,
                      }}
                    >
                      <span className="pe-md text-end text-xs font-medium text-brand-tertiary-alt">
                        {fmt.time.format(now!)}
                      </span>
                      {/* Desktop: vạch chạy hết các cột. Mobile: chỉ ở cột hôm nay (Figma). */}
                      <span
                        className="relative col-start-(--ec-now) h-2 desktop:@[640px]/calendar:col-[2/-1]"
                        style={
                          {
                            "--ec-now":
                              gridDays.filter((g) => g.narrow).indexOf(nowDay) +
                              2,
                          } as React.CSSProperties
                        }
                      >
                        <span className="absolute start-0 top-0 size-2 -translate-x-1/2 rounded-full bg-fg-brand-primary-alt rtl:translate-x-1/2" />
                        <span className="absolute inset-x-0 top-[3.5px] h-px bg-fg-brand-primary-alt" />
                      </span>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
          {view === "day" ? (
            <aside
              aria-label={labels.details}
              className={cn(
                "print-frame-body flex w-82 shrink-0 flex-col gap-2xl overflow-y-auto px-2xl py-xl shadow-[inset_1px_0_0_var(--color-border-secondary)] rtl:shadow-[inset_-1px_0_0_var(--color-border-secondary)] print:overflow-clip forced-colors:border-s",
                NARROW_HIDDEN
              )}
            >
              <Calendar
                key={date.getFullYear() * 12 + date.getMonth()}
                defaultMonth={blank ? undefined : date}
                selected={blank ? undefined : date}
                onSelect={setDate}
                today={todayProp}
                hasEvent={(d) => byDay.has(dayKey(d))}
                weekStartsOn={weekStartsOn}
                locale={locale}
              />
              {aside}
            </aside>
          ) : null}
        </div>
      </div>
    )
  }

  // Ô ngày rộng 64: "Tháng 10" của tiếng Việt xuống dòng, nên lấy dạng viết cùng ngày ("thg 10") khi tên tháng dài.
  const monthTag = (d: Date) => {
    const name = fmt.monthShort.format(d)
    if (name.length <= 5) return name
    const parts = fmt.date.formatToParts(d)
    return parts.find((p) => p.type === "month")?.value ?? name
  }
  const dateIcon = (d: Date, className?: string) => (
    <span
      aria-hidden
      className={cn(
        "flex w-16 shrink-0 flex-col overflow-hidden rounded-md bg-primary text-center inset-ring inset-ring-(--color-border-secondary)",
        className
      )}
    >
      <span className="bg-secondary px-md pt-xs pb-xxs text-xs font-semibold text-quaternary uppercase">
        {monthTag(d)}
      </span>
      <span className="px-md pt-xxs pb-xs text-lg font-bold text-brand-secondary">
        {localeDigits(d.getDate(), locale)}
      </span>
    </span>
  )

  // Agenda: các ngày có sự kiện trong 30 ngày kể từ ngày đang xem.
  const agendaDays = Array.from({ length: 30 }, (_, i) =>
    addDays(date, i)
  ).filter((d) => byDay.has(dayKey(d)))
  const dayLabel = (d: Date) =>
    today && sameDay(d, today)
      ? labels.today
      : today && sameDay(d, addDays(today, 1))
        ? labels.tomorrow
        : fmt.weekday.format(d)

  const selectedDayEvents = byDay.get(dayKey(date)) ?? []

  return (
    <section
      data-slot="event-calendar"
      data-view={view}
      data-print-fit=""
      aria-labelledby={blank ? undefined : titleId}
      className={cn(
        "@container/calendar flex print-frame h-full min-h-0 w-full flex-col overflow-hidden rounded-xl bg-primary inset-ring inset-ring-(--color-border-secondary) print:overflow-clip forced-colors:border",
        className
      )}
    >
      {/* Header (Figma .Calendar header): desktop cao 96, đệm 20 24; mobile xếp ba hàng. */}
      <header className="flex shrink-0 flex-wrap items-center gap-xl p-2xl shadow-[inset_0_-1px_0_var(--color-border-secondary)] desktop:@[640px]/calendar:gap-2xl desktop:@[640px]/calendar:px-4xl desktop:@[640px]/calendar:py-3xl print:break-inside-avoid print:break-after-avoid forced-colors:border-b">
        {/* flex-auto: tên tháng và khoảng ngày không đứng trọn trên một dòng cạnh cụm nút thì cụm nút xuống hàng riêng. */}
        <div className="flex min-w-0 flex-auto items-center gap-xl desktop:@[640px]/calendar:basis-75">
          {dateIcon(today ?? ANY_DAY, cn(NARROW_HIDDEN, !today && BLANK))}
          <div
            className={cn(
              "flex min-w-0 flex-col gap-xxs",
              blank && "invisible"
            )}
          >
            <div className="flex min-w-0 flex-wrap items-center gap-x-md gap-y-xxs">
              <h2
                id={titleId}
                className="text-lg font-semibold whitespace-nowrap text-primary first-letter:uppercase"
              >
                {title}
              </h2>
              {view !== "agenda" ? (
                <Badge
                  size="sm"
                  type="modern"
                  color="gray"
                  // Tháng đang xem có thể là tháng này: chưa biết hôm nay thì chưa biết tuần mấy.
                  className={cn(
                    "shrink-0",
                    view === "month" && !today && "invisible"
                  )}
                >
                  {labels.weekNumber(weekNumber)}
                </Badge>
              ) : null}
            </div>
            <p className="text-sm text-balance text-tertiary first-letter:uppercase">
              {supporting}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-xl desktop:@[640px]/calendar:order-none">
          {onSearch ? (
            <IconButton
              size="sm"
              hierarchy="tertiary"
              icon={<MagnifierIcon />}
              accessibleLabel={labels.search}
              onClick={onSearch}
              // Bố cục hẹp: có nút thêm thì đứng cạnh nút thêm (hàng dưới), không có thì đứng sau cụm nút này.
              className={
                onAddEvent
                  ? NARROW_HIDDEN
                  : "order-last desktop:@[640px]/calendar:order-none"
              }
            />
          ) : null}
          <ButtonGroup aria-label={labels.navigate}>
            <ButtonGroupItem
              iconOnly
              aria-label={previousLabel}
              onClick={() => step(-1)}
            >
              <ArrowLeftIcon className="rtl:-scale-x-100" />
            </ButtonGroupItem>
            <ButtonGroupItem onClick={() => setDate(today ?? readToday())}>
              {labels.today}
            </ButtonGroupItem>
            <ButtonGroupItem
              iconOnly
              aria-label={nextLabel}
              onClick={() => step(1)}
            >
              <ArrowRightIcon className="rtl:-scale-x-100" />
            </ButtonGroupItem>
          </ButtonGroup>
        </div>
        {views.length > 1 ? (
          <SegmentedControl
            size="sm"
            aria-label={labels.view}
            value={view}
            onValueChange={(v) => setView(v as EventCalendarView)}
            // Đủ chỗ thì các mục rộng bằng nhau; khung hẹp thì mỗi mục rộng bằng chữ của mình để không tên nào bị cắt.
            className="order-last w-full auto-cols-[minmax(min-content,1fr)] desktop:@[640px]/calendar:order-none desktop:@[640px]/calendar:w-fit"
          >
            {views.map((v) => (
              <SegmentedControlItem
                key={v}
                value={v}
                className="@max-[480px]/calendar:before:w-0"
              >
                {labels[v]}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
        ) : null}
        {onAddEvent ? (
          <div className="order-last flex w-full items-center gap-xl desktop:@[640px]/calendar:order-none desktop:@[640px]/calendar:ms-auto desktop:@[640px]/calendar:w-auto">
            <Button size="sm" iconLeading={<PlusIcon />} onClick={onAddEvent}>
              {labels.add}
            </Button>
            {onSearch ? (
              <IconButton
                size="sm"
                hierarchy="tertiary"
                icon={<MagnifierIcon />}
                accessibleLabel={labels.search}
                onClick={onSearch}
                className={WIDE_HIDDEN}
              />
            ) : null}
          </div>
        ) : null}
      </header>

      {view === "month" ? (
        <div
          ref={scrollRef}
          className="print-frame-body flex min-h-0 flex-1 flex-col overflow-y-auto print:overflow-visible"
        >
          {/* shrink-0: khung thấp hơn lưới ngày thì cả vùng cuộn, lưới không bị ép lại để danh sách bên dưới đè lên. */}
          <table
            aria-labelledby={blank ? undefined : titleId}
            className="grid shrink-0 grow grid-cols-7 desktop:@[640px]/calendar:auto-rows-[minmax(--spacing(39),1fr)] desktop:@[640px]/calendar:grid-rows-[auto] print:break-inside-avoid desktop:@[640px]/calendar:print:break-inside-auto"
          >
            <thead className="contents">
              <tr className="contents">
                {days.slice(0, 7).map((d) => (
                  <th
                    key={d.getDay()}
                    scope="col"
                    abbr={fmt.weekday.format(d)}
                    className="border-e border-b border-secondary px-md py-md text-xs font-medium text-quaternary last:border-e-0"
                  >
                    <span className={WIDE_HIDDEN}>
                      {fmt.weekdayNarrow.format(d)}
                    </span>
                    <span className={NARROW_HIDDEN}>
                      {fmt.weekdayShort.format(d)}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="contents">
              {Array.from({ length: weeks }, (_, w) => (
                // Khoá theo tuần chứ không theo số thứ tự: bấm ngày của tháng kế bên thì tuần đó còn nguyên trong tháng
                // mới, nút vừa bấm vẫn giữ focus.
                <tr key={dayKey(days[w * 7]!)} className="contents">
                  {days.slice(w * 7, w * 7 + 7).map((d, i) => {
                    const outside = !blank && d.getMonth() !== date.getMonth()
                    const list = byDay.get(dayKey(d)) ?? []
                    const isToday = !!today && sameDay(d, today)
                    const selected = sameDay(d, date)
                    const hidden = list.length - MAX_CHIPS
                    return (
                      <td
                        key={dayKey(d)}
                        data-outside={outside || undefined}
                        data-today={isToday || undefined}
                        className={cn(
                          "@container flex min-h-19 min-w-0 flex-col gap-xs border-b border-secondary p-md desktop:@[640px]/calendar:min-h-39 print:break-inside-avoid",
                          i < 6 && "border-e",
                          w === weeks - 1 && "border-b-0",
                          outside && "bg-secondary-alt",
                          blank && BLANK
                        )}
                      >
                        <button
                          type="button"
                          aria-label={
                            list.length
                              ? labels.dayWithEvents(
                                  fmt.full.format(d),
                                  list.length
                                )
                              : fmt.full.format(d)
                          }
                          aria-current={isToday ? "date" : undefined}
                          aria-pressed={selected}
                          onClick={() => setDate(d)}
                          className={cn(
                            "flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-xs font-medium outline-none",
                            "transition-colors duration-100 hover:bg-primary-hover focus-visible:shadow-focus-ring motion-reduce:transition-none",
                            outside ? "text-quaternary" : "text-secondary",
                            isToday && "font-semibold text-brand-secondary",
                            // Mobile: ngày đang chọn tô nền brand (Figma type selected). Desktop: chỉ hôm nay tô nền.
                            selected && [
                              "max-desktop:forced-highlight max-desktop:bg-brand-solid max-desktop:text-on-brand-solid max-desktop:hover:bg-brand-solid-hover",
                              "@max-[640px]/calendar:forced-highlight @max-[640px]/calendar:bg-brand-solid @max-[640px]/calendar:text-on-brand-solid @max-[640px]/calendar:hover:bg-brand-solid-hover",
                            ],
                            isToday &&
                              "desktop:@[640px]/calendar:forced-highlight desktop:@[640px]/calendar:bg-brand-solid desktop:@[640px]/calendar:text-on-brand-solid desktop:@[640px]/calendar:hover:bg-brand-solid-hover"
                          )}
                        >
                          {localeDigits(d.getDate(), locale)}
                        </button>
                        {/* Desktop: tối đa 3 chip, còn lại "+N more" mở danh sách cả ngày. */}
                        {list.length ? (
                          <div
                            className={cn(
                              "flex min-w-0 flex-col gap-xs",
                              NARROW_HIDDEN
                            )}
                          >
                            {list
                              .slice(0, MAX_CHIPS)
                              .map((e) => chip(e, outside))}
                            {hidden > 0 ? (
                              <Popover>
                                <PopoverTrigger className="flex h-6 cursor-pointer items-center self-start rounded-xs px-md text-xs font-medium whitespace-nowrap text-quaternary outline-none hover:text-tertiary focus-visible:shadow-focus-ring">
                                  <span aria-hidden>
                                    {asWritten(labels.more(hidden))}
                                  </span>
                                  <span className="sr-only">
                                    {labels.moreOn(hidden, fmt.full.format(d))}
                                  </span>
                                </PopoverTrigger>
                                <PopoverContent
                                  aria-label={fmt.full.format(d)}
                                  className="@container w-60 gap-xs p-md"
                                >
                                  <p className="px-xs pb-xs text-xs font-semibold text-secondary">
                                    {fmt.full.format(d)}
                                  </p>
                                  {list.map((e) => chip(e))}
                                </PopoverContent>
                              </Popover>
                            ) : null}
                          </div>
                        ) : null}
                        {/* Mobile: chấm 8 (Figma breakpoint mobile), tối đa 3, rồi +N. */}
                        {list.length ? (
                          <div
                            aria-hidden
                            className={cn(
                              "flex flex-wrap items-center gap-xs",
                              WIDE_HIDDEN,
                              outside && "opacity-50 forced-colors:opacity-100"
                            )}
                          >
                            {list.slice(0, MAX_CHIPS).map((e) => (
                              <span
                                key={e.id}
                                className={cn(
                                  "size-2 rounded-full forced-color-adjust-none",
                                  DOT[e.color ?? "gray"]
                                )}
                              />
                            ))}
                            {hidden > 0 ? (
                              <span className="w-full text-xs font-medium text-quaternary">
                                {asWritten(localeSigned(hidden, locale))}
                              </span>
                            ) : null}
                          </div>
                        ) : null}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          {/* Mobile: sự kiện của ngày đang chọn (Figma slot Events, .Calendar agenda item mobile). */}
          <div
            className={cn(
              "flex flex-col gap-md px-2xl py-3xl shadow-[inset_0_1px_0_var(--color-border-secondary)] forced-colors:border-t",
              WIDE_HIDDEN,
              blank && BLANK
            )}
          >
            <h3 className="text-sm font-semibold text-primary">
              {fmt.dayHeading.format(date)}
            </h3>
            {selectedDayEvents.length ? (
              <ul className="-mx-xl flex flex-col gap-xs">
                {selectedDayEvents.map(agendaItem)}
              </ul>
            ) : (
              <p className="text-sm text-tertiary">{labels.empty}</p>
            )}
          </div>
        </div>
      ) : view === "agenda" ? (
        // Danh sách xếp theo bề rộng của chính khung lịch: lịch đặt trong cột hẹp trên màn rộng vẫn đủ chỗ cho tên sự kiện.
        <div
          ref={scrollRef}
          className="@container print-frame-body min-h-0 flex-1 overflow-y-auto px-2xl py-md desktop:@[640px]/calendar:px-4xl desktop:@[640px]/calendar:py-xl"
        >
          {agendaDays.length ? (
            // Cột ngày chung cho cả danh sách: 160 như Figma, tên thứ dài hơn thì rộng thêm. Trên giấy mỗi ngày là một hàng flex: lưới dài
            // hơn một tờ thì Firefox cắt ngang sự kiện ở mép tờ.
            <div className="@[640px]:grid @[640px]:grid-cols-[minmax(160px,max-content)_minmax(0,1fr)] @[640px]:gap-x-4xl print:block">
              {agendaDays.map((d) => (
                <section
                  key={dayKey(d)}
                  aria-label={
                    dayLabel(d) === fmt.weekday.format(d)
                      ? fmt.full.format(d)
                      : `${dayLabel(d)}, ${fmt.full.format(d)}`
                  }
                  className="flex flex-col gap-md border-b border-secondary py-xl @[640px]:col-span-2 @[640px]:grid @[640px]:grid-cols-subgrid @[640px]:gap-4xl print:flex @[640px]:print:flex-row"
                >
                  <div className="flex items-center gap-xl @[640px]:self-start @[640px]:print:w-40 @[640px]:print:shrink-0">
                    {dateIcon(d)}
                    <h3 className="text-sm font-medium text-secondary">
                      {dayLabel(d)}
                    </h3>
                  </div>
                  <ul className="flex min-w-0 flex-col gap-xs @[640px]:print:flex-1">
                    {(byDay.get(dayKey(d)) ?? []).map(agendaItem)}
                  </ul>
                </section>
              ))}
            </div>
          ) : blank ? null : (
            <p className="py-4xl text-center text-sm text-tertiary">
              {labels.noUpcoming}
            </p>
          )}
        </div>
      ) : (
        timeGrid()
      )}
    </section>
  )
}

export { EventCalendar }
export type { EventCalendarProps, CalendarEvent, EventColor, EventCalendarView }
