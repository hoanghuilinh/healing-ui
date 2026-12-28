import * as React from "react"

import {
  chartText,
  type ChartTextProps,
} from "@/registry/healing/lib/chart-text"
import { ONE_LINE } from "@/registry/healing/lib/inline-text"
import { dateLocale, type WeekStart } from "@/registry/healing/lib/time"
import { cn } from "@/registry/healing/lib/utils"
import {
  CHART_DIVERGING,
  CHART_SEQUENTIAL,
  ChartDataTable,
  chartScale,
  ChartScaleLegend,
} from "@/registry/healing/ui/chart-base"
import { ChartMarks } from "@/registry/healing/ui/chart-marks"

// Heatmap theo Figma 17065:3162 (docs/mapping/chart.md).
// Figma một set, type matrix | calendar; code tách hai component vì dữ liệu khác hình: Heatmap (hàng × cột) và
// CalendarHeatmap (từng ngày theo tuần). Vẽ bằng lưới CSS, không cần Recharts.

type HeatmapScale = "sequential" | "diverging"

type SharedProps = Omit<React.ComponentProps<"figure">, "children"> &
  ChartTextProps & {
    /** Tên và ý chính, đọc bởi trình đọc màn hình, ví dụ "Visits by hour. Weekdays 9 to 18 are busiest". */
    label: string
    /** Tên của con số trong tooltip và bảng, ví dụ "Visits". */
    valueLabel?: string
    valueFormatter?: (value: number) => string
    /** Khoảng của thang màu. Mặc định từ 0 đến số lớn nhất. */
    domain?: readonly [number, number]
    /** Thang màu từ ít đến nhiều; đổi chữ bằng labels.less, labels.more. */
    showLegend?: boolean
    /** Nhãn hàng, cột, tháng. */
    showLabels?: boolean
    showTooltip?: boolean
  }

type HeatmapProps = SharedProps & {
  /** Nhãn hàng, từ trên xuống. */
  rows: readonly string[]
  /** Nhãn cột, từ trái sang. */
  columns: readonly string[]
  /** data[hàng][cột]; null là không có dữ liệu. */
  data: readonly (readonly (number | null)[])[]
  /** sequential (mặc định): độ lớn, một màu · diverging: chênh lệch quanh 0, hai màu. */
  scale?: HeatmapScale
  /** Cách mấy cột ghi một nhãn. Mặc định đủ thưa để có tối đa 8 nhãn. */
  columnLabelStep?: number
}

/** Hit area phủ khe 2 px giữa các ô để tooltip không chớp khi rê qua. */
const CELL =
  "relative rounded-xxs forced-color-adjust-none before:absolute before:-inset-px data-active:outline-2 data-active:outline-(--color-fg-primary) data-active:outline-solid data-active:z-1"
const LABEL = "text-xs text-quaternary"
const NO_DATA = "var(--color-bg-tertiary)"
// Tương phản cao: nền này trùng nền trang nên ô thiếu số liệu có viền.
const NO_DATA_EDGE = "forced-colors:border forced-colors:border-[GrayText]"

