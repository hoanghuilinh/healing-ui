"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import CalendarIcon from "@healing-icons/react/outline/calendar"
import ClockIcon from "@healing-icons/react/outline/clock"

import { FieldOwner, type FieldLink } from "@/registry/healing/lib/field-scope"
import { useFormReset } from "@/registry/healing/lib/form-reset"
import { useLabels, useLocale } from "@/registry/healing/lib/labels"
import {
  matchesMedia,
  reducedMotion,
  useMediaQuery,
} from "@/registry/healing/lib/media-query"
import { focusIsFree } from "@/registry/healing/lib/tab-stops"
import {
  dateLocale,
  isoDateText,
  isoRangeText,
  type WeekStart,
} from "@/registry/healing/lib/time"
import { ANY_DAY, useToday } from "@/registry/healing/lib/today"
import { cn } from "@/registry/healing/lib/utils"
import {
  VISIBLE_CENTER,
  VISIBLE_MAX_HEIGHT,
} from "@/registry/healing/lib/visible-area"
import { Button } from "@/registry/healing/ui/button"
import { Calendar, type DateRange } from "@/registry/healing/ui/calendar"
import { Chip, ChipGroup } from "@/registry/healing/ui/chip"
import { DateInput } from "@/registry/healing/ui/date-input"
import {
  Dialog,
  DialogOverlay,
  DialogPortal,
  DialogTrigger,
  DialogViewport,
} from "@/registry/healing/ui/dialog"
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/registry/healing/ui/drawer"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/registry/healing/ui/popover"
import { ScrollArea } from "@/registry/healing/ui/scroll-area"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/healing/ui/select"
import { TimeSlot, TimeSlotGroup } from "@/registry/healing/ui/time-slot"
import {
  WheelPicker,
  WheelPickerColumn,
} from "@/registry/healing/ui/wheel-picker"

// Figma: Date picker dropdown (1150:16803), .Date picker menu (1150:1925), .Date picker list item (1150:62).
// Bảng ánh xạ: docs/mapping/date-picker.md. Ghép Popover + Calendar như shadcn (pattern), thêm ô gõ ngày, nút Today, Cancel, Apply.
// Nút mở: Button secondary có icon lịch; chưa chọn: "Select date" (range: "Select dates"); đã chọn: "Oct 8, 2026" hoặc
// "Oct 8, 2026 – Oct 14, 2026". Lịch nổi căn mép phải nút (trong Field: mép trái), bo 16, viền border-secondary_alt, shadow-xl.
// single (328 rộng): lịch md, hàng ô gõ ngày (MM/DD/YYYY) và nút Today, chân Cancel, Apply chia đôi.
// range desktop (808): cột preset 152 (Today, Yesterday, This week...; mục chọn nền bg-secondary), hai lịch, mỗi lịch một
// cột 328 có vạch ngăn; chân: hai Date input nối bằng gạch ngắn, Cancel, Apply. Dưới 1024: một tháng, cột preset thay bằng Select dưới hai ô ngày.
// times (Figma available-times, 528 rộng): thêm cột "Available times" 200 bên phải lịch; dưới 768 cột này thành Select dưới ô ngày.
// sheet (Figma Date picker sheet 19029:15585): single là một tháng, bấm tháng hoặc năm thì đổi sang bước Select month (Wheel
// picker); range cao 720, các tháng xếp dọc cuộn được cả khoảng năm, chân ghi khoảng đang chọn và số ngày.
// Chọn trong lịch chỉ là nháp; Apply mới đổi giá trị, Cancel hoặc Esc giữ giá trị cũ.
// Trong Field nút mở rộng hết khung như ô nhập: icon và chữ nằm bên trái (như ví dụ của shadcn), lỗi thì viền border-error.

/** Đủ chỗ cho khung thả xuống có cột giờ cạnh lịch; màn hẹp hơn thì presentation auto mở sheet. */
const TABLET = "(min-width: 768px)"

/** Giờ chọn được, dạng 24 giờ "HH:mm"; disabled: đã kín, vẫn hiện nhưng không chọn được. */
type TimeOption = string | { value: string; disabled?: boolean }

type Preset = {
  label: string
  /** weekStartsOn: ngày đầu tuần của Date picker, cho khoảng tính theo tuần. */
  range: (today: Date, weekStartsOn?: WeekStart) => DateRange
}

const LABELS = {
  selectDate: "Select date",
  selectDates: "Select dates",
  chooseDate: "Choose date",
  chooseDates: "Choose dates",
  cancel: "Cancel",
  apply: "Apply",
  date: "Date",
  start: "Start date",
  end: "End date",
  time: "Time",
  selectTime: "Select time",
  availableTimes: "Available times",
  noTimes: "No times available",
  noDates: "No dates selected",
  /** Đã chọn ngày đầu của khoảng, còn thiếu ngày cuối (chân của sheet). */
  selectEnd: "Select end date",
  /** Số ngày của khoảng đang chọn. */
  days: (count: number) => (count === 1 ? "1 day" : `${count} days`),
  ranges: "Date ranges",
  selectRange: "Select range",
  selectMonth: "Select month",
  month: "Month",
  year: "Year",
  today: "Today",
  yesterday: "Yesterday",
  thisWeek: "This week",
  lastWeek: "Last week",
  thisMonth: "This month",
  lastMonth: "Last month",
  thisYear: "This year",
  lastYear: "Last year",
}
type PresetKey = Extract<
  keyof typeof LABELS,
  "today" | "yesterday" | `${"this" | "last"}${"Week" | "Month" | "Year"}`
>

const addDays = (d: Date, n: number) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
const startOfWeek = (d: Date, starts: WeekStart = 1) =>
  addDays(d, -((d.getDay() - starts + 7) % 7))

