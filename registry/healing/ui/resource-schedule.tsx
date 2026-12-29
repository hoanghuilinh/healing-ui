"use client"

import * as React from "react"

import { localeDigits } from "@/registry/healing/lib/digits"
import {
  InlineText,
  ONE_LINE,
  OWN_NAME,
  titleWhenCut,
} from "@/registry/healing/lib/inline-text"
import { useLabels, useLocale } from "@/registry/healing/lib/labels"
import { useScrollFocus } from "@/registry/healing/lib/scroll-focus"
import { dateLocale, type WeekStart } from "@/registry/healing/lib/time"
import { useNow, useToday } from "@/registry/healing/lib/today"
import { cn } from "@/registry/healing/lib/utils"
import { ButtonRoot } from "@/registry/healing/ui/button-root"

// Figma Resource schedule 19062:2215 (scale hours, days; breakpoint desktop 1320, mobile 361), .Schedule resource,
// .Calendar event/Day and week view, .Calendar time marker orientation=vertical. Bảng ánh xạ: docs/mapping/resource-schedule.md.
// Bảng (role=table): hàng đầu là columnheader thời gian, mỗi hàng một tài nguyên (rowheader) và một ô chứa sự kiện đặt
// tuyệt đối theo thời gian. Dưới 1024 cột tên 64, cột thời gian tối thiểu 72 và cuộn ngang (cột tên dính trái).

type ScheduleColor =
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

type ScheduleResource = {
  id: string
  name: string
  /** Tên ngắn ở mobile (cột 64). Mặc định name. */
  shortName?: string
  /** Dòng phụ (chức danh, số chỗ). Ẩn ở mobile. */
  description?: string
  /** Avatar hoặc icon phòng. */
  avatar?: React.ReactNode
}

type ScheduleEvent = {
  id: string
  resourceId: string
  title: string
  start: Date
  end: Date
  color?: ScheduleColor
  /** Dòng thứ hai; mặc định giờ (hours) hoặc thứ (days). */
  description?: string
}

type ResourceScheduleProps = {
  resources: readonly ScheduleResource[]
  events: readonly ScheduleEvent[]
  /** hours: cột là giờ trong một ngày · days: cột là 7 ngày của tuần. */
  scale?: "hours" | "days"
  /** Ngày đang xem (hours) hoặc một ngày trong tuần đang xem (days). */
  date: Date
  /** Khoảng giờ của scale hours; cột cuối kết thúc ở endHour. Mặc định 9 tới 17. */
  startHour?: number
  endHour?: number
  /** Tiêu đề cột tài nguyên (Figma "Team & rooms"). */
  resourceLabel?: React.ReactNode
  selectedEventId?: string
  onEventSelect?: (event: ScheduleEvent) => void
  /** Giờ hiện tại cho vạch dọc (demo, test); mặc định giờ máy. */
  now?: Date
  /** Hôm nay (để demo, test). Mặc định ngày của now, rồi ngày trên máy người xem. */
  today?: Date
  locale?: string
  /** Ngày đầu tuần: 1 Thứ hai (mặc định, như Figma) · 0 Chủ nhật · 6 Thứ bảy. */
  weekStartsOn?: WeekStart
  className?: string
}

