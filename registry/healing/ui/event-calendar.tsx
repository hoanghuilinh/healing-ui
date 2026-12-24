"use client"

import * as React from "react"
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  MagnifierIcon,
  PlusIcon,
} from "@healing-icons/react"

import { useLabels, useLocale } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"
import { Badge } from "@/registry/healing/ui/badge"
import { Button } from "@/registry/healing/ui/button"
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
// Đợt này: month và agenda (desktop, mobile). week, day làm sau (nút trong Segmented control chỉ hiện view có code).
// Bố cục mobile (Figma: tablet dùng mobile) tới 1024: ô tháng chỉ còn chấm màu, chọn ngày thì danh sách sự kiện hiện dưới lưới.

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

function useWide() {
  return React.useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia("(min-width: 1024px)")
      mq.addEventListener("change", cb)
      return () => mq.removeEventListener("change", cb)
    },
    () => window.matchMedia("(min-width: 1024px)").matches,
    () => true
  )
}

/** Phút hiện tại, cập nhật mỗi phút; null khi vẽ trên server (vạch giờ chỉ hiện ở trình duyệt). */
function useMinute() {
  return React.useSyncExternalStore(
    (cb) => {
      const id = window.setInterval(cb, 30_000)
      return () => window.clearInterval(id)
    },
    () => Math.floor(Date.now() / 60_000),
    () => null
  )
}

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

/** Số tuần ISO 8601 (Figma badge "Week 41"). */
function isoWeek(d: Date) {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()))
  const day = t.getUTCDay() || 7
  t.setUTCDate(t.getUTCDate() + 4 - day)
  const yearStart = new Date(Date.UTC(t.getUTCFullYear(), 0, 1))
  return Math.ceil(((t.getTime() - yearStart.getTime()) / 86400000 + 1) / 7)
}

type EventCalendarProps = {
  events: readonly CalendarEvent[]
  view?: EventCalendarView
  defaultView?: EventCalendarView
  onViewChange?: (view: EventCalendarView) => void
  /** Các view có trong Segmented control. Mặc định day, week, month, agenda (như Figma). */
  views?: readonly EventCalendarView[]
  /** Ngày đang xem (tháng của lưới, ngày bắt đầu của agenda, ngày chọn ở mobile). */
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
  /** Ngày coi là hôm nay (demo, test). */
  today?: Date
  locale?: string
  /** 1 Thứ hai (mặc định, như Figma) · 0 Chủ nhật. */
  weekStartsOn?: 0 | 1
  /** Giờ hiện tại cho vạch giờ ở week, day (demo, test); mặc định giờ máy, tự cập nhật. */
  now?: Date
  /** Giờ cuộn tới khi mở week, day. Mặc định 8. */
  scrollToHour?: number
  /** Cột phải của day view desktop, dưới lịch nhỏ (Figma slot Aside: chi tiết sự kiện). */
  aside?: React.ReactNode
  className?: string
}

