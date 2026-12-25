"use client"

import * as React from "react"
import { ChevronDownIcon } from "@healing-icons/react"

import { InlineText, ONE_LINE } from "@/registry/healing/lib/inline-text"
import { useLabels, useLocale } from "@/registry/healing/lib/labels"
import { useScrollFocus } from "@/registry/healing/lib/scroll-focus"
import { cn } from "@/registry/healing/lib/utils"

// Figma Gantt chart 19085:3999 (breakpoint desktop 1120, mobile 358), .Gantt row label 19084:3463, .Gantt bar 19084:3450,
// .Calendar time marker orientation=vertical. Bảng ánh xạ: docs/mapping/gantt-chart.md.
// Bảng (role=table): hàng đầu là cột tuần, mỗi việc một hàng (rowheader tên, cell chứa thanh đặt theo ngày). Nhóm việc
// (có children) có nút thu gọn (aria-expanded) và thanh summary từ ngày đầu tới ngày cuối của việc con.

const LABELS = {
  tasks: "Tasks",
  today: (date: string) => `Today, ${date}`,
}

type GanttColor =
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

type GanttTask = {
  id: string
  name: string
  /** Ngày bắt đầu (milestone: ngày của mốc). Nhóm bỏ trống thì lấy theo việc con. */
  start?: Date
  /** Ngày kết thúc, tính cả ngày này. Mặc định bằng start. */
  end?: Date
  /** task: thanh có chữ · milestone: hình thoi và chữ. Nhóm (có children) luôn là thanh summary. */
  type?: "task" | "milestone"
  color?: GanttColor
  /** Người phụ trách (thường Avatar size xs); ẩn dưới 1024. */
  assignee?: React.ReactNode
  /** Việc con: hàng này thành nhóm, thu gọn được. */
  children?: readonly GanttTask[]
}

type GanttChartProps = {
  tasks: readonly GanttTask[]
  /** Ngày đầu trục; làm tròn về đầu tuần. Mặc định tuần của việc sớm nhất. */
  start?: Date
  /** Số tuần hiện. Mặc định đủ tới việc muộn nhất. */
  weeks?: number
  /** Nhóm đang mở (id). Mặc định mở hết. */
  expanded?: readonly string[]
  defaultExpanded?: readonly string[]
  onExpandedChange?: (expanded: string[]) => void
  /** Tiêu đề cột tên (Figma "Tasks"). */
  label?: React.ReactNode
  /** Ngày của đường hôm nay; mặc định ngày máy. */
  today?: Date
  locale?: string
  weekStartsOn?: 0 | 1
  className?: string
}

const TASK: Record<GanttColor, [string, string]> = {
  gray: [
    "bg-utility-neutral-50 text-utility-neutral-700 inset-ring-utility-neutral-200",
    "bg-utility-neutral-600",
  ],
  brand: [
    "bg-utility-brand-50 text-utility-brand-700 inset-ring-utility-brand-200",
    "bg-utility-brand-600",
  ],
  green: [
    "bg-utility-green-50 text-utility-green-700 inset-ring-utility-green-200",
    "bg-utility-green-600",
  ],
  blue: [
    "bg-utility-blue-50 text-utility-blue-700 inset-ring-utility-blue-200",
    "bg-utility-blue-600",
  ],
  indigo: [
    "bg-utility-indigo-50 text-utility-indigo-700 inset-ring-utility-indigo-200",
    "bg-utility-indigo-600",
  ],
  purple: [
    "bg-utility-purple-50 text-utility-purple-700 inset-ring-utility-purple-200",
    "bg-utility-purple-600",
  ],
  pink: [
    "bg-utility-pink-50 text-utility-pink-700 inset-ring-utility-pink-200",
    "bg-utility-pink-600",
  ],
  orange: [
    "bg-utility-orange-50 text-utility-orange-700 inset-ring-utility-orange-200",
    "bg-utility-orange-600",
  ],
  yellow: [
    "bg-utility-yellow-50 text-utility-yellow-700 inset-ring-utility-yellow-200",
    "bg-utility-yellow-600",
  ],
  teal: [
    "bg-utility-teal-50 text-utility-teal-700 inset-ring-utility-teal-200",
    "bg-utility-teal-600",
  ],
}

