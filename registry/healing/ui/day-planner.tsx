"use client"

import * as React from "react"
import ClockIcon from "@healing-icons/react/outline/clock"

import { localeDigits } from "@/registry/healing/lib/digits"
import { asWritten, InlineText } from "@/registry/healing/lib/inline-text"
import { useLabels, useLocale } from "@/registry/healing/lib/labels"
import { dateLocale, type WeekStart } from "@/registry/healing/lib/time"
import { ANY_DAY, useNow, useToday } from "@/registry/healing/lib/today"
import { cn } from "@/registry/healing/lib/utils"

// Figma Day planner 19064:3355 (breakpoint desktop 448, mobile 361), .Schedule event card, .Schedule hour label,
// .Calendar column header. Bảng ánh xạ: docs/mapping/day-planner.md.
// Thẻ đặt theo giờ bắt đầu, 64 px mỗi giờ (Figma). Thẻ cao theo nội dung: khi hai thẻ gần giờ nhau, thẻ sau tự đẩy xuống
// cách thẻ trước 8 để không chồng (đo sau khi vẽ, cập nhật khi đổi cỡ).
// Bố cục thẻ theo bề ngang thẻ (container query): từ 320 giờ nằm cùng hàng người tham dự, hẹp hơn thì xuống dòng.

const LABELS = {
  week: "Week",
  /** Tên đọc của ngày có sự kiện. */
  withEvents: (date: string) => `${date}, has events`,
  currentTime: (time: string) => `Current time, ${time}`,
  empty: "No events",
  list: (date: string) => `Events on ${date}`,
}

type PlannerColor =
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

type PlannerEvent = {
  id: string
  title: string
  start: Date
  end?: Date
  /** Thanh màu bên trái (Figma color). Mặc định brand. */
  color?: PlannerColor
  /** Dòng phụ dưới tiêu đề (trạng thái: Done, In progress). */
  description?: string
  /** Ghi chú trong khối nền xám. */
  note?: string
  /** Người tham dự (thường AvatarGroup sm). */
  attendees?: React.ReactNode
}

type DayPlannerProps = {
  events: readonly PlannerEvent[]
  /** Ngày đang xem. Mặc định hôm nay. */
  date?: Date
  defaultDate?: Date
  onDateChange?: (date: Date) => void
  /** Nút góc phải thẻ (Figma Menu: Icon button 2xs tertiary "More options", thường mở Menu). */
  eventActions?: (event: PlannerEvent) => React.ReactNode
  /** Tiêu đề trên dải tuần; mặc định tháng, năm. Truyền nút chọn tháng nếu cần (Figma Month year selector button). */
  title?: React.ReactNode
  /** Giờ đầu, cuối của trục; mặc định 9 tới 18, nới theo sự kiện. */
  startHour?: number
  endHour?: number
  /** Hôm nay (để demo, test). Mặc định ngày trên máy người xem, qua nửa đêm thì đổi. */
  today?: Date
  /** Giờ hiện tại để tô nhãn giờ (Figma state=current); mặc định giờ máy. */
  now?: Date
  locale?: string
  /** Ngày đầu tuần: 1 Thứ hai (mặc định, như Figma) · 0 Chủ nhật · 6 Thứ bảy. */
  weekStartsOn?: WeekStart
  className?: string
}

const HOUR = 64
const CARD_TOP = 4
const CARD_GAP = 8

const BAR: Record<PlannerColor, string> = {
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

const startOfDay = (d: Date) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate())
const addDays = (d: Date, n: number) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
const dayKey = (d: Date) => d.toDateString()