function EventCalendarRoot({
  events,
  view: viewProp,
  defaultView = "month",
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
  const locale = useLocale(localeProp)
  const wide = useWide()
  const minute = useMinute()
  const now =
    nowProp ?? (minute === null ? undefined : new Date(minute * 60_000))
  const scrollRef = React.useRef<HTMLDivElement>(null)
  const today = React.useMemo(
    () => startOfDay(todayProp ?? new Date()),
    [todayProp]
  )
  const [viewInner, setViewInner] = React.useState(defaultView)
  const view = viewProp ?? viewInner
  // Mở week, day: cuộn tới scrollToHour (Figma bắt đầu ở 8 AM).
  const timeView = view === "day" || view === "week"
  React.useEffect(() => {
    if (timeView && scrollRef.current)
      scrollRef.current.scrollTop = scrollToHour * HOUR - 8
  }, [timeView, scrollToHour])
  const setView = (v: EventCalendarView) => {
    if (viewProp === undefined) setViewInner(v)
    onViewChange?.(v)
  }
  const [dateInner, setDateInner] = React.useState(() =>
    startOfDay(defaultDate ?? today)
  )
  const date = dateProp ? startOfDay(dateProp) : dateInner
  const setDate = (d: Date) => {
    if (dateProp === undefined) setDateInner(d)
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
    for (const e of [...events].sort(
      (a, b) =>
        Number(!!b.allDay) - Number(!!a.allDay) ||
        a.start.getTime() - b.start.getTime()
    )) {
      const k = dayKey(e.start)
      map.set(k, [...(map.get(k) ?? []), e])
    }
    return map
  }, [events])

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
  const weekStart = addDays(date, -((date.getDay() - weekStartsOn + 7) % 7))
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i))
  const gridDays =
    view === "day"
      ? [date]
      : wide
        ? weekDays
        : [date, addDays(date, 1), addDays(date, 2)]

  const step = (dir: -1 | 1) =>
    setDate(
      view === "month"
        ? new Date(date.getFullYear(), date.getMonth() + dir, 1)
        : view === "day"
          ? addDays(date, dir)
          : view === "week" && !wide
            ? addDays(date, dir * 3)
            : addDays(date, dir * 7)
    )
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
        ? `${fmt.date.format(gridDays[0])} – ${fmt.date.format(gridDays[gridDays.length - 1])}`
        : view === "day"
          ? fmt.weekday.format(date)
          : labels.from(fmt.date.format(date))
  const weekNumber =
    view === "month"
      ? isoWeek(today >= first && today <= last ? today : first)
      : isoWeek(date)

  const chip = (e: CalendarEvent, outside = false) => {
    const color = e.color ?? "gray"
    return (
      <button
        key={e.id}
        type="button"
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
        <span className="min-w-0 flex-1 truncate text-left font-semibold">
          {e.title}
        </span>
        {e.allDay ? null : (
          <span className="hidden shrink-0 @min-[140px]:inline">
            {fmt.time.format(e.start)}
          </span>
        )}
        {srDate(e)}
      </button>
    )
  }

  const agendaItem = (e: CalendarEvent) => {
    const color = e.color ?? "gray"
    return (
      <li key={e.id}>
        <button
          type="button"
          data-slot="event-calendar-agenda-item"
          aria-pressed={selectedEventId === e.id}
          onClick={() => onEventSelect?.(e)}
          className={cn(
            "flex w-full cursor-pointer items-center gap-xl rounded-md bg-primary px-xl py-md text-left outline-none",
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
            <span className="truncate text-sm font-medium text-primary">
              {e.title}
            </span>
            {e.description ? (
              <span className="truncate text-xs text-tertiary">
                {e.description}
              </span>
            ) : null}
          </span>
          {srDate(e)}
          {e.attendees ? (
            <span aria-hidden className="hidden shrink-0 desktop:flex">
              {e.attendees}
            </span>
          ) : null}
        </button>
      </li>
    )
  }

  // Sự kiện trong lưới giờ (Figma .Calendar event/Day and week view): cao theo thời lượng, cách mép ô 6.
  const timedEvent = (it: ReturnType<typeof layoutDay>[number]) => {
    const { e, start, end, lane, lanes } = it
    const color = e.color ?? "gray"
    const height = ((end - start) * HOUR) / 60 - EVENT_INSET * 2
    return (
      <button
        key={e.id}
        type="button"
        data-slot="event-calendar-event"
        aria-pressed={selectedEventId === e.id}
        onClick={() => onEventSelect?.(e)}
        style={{
          top: (start * HOUR) / 60 + EVENT_INSET,
          height,
          left: `calc(${(lane / lanes) * 100}% + ${EVENT_INSET}px)`,
          width: `calc(${100 / lanes}% - ${EVENT_INSET * 2}px)`,
        }}
        className={cn(
          "group/event absolute flex min-w-0 cursor-pointer flex-col items-stretch gap-xxs overflow-hidden rounded-sm px-md py-sm text-left text-xs inset-ring outline-none",
          "transition-colors duration-100 hover:forced-hover focus-visible:z-10 focus-visible:shadow-focus-ring aria-pressed:forced-highlight motion-reduce:transition-none",
          CHIP[color]
        )}
      >
        <span className="flex min-w-0 items-center gap-xxs">
          <span className="min-w-0 flex-1 truncate font-semibold">
            {e.title}
          </span>
          {e.dot ? (
            <span
              aria-hidden
              className={cn(
                "size-1.5 shrink-0 rounded-full forced-color-adjust-none group-aria-pressed/event:bg-current",
                DOT[color]
              )}
            />
          ) : null}
        </span>
        {height >= 46 ? (
          <span className="truncate">{fmt.time.format(e.start)}</span>
        ) : (
          <span className="sr-only">{fmt.time.format(e.start)}</span>
        )}
        {srDate(e)}
      </button>
    )
  }

  const timeGrid = () => {
    const cols = gridDays.length
    const columns = `var(--ec-label) repeat(${cols}, minmax(0, 1fr))`
    const nowMin = now ? minutesOf(now) : null
    const nowCol = now ? gridDays.findIndex((d) => sameDay(d, now)) : -1
    const showNow = nowMin !== null && nowCol !== -1
    const allDay = gridDays.map((d) =>
      (byDay.get(dayKey(d)) ?? []).filter((e) => e.allDay)
    )
    const hasAllDay = allDay.some((l) => l.length)
    // Mobile day view: dải 7 ngày của tuần để đổi ngày (Figma day-view mobile).
    const headerDays = view === "day" && !wide ? weekDays : gridDays
    return (
      <div
        data-slot="event-calendar-time-grid"
        className="flex min-h-0 flex-1 flex-col [--ec-label:--spacing(14)] desktop:[--ec-label:--spacing(18)]"
      >
        <div className="flex min-h-0 flex-1">
          <div className="flex min-h-0 min-w-0 flex-1 flex-col">
            {view === "day" && wide ? null : (
              <div
                className="grid shrink-0 [scrollbar-gutter:stable] overflow-y-hidden shadow-[inset_0_-1px_0_var(--color-border-secondary)] forced-colors:border-b"
                style={{
                  gridTemplateColumns:
                    view === "day" ? "repeat(7, minmax(0, 1fr))" : columns,
                }}
              >
                <div
                  aria-hidden
                  className={cn(
                    "border-r border-secondary",
                    view === "day" && "hidden"
                  )}
                />
                {headerDays.map((d, i) => {
                  const isToday = sameDay(d, today)
                  const selected = view === "day" && sameDay(d, date)
                  const label = (
                    <>
                      <span className="text-xs font-medium text-quaternary">
                        {fmt.weekdayShort.format(d)}
                      </span>
                      <span
                        className={cn(
                          "flex size-6 items-center justify-center rounded-full text-xs font-semibold text-secondary",
                          (selected || (view !== "day" && isToday)) &&
                            "forced-highlight bg-brand-solid text-on-brand-solid"
                        )}
                      >
                        {d.getDate()}
                      </span>
                    </>
                  )
                  const cls = cn(
                    "flex min-w-0 flex-col items-center justify-center gap-xs border-secondary p-md desktop:h-10 desktop:flex-row desktop:gap-md",
                    i < headerDays.length - 1 && "border-r"
                  )
                  return view === "day" ? (
                    <button
                      key={dayKey(d)}
                      type="button"
                      aria-pressed={selected}
                      aria-current={isToday ? "date" : undefined}
                      aria-label={fmt.full.format(d)}
                      onClick={() => setDate(d)}
                      className={cn(
                        cls,
                        "cursor-pointer outline-none hover:bg-primary-hover focus-visible:shadow-focus-ring"
                      )}
                    >
                      {label}
                    </button>
                  ) : (
                    <div
                      key={dayKey(d)}
                      aria-current={isToday ? "date" : undefined}
                      className={cls}
                    >
                      {label}
                    </div>
                  )
                })}
              </div>
            )}
            {hasAllDay ? (
              <div
                className="grid shrink-0 [scrollbar-gutter:stable] overflow-y-hidden shadow-[inset_0_-1px_0_var(--color-border-secondary)] forced-colors:border-b"
                style={{ gridTemplateColumns: columns }}
              >
                <div className="flex items-start justify-center border-r border-secondary bg-secondary py-md text-xs font-medium text-quaternary">
                  {labels.allDay}
                </div>
                {allDay.map((list, i) => (
                  <div
                    key={i}
                    className={cn(
                      "@container flex min-w-0 flex-col gap-xxs p-xs",
                      i < cols - 1 && "border-r border-secondary"
                    )}
                  >
                    {list.map((e) => chip(e))}
                  </div>
                ))}
              </div>
            ) : null}
            {/* Viền focus vẽ ở lớp trên cùng của khung bọc: nền cột giờ, sự kiện không che mất cạnh nào. */}
            <div className="relative flex min-h-0 flex-1 flex-col after:pointer-events-none after:absolute after:inset-0 after:z-20 has-[>:focus-visible]:after:inset-ring-2 has-[>:focus-visible]:after:inset-ring-(--color-focus-ring)">
              <div
                ref={scrollRef}
                tabIndex={0}
                role="region"
                aria-label={labels.timeGrid}
                className="relative min-h-0 flex-1 [scrollbar-gutter:stable] overflow-y-auto outline-none"
              >
                <div
                  className="relative grid pt-md"
                  style={{ gridTemplateColumns: columns }}
                >
                  <div
                    aria-hidden
                    className="border-r border-secondary bg-secondary"
                  >
                    {HOURS.map((h) => (
                      <div
                        key={h}
                        className="relative"
                        style={{ height: HOUR }}
                      >
                        {h > 0 ? (
                          <span className="absolute -top-2 right-md text-xs font-medium whitespace-nowrap text-quaternary">
                            {fmt.hour.format(new Date(2000, 0, 1, h))}
                          </span>
                        ) : null}
                      </div>
                    ))}
                  </div>
                  {gridDays.map((d, i) => (
                    <div
                      key={dayKey(d)}
                      className={cn(
                        "relative bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_47px,var(--color-border-secondary)_47px,var(--color-border-secondary)_48px)]",
                        // Tương phản cao bỏ gradient: giữ lại đường giờ, còn sự kiện bên trong vẫn đổi màu như thường.
                        "forced-color-adjust-none *:forced-color-adjust-auto",
                        i < cols - 1 && "border-r border-secondary"
                      )}
                      style={{ height: HOUR * 24 }}
                    >
                      {layoutDay(
                        (byDay.get(dayKey(d)) ?? []).filter((e) => !e.allDay)
                      ).map(timedEvent)}
                    </div>
                  ))}
                  {showNow ? (
                    <div
                      data-slot="event-calendar-now"
                      aria-hidden
                      className="pointer-events-none absolute inset-x-0 z-10 grid items-center"
                      style={{
                        top: (nowMin * HOUR) / 60 + 8 - 8,
                        height: 16,
                        gridTemplateColumns: columns,
                      }}
                    >
                      <span className="pr-md text-right text-xs font-medium text-brand-tertiary-alt">
                        {fmt.time.format(now!)}
                      </span>
                      <span
                        className="relative h-2"
                        style={{
                          gridColumn: wide
                            ? `2 / span ${cols}`
                            : `${nowCol + 2} / span 1`,
                        }}
                      >
                        <span className="absolute top-0 left-0 size-2 -translate-x-1/2 rounded-full bg-fg-brand-primary-alt" />
                        <span className="absolute inset-x-0 top-[3.5px] h-px bg-fg-brand-primary-alt" />
                      </span>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
          {view === "day" && wide ? (
            <aside
              aria-label={labels.details}
              className="flex w-82 shrink-0 flex-col gap-2xl overflow-y-auto px-2xl py-xl shadow-[inset_1px_0_0_var(--color-border-secondary)] forced-colors:border-l"
            >
              <Calendar
                key={date.getFullYear() * 12 + date.getMonth()}
                defaultMonth={date}
                selected={date}
                onSelect={setDate}
                today={today}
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
        {d.getDate()}
      </span>
    </span>
  )

  // Agenda: các ngày có sự kiện trong 30 ngày kể từ ngày đang xem.
  const agendaDays = Array.from({ length: 30 }, (_, i) =>
    addDays(date, i)
  ).filter((d) => byDay.has(dayKey(d)))
  const dayLabel = (d: Date) =>
    sameDay(d, today)
      ? labels.today
      : sameDay(d, addDays(today, 1))
        ? labels.tomorrow
        : fmt.weekday.format(d)

  const selectedDayEvents = byDay.get(dayKey(date)) ?? []

  return (
    <section
      data-slot="event-calendar"
      data-view={view}
      aria-labelledby={titleId}
      className={cn(
        "flex h-full min-h-0 flex-col overflow-hidden rounded-xl bg-primary inset-ring inset-ring-(--color-border-secondary) forced-colors:border",
        className
      )}
    >
      {/* Header (Figma .Calendar header): desktop cao 96, đệm 20 24; mobile xếp ba hàng. */}
      <header className="flex shrink-0 flex-wrap items-center gap-xl p-2xl shadow-[inset_0_-1px_0_var(--color-border-secondary)] desktop:gap-2xl desktop:px-4xl desktop:py-3xl forced-colors:border-b">
        <div className="flex min-w-0 flex-1 items-center gap-xl desktop:min-w-75">
          {dateIcon(today, "hidden desktop:flex")}
          <div className="flex min-w-0 flex-col gap-xxs">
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
                  className="shrink-0"
                >
                  {labels.weekNumber(weekNumber)}
                </Badge>
              ) : null}
            </div>
            <p className="truncate text-sm text-tertiary first-letter:uppercase">
              {supporting}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-xl desktop:order-none">
          {onSearch ? (
            <IconButton
              size="sm"
              hierarchy="tertiary"
              icon={<MagnifierIcon />}
              accessibleLabel={labels.search}
              onClick={onSearch}
              className="hidden desktop:inline-flex"
            />
          ) : null}
          <ButtonGroup aria-label={labels.navigate}>
            <ButtonGroupItem
              iconOnly
              aria-label={previousLabel}
              onClick={() => step(-1)}
            >
              <ArrowLeftIcon />
            </ButtonGroupItem>
            <ButtonGroupItem onClick={() => setDate(today)}>
              {labels.today}
            </ButtonGroupItem>
            <ButtonGroupItem
              iconOnly
              aria-label={nextLabel}
              onClick={() => step(1)}
            >
              <ArrowRightIcon />
            </ButtonGroupItem>
          </ButtonGroup>
        </div>
        <SegmentedControl
          size="sm"
          aria-label={labels.view}
          value={view}
          onValueChange={(v) => setView(v as EventCalendarView)}
          className="order-last w-full desktop:order-none desktop:w-fit"
        >
          {views.map((v) => (
            <SegmentedControlItem
              key={v}
              value={v}
              className="max-desktop:min-w-min"
            >
              {labels[v]}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
        {onAddEvent || onSearch ? (
          <div className="order-last flex w-full items-center gap-xl desktop:order-none desktop:ms-auto desktop:w-auto">
            {onAddEvent ? (
              <Button size="sm" iconLeading={<PlusIcon />} onClick={onAddEvent}>
                {labels.add}
              </Button>
            ) : null}
            {onSearch ? (
              <IconButton
                size="sm"
                hierarchy="tertiary"
                icon={<MagnifierIcon />}
                accessibleLabel={labels.search}
                onClick={onSearch}
                className="desktop:hidden"
              />
            ) : null}
          </div>
        ) : null}
      </header>

      {view === "month" ? (
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
          <table
            aria-labelledby={titleId}
            className="grid min-h-0 flex-1 grid-cols-7 desktop:auto-rows-[minmax(--spacing(39),1fr)] desktop:grid-rows-[auto]"
          >
            <thead className="contents">
              <tr className="contents">
                {days.slice(0, 7).map((d) => (
                  <th
                    key={d.getDay()}
                    scope="col"
                    abbr={fmt.weekday.format(d)}
                    className="border-r border-b border-secondary px-md py-md text-xs font-medium text-quaternary last:border-r-0"
                  >
                    <span className="desktop:hidden">
                      {fmt.weekdayNarrow.format(d)}
                    </span>
                    <span className="hidden desktop:inline">
                      {fmt.weekdayShort.format(d)}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="contents">
              {Array.from({ length: weeks }, (_, w) => (
                <tr key={w} className="contents">
                  {days.slice(w * 7, w * 7 + 7).map((d, i) => {
                    const outside = d.getMonth() !== date.getMonth()
                    const list = byDay.get(dayKey(d)) ?? []
                    const isToday = sameDay(d, today)
                    const selected = sameDay(d, date)
                    const hidden = list.length - MAX_CHIPS
                    return (
                      <td
                        key={dayKey(d)}
                        data-outside={outside || undefined}
                        data-today={isToday || undefined}
                        className={cn(
                          "@container flex min-h-19 min-w-0 flex-col gap-xs border-b border-secondary p-md desktop:min-h-39",
                          i < 6 && "border-r",
                          w === weeks - 1 && "border-b-0",
                          outside && "bg-secondary-alt"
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
                            selected &&
                              "max-desktop:forced-highlight max-desktop:bg-brand-solid max-desktop:text-on-brand-solid max-desktop:hover:bg-brand-solid-hover",
                            isToday &&
                              "desktop:forced-highlight desktop:bg-brand-solid desktop:text-on-brand-solid desktop:hover:bg-brand-solid-hover"
                          )}
                        >
                          {d.getDate()}
                        </button>
                        {/* Desktop: tối đa 3 chip, còn lại "+N more" mở danh sách cả ngày. */}
                        {list.length ? (
                          <div className="hidden min-w-0 flex-col gap-xs desktop:flex">
                            {list
                              .slice(0, MAX_CHIPS)
                              .map((e) => chip(e, outside))}
                            {hidden > 0 ? (
                              <Popover>
                                <PopoverTrigger className="flex h-6 cursor-pointer items-center self-start rounded-xs px-md text-xs font-medium text-quaternary outline-none hover:text-tertiary focus-visible:shadow-focus-ring">
                                  <span aria-hidden>{labels.more(hidden)}</span>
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
                              "flex flex-wrap items-center gap-xs desktop:hidden",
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
                                +{hidden}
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
          <div className="flex flex-col gap-md px-2xl py-3xl shadow-[inset_0_1px_0_var(--color-border-secondary)] desktop:hidden forced-colors:border-t">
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
        <div className="min-h-0 flex-1 overflow-y-auto px-2xl py-md desktop:px-4xl desktop:py-xl">
          {agendaDays.length ? (
            agendaDays.map((d) => (
              <section
                key={dayKey(d)}
                aria-label={
                  dayLabel(d) === fmt.weekday.format(d)
                    ? fmt.full.format(d)
                    : `${dayLabel(d)}, ${fmt.full.format(d)}`
                }
                className="flex flex-col gap-md border-b border-secondary py-xl desktop:flex-row desktop:gap-4xl"
              >
                <div className="flex w-40 shrink-0 items-center gap-xl desktop:self-start">
                  {dateIcon(d)}
                  <h3 className="text-sm font-medium text-secondary">
                    {dayLabel(d)}
                  </h3>
                </div>
                <ul className="flex min-w-0 flex-1 flex-col gap-xs">
                  {(byDay.get(dayKey(d)) ?? []).map(agendaItem)}
                </ul>
              </section>
            ))
          ) : (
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

/** Lịch sự kiện: header (ngày, tháng, điều hướng, chọn view), lưới tháng hoặc danh sách agenda. */
// "Hôm nay" đọc giờ máy, Next (Cache Components) không cho đọc khi dựng trang tĩnh nếu không có Suspense: bọc sẵn ở đây.
function EventCalendar(props: EventCalendarProps) {
  return (
    <React.Suspense
      fallback={<div aria-hidden="true" className={"min-h-228 w-full"} />}
    >
      <EventCalendarRoot {...props} />
    </React.Suspense>
  )
}

export { EventCalendar }
export type { EventCalendarProps, CalendarEvent, EventColor, EventCalendarView }