const CHIP: Record<ScheduleColor, string> = {
  gray: "bg-utility-neutral-50 text-utility-neutral-700 inset-ring-utility-neutral-200 hover:bg-utility-neutral-100 aria-pressed:bg-utility-neutral-700 aria-pressed:text-utility-neutral-50",
  brand:
    "bg-utility-brand-50 text-utility-brand-700 inset-ring-utility-brand-200 hover:bg-utility-brand-100 aria-pressed:bg-utility-brand-700 aria-pressed:text-utility-brand-50",
  green:
    "bg-utility-green-50 text-utility-green-700 inset-ring-utility-green-200 hover:bg-utility-green-100 aria-pressed:bg-utility-green-700 aria-pressed:text-utility-green-50",
  blue: "bg-utility-blue-50 text-utility-blue-700 inset-ring-utility-blue-200 hover:bg-utility-blue-100 aria-pressed:bg-utility-blue-700 aria-pressed:text-utility-blue-50",
  indigo:
    "bg-utility-indigo-50 text-utility-indigo-700 inset-ring-utility-indigo-200 hover:bg-utility-indigo-100 aria-pressed:bg-utility-indigo-700 aria-pressed:text-utility-indigo-50",
  purple:
    "bg-utility-purple-50 text-utility-purple-700 inset-ring-utility-purple-200 hover:bg-utility-purple-100 aria-pressed:bg-utility-purple-700 aria-pressed:text-utility-purple-50",
  pink: "bg-utility-pink-50 text-utility-pink-700 inset-ring-utility-pink-200 hover:bg-utility-pink-100 aria-pressed:bg-utility-pink-700 aria-pressed:text-utility-pink-50",
  orange:
    "bg-utility-orange-50 text-utility-orange-700 inset-ring-utility-orange-200 hover:bg-utility-orange-100 aria-pressed:bg-utility-orange-700 aria-pressed:text-utility-orange-50",
  yellow:
    "bg-utility-yellow-50 text-utility-yellow-700 inset-ring-utility-yellow-200 hover:bg-utility-yellow-100 aria-pressed:bg-utility-yellow-700 aria-pressed:text-utility-yellow-50",
  teal: "bg-utility-teal-50 text-utility-teal-700 inset-ring-utility-teal-200 hover:bg-utility-teal-100 aria-pressed:bg-utility-teal-700 aria-pressed:text-utility-teal-50",
}

const LABELS = {
  resources: "Resources",
  /** Tên đọc của hàng không có sự kiện. */
  empty: (name: string) => `${name}, no events`,
}

const startOfDay = (d: Date) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate())
const addDays = (d: Date, n: number) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
const sameDay = (a: Date, b: Date) => a.toDateString() === b.toDateString()

