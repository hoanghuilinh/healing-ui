"use client"

import * as React from "react"
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  MagnifierIcon,
  PlusIcon,
} from "@healing-icons/react"

import { cn } from "@/registry/healing/lib/utils"
import { Badge } from "@/registry/healing/ui/badge"
import { Button } from "@/registry/healing/ui/button"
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
type EventCalendarView = "month" | "agenda"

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
const VIEW_LABEL: Record<EventCalendarView, string> = {
  month: "Month",
  agenda: "Agenda",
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
  /** Các view có trong Segmented control. Mặc định month, agenda. */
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
  className?: string
}

/** Lịch sự kiện: header (ngày, tháng, điều hướng, chọn view), lưới tháng hoặc danh sách agenda. */
function EventCalendar({
  events,
  view: viewProp,
  defaultView = "month",
  onViewChange,
  views = ["month", "agenda"],
  date: dateProp,
  defaultDate,
  onDateChange,
  selectedEventId,
  onEventSelect,
  onAddEvent,
  onSearch,
  today: todayProp,
  locale = "en-US",
  weekStartsOn = 1,
  className,
}: EventCalendarProps) {
  const today = React.useMemo(
    () => startOfDay(todayProp ?? new Date()),
    [todayProp]
  )
  const [viewInner, setViewInner] = React.useState(defaultView)
  const view = viewProp ?? viewInner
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
    }),
    [locale]
  )

  // Sự kiện theo ngày, xếp theo giờ bắt đầu.
  const byDay = React.useMemo(() => {
    const map = new Map<string, CalendarEvent[]>()
    for (const e of [...events].sort(
      (a, b) => a.start.getTime() - b.start.getTime()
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

  const step = (dir: -1 | 1) =>
    setDate(
      view === "month"
        ? new Date(date.getFullYear(), date.getMonth() + dir, 1)
        : addDays(date, dir * 7)
    )

  const supporting =
    view === "month"
      ? `${fmt.date.format(first)} – ${fmt.date.format(last)}`
      : `From ${fmt.date.format(date)}`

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
          "transition-colors duration-100 focus-visible:shadow-focus-ring motion-reduce:transition-none",
          CHIP[color],
          outside && "opacity-50"
        )}
      >
        {e.dot ? (
          <span
            aria-hidden
            className={cn(
              "size-1.5 shrink-0 rounded-full group-aria-pressed/event:bg-current",
              DOT[color]
            )}
          />
        ) : null}
        <span className="min-w-0 flex-1 truncate text-left font-semibold">
          {e.title}
        </span>
        <span className="hidden shrink-0 @min-[140px]:inline">
          {fmt.time.format(e.start)}
        </span>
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
            "transition-colors duration-100 hover:bg-primary-hover focus-visible:shadow-focus-ring aria-pressed:bg-secondary motion-reduce:transition-none"
          )}
        >
          <span className="flex w-18 shrink-0 flex-col gap-xxs text-xs font-medium">
            <span className="text-secondary">{fmt.time.format(e.start)}</span>
            {e.end ? (
              <span className="text-tertiary">
                <span className="sr-only">to </span>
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

  const dateIcon = (d: Date, className?: string) => (
    <span
      aria-hidden
      className={cn(
        "flex w-16 shrink-0 flex-col overflow-hidden rounded-md bg-primary text-center inset-ring inset-ring-(--color-border-secondary)",
        className
      )}
    >
      <span className="bg-secondary px-md pt-xs pb-xxs text-xs font-semibold text-quaternary uppercase">
        {fmt.monthShort.format(d)}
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
      ? "Today"
      : sameDay(d, addDays(today, 1))
        ? "Tomorrow"
        : fmt.weekday.format(d)

  const selectedDayEvents = byDay.get(dayKey(date)) ?? []

  return (
    <section
      data-slot="event-calendar"
      data-view={view}
      aria-labelledby={titleId}
      className={cn(
        "flex h-full min-h-0 flex-col overflow-hidden rounded-xl bg-primary inset-ring inset-ring-(--color-border-secondary)",
        className
      )}
    >
      {/* Header (Figma .Calendar header): desktop cao 96, đệm 20 24; mobile xếp ba hàng. */}
      <header className="flex shrink-0 flex-wrap items-center gap-xl p-2xl shadow-[inset_0_-1px_0_var(--color-border-secondary)] desktop:flex-nowrap desktop:gap-2xl desktop:px-4xl desktop:py-3xl">
        <div className="flex min-w-0 flex-1 items-center gap-xl">
          {dateIcon(today, "hidden desktop:flex")}
          <div className="flex min-w-0 flex-col gap-xxs">
            <div className="flex min-w-0 flex-wrap items-center gap-x-md gap-y-xxs">
              <h2
                id={titleId}
                className="text-lg font-semibold whitespace-nowrap text-primary"
              >
                {fmt.month.format(date)}
              </h2>
              {view === "month" ? (
                <Badge
                  size="sm"
                  type="modern"
                  color="gray"
                  className="shrink-0"
                >
                  Week{" "}
                  {isoWeek(today >= first && today <= last ? today : first)}
                </Badge>
              ) : null}
            </div>
            <p className="truncate text-sm text-tertiary">{supporting}</p>
          </div>
        </div>
        <div className="flex items-center gap-xl desktop:order-none">
          {onSearch ? (
            <IconButton
              size="sm"
              hierarchy="tertiary"
              icon={<MagnifierIcon />}
              accessibleLabel="Search events"
              onClick={onSearch}
              className="hidden desktop:inline-flex"
            />
          ) : null}
          <ButtonGroup aria-label="Navigate">
            <ButtonGroupItem
              iconOnly
              aria-label={view === "month" ? "Previous month" : "Previous week"}
              onClick={() => step(-1)}
            >
              <ArrowLeftIcon />
            </ButtonGroupItem>
            <ButtonGroupItem onClick={() => setDate(today)}>
              Today
            </ButtonGroupItem>
            <ButtonGroupItem
              iconOnly
              aria-label={view === "month" ? "Next month" : "Next week"}
              onClick={() => step(1)}
            >
              <ArrowRightIcon />
            </ButtonGroupItem>
          </ButtonGroup>
        </div>
        <SegmentedControl
          size="sm"
          aria-label="View"
          value={view}
          onValueChange={(v) => setView(v as EventCalendarView)}
          className="order-last w-full desktop:order-none desktop:w-fit"
        >
          {views.map((v) => (
            <SegmentedControlItem key={v} value={v}>
              {VIEW_LABEL[v]}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
        {onAddEvent || onSearch ? (
          <div className="order-last flex w-full items-center gap-xl desktop:order-none desktop:w-auto">
            {onAddEvent ? (
              <Button size="sm" iconLeading={<PlusIcon />} onClick={onAddEvent}>
                Add event
              </Button>
            ) : null}
            {onSearch ? (
              <IconButton
                size="sm"
                hierarchy="tertiary"
                icon={<MagnifierIcon />}
                accessibleLabel="Search events"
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
            className="grid min-h-0 flex-1 grid-cols-7 desktop:auto-rows-fr desktop:grid-rows-[auto]"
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
                          aria-label={`${fmt.full.format(d)}${list.length ? `, ${list.length} ${list.length === 1 ? "event" : "events"}` : ""}`}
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
                              "max-desktop:bg-brand-solid max-desktop:text-on-brand-solid max-desktop:hover:bg-brand-solid-hover",
                            isToday &&
                              "desktop:bg-brand-solid desktop:text-on-brand-solid desktop:hover:bg-brand-solid-hover"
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
                                  +{hidden} more
                                  <span className="sr-only">
                                    {` ${hidden === 1 ? "event" : "events"} on ${fmt.full.format(d)}`}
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
                              outside && "opacity-50"
                            )}
                          >
                            {list.slice(0, MAX_CHIPS).map((e) => (
                              <span
                                key={e.id}
                                className={cn(
                                  "size-2 rounded-full",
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
          <div className="flex flex-col gap-md px-2xl py-3xl shadow-[inset_0_1px_0_var(--color-border-secondary)] desktop:hidden">
            <h3 className="text-sm font-semibold text-primary">
              {fmt.dayHeading.format(date)}
            </h3>
            {selectedDayEvents.length ? (
              <ul className="-mx-xl flex flex-col gap-xs">
                {selectedDayEvents.map(agendaItem)}
              </ul>
            ) : (
              <p className="text-sm text-tertiary">No events</p>
            )}
          </div>
        </div>
      ) : (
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
              No upcoming events
            </p>
          )}
        </div>
      )}
    </section>
  )
}

export { EventCalendar }
export type { EventCalendarProps, CalendarEvent, EventColor, EventCalendarView }