/** Danh sách mặc định; tên đổi theo LabelsProvider, kể cả khi dùng lại trong presets. */
const DEFAULT_PRESETS: (Preset & { key: PresetKey })[] = [
  { key: "today", label: LABELS.today, range: (t) => ({ from: t, to: t }) },
  {
    key: "yesterday",
    label: LABELS.yesterday,
    range: (t) => ({ from: addDays(t, -1), to: addDays(t, -1) }),
  },
  {
    key: "thisWeek",
    label: LABELS.thisWeek,
    range: (t, starts) => ({
      from: startOfWeek(t, starts),
      to: addDays(startOfWeek(t, starts), 6),
    }),
  },
  {
    key: "lastWeek",
    label: LABELS.lastWeek,
    range: (t, starts) => ({
      from: addDays(startOfWeek(t, starts), -7),
      to: addDays(startOfWeek(t, starts), -1),
    }),
  },
  {
    key: "thisMonth",
    label: LABELS.thisMonth,
    range: (t) => ({
      from: new Date(t.getFullYear(), t.getMonth(), 1),
      to: new Date(t.getFullYear(), t.getMonth() + 1, 0),
    }),
  },
  {
    key: "lastMonth",
    label: LABELS.lastMonth,
    range: (t) => ({
      from: new Date(t.getFullYear(), t.getMonth() - 1, 1),
      to: new Date(t.getFullYear(), t.getMonth(), 0),
    }),
  },
  {
    key: "thisYear",
    label: LABELS.thisYear,
    range: (t) => ({
      from: new Date(t.getFullYear(), 0, 1),
      to: new Date(t.getFullYear(), 11, 31),
    }),
  },
  {
    key: "lastYear",
    label: LABELS.lastYear,
    range: (t) => ({
      from: new Date(t.getFullYear() - 1, 0, 1),
      to: new Date(t.getFullYear() - 1, 11, 31),
    }),
  },
]

const timeOf = (d: Date) =>
  `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`
const withTime = (d: Date, time: string) => {
  const [h, m] = time.split(":").map(Number)
  return new Date(d.getFullYear(), d.getMonth(), d.getDate(), h, m)
}

const sameDay = (a?: Date, b?: Date) =>
  !!a && !!b && a.toDateString() === b.toDateString()
/** Số ngày của khoảng, tính cả hai đầu; không phụ thuộc giờ trong ngày hay ngày đổi giờ mùa hè. */
const daysBetween = (from: Date, to: Date) => {
  const day = (d: Date) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())
  return (day(to) - day(from)) / 86400000 + 1
}

type DatePickerBaseProps = {
  /** Cỡ nút mở: xs 32 (mặc định, như Figma) · sm 36 · md 40, như Button. */
  size?: "xs" | "sm" | "md"
  placeholder?: string
  /**
   * Khung lịch: dropdown (Popover dưới nút, mặc định; Figma Date picker dropdown) · modal (hộp thoại giữa màn hình,
   * Figma Date picker modal) · sheet (Bottom sheet cho di động, Figma Date picker sheet) · auto (màn từ 768 là dropdown,
   * hẹp hơn là sheet, nội dung như nhau).
   */
  presentation?: "dropdown" | "modal" | "sheet" | "auto"
  /** Lịch của dropdown canh theo mép nào của nút. Mặc định mép phải (Figma); trong Field là mép trái, như mọi ô nhập. */
  align?: "start" | "center" | "end"
  /** Ngày không chọn được (truyền xuống Calendar). */
  isDateDisabled?: (date: Date) => boolean
  /** Ngày có sự kiện: chấm dưới số (truyền xuống Calendar). */
  hasEvent?: (date: Date) => boolean
  /** Nội dung riêng dưới số ngày, như giá từng đêm (truyền xuống Calendar). */
  dayContent?: (date: Date) => React.ReactNode
  /** Thêm cột số tuần (truyền xuống Calendar). */
  showWeekNumber?: boolean
  /** Ngày đầu tuần: 1 Thứ hai (mặc định, như Figma) · 0 Chủ nhật · 6 Thứ bảy (truyền xuống Calendar). */
  weekStartsOn?: WeekStart
  /** Khoảng năm xem và chọn được; mặc định hôm nay trừ 100 tới cộng 10. */
  fromYear?: number
  toYear?: number
  /** Khoá cả nút mở. */
  disabled?: boolean
  /** Bắt buộc chọn ngày. Dùng trong Field: chưa chọn thì Form báo lỗi và đưa focus về nút mở. */
  required?: boolean
  /** Hôm nay (để demo, test). Mặc định ngày trên máy người xem, qua nửa đêm thì đổi. */
  today?: Date
  /** Ngôn ngữ của lịch, chữ trên nút và ô gõ ngày. Mặc định theo LabelsProvider, rồi en-US. */
  locale?: string
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  className?: string
  /** id của nút mở, để Label htmlFor trỏ tới. Trong Field thì không cần. */
  id?: string
  /** Nút mở, để form đưa focus về khi báo lỗi. */
  ref?: React.Ref<HTMLButtonElement>
  /** Focus rời cả nút mở lẫn khung lịch. */
  onBlur?: React.FocusEventHandler<HTMLElement>
  /** Tên khi không có nhãn; ngày đang chọn được đọc theo sau. */
  "aria-label"?: string
  "aria-labelledby"?: string
  "aria-describedby"?: string
}

type DatePickerSingleProps = DatePickerBaseProps & {
  mode?: "single"
  /** null cũng là chưa có ngày, như giá trị trống mà các thư viện form dùng. */
  value?: Date | null
  defaultValue?: Date | null
  onValueChange?: (value: Date | undefined) => void
  /**
   * Chọn thêm giờ (Figma available-times): danh sách giờ "HH:mm", hoặc hàm trả danh sách theo ngày đang chọn.
   * value khi đó gồm cả giờ; phải chọn đủ ngày và giờ mới bấm được Apply.
   */
  times?: TimeOption[] | ((date: Date) => TimeOption[])
  /** Tên khi gửi form: "2026-10-08", có times thì "2026-10-08T10:30". Trong Field có name thì không cần. */
  name?: string
}