/** Kế hoạch trong ngày dạng thẻ: dải tuần, trục giờ và thẻ sự kiện theo giờ bắt đầu. */
function DayPlanner({
  events,
  date: dateProp,
  defaultDate,
  onDateChange,
  eventActions,
  title,
  startHour,
  endHour,
  today: todayProp,
  now: nowProp,
  locale: localeProp,
  weekStartsOn = 1,
  className,
}: DayPlannerProps) {
  const labels = useLabels("day-planner", LABELS)
  const locale = dateLocale(useLocale(localeProp))
  const today = useToday(todayProp)
  const now = useNow(nowProp)
  const [dateState, setDateState] = React.useState(defaultDate ?? today)
  // Mở ở hôm nay: chờ tới khi biết hôm nay, rồi đứng yên ở ngày đó dù qua nửa đêm.
  if (!dateState && today) setDateState(today)
  const shownDate = dateProp ?? dateState
  /** Chưa biết ngày nào (HTML từ máy chủ, không có ngày nào được truyền vào): dải tuần và trục giờ đúng cỡ, phần theo ngày để trống. */
  const blank = !shownDate
  const date = startOfDay(shownDate ?? ANY_DAY)
  const setDate = (d: Date) => {
    if (dateProp === undefined) setDateState(d)
    onDateChange?.(d)
  }

  const fmt = React.useMemo(
    () => ({
      month: new Intl.DateTimeFormat(locale, {
        month: "long",
        year: "numeric",
      }),
      weekday: new Intl.DateTimeFormat(locale, { weekday: "short" }),
      full: new Intl.DateTimeFormat(locale, {
        weekday: "long",
        month: "long",
        day: "numeric",
      }),
      time: new Intl.DateTimeFormat(locale, {
        hour: "numeric",
        minute: "2-digit",
      }),
      hour: new Intl.DateTimeFormat(locale, { hour: "numeric" }),
    }),
    [locale]
  )

  const days = React.useMemo(() => {
    const set = new Set<string>()
    for (const e of events) set.add(dayKey(e.start))
    return set
  }, [events])

  const list = events
    .filter((e) => !blank && dayKey(e.start) === dayKey(date))
    .sort((a, b) => a.start.getTime() - b.start.getTime())
  const from = Math.min(startHour ?? 9, ...list.map((e) => e.start.getHours()))
  const to = Math.max(
    endHour ?? 18,
    ...list.map((e) =>
      e.end ? e.end.getHours() + (e.end.getMinutes() ? 1 : 0) : 0
    )
  )
  const hours = Array.from({ length: to - from + 1 }, (_, i) => from + i)
  const currentHour =
    now && dayKey(now) === dayKey(date) ? now.getHours() : undefined
  const desiredTop = (d: Date) =>
    ((d.getHours() - from) * 60 + d.getMinutes()) * (HOUR / 60) + CARD_TOP

  // Đẩy thẻ xuống khi chồng thẻ trước. HTML từ máy chủ: CSS tự canh theo đáy thẻ trước (anchor()).
  // Sau đó JavaScript đọc cỡ thật, gán top trực tiếp: cho trình duyệt chưa có anchor() và để danh sách cao đủ thẻ cuối.
  const anchorId = React.useId().replace(/\W/g, "")
  const listRef = React.useRef<HTMLOListElement>(null)
  const listKey = list.map((e) => `${e.id}:${e.start.getTime()}`).join("|")
  React.useLayoutEffect(() => {
    const el = listRef.current
    if (!el) return
    const place = () => {
      let bottom = -Infinity
      for (const li of Array.from(el.children) as HTMLElement[]) {
        const top = Math.max(Number(li.dataset.top), bottom + CARD_GAP)
        li.style.top = `${top}px`
        bottom = top + li.offsetHeight
      }
      el.style.minHeight = `${Math.max(bottom, 0)}px`
    }
    place()
    const ro = new ResizeObserver(place)
    for (const li of Array.from(el.children)) ro.observe(li)
    return () => ro.disconnect()
  }, [listKey, from])

  const weekStart = addDays(date, -((date.getDay() - weekStartsOn + 7) % 7))
  const week = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i))

  return (
    <div
      data-slot="day-planner"
      className={cn("flex min-w-0 flex-col gap-xl", className)}
    >
      <div className="flex min-h-8 items-center">
        <InlineText>
          {title ?? (
            <h2
              className={cn(
                "text-md font-semibold text-primary first-letter:uppercase",
                blank && "invisible"
              )}
            >
              {fmt.month.format(date)}
            </h2>
          )}
        </InlineText>
      </div>
      <div
        role="group"
        aria-label={labels.week}
        className="grid grid-cols-7 pb-md shadow-[inset_0_-1px_0_var(--color-border-secondary)] forced-colors:border-b"
      >
        {week.map((d, i) => {
          const selected = !blank && dayKey(d) === dayKey(date)
          const isToday = !!today && dayKey(d) === dayKey(today)
          const has = !blank && days.has(dayKey(d))
          return (
            <button
              key={i}
              type="button"
              aria-pressed={selected}
              aria-current={isToday ? "date" : undefined}
              onClick={() => blank || setDate(d)}
              className={cn(
                "flex min-w-0 cursor-pointer flex-col items-center gap-sm p-md outline-none",
                "hover:bg-primary-hover focus-visible:shadow-focus-ring",
                i < 6 &&
                  "shadow-[inset_-1px_0_0_var(--color-border-secondary)] rtl:shadow-[inset_1px_0_0_var(--color-border-secondary)] forced-colors:border-e"
              )}
            >
              <span className="text-xs font-medium text-quaternary">
                {fmt.weekday.format(d)}
              </span>
              <span
                className={cn(
                  "flex size-6 items-center justify-center rounded-full text-xs font-semibold text-secondary",
                  isToday && "bg-secondary forced-edge",
                  selected &&
                    "forced-highlight bg-brand-solid text-on-brand-solid",
                  blank && "invisible"
                )}
              >
                {localeDigits(d.getDate(), locale)}
              </span>
              <span
                aria-hidden
                className={cn(
                  "size-1 rounded-full",
                  has ? "bg-fg-brand-primary" : "bg-transparent"
                )}
              />
              {!blank && (
                <span className="sr-only">
                  {has
                    ? labels.withEvents(fmt.full.format(d))
                    : fmt.full.format(d)}
                </span>
              )}
            </button>
          )
        })}
      </div>
      <div className="flex gap-lg">
        <div aria-hidden className="flex w-16 shrink-0 flex-col">
          {hours.map((h) => (
            <div key={h} className="flex items-start" style={{ height: HOUR }}>
              <span
                className={cn(
                  "rounded-full px-sm py-xxs text-xs font-medium whitespace-nowrap text-tertiary",
                  h === currentHour &&
                    "forced-highlight bg-brand-primary text-brand-secondary"
                )}
              >
                {fmt.hour.format(new Date(2000, 0, 1, h))}
              </span>
            </div>
          ))}
        </div>
        <div className="relative min-w-0 flex-1">
          {currentHour !== undefined ? (
            <p className="sr-only">
              {labels.currentTime(
                fmt.hour.format(new Date(2000, 0, 1, currentHour))
              )}
            </p>
          ) : null}
          {list.length || blank ? null : (
            <p className="pt-xs text-sm text-tertiary">{labels.empty}</p>
          )}
          <ol
            ref={listRef}
            aria-label={blank ? undefined : labels.list(fmt.full.format(date))}
            className="relative"
          >
            {list.map((e, i) => (
              <li
                key={e.id}
                data-top={desiredTop(e.start)}
                style={
                  {
                    "--card-top": `${desiredTop(e.start)}px`,
                    "--card-before": `--planner-${anchorId}-${i - 1}`,
                    anchorName: `--planner-${anchorId}-${i}`,
                  } as React.CSSProperties
                }
                className="@container absolute inset-x-0 top-(--card-top) flex gap-lg rounded-xl bg-primary p-xl inset-ring inset-ring-(--color-border-secondary) not-first:supports-[top:anchor(bottom)]:top-[max(var(--card-top),calc(anchor(var(--card-before)_bottom)+8px))]"
              >
                <span
                  aria-hidden
                  className={cn(
                    "w-1 shrink-0 rounded-full forced-color-adjust-none",
                    BAR[e.color ?? "brand"]
                  )}
                />
                <div className="flex min-w-0 flex-1 flex-col gap-md">
                  <div className="flex items-start gap-md">
                    <div className="flex min-w-0 flex-1 flex-col gap-xxs">
                      <h3 className="text-sm font-semibold text-primary">
                        {asWritten(e.title)}
                      </h3>
                      {e.description ? (
                        <p className="text-xs text-tertiary">
                          {asWritten(e.description)}
                        </p>
                      ) : null}
                    </div>
                    {eventActions ? (
                      <div className="-my-xxs shrink-0">{eventActions(e)}</div>
                    ) : null}
                  </div>
                  <div className="flex flex-col items-start gap-md @min-[320px]:flex-row @min-[320px]:items-center @min-[320px]:justify-between">
                    {e.attendees ? <div>{e.attendees}</div> : null}
                    <p className="flex items-center gap-xs text-xs text-tertiary @min-[320px]:ms-auto">
                      <ClockIcon
                        aria-hidden
                        className="size-4 shrink-0 text-fg-quaternary"
                      />
                      <span>
                        {fmt.time.format(e.start)}
                        {e.end ? ` – ${fmt.time.format(e.end)}` : ""}
                      </span>
                    </p>
                  </div>
                  {e.note ? (
                    <p className="rounded-md bg-secondary px-lg py-md text-xs text-secondary forced-edge">
                      {asWritten(e.note)}
                    </p>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}

export { DayPlanner }
export type { DayPlannerProps, PlannerEvent, PlannerColor }