/** Bản đồ nhiệt hàng × cột: ngày trong tuần × giờ, nhóm × tháng. */
function Heatmap({
  label,
  rows,
  columns,
  data,
  valueLabel,
  valueFormatter,
  locale,
  labels,
  scale = "sequential",
  domain,
  columnLabelStep = Math.ceil(columns.length / 8),
  showLegend = true,
  showLabels = true,
  showTooltip = true,
  className,
  ...props
}: HeatmapProps) {
  const text = chartText({ locale, labels })
  const format = valueFormatter ?? text.number
  const amount = valueLabel ?? text.labels.value
  const values = data.flat().filter((value) => value != null)
  const color = chartScale(values, scale, domain)
  const cells = rows.flatMap((row, r) =>
    columns.map((column, c) => ({
      id: `${r}-${c}`,
      row,
      column,
      value: data[r]?.[c] ?? null,
    }))
  )
  const show = (value: number | null) =>
    value == null ? text.labels.noData : format(value)
  return (
    <figure
      data-slot="heatmap"
      aria-label={label}
      className={cn(
        "flex w-full min-w-0 flex-col gap-md print:break-inside-avoid",
        className
      )}
      {...props}
    >
      {showLegend && (
        <ChartScaleLegend
          className="self-end"
          colors={scale === "diverging" ? CHART_DIVERGING : CHART_SEQUENTIAL}
          low={text.labels.less}
          high={text.labels.more}
        />
      )}
      <ChartMarks
        dir="ltr"
        label={label}
        step={{ right: 1, down: columns.length }}
        marks={
          showTooltip
            ? cells.map((cell) => ({
                id: cell.id,
                heading: `${cell.row}, ${cell.column}`,
                rows: [
                  {
                    label: amount,
                    value: show(cell.value),
                    color: cell.value == null ? NO_DATA : color(cell.value),
                  },
                ],
              }))
            : []
        }
        className="grid w-full gap-xxs"
        style={{
          // Tên hàng dài chiếm tối đa 40% bề ngang, phần còn lại có dấu ba chấm: ô số liệu luôn đủ rộng.
          gridTemplateColumns: `${showLabels ? "fit-content(40%) " : ""}repeat(${columns.length}, minmax(0, 1fr))`,
        }}
      >
        {rows.map((row, r) => (
          <React.Fragment key={r}>
            {showLabels && (
              <span
                className={cn(LABEL, "flex h-7 min-w-10 items-center pe-md")}
              >
                <span dir="auto" className={ONE_LINE}>
                  {row}
                </span>
              </span>
            )}
            {cells
              .slice(r * columns.length, (r + 1) * columns.length)
              .map((cell) => (
                <span
                  key={cell.id}
                  data-mark={cell.id}
                  className={cn(
                    CELL,
                    "h-7",
                    cell.value == null && NO_DATA_EDGE
                  )}
                  style={{
                    background:
                      cell.value == null ? NO_DATA : color(cell.value),
                  }}
                />
              ))}
          </React.Fragment>
        ))}
        {showLabels && <span />}
        {showLabels &&
          columns.map((column, c) => (
            <span
              key={c}
              className={cn(LABEL, "relative flex h-5.5 justify-center pt-sm")}
            >
              {c % columnLabelStep === 0 && (
                <span
                  dir="auto"
                  className={cn(ONE_LINE, "absolute")}
                  // Rộng tối đa bằng số cột đến nhãn kế tiếp; nhãn cuối không vượt mép phải.
                  style={{
                    maxWidth: `calc(${Math.min(columnLabelStep, 2 * (columns.length - c) - 1)} * (100% + 2px))`,
                  }}
                >
                  {column}
                </span>
              )}
            </span>
          ))}
      </ChartMarks>
      <ChartDataTable
        caption={`${label} (${amount})`}
        columns={["", ...columns]}
        rows={rows.map((row, r) => [
          row,
          ...columns.map((_, c) => show(data[r]?.[c] ?? null)),
        ])}
      />
    </figure>
  )
}

type CalendarHeatmapProps = SharedProps & {
  /** Mỗi ngày một dòng, date dạng YYYY-MM-DD. Ngày thiếu hiện ô không có dữ liệu. */
  data: readonly { date: string; value: number }[]
  /** Ngày đầu, ngày cuối (YYYY-MM-DD). Mặc định theo data. */
  from?: string
  to?: string
  /** Hàng trên cùng: 0 Chủ nhật (mặc định, như Figma) · 1 Thứ hai · 6 Thứ bảy. */
  weekStartsOn?: WeekStart
}

const DAY = 86_400_000
const utc = (date: string) => Date.parse(`${date}T00:00:00Z`)