type DatePickerRangeProps = DatePickerBaseProps & {
  mode: "range"
  value?: DateRange
  defaultValue?: DateRange
  onValueChange?: (value: DateRange) => void
  /**
   * Khoảng ngày định sẵn: desktop là cột bên trái, dưới 1024 là Select dưới hai ô ngày. false: ẩn; mảng: thay danh sách mặc
   * định. Sheet không có sẵn (như Figma), truyền vào thì là hàng chip trên lịch; presentation auto thì luôn có, như dropdown.
   */
  presets?: boolean | Preset[]
  /** Giá trị trùng một khoảng định sẵn thì nút mở hiện tên khoảng ("Last 30 days") thay cho hai ngày. Mặc định false. */
  showPresetName?: boolean
  /** Tên khi gửi form của ngày đầu, ngày cuối: "2026-10-08". Field có name thì gửi cả khoảng: "2026-10-08/2026-10-12". */
  startName?: string
  endName?: string
}

type DatePickerProps = DatePickerSingleProps | DatePickerRangeProps

/** Số tháng vẽ cùng lúc trong MonthScroll: chỗ nhìn thấy và hai tháng dư mỗi đầu. */
const MONTHS_DRAWN = 7

type MonthScrollProps = Pick<
  Extract<React.ComponentProps<typeof Calendar>, { mode: "range" }>,
  | "selected"
  | "onSelect"
  | "disabled"
  | "hasEvent"
  | "dayContent"
  | "showWeekNumber"
  | "weekStartsOn"
  | "today"
  | "locale"
> & {
  /** Tháng cuộn tới khi mở, và mỗi lần giá trị này đổi. */
  at: Date
  fromYear: number
  toYear: number
}

/**
 * Các tháng xếp dọc của sheet range. Cuộn được cả khoảng năm nhưng chỉ vẽ vài tháng quanh chỗ đang xem, phần còn lại là
 * khoảng trống đúng chiều cao: không phải nối thêm tháng rồi sửa vị trí cuộn (iPhone đang trôi theo đà sẽ khựng lại).
 */
function MonthScroll({ at, fromYear, toYear, ...props }: MonthScrollProps) {
  const total = (toYear - fromYear + 1) * 12
  const indexOf = (d: Date) => (d.getFullYear() - fromYear) * 12 + d.getMonth()
  const fit = (first: number) =>
    Math.max(0, Math.min(first, total - MONTHS_DRAWN))
  const [first, setFirst] = React.useState(() => fit(indexOf(at) - 2))
  // Chiều cao một tháng và khe (px). Đo từ trang vì đổi theo cỡ chữ gốc của trình duyệt.
  const [step, setStep] = React.useState(364)
  const body = React.useRef<HTMLDivElement>(null)

  React.useLayoutEffect(() => {
    const [a, b] = body.current!.querySelectorAll<HTMLElement>(
      "[data-slot=calendar-month]"
    )
    setStep(b!.offsetTop - a!.offsetTop)
    const index = (at.getFullYear() - fromYear) * 12 + at.getMonth()
    body.current!.scrollTop = index * step
  }, [at, fromYear, step])

  return (
    <DrawerBody
      ref={body}
      className="items-center [overflow-anchor:none]"
      onScroll={(e) =>
        setFirst(fit(Math.floor(e.currentTarget.scrollTop / step) - 2))
      }
    >
      <Calendar
        {...props}
        mode="range"
        header="static"
        numberOfMonths={MONTHS_DRAWN}
        month={new Date(fromYear, first, 1)}
        onMonthChange={(m) => setFirst(fit(indexOf(m)))}
        fromYear={fromYear}
        toYear={toYear}
        className="flex-col gap-3xl"
        style={{
          paddingTop: first * step,
          paddingBottom: (total - first - MONTHS_DRAWN) * step,
        }}
      />
    </DrawerBody>
  )
}

type MonthWheelsProps = {
  labels: typeof LABELS
  /** Ngày 1 của tháng đang chọn. */
  value: Date
  onValueChange: (value: Date) => void
  fromYear: number
  toYear: number
  locale: string
}

/** Bước chọn tháng, năm của sheet single: hai cột cuộn, thứ tự theo ngôn ngữ (tiếng Nhật, tiếng Trung: năm trước). */
function MonthWheels({
  labels,
  value,
  onValueChange,
  fromYear,
  toYear,
  locale,
}: MonthWheelsProps) {
  const { months, years, yearFirst } = React.useMemo(() => {
    const month = new Intl.DateTimeFormat(locale, { month: "long" })
    const year = new Intl.DateTimeFormat(locale, { year: "numeric" })
    const order = new Intl.DateTimeFormat(locale, {
      month: "long",
      year: "numeric",
    })
      .formatToParts()
      .map((p) => p.type)
    return {
      months: Array.from({ length: 12 }, (_, i) => ({
        value: String(i),
        label: month.format(new Date(2026, i, 1)),
      })),
      years: Array.from({ length: toYear - fromYear + 1 }, (_, i) => ({
        value: String(fromYear + i),
        label: year.format(new Date(fromYear + i, 0, 1)),
      })),
      yearFirst: order.indexOf("year") < order.indexOf("month"),
    }
  }, [locale, fromYear, toYear])
  const columns = [
    <WheelPickerColumn
      key="month"
      data-period="month"
      aria-label={labels.month}
      align={yearFirst ? "left" : "right"}
      options={months}
      value={String(value.getMonth())}
      onValueChange={(m) =>
        onValueChange(new Date(value.getFullYear(), Number(m), 1))
      }
    />,
    <WheelPickerColumn
      key="year"
      data-period="year"
      aria-label={labels.year}
      align={yearFirst ? "right" : "left"}
      options={years}
      value={String(value.getFullYear())}
      onValueChange={(y) =>
        onValueChange(new Date(Number(y), value.getMonth(), 1))
      }
    />,
  ]
  return (
    <WheelPicker aria-label={labels.selectMonth}>
      {yearFirst ? columns.reverse() : columns}
    </WheelPicker>
  )
}