const DAY = 86_400_000
const startOfDay = (d: Date) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate())
const addDays = (d: Date, n: number) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
const daysBetween = (a: Date, b: Date) =>
  Math.round((startOfDay(b).getTime() - startOfDay(a).getTime()) / DAY)

function useToday() {
  return React.useSyncExternalStore(
    (cb) => {
      const id = window.setInterval(cb, 60_000)
      return () => window.clearInterval(id)
    },
    () => startOfDay(new Date()).getTime(),
    () => null
  )
}

type Span = { start: Date; end: Date }

function spanOf(t: GanttTask): Span | null {
  if (t.children?.length) {
    const spans = t.children.map(spanOf).filter((s): s is Span => !!s)
    if (t.start) spans.push({ start: t.start, end: t.end ?? t.start })
    if (!spans.length) return null
    return {
      start: new Date(Math.min(...spans.map((s) => s.start.getTime()))),
      end: new Date(Math.max(...spans.map((s) => s.end.getTime()))),
    }
  }
  return t.start ? { start: t.start, end: t.end ?? t.start } : null
}

/** Biểu đồ Gantt: việc theo tuần, nhóm thu gọn được, mốc và đường hôm nay. */
function GanttChart({
  tasks,
  start: startProp,
  weeks: weeksProp,
  expanded: expandedProp,
  defaultExpanded,
  onExpandedChange,
  label,
  today: todayProp,
  locale: localeProp,
  weekStartsOn = 1,
  className,
}: GanttChartProps) {
  const labels = useLabels("gantt-chart", LABELS)
  const frame = React.useRef<HTMLDivElement>(null)
  const tabIndex = useScrollFocus(frame)
  const locale = useLocale(localeProp)
  const id = React.useId()
  const todayTime = useToday()
  const today =
    todayProp ?? (todayTime === null ? undefined : new Date(todayTime))

  const groups = React.useMemo(
    () => tasks.filter((t) => t.children?.length).map((t) => t.id),
    [tasks]
  )
  const [inner, setInner] = React.useState<readonly string[]>(
    defaultExpanded ?? groups
  )
  const open = expandedProp ?? inner
  const toggle = (gid: string) => {
    const next = open.includes(gid)
      ? open.filter((x) => x !== gid)
      : [...open, gid]
    if (expandedProp === undefined) setInner(next)
    onExpandedChange?.(next)
  }

  const fmt = React.useMemo(
    () => ({
      week: new Intl.DateTimeFormat(locale, { month: "short", day: "numeric" }),
    }),
    [locale]
  )

  // Trục: từ đầu tuần của start (hoặc việc sớm nhất) đủ số tuần.
  const spans = tasks.map(spanOf).filter((s): s is Span => !!s)
  const first = startProp
    ? startOfDay(startProp)
    : spans.length
      ? new Date(Math.min(...spans.map((s) => s.start.getTime())))
      : startOfDay(today ?? new Date(0))
  const axisStart = addDays(first, -((first.getDay() - weekStartsOn + 7) % 7))
  const lastEnd = spans.length
    ? new Date(Math.max(...spans.map((s) => s.end.getTime())))
    : axisStart
  const weeks = Math.max(
    1,
    weeksProp ?? Math.ceil((daysBetween(axisStart, lastEnd) + 1) / 7)
  )
  const totalDays = weeks * 7
  const columns = Array.from({ length: weeks }, (_, i) =>
    addDays(axisStart, i * 7)
  )
  const pct = (d: Date) =>
    (Math.min(totalDays, Math.max(0, daysBetween(axisStart, d))) / totalDays) *
    100
  const range = (s: Span) => {
    const a = fmt.week.format(s.start)
    const b = fmt.week.format(s.end)
    return a === b ? a : `${a} – ${b}`
  }

  const todayIdx = today ? daysBetween(axisStart, today) : -1
  const todayFrac =
    todayIdx >= 0 && todayIdx < totalDays ? (todayIdx + 0.5) / totalDays : null

  // Hàng phẳng theo thứ tự hiện (nhóm, rồi việc con nếu nhóm mở).
  const rows: { task: GanttTask; level: 1 | 2; group: boolean }[] = []
  for (const t of tasks) {
    const group = !!t.children?.length
    rows.push({ task: t, level: 1, group })
    if (group && open.includes(t.id))
      for (const c of t.children!)
        rows.push({ task: c, level: 2, group: false })
  }

  const n = columns.length
  const template = `var(--gantt-label) repeat(${n}, minmax(var(--gantt-col), 1fr))`

  return (
    <div
      ref={frame}
      data-slot="gantt-chart"
      tabIndex={tabIndex}
      className={cn(
        "overflow-x-auto rounded-xl bg-primary inset-ring inset-ring-(--color-border-secondary) outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--color-focus-ring) focus-visible:outline-solid forced-colors:border",
        "[--gantt-col:--spacing(20)] [--gantt-label:--spacing(29.5)] desktop:[--gantt-col:--spacing(27.5)] desktop:[--gantt-label:--spacing(60)]",
        className
      )}
    >
      {todayFrac !== null && today ? (
        <span id={`${id}-today`} className="sr-only">
          {labels.today(fmt.week.format(today))}
        </span>
      ) : null}
      <div
        role="table"
        aria-describedby={todayFrac !== null ? `${id}-today` : undefined}
        className="relative grid min-w-fit"
        style={{ gridTemplateColumns: template }}
      >
        <div role="row" className="contents">
          <div
            role="columnheader"
            className="sticky left-0 z-20 flex h-10 min-w-0 items-center bg-secondary px-xl text-xs font-medium text-tertiary shadow-[inset_0_-1px_0_var(--color-border-secondary)] forced-colors:border-b"
          >
            <InlineText className={ONE_LINE}>
              {label ?? labels.tasks}
            </InlineText>
          </div>
          {columns.map((c) => (
            <div
              key={c.getTime()}
              role="columnheader"
              className="flex h-10 items-center border-l border-secondary bg-secondary px-md text-xs font-medium whitespace-nowrap text-tertiary shadow-[inset_0_-1px_0_var(--color-border-secondary)] forced-colors:border-b"
            >
              {fmt.week.format(c)}
            </div>
          ))}
        </div>
        {rows.map(({ task: t, level, group }, ri) => {
          const span = spanOf(t)
          const last = ri === rows.length - 1
          const isOpen = open.includes(t.id)
          const a = span ? pct(span.start) : 0
          const b = span ? pct(addDays(span.end, 1)) : 0
          const color = t.color ?? "gray"
          // Mốc ở nửa sau mà tên không chắc vừa phần còn lại (tính theo cột hẹp nhất, 80 px): tên sang bên trái mốc.
          const at = (a + b) / 2
          const flip =
            at > 50 && t.name.length * 7 + 24 > (1 - at / 100) * n * 80
          const line =
            !last &&
            "shadow-[inset_0_-1px_0_var(--color-border-secondary)] forced-colors:border-b"
          return (
            <div key={t.id} role="row" data-level={level} className="contents">
              <div
                role="rowheader"
                className={cn(
                  "sticky left-0 z-20 flex h-11 min-w-0 items-center gap-md bg-primary pr-xl",
                  level === 2 ? "pl-9" : "pl-xl",
                  line
                )}
              >
                {group ? (
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggle(t.id)}
                    className="-mx-xs flex min-w-0 flex-1 cursor-pointer items-center gap-md rounded-sm px-xs py-xxs text-left text-sm font-semibold text-primary outline-none focus-visible:shadow-focus-ring"
                  >
                    <ChevronDownIcon
                      aria-hidden
                      className={cn(
                        "size-4 shrink-0 text-fg-quaternary transition-transform duration-100 motion-reduce:transition-none",
                        !isOpen && "-rotate-90"
                      )}
                    />
                    <span className="truncate">{t.name}</span>
                  </button>
                ) : (
                  <>
                    <span className="min-w-0 flex-1 truncate text-sm text-secondary">
                      {t.name}
                    </span>
                    {t.assignee ? (
                      <span className="shrink-0 max-desktop:hidden">
                        {t.assignee}
                      </span>
                    ) : null}
                  </>
                )}
              </div>
              <div
                role="cell"
                aria-colspan={n}
                className={cn("relative grid h-11", line)}
                style={{
                  gridColumn: `2 / span ${n}`,
                  gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))`,
                }}
              >
                {columns.map((c) => (
                  <span
                    key={c.getTime()}
                    aria-hidden
                    className="border-l border-secondary"
                  />
                ))}
                {span && group ? (
                  <span
                    data-slot="gantt-bar"
                    data-type="summary"
                    className={cn(
                      "absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full forced-color-adjust-none",
                      TASK[color][1]
                    )}
                    style={{
                      left: `calc(${a}% + 2px)`,
                      width: `calc(${b - a}% - 4px)`,
                    }}
                  >
                    <span className="sr-only">{range(span)}</span>
                  </span>
                ) : null}
                {span && !group && t.type === "milestone" ? (
                  <span
                    data-slot="gantt-bar"
                    data-type="milestone"
                    className={cn(
                      "absolute top-1/2 flex -translate-y-1/2 items-center gap-md text-xs font-semibold text-primary",
                      flip && "flex-row-reverse"
                    )}
                    style={
                      flip
                        ? { left: 0, right: `calc(${100 - at}% - 8px)` }
                        : { left: `calc(${at}% - 8px)`, right: 0 }
                    }
                  >
                    <span
                      aria-hidden
                      className="flex size-4 shrink-0 items-center justify-center"
                    >
                      <span
                        className={cn(
                          "size-2.5 rotate-45 rounded-[2px] forced-color-adjust-none",
                          TASK[color][1]
                        )}
                      />
                    </span>
                    <span className={ONE_LINE}>{t.name}</span>
                    <span className="sr-only">, {range(span)}</span>
                  </span>
                ) : null}
                {span && !group && t.type !== "milestone" ? (
                  <span
                    data-slot="gantt-bar"
                    data-type="task"
                    className={cn(
                      "@container absolute top-1/2 flex h-7 min-w-0 -translate-y-1/2 items-center gap-md overflow-hidden rounded-md pr-md text-xs font-semibold inset-ring",
                      TASK[color][0]
                    )}
                    style={{
                      left: `calc(${a}% + 2px)`,
                      width: `calc(${b - a}% - 4px)`,
                    }}
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "h-full w-0.75 shrink-0 rounded-l-md forced-color-adjust-none",
                        TASK[color][1]
                      )}
                    />
                    {/* Thanh quá ngắn thì không vẽ tên: một, hai chữ cái không đọc ra gì, tên đủ nằm ở cột đầu. */}
                    <span className="truncate opacity-0 @[44px]:opacity-100">
                      {t.name}
                      <span className="sr-only">, {range(span)}</span>
                    </span>
                  </span>
                ) : null}
              </div>
            </div>
          )
        })}
        {todayFrac !== null ? (
          <div
            aria-hidden
            data-slot="gantt-chart-today"
            className="pointer-events-none absolute top-9 bottom-0 z-10 w-2 -translate-x-1/2"
            style={{
              left: `calc(var(--gantt-label) + (100% - var(--gantt-label)) * ${todayFrac})`,
            }}
          >
            <span className="absolute top-0 left-0 size-2 rounded-full bg-fg-brand-primary-alt" />
            <span className="absolute top-1.5 bottom-0 left-[3.5px] w-px bg-fg-brand-primary-alt" />
          </div>
        ) : null}
      </div>
    </div>
  )
}

export { GanttChart }
export type { GanttChartProps, GanttTask, GanttColor }