/** Lịch theo tài nguyên: mỗi hàng một người hoặc phòng, cột là giờ hoặc ngày, sự kiện đặt theo thời gian. */
function ResourceSchedule({
  resources,
  events,
  scale = "hours",
  date,
  startHour = 9,
  endHour = 17,
  resourceLabel,
  selectedEventId,
  onEventSelect,
  now: nowProp,
  today: todayProp,
  locale: localeProp,
  weekStartsOn = 1,
  className,
}: ResourceScheduleProps) {
  const labels = useLabels("resource-schedule", LABELS)
  const frame = React.useRef<HTMLDivElement>(null)
  const tabIndex = useScrollFocus(frame)
  const locale = dateLocale(useLocale(localeProp))
  const now = useNow(nowProp)
  const today = useToday(todayProp ?? nowProp)

  const fmt = React.useMemo(
    () => ({
      hour: new Intl.DateTimeFormat(locale, { hour: "numeric" }),
      time: new Intl.DateTimeFormat(locale, {
        hour: "numeric",
        minute: "2-digit",
      }),
      weekday: new Intl.DateTimeFormat(locale, { weekday: "short" }),
      full: new Intl.DateTimeFormat(locale, {
        weekday: "long",
        month: "long",
        day: "numeric",
      }),
    }),
    [locale]
  )

  // Khoảng thời gian hiện và các cột.
  const day = startOfDay(date)
  const weekStart = addDays(day, -((day.getDay() - weekStartsOn + 7) % 7))
  const columns =
    scale === "hours"
      ? Array.from(
          { length: endHour - startHour },
          (_, i) =>
            new Date(
              day.getFullYear(),
              day.getMonth(),
              day.getDate(),
              startHour + i
            )
        )
      : Array.from({ length: 7 }, (_, i) => addDays(weekStart, i))
  const rangeStart = columns[0]!.getTime()
  const rangeEnd =
    scale === "hours"
      ? new Date(
          day.getFullYear(),
          day.getMonth(),
          day.getDate(),
          endHour
        ).getTime()
      : addDays(weekStart, 7).getTime()
  const span = rangeEnd - rangeStart
  const frac = (t: number) => Math.min(1, Math.max(0, (t - rangeStart) / span))

  const nowFrac =
    now && now.getTime() >= rangeStart && now.getTime() < rangeEnd
      ? frac(now.getTime())
      : null

  const columnLabel = (c: Date) =>
    scale === "hours" ? (
      fmt.hour.format(c)
    ) : (
      <>
        <span aria-hidden>
          {fmt.weekday.format(c)} {localeDigits(c.getDate(), locale)}
        </span>
        <span className="sr-only">{fmt.full.format(c)}</span>
      </>
    )

  const eventText = (e: ScheduleEvent) => {
    if (e.description) return e.description
    if (scale === "hours")
      return `${fmt.time.format(e.start)} – ${fmt.time.format(e.end)}`
    const last = new Date(e.end.getTime() - 1)
    return sameDay(e.start, last)
      ? fmt.weekday.format(e.start)
      : `${fmt.weekday.format(e.start)} – ${fmt.weekday.format(last)}`
  }

  const n = columns.length
  const template = `var(--rs-label) repeat(${n}, minmax(var(--rs-col), 1fr))`
  const isTodayCol = (c: Date) =>
    scale === "days" && !!today && sameDay(c, today)

  return (
    <div
      ref={frame}
      data-slot="resource-schedule"
      tabIndex={tabIndex}
      className={cn(
        "overflow-x-auto rounded-xl bg-primary inset-ring inset-ring-(--color-border-secondary) outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--color-focus-ring) focus-visible:outline-solid forced-colors:border",
        // Trên giấy không cuộn ngang được: khung rộng ra cho đủ cột, trình duyệt tự thu trang cho vừa.
        "print:w-fit print:min-w-full print:overflow-visible",
        "[--rs-col:--spacing(18)] [--rs-label:--spacing(16)] desktop:[--rs-col:--spacing(24)] desktop:[--rs-label:--spacing(50)]",
        className
      )}
    >
      <div
        role="table"
        className="relative grid min-w-fit"
        style={{ gridTemplateColumns: template }}
      >
        <div role="row" className="contents">
          <div
            role="columnheader"
            className="sticky start-0 z-20 flex h-10 min-w-0 items-center bg-secondary px-xl text-xs font-medium text-tertiary shadow-[inset_0_-1px_0_var(--color-border-secondary)] forced-colors:border-b"
          >
            <InlineText className={ONE_LINE} onPointerEnter={titleWhenCut}>
              {resourceLabel ?? labels.resources}
            </InlineText>
          </div>
          {columns.map((c) => (
            <div
              key={c.getTime()}
              role="columnheader"
              aria-current={isTodayCol(c) ? "date" : undefined}
              className={cn(
                "flex h-10 items-center border-s border-secondary bg-secondary px-md text-xs font-medium whitespace-nowrap text-tertiary shadow-[inset_0_-1px_0_var(--color-border-secondary)] print:break-inside-avoid forced-colors:border-b",
                isTodayCol(c) && "font-semibold text-brand-secondary"
              )}
            >
              {columnLabel(c)}
            </div>
          ))}
        </div>
        {resources.map((r, ri) => {
          const list = events
            .filter(
              (e) =>
                e.resourceId === r.id &&
                e.end.getTime() > rangeStart &&
                e.start.getTime() < rangeEnd
            )
            .sort((a, b) => a.start.getTime() - b.start.getTime())
          const last = ri === resources.length - 1
          return (
            <div key={r.id} role="row" className="contents">
              <div
                role="rowheader"
                className={cn(
                  "sticky start-0 z-20 flex h-16 min-w-0 items-center gap-md bg-primary px-xl print:break-inside-avoid",
                  "max-desktop:flex-col max-desktop:justify-center max-desktop:gap-xs max-desktop:px-xs",
                  !last &&
                    "shadow-[inset_0_-1px_0_var(--color-border-secondary)] forced-colors:border-b"
                )}
              >
                {r.avatar ? <span className="shrink-0">{r.avatar}</span> : null}
                <span className="flex min-w-0 flex-col max-desktop:max-w-full max-desktop:items-center">
                  <span
                    dir="auto"
                    className={cn(
                      OWN_NAME,
                      "text-sm font-medium text-primary max-desktop:hidden"
                    )}
                    onPointerEnter={titleWhenCut}
                  >
                    {r.name}
                  </span>
                  <span
                    dir="auto"
                    className="max-w-full truncate text-xs font-medium text-secondary desktop:hidden"
                    onPointerEnter={titleWhenCut}
                  >
                    {r.shortName ?? r.name}
                  </span>
                  {r.description ? (
                    <span
                      dir="auto"
                      className={cn(
                        OWN_NAME,
                        "text-xs text-tertiary max-desktop:hidden"
                      )}
                      onPointerEnter={titleWhenCut}
                    >
                      {r.description}
                    </span>
                  ) : null}
                </span>
              </div>
              <div
                role="cell"
                aria-colspan={n}
                aria-label={list.length ? undefined : labels.empty(r.name)}
                className={cn(
                  "relative grid h-16 print:break-inside-avoid",
                  !last &&
                    "shadow-[inset_0_-1px_0_var(--color-border-secondary)] forced-colors:border-b"
                )}
                style={{
                  gridColumn: `2 / span ${n}`,
                  gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))`,
                }}
              >
                {columns.map((c) => (
                  <span
                    key={c.getTime()}
                    aria-hidden
                    className={cn(
                      "border-s border-secondary",
                      isTodayCol(c) && "bg-secondary-alt"
                    )}
                  />
                ))}
                {list.map((e) => {
                  const a = frac(e.start.getTime())
                  const b = frac(e.end.getTime())
                  return (
                    <ButtonRoot
                      key={e.id}
                      data-slot="resource-schedule-event"
                      aria-pressed={selectedEventId === e.id}
                      onClick={() => onEventSelect?.(e)}
                      style={{
                        insetInlineStart: `calc(${a * 100}% + 4px)`,
                        width: `calc(${(b - a) * 100}% - 7px)`,
                      }}
                      className={cn(
                        "@container absolute inset-y-1.5 flex min-w-0 cursor-pointer flex-col items-start justify-center gap-xxs overflow-hidden rounded-sm px-md text-start text-xs inset-ring outline-none",
                        "transition-colors duration-100 hover:forced-hover focus-visible:z-10 focus-visible:shadow-focus-ring aria-pressed:forced-highlight motion-reduce:transition-none",
                        CHIP[e.color ?? "brand"]
                      )}
                    >
                      <span
                        dir="auto"
                        className="max-w-full truncate font-semibold"
                        onPointerEnter={titleWhenCut}
                      >
                        {e.title}
                      </span>
                      <span className="sr-only">{r.name},</span>
                      {/* Ô quá hẹp thì để trống dòng giờ: "9:…" không cho biết gì. */}
                      <span
                        className="max-w-full truncate opacity-0 @[56px]:opacity-100"
                        onPointerEnter={titleWhenCut}
                      >
                        {eventText(e)}
                      </span>
                    </ButtonRoot>
                  )
                })}
              </div>
            </div>
          )
        })}
        {nowFrac !== null ? (
          <div
            aria-hidden
            data-slot="resource-schedule-now"
            className="pointer-events-none absolute top-9 bottom-0 z-10 w-2 -translate-x-1/2 rtl:translate-x-1/2"
            style={{
              insetInlineStart: `calc(var(--rs-label) + (100% - var(--rs-label)) * ${nowFrac})`,
            }}
          >
            <span className="absolute start-0 top-0 size-2 rounded-full bg-fg-brand-primary-alt" />
            <span className="absolute start-[3.5px] top-1.5 bottom-0 w-px bg-fg-brand-primary-alt" />
          </div>
        ) : null}
      </div>
    </div>
  )
}

export { ResourceSchedule }
export type {
  ResourceScheduleProps,
  ScheduleResource,
  ScheduleEvent,
  ScheduleColor,
}