type SingleSheetProps = {
  labels: typeof LABELS
  calendar: Extract<React.ComponentProps<typeof Calendar>, { mode?: "single" }>
  month: Date
  onMonthChange: (month: Date) => void
  fromYear: number
  toYear: number
  locale: string
  /** Ô chọn giờ dưới lịch. */
  children?: React.ReactNode
  /** Chưa chọn đủ ngày và giờ thì chưa có. */
  onApply?: () => void
  onCancel: () => void
}

/** Ruột của sheet single: lịch một tháng; bấm tháng hoặc năm trên đầu lịch thì đổi sang bước Select month rồi quay lại. */
function SingleSheet({
  labels,
  calendar,
  month,
  onMonthChange,
  fromYear,
  toYear,
  locale,
  children,
  onApply,
  onCancel,
}: SingleSheetProps) {
  const body = React.useRef<HTMLDivElement>(null)
  /** Tháng trên bánh xe; không có: đang xem lịch. */
  const [picking, setPicking] = React.useState<Date>()
  // Lần đổi bước vừa rồi: chiều cao cũ, và phần (tháng hay năm) đã bấm để đưa focus tới cột đó rồi về đúng nút đó.
  const turn = React.useRef<{ period: "month" | "year"; height?: number }>({
    period: "month",
  })
  const show = (month?: Date) => {
    turn.current.height = body.current!.offsetHeight
    setPicking(month)
  }
  const step = picking ? "month" : "date"
  React.useLayoutEffect(() => {
    const el = body.current!
    const { height, period } = turn.current
    if (height === undefined) return
    turn.current.height = undefined
    el.querySelector<HTMLElement>(`[data-period=${period}]`)?.focus()
    if (reducedMotion()) return
    el.animate?.(
      [{ flexBasis: `${height}px` }, { flexBasis: `${el.offsetHeight}px` }],
      { duration: 300, easing: "cubic-bezier(0.32, 0.72, 0, 1)" }
    )
  }, [step])

  return (
    <>
      <DrawerHeader divider={false}>
        <DrawerTitle>
          {picking ? labels.selectMonth : labels.selectDate}
        </DrawerTitle>
      </DrawerHeader>
      <DrawerBody
        ref={body}
        className={cn("items-center gap-2xl", picking && "min-h-50")}
      >
        {picking ? (
          <MonthWheels
            labels={labels}
            value={picking}
            onValueChange={setPicking}
            fromYear={fromYear}
            toYear={toYear}
            locale={locale}
          />
        ) : (
          <>
            <Calendar
              {...calendar}
              month={month}
              onMonthChange={onMonthChange}
              onPeriodClick={(period) => {
                turn.current.period = period
                show(month)
              }}
            />
            {children}
          </>
        )}
      </DrawerBody>
      <DrawerFooter>
        <Button
          size="lg"
          hierarchy="secondary"
          onClick={picking ? () => show() : onCancel}
        >
          {labels.cancel}
        </Button>
        <Button
          size="lg"
          disabled={!picking && !onApply}
          onClick={() => {
            if (!picking) return onApply?.()
            onMonthChange(picking)
            show()
          }}
        >
          {labels.apply}
        </Button>
      </DrawerFooter>
    </>
  )
}

/** Nút mở là con trực tiếp của Field thì bị kéo hết khung. Viết bằng CSS để nút lúc trang chưa chạy JavaScript cũng vậy. */
const IN_FIELD = "[[data-slot=field]>&]:justify-start"
const INVALID =
  "before:border-(--color-border-error) hover:before:border-(--color-border-error-hover) focus-visible:shadow-focus-ring-error-shadow-xs-skeuomorphic"