/** Lịch hoạt động: mỗi cột một tuần, mỗi ô một ngày. Khung hẹp chỉ hiện các tuần mới nhất vừa khung. */
function CalendarHeatmap({
  label,
  data,
  from,
  to,
  weekStartsOn = 0,
  locale = "en-US",
  labels,
  valueLabel,
  valueFormatter,
  domain,
  showLegend = true,
  showLabels = true,
  showTooltip = true,
  className,
  ...props
}: CalendarHeatmapProps) {
  const text = chartText({ locale, labels })
  const format = valueFormatter ?? text.number
  const amount = valueLabel ?? text.labels.value
  const values = new Map(data.map((day) => [utc(day.date), day.value]))
  const start = from ? utc(from) : Math.min(...values.keys())
  const end = to ? utc(to) : Math.max(...values.keys())
  const color = chartScale([...values.values()], "sequential", domain)
  const dates = (options: Intl.DateTimeFormatOptions) => {
    const intl = new Intl.DateTimeFormat(dateLocale(locale), {
      ...options,
      timeZone: "UTC",
    })
    return (time: number) => intl.format(time)
  }
  const monthAlone = dates({ month: "short" })
  const dayMonth = new Intl.DateTimeFormat(dateLocale(locale), {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  })
  /**
   * Tên tháng chỉ có chỗ bằng bốn tuần. Tiếng Việt lấy cách viết trong một ngày, "thg 10": "Tháng 10" dính vào tháng sau khi người đọc
   * tự giãn chữ. Tiếng nào viết trong ngày bằng số (Nhật, Séc) hoặc dài hơn thì giữ tên đứng riêng.
   */
  const month = (time: number) => {
    const alone = monthAlone(time)
    const inDate =
      dayMonth.formatToParts(time).find((part) => part.type === "month")
        ?.value ?? ""
    return /\p{L}/u.test(inDate) && inDate.length < alone.length
      ? inDate
      : alone
  }
  const weekday = dates({ weekday: "short" })
  const full = dates({ dateStyle: "medium" })
  const count = Number.isFinite(end - start) ? (end - start) / DAY + 1 : 0
  const days = Array.from({ length: Math.max(0, count) }, (_, i) => {
    const time = start + i * DAY
    return { id: String(i), time, value: values.get(time) }
  })
  const lead =
    count > 0 ? (new Date(start).getUTCDay() - weekStartsOn + 7) % 7 : 0
  const weeks = Array.from(
    { length: Math.ceil((lead + days.length) / 7) },
    (_, w) => days.slice(Math.max(0, w * 7 - lead), (w + 1) * 7 - lead)
  )
  // Tên tháng nằm trên tuần có ngày 1; tháng đầu chỉ ghi khi còn cách tháng sau từ 3 tuần.
  const first = weeks.findIndex((week) =>
    week.some((day) => new Date(day.time).getUTCDate() === 1)
  )
  const heading = (w: number) => {
    const turn = weeks[w]?.find((day) => new Date(day.time).getUTCDate() === 1)
    // Tuần cuối không còn chỗ cho chữ.
    if (turn) return w === weeks.length - 1 ? null : month(turn.time)
    return w === 0 && (first < 0 || first >= 3) ? month(start) : null
  }
  const show = (value: number | undefined) =>
    value == null ? text.labels.noData : format(value)
  return (
    <figure
      data-slot="calendar-heatmap"
      aria-label={label}
      className={cn(
        "flex w-fit max-w-full flex-col gap-md print:break-inside-avoid",
        className
      )}
      {...props}
    >
      <ChartMarks
        dir="ltr"
        label={label}
        step={{ right: 7, down: 1 }}
        marks={
          showTooltip
            ? days.map((day) => ({
                id: day.id,
                heading: full(day.time),
                rows: [
                  {
                    label: amount,
                    value: show(day.value),
                    color: day.value == null ? NO_DATA : color(day.value),
                  },
                ],
              }))
            : []
        }
        // self-start: figure rộng hơn lưới thì lưới vẫn đứng đầu dòng của trang.
        className="flex max-w-full gap-sm self-start"
      >
        {showLabels && (
          <div className="flex shrink-0 flex-col gap-xxs pt-2xl">
            {Array.from({ length: 7 }, (_, i) => {
              const day = (i + weekStartsOn) % 7
              return (
                <span key={i} dir="auto" className={cn(LABEL, "h-3 leading-3")}>
                  {/* Thứ Hai, Tư, Sáu: cách một hàng để không dính nhau. 04/01/2026 là Chủ nhật. */}
                  {day % 2 === 1 && weekday(Date.UTC(2026, 0, 4 + day))}
                </span>
              )
            })}
          </div>
        )}
        {/*
          Xếp ngược từ tuần mới nhất và cho xuống dòng: khung hẹp thì các tuần cũ rơi xuống dòng dưới, bị cắt đi. Không cần
          đo bề rộng bằng JavaScript.
        */}
        <div
          className={cn(
            "flex flex-row-reverse flex-wrap justify-end gap-x-xxs gap-y-md overflow-clip [overflow-clip-margin:4px]",
            // Một, hai tuần cũng đủ chỗ cho tên tháng.
            showLabels ? "h-28 min-w-12" : "h-24 min-w-0"
          )}
        >
          {weeks
            .map((week, w) => (
              <div
                key={w}
                className={cn(
                  "relative flex w-3 flex-col gap-xxs",
                  showLabels && "pt-2xl",
                  w === 0 && "justify-end"
                )}
              >
                {showLabels && heading(w) && (
                  <span
                    className={cn(
                      LABEL,
                      "absolute start-0 top-0 leading-3 whitespace-nowrap"
                    )}
                  >
                    <bdi>{heading(w)}</bdi>
                  </span>
                )}
                {week.map((day) => (
                  <span
                    key={day.id}
                    data-mark={day.id}
                    className={cn(
                      CELL,
                      "size-3 shrink-0",
                      day.value == null && NO_DATA_EDGE
                    )}
                    style={{
                      background:
                        day.value == null ? NO_DATA : color(day.value),
                    }}
                  />
                ))}
              </div>
            ))
            .reverse()}
        </div>
      </ChartMarks>
      {showLegend && (
        <ChartScaleLegend
          className="self-end"
          low={text.labels.less}
          high={text.labels.more}
        />
      )}
      <ChartDataTable
        caption={label}
        columns={[text.labels.date, amount]}
        rows={days
          .filter((day) => day.value != null)
          .map((day) => [full(day.time), show(day.value)])}
      />
    </figure>
  )
}

export { CalendarHeatmap, Heatmap }
export type { CalendarHeatmapProps, HeatmapProps, HeatmapScale }