/** Nút mở lịch chọn một ngày hoặc một khoảng ngày; chọn xong bấm Apply mới đổi giá trị. */
function DatePicker(props: DatePickerProps) {
  const {
    mode = "single",
    size = "xs",
    placeholder,
    presentation = "dropdown",
    align,
    isDateDisabled,
    hasEvent,
    dayContent,
    showWeekNumber,
    weekStartsOn,
    fromYear,
    toYear,
    disabled,
    required,
    today: todayProp,
    locale: localeProp,
    open: openProp,
    defaultOpen = false,
    onOpenChange,
    className,
    id,
    ref,
    onBlur,
  } = props
  const labels = useLabels("date-picker", LABELS)
  const locale = dateLocale(useLocale(localeProp))
  const range = mode === "range"
  const knownToday = useToday(todayProp)
  // Khung lịch chỉ có sau khi bấm, lúc đó đã biết hôm nay. Chữ trên nút thì có ngay trong HTML từ máy chủ: xét knownToday.
  const today = knownToday ?? ANY_DAY

  const [inner, setInner] = React.useState<Date | DateRange | undefined>(
    props.defaultValue ?? undefined
  )
  const [seen, setSeen] = React.useState(props.value)
  // Nơi dùng đổi value, kể cả xoá về undefined: nút mở đổi theo.
  if (seen !== props.value) {
    setSeen(props.value)
    setInner(props.value ?? undefined)
  }
  const value = props.value ?? inner
  const own = useFormReset(ref, () =>
    setInner(
      (props.value === undefined ? props.defaultValue : props.value) ??
        undefined
    )
  )
  const commit = (v: Date | DateRange | undefined) => {
    setInner(v)
    ;(
      props.onValueChange as
        ((v: Date | DateRange | undefined) => void) | undefined
    )?.(v)
  }

  const button = React.useRef<HTMLButtonElement>(null)
  const popup = React.useRef<HTMLDivElement>(null)
  const timesId = React.useId()
  const textId = React.useId()
  const [openInner, setOpenInner] = React.useState(defaultOpen)
  const open = openProp ?? openInner
  const [draft, setDraft] = React.useState<Date | DateRange | undefined>(value)
  const times = props.mode === "range" ? undefined : props.times
  const [time, setTime] = React.useState<string | undefined>(
    times && value ? timeOf(value as Date) : undefined
  )
  const anchor =
    (range
      ? (value as DateRange | undefined)?.from
      : (value as Date | undefined)) ?? knownToday
  const [monthState, setMonth] = React.useState(anchor)
  if (!monthState && anchor) setMonth(anchor)
  const month = monthState ?? ANY_DAY

  // Range hai tháng rộng 808 nên tablet dùng một tháng (Figma modal: tablet dùng bản mobile).
  const wide = useMediaQuery("(min-width: 1024px)", true)
  const tablet = useMediaQuery(TABLET, true)
  // auto chọn khung lúc mở rồi giữ tới lần mở sau: xoay máy giữa chừng thì khung đang mở đứng yên.
  const [opened, setOpened] = React.useState<"dropdown" | "sheet">()
  const frame =
    presentation === "auto"
      ? (opened ?? (tablet ? "dropdown" : "sheet"))
      : presentation

  const setOpen = (next: boolean) => {
    if (next) {
      setDraft(value)
      setTime(times && value ? timeOf(value as Date) : undefined)
      setMonth(anchor)
      setOpened(matchesMedia(TABLET) ? "dropdown" : "sheet")
    }
    if (openProp === undefined) setOpenInner(next)
    onOpenChange?.(next)
  }

  const fmt = React.useMemo(
    () =>
      new Intl.DateTimeFormat(locale, {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    [locale]
  )
  const timeFmt = React.useMemo(
    () =>
      new Intl.DateTimeFormat(locale, { hour: "numeric", minute: "2-digit" }),
    [locale]
  )
  const timeLabel = (t: string) => timeFmt.format(withTime(ANY_DAY, t))
  const timesFor = (d: Date) =>
    ((typeof times === "function" ? times(d) : times) ?? []).map((t) =>
      typeof t === "string" ? { value: t, disabled: false } : t
    )
  const timesDay = (draft as Date | undefined) ?? knownToday
  const timeOptions = timesDay ? timesFor(timesDay) : []
  // Ngày hết giờ (hoặc giờ đang tải): câu báo đứng đúng chỗ của danh sách, thay cho ô chọn mở ra trống.
  const noTimes = !!timesDay && !timeOptions.length
  // Đổi ngày mà giờ đang chọn không còn trong ngày mới thì bỏ giờ.
  const pickDate = (d: Date | undefined) => {
    setDraft(d)
    if (times && d && !timesFor(d).some((t) => t.value === time && !t.disabled))
      setTime(undefined)
  }
  const calendar = {
    disabled: isDateDisabled,
    hasEvent,
    dayContent,
    showWeekNumber,
    weekStartsOn,
    today: todayProp,
    locale,
    fromYear,
    toYear,
  }
  const sheetYears = {
    fromYear: Math.min(
      fromYear ?? today.getFullYear() - 100,
      month.getFullYear()
    ),
    toYear: Math.max(toYear ?? today.getFullYear() + 10, month.getFullYear()),
  }
  const r = (value ?? {}) as DateRange
  const dr = (draft ?? {}) as DateRange
  const saved = range ? [r.from, r.to] : [value as Date | undefined]
  /** Ngày bị khoá trên lịch thì gõ tay hay bấm Today cũng không áp dụng được; ngày có sẵn trong value thì giữ được. */
  const blocked = (d?: Date) =>
    !!d &&
    !saved.some((s) => sameDay(s, d)) &&
    (d.getFullYear() < (fromYear ?? -Infinity) ||
      d.getFullYear() > (toYear ?? Infinity) ||
      !!isDateDisabled?.(d))
  const ready = range
    ? !blocked(dr.from) && !blocked(dr.to)
    : !blocked(draft as Date | undefined) && !(times && !(draft && time))
  const apply = () => {
    commit(times && draft && time ? withTime(draft as Date, time) : draft)
    setOpen(false)
  }
  const label = range
    ? r.from
      ? `${fmt.format(r.from)}${r.to ? ` – ${fmt.format(r.to)}` : ""}`
      : undefined
    : value
      ? `${fmt.format(value as Date)}${times ? ` ${timeFmt.format(value as Date)}` : ""}`
      : undefined

  const ownPresets = (props as DatePickerRangeProps).presets
  const shownPresets = Array.isArray(ownPresets) ? ownPresets : DEFAULT_PRESETS
  // Danh sách rỗng cũng là không có khoảng dựng sẵn: không để lại một cột trống.
  const presets =
    range && ownPresets !== false && shownPresets.length ? shownPresets : null
  const presetOf = (v: DateRange) =>
    presets?.find((p) => {
      const pr = knownToday ? p.range(knownToday, weekStartsOn) : {}
      return sameDay(pr.from, v.from) && sameDay(pr.to, v.to)
    })
  const activePreset = presetOf(dr)
  const presetLabel = (p: Preset) => {
    const own = DEFAULT_PRESETS.find((d) => d === p)
    return own ? labels[own.key] : p.label
  }
  const applyPreset = (p: Preset) => {
    const pr = p.range(today, weekStartsOn)
    setDraft(pr)
    // Ngày mới mỗi lần: bấm lại khoảng đang chọn thì sheet cũng cuộn về tháng đó.
    if (pr.from) setMonth(new Date(pr.from))
  }

  const footerButtons = (
    <>
      <Button
        size="sm"
        hierarchy="secondary"
        onClick={() => setOpen(false)}
        className={range || (times && tablet) ? undefined : "flex-1"}
      >
        {labels.cancel}
      </Button>
      <Button
        size="sm"
        disabled={!ready}
        onClick={apply}
        className={range || (times && tablet) ? undefined : "flex-1"}
      >
        {labels.apply}
      </Button>
    </>
  )

  const named =
    range && (props as DatePickerRangeProps).showPresetName
      ? presetOf(r)
      : undefined
  const selectText = range ? labels.selectDates : labels.selectDate
  const triggerText =
    (named && presetLabel(named)) ?? label ?? placeholder ?? selectText
  const dialogLabel = range ? labels.chooseDates : labels.chooseDate

  /** Nút mở, chung cho ba kiểu khung. */
  const opener = ({ trigger, frame, ...link }: FieldLink) => {
    const { id, ...names } = trigger(textId)
    return {
      ref: own,
      id,
      disabled: link.disabled,
      children: <span id={textId}>{triggerText}</span>,
      render: (
        <Button
          size={size}
          hierarchy="secondary"
          iconLeading={<CalendarIcon />}
          aria-haspopup="dialog"
          data-slot="date-picker-trigger"
          data-placeholder={label ? undefined : ""}
          className={cn(IN_FIELD, link.invalid && INVALID, className)}
          {...names}
          ref={button}
        />
      ),
      ...frame,
    }
  }
  const formInputs = ({ input, disabled }: FieldLink) => {
    const hidden = (name: string | undefined, date?: Date) =>
      name ? (
        <input
          type="hidden"
          name={name}
          value={isoDateText(date)}
          disabled={disabled}
        />
      ) : null
    return (
      <>
        {input}
        {props.mode === "range" ? (
          <>
            {hidden(props.startName, r.from)}
            {hidden(props.endName, r.to)}
          </>
        ) : null}
      </>
    )
  }
  const field = (draw: (link: FieldLink) => React.ReactElement) => (
    <FieldOwner
      id={id}
      aria-label={props["aria-label"]}
      aria-labelledby={props["aria-labelledby"]}
      aria-describedby={props["aria-describedby"]}
      name={props.mode === "range" ? undefined : props.name}
      value={
        range
          ? isoRangeText(r)
          : isoDateText(value as Date | undefined, !!times)
      }
      required={required}
      disabled={disabled}
      // Khoảng ngày bắt buộc mà mới có ngày đầu.
      problem={required && r.from && !r.to ? labels.selectEnd : ""}
      onBlur={onBlur}
    >
      {draw}
    </FieldOwner>
  )

  const timeSelect = !times ? null : noTimes ? (
    <p
      role="status"
      className="flex h-(--control-height-sm) items-center text-sm text-tertiary"
    >
      {labels.noTimes}
    </p>
  ) : (
    <Select
      size="sm"
      items={timeOptions.map((t) => ({
        value: t.value,
        label: timeLabel(t.value),
      }))}
      value={time ?? null}
      onValueChange={(v) => setTime(v!)}
    >
      <SelectTrigger aria-label={labels.time} className="w-70 max-w-full">
        <ClockIcon aria-hidden="true" className="size-4 text-fg-quaternary" />
        <SelectValue placeholder={labels.selectTime} />
      </SelectTrigger>
      <SelectContent>
        {timeOptions.map((t) => (
          <SelectItem key={t.value} value={t.value} disabled={t.disabled}>
            {timeLabel(t.value)}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )

  // Chỉ ghi năm khi khoảng đang chọn không nằm trong năm nay.
  const thisYear = [dr.from, dr.to].every(
    (d) => !d || d.getFullYear() === today.getFullYear()
  )
  const short = new Intl.DateTimeFormat(locale, {
    month: "short",
    day: "numeric",
    year: thisYear ? undefined : "numeric",
  })

  const sheet = (link: FieldLink) => (
    <DrawerContent
      type="sheet"
      data-slot="date-picker-content"
      className={cn("print:hidden", range && "h-180")}
      onFocus={link.frame.onFocus}
      onBlur={link.frame.onBlur}
      finalFocus={() => focusIsFree() && button.current}
    >
      {range ? (
        <>
          <DrawerHeader divider={false}>
            <DrawerTitle>{selectText}</DrawerTitle>
          </DrawerHeader>
          {presets &&
          props.mode === "range" &&
          (props.presets || presentation === "auto") ? (
            <div className="shrink-0 px-2xl pb-md">
              <ChipGroup
                layout="scroll"
                aria-label={labels.ranges}
                value={activePreset ? [activePreset.label] : []}
                onValueChange={([name]) =>
                  applyPreset(
                    presets.find((p) => p.label === name) ?? activePreset!
                  )
                }
              >
                {presets.map((p) => (
                  <Chip key={p.label} value={p.label}>
                    {presetLabel(p)}
                  </Chip>
                ))}
              </ChipGroup>
            </div>
          ) : null}
          <MonthScroll
            {...calendar}
            {...sheetYears}
            at={month}
            selected={dr}
            onSelect={setDraft}
          />
          <DrawerFooter layout="end" className="items-center">
            {/* Hai dòng cao 48 (Figma) trong chân 77: lấn 2 px vào lề trên, dưới. */}
            <div
              aria-live="polite"
              className="-my-xxs me-auto flex min-h-12 min-w-0 flex-col justify-center text-sm text-tertiary"
            >
              {dr.from ? (
                <>
                  <span>
                    {short.format(dr.from)}
                    {dr.to ? ` – ${short.format(dr.to)}` : null}
                  </span>
                  <span className="text-lg font-semibold text-primary">
                    {dr.to
                      ? labels.days(daysBetween(dr.from, dr.to))
                      : labels.selectEnd}
                  </span>
                </>
              ) : (
                labels.noDates
              )}
            </div>
            <Button size="lg" disabled={!dr.from || !ready} onClick={apply}>
              {labels.apply}
            </Button>
          </DrawerFooter>
        </>
      ) : (
        <SingleSheet
          labels={labels}
          calendar={{
            ...calendar,
            selected: draft as Date | undefined,
            onSelect: pickDate,
          }}
          month={month}
          onMonthChange={setMonth}
          {...sheetYears}
          locale={locale}
          onApply={ready ? apply : undefined}
          onCancel={() => setOpen(false)}
        >
          {timeSelect}
        </SingleSheet>
      )}
    </DrawerContent>
  )

  const dateField = (className: string) => (
    <>
      <DateInput
        size="sm"
        locale={locale}
        aria-label={labels.date}
        value={draft as Date | undefined}
        onValueChange={(d) => {
          pickDate(d)
          if (d) setMonth(d)
        }}
        invalid={blocked(draft as Date | undefined)}
        className={className}
      />
      <Button
        size="sm"
        hierarchy="secondary"
        disabled={!knownToday || blocked(today)}
        onClick={() => {
          pickDate(today)
          setMonth(today)
        }}
      >
        {labels.today}
      </Button>
    </>
  )

  const panel =
    times && tablet ? (
      <div className="flex flex-col">
        <div className="flex">
          <Calendar
            {...calendar}
            selected={draft as Date | undefined}
            onSelect={pickDate}
            month={month}
            onMonthChange={setMonth}
            className="px-4xl py-3xl"
          />
          <div className="relative w-50 border-s border-secondary">
            {/* absolute: chiều cao cột theo lịch, danh sách giờ dài thì cuộn. */}
            <div className="absolute inset-0 flex flex-col">
              <h3
                id={timesId}
                className="px-2xl pt-6.5 pb-2xl text-center text-sm font-semibold text-secondary"
              >
                {labels.availableTimes}
              </h3>
              {noTimes ? (
                <p
                  role="status"
                  className="px-2xl text-center text-sm text-tertiary"
                >
                  {labels.noTimes}
                </p>
              ) : (
                <ScrollArea
                  aria-label={labels.availableTimes}
                  className="flex-1 mask-b-from-[calc(100%-4rem)] forced-colors:mask-none [&_[data-slot=scroll-area-scrollbar]]:bg-transparent [&_[data-slot=scroll-area-scrollbar]]:shadow-none"
                >
                  <TimeSlotGroup
                    type="column"
                    aria-labelledby={timesId}
                    value={time ?? null}
                    onValueChange={(v) => setTime(v as string)}
                    className="ps-3xl pe-md pt-xxs pb-16 *:gap-sm"
                  >
                    {timeOptions.map((t) => (
                      <TimeSlot
                        key={t.value}
                        value={t.value}
                        disabled={t.disabled}
                        className="scroll-mt-xs scroll-mb-16"
                        ref={
                          t.value === time
                            ? (el: HTMLElement | null) =>
                                el?.scrollIntoView?.({ block: "nearest" })
                            : undefined
                        }
                      >
                        {timeLabel(t.value)}
                      </TimeSlot>
                    ))}
                  </TimeSlotGroup>
                </ScrollArea>
              )}
            </div>
          </div>
        </div>
        <div className="sticky bottom-[min(0px,var(--stick))] z-1 flex items-center justify-between gap-xl bg-primary p-2xl shadow-[inset_0_1px_0_var(--color-border-secondary)] forced-colors:border-t">
          <div className="flex items-center gap-xl">{dateField("w-32")}</div>
          <div className="flex items-center gap-xl">{footerButtons}</div>
        </div>
      </div>
    ) : (
      <div className="flex">
        {presets && wide ? (
          <ul
            aria-label={labels.ranges}
            className="flex w-38 shrink-0 flex-col gap-xxs border-e border-secondary p-xl"
          >
            {presets.map((p) => {
              const on = activePreset === p
              return (
                <li key={p.label}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => applyPreset(p)}
                    className={cn(
                      "flex h-9 w-full cursor-pointer items-center rounded-md px-xl text-start text-sm font-medium text-secondary outline-none",
                      "transition-colors duration-100 hover:bg-primary-hover focus-visible:shadow-focus-ring motion-reduce:transition-none",
                      on && "forced-highlight bg-secondary text-secondary-hover"
                    )}
                  >
                    {presetLabel(p)}
                  </button>
                </li>
              )
            })}
          </ul>
        ) : null}
        <div className="flex min-w-0 flex-col">
          {range ? (
            <Calendar
              {...calendar}
              mode="range"
              numberOfMonths={wide ? 2 : 1}
              selected={dr}
              onSelect={setDraft}
              month={month}
              onMonthChange={setMonth}
              className="gap-0 *:data-[slot=calendar-month]:w-[calc(var(--cell-size)*var(--calendar-columns)+3rem)] *:data-[slot=calendar-month]:px-4xl *:data-[slot=calendar-month]:py-3xl [&>[data-slot=calendar-month]+[data-slot=calendar-month]]:shadow-[inset_1px_0_0_var(--color-border-secondary)] rtl:[&>[data-slot=calendar-month]+[data-slot=calendar-month]]:shadow-[inset_-1px_0_0_var(--color-border-secondary)] forced-colors:[&>[data-slot=calendar-month]+[data-slot=calendar-month]]:border-s"
            />
          ) : (
            <div className="flex flex-col gap-2xl px-4xl py-3xl">
              <Calendar
                {...calendar}
                selected={draft as Date | undefined}
                onSelect={pickDate}
                month={month}
                onMonthChange={setMonth}
              />
              <div className="flex w-0 min-w-full flex-col gap-xl">
                <div className="flex items-center gap-xl">
                  {dateField("flex-1")}
                </div>
                {timeSelect}
              </div>
            </div>
          )}
          <div
            className={cn(
              // Màn thấp (điện thoại xoay ngang): lịch cuộn, chân có nút Apply luôn thấy.
              "sticky bottom-[min(0px,var(--stick))] z-1 flex w-0 min-w-full items-center gap-xl bg-primary p-2xl shadow-[inset_0_1px_0_var(--color-border-secondary)] forced-colors:border-t",
              range &&
                "flex-col items-stretch desktop:flex-row desktop:items-center desktop:justify-between"
            )}
          >
            {range ? (
              <>
                <div className="flex items-center gap-md *:data-date-input:flex-1 desktop:*:data-date-input:w-50 desktop:*:data-date-input:flex-none">
                  <DateInput
                    size="sm"
                    locale={locale}
                    aria-label={labels.start}
                    value={dr.from}
                    onValueChange={(d) => {
                      setDraft({
                        from: d,
                        to: d && dr.to && dr.to >= d ? dr.to : undefined,
                      })
                      if (d) setMonth(d)
                    }}
                    invalid={blocked(dr.from)}
                  />
                  <span aria-hidden className="text-md text-quaternary">
                    –
                  </span>
                  <DateInput
                    size="sm"
                    locale={locale}
                    aria-label={labels.end}
                    value={dr.to}
                    onValueChange={(d) =>
                      setDraft(
                        !d || (dr.from && d >= dr.from)
                          ? { from: dr.from, to: d }
                          : { from: d, to: undefined }
                      )
                    }
                    invalid={blocked(dr.to)}
                  />
                </div>
                {presets && !wide ? (
                  <Select
                    size="sm"
                    items={presets.map((p) => ({
                      value: p.label,
                      label: presetLabel(p),
                    }))}
                    value={activePreset?.label ?? null}
                    onValueChange={(v) => {
                      const p = presets.find((x) => x.label === v)
                      if (p) applyPreset(p)
                    }}
                  >
                    <SelectTrigger aria-label={labels.ranges}>
                      <SelectValue placeholder={labels.selectRange} />
                    </SelectTrigger>
                    <SelectContent>
                      {presets.map((p) => (
                        <SelectItem key={p.label} value={p.label}>
                          {presetLabel(p)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                ) : null}
                <div className="flex justify-end gap-xl">{footerButtons}</div>
              </>
            ) : (
              footerButtons
            )}
          </div>
        </div>
      </div>
    )
  // Viền vẽ trên nội dung: chân bảng có nền riêng nên không che mất nó.
  const shell =
    "flex flex-col overflow-hidden rounded-2xl bg-primary text-sm text-primary shadow-xl outline-none after:pointer-events-none after:absolute after:inset-0 after:z-2 after:rounded-[inherit] after:inset-ring after:inset-ring-(--color-border-secondary-alt)"
  const body = (
    <div
      className={cn(
        // Chân bảng cao --foot (một, hai, ba hàng). Ngoài chân còn từ 10rem cho lịch thì --stick dương: chân đứng yên, vùng cuộn
        // chừa chỗ cho nó để phần tử đang focus không nằm bên dưới. Thấp hơn nữa (phóng to 400%, bàn phím ảo trên máy nằm
        // ngang) thì --stick âm: chân cuộn cùng lịch.
        "min-h-0 scroll-pb-[clamp(0px,var(--stick),var(--foot))] overflow-x-hidden overflow-y-auto [--stick:calc((var(--room)-var(--foot)-10rem)*99)]",
        !range || wide
          ? "[--foot:--spacing(17)]"
          : presets
            ? "[--foot:--spacing(41)]"
            : "[--foot:--spacing(29)]"
      )}
    >
      {panel}
    </div>
  )
  // Mở ra là đứng ở ngày đang chọn (chưa chọn thì hôm nay), phím mũi tên đi được ngay: mẫu hộp chọn ngày của WAI-ARIA. Mở bằng chạm
  // thì focus nằm ở khung, như mọi phần nổi của Base UI.
  const firstFocus = (openedBy: string) =>
    openedBy === "touch"
      ? popup.current
      : (popup.current?.querySelector<HTMLElement>(
          '[data-day][tabindex="0"]'
        ) ?? true)

  if (presentation === "sheet") {
    return field((link) => (
      <Drawer side="bottom" open={open} onOpenChange={setOpen}>
        <DrawerTrigger {...opener(link)} />
        {formInputs(link)}
        {sheet(link)}
      </Drawer>
    ))
  }

  if (presentation === "modal") {
    return field((link) => (
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger {...opener(link)} />
        {formInputs(link)}
        <DialogPortal>
          <DialogOverlay />
          <DialogViewport>
            <DialogPrimitive.Popup
              ref={popup}
              initialFocus={firstFocus}
              data-slot="date-picker-content"
              aria-label={dialogLabel}
              onFocus={link.frame.onFocus}
              onBlur={link.frame.onBlur}
              className={cn(
                shell,
                // w-max: khung neo ở giữa màn nên trình duyệt chỉ tính nửa bề ngang màn cho nó.
                "fixed left-1/2 z-50 w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 -translate-y-1/2 print:hidden",
                VISIBLE_CENTER,
                VISIBLE_MAX_HEIGHT,
                "[--room:calc(var(--visible-height,100dvh)-2rem)]",
                "transition-[opacity,scale] duration-150 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none"
              )}
            >
              {body}
            </DialogPrimitive.Popup>
          </DialogViewport>
        </DialogPortal>
      </Dialog>
    ))
  }

  return field((link) => (
    <>
      <Popover open={open && frame === "dropdown"} onOpenChange={setOpen}>
        <PopoverTrigger {...opener(link)} aria-expanded={open} />
        {formInputs(link)}
        <PopoverContent
          ref={popup}
          initialFocus={firstFocus}
          align={align ?? (link.linked ? "start" : "end")}
          sticky
          data-slot="date-picker-content"
          aria-label={dialogLabel}
          onFocus={link.frame.onFocus}
          onBlur={link.frame.onBlur}
          className={cn(
            shell,
            "max-h-(--available-height) w-auto max-w-[calc(100vw-2rem)] gap-0 border-0 p-0 [--room:var(--available-height)]"
          )}
        >
          {body}
        </PopoverContent>
      </Popover>
      {/* Nút mở là của Popover ở cả hai khung: khung đổi theo cỡ màn hình mà nút không bị dựng lại. */}
      {presentation === "auto" ? (
        <Drawer
          side="bottom"
          open={open && frame === "sheet"}
          onOpenChange={setOpen}
        >
          {sheet(link)}
        </Drawer>
      ) : null}
    </>
  ))
}

export { DatePicker, DEFAULT_PRESETS as DATE_PICKER_PRESETS }
export type {
  TimeOption as DatePickerTime,
  DatePickerProps,
  DateRange,
  Preset as DatePickerPreset,
}
