"use client"

import * as React from "react"

import { SAMPLE } from "@/lib/color-samples"
import {
  dateLocale,
  isoDateText,
  isoRangeText,
} from "@/registry/healing/lib/time"
import { Calendar } from "@/registry/healing/ui/calendar"
import { ColorInput } from "@/registry/healing/ui/color-input"
import { ColorPicker } from "@/registry/healing/ui/color-picker"
import { DateInput } from "@/registry/healing/ui/date-input"
import { DatePicker } from "@/registry/healing/ui/date-picker"
import { DayPlanner } from "@/registry/healing/ui/day-planner"
import { DirectionProvider } from "@/registry/healing/ui/direction"
import { EventCalendar } from "@/registry/healing/ui/event-calendar"
import { GanttChart } from "@/registry/healing/ui/gantt-chart"
import { CalendarHeatmap } from "@/registry/healing/ui/heatmap"
import { InputOTP } from "@/registry/healing/ui/input-otp"
import { NumberInput } from "@/registry/healing/ui/number-input"
import {
  Questionnaire,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireItem,
  QuestionnaireTitle,
} from "@/registry/healing/ui/questionnaire"
import { ResourceSchedule } from "@/registry/healing/ui/resource-schedule"
import { SliderField } from "@/registry/healing/ui/slider-field"
import { TimePicker } from "@/registry/healing/ui/time-picker"
import { TimeSlotPicker } from "@/registry/healing/ui/time-slot-picker"

// Trang thử của tests/digits.spec.ts: gõ chữ số của bàn phím tiếng Ả Rập, Ba Tư, Nhật vào các ô tự đọc số; lịch và giờ viết
// theo tiếng Ả Rập, Ba Tư, Do Thái, Thái trong trang viết từ phải sang trái.

const TODAY = new Date(2026, 9, 13)
const DAY = new Date(2026, 9, 8)
const at = (day: number, hour: number, minute = 0) =>
  new Date(2026, 9, day, hour, minute)

const EVENTS = [
  {
    id: "1",
    title: "مراجعة التصميم",
    start: at(8, 9, 30),
    end: at(8, 10, 30),
    resourceId: "a",
  },
  {
    id: "2",
    title: "غداء الفريق",
    start: at(10, 12),
    end: at(10, 13),
    resourceId: "a",
  },
]
const BUSY = [9, 10, 11, 14, 16].map((hour) => ({
  id: String(hour),
  title: "اجتماع",
  start: at(8, hour),
  end: at(8, hour + 1),
}))
const ROOMS = [{ id: "a", name: "القاعة الكبرى" }]
const TASKS = [
  { id: "1", name: "البحث", start: at(3, 0), end: at(14, 0) },
  { id: "2", name: "التصميم", start: at(12, 0), end: at(28, 0) },
]
const SLOTS = [at(8, 9), at(8, 10, 30), at(10, 14)].map((start) => ({ start }))
const VISITS = [
  { date: "2026-08-03", value: 4 },
  { date: "2026-09-21", value: 9 },
  { date: "2026-10-08", value: 2 },
]

type Shown = string | number | undefined
/** Ô gõ kèm giá trị nơi dùng nhận được. */
function Typed({
  children,
}: {
  children: (show: (value: Shown) => void) => React.ReactNode
}) {
  const [value, setValue] = React.useState<Shown>()
  return (
    <>
      {children(setValue)}
      <output className="text-sm text-tertiary">{value}</output>
    </>
  )
}

function Code(props: Partial<React.ComponentProps<typeof InputOTP>>) {
  return (
    <Typed>
      {(show) => (
        <InputOTP
          length={4}
          aria-label="Code"
          onValueChange={show}
          {...props}
        />
      )}
    </Typed>
  )
}

const CASES: Record<string, React.ReactNode> = {
  "date ar": (
    <Typed>
      {(show) => (
        <DateInput
          aria-label="Date"
          locale="ar-EG"
          onValueChange={(d) => show(isoDateText(d))}
        />
      )}
    </Typed>
  ),
  "date sa": <DateInput aria-label="Date" locale="ar-SA" defaultValue={DAY} />,
  "date fa": <DateInput aria-label="Date" locale="fa-IR" defaultValue={DAY} />,
  "date he": <DateInput aria-label="Date" locale="he-IL" defaultValue={DAY} />,
  "date time ar": (
    <Typed>
      {(show) => (
        <DateInput
          aria-label="Date"
          locale="ar-EG"
          showTime
          onValueChange={(d) => show(isoDateText(d, true))}
        />
      )}
    </Typed>
  ),
  time: (
    <Typed>
      {(show) => (
        <TimePicker
          aria-label="Time"
          format="24h"
          defaultValue="08:00"
          onValueChange={(v) => show(v ?? "")}
        />
      )}
    </Typed>
  ),
  slider: (
    <Typed>
      {(show) => (
        <SliderField
          label="Balance"
          min={-100}
          max={100}
          step={0.5}
          defaultValue={10}
          onValueChange={show}
        />
      )}
    </Typed>
  ),
  "color rgb": (
    <Typed>
      {(show) => (
        <ColorPicker
          aria-label="Color"
          defaultValue={SAMPLE.blue}
          formats={["rgb"]}
          onValueChange={show}
        />
      )}
    </Typed>
  ),
  "color code": (
    <Typed>
      {(show) => (
        <ColorInput
          aria-label="Color code"
          defaultValue={SAMPLE.blue}
          onValueChange={show}
        />
      )}
    </Typed>
  ),
  code: <Code />,
  "code letters": <Code validationType="alphanumeric" />,
  "code any": <Code validationType="none" />,
  "code required": (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        const form = e.currentTarget
        form.dataset.sent = String(new FormData(form).get("code"))
      }}
    >
      <Code name="code" required />
      <button type="submit">Send</button>
    </form>
  ),
  number: (
    <Typed>
      {(show) => (
        <NumberInput aria-label="Guests" onValueChange={(n) => show(n ?? "")} />
      )}
    </Typed>
  ),
  questions: (
    <Typed>
      {(show) => (
        <Questionnaire
          items={[{ name: "plan" }]}
          shortcuts
          onComplete={(answers) => show(answers.plan?.join())}
        >
          <QuestionnaireItem name="plan">
            <QuestionnaireTitle>Which plan?</QuestionnaireTitle>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="basic">Basic</QuestionnaireChoice>
              <QuestionnaireChoice value="team">Team</QuestionnaireChoice>
              <QuestionnaireChoice value="business">
                Business
              </QuestionnaireChoice>
            </QuestionnaireChoices>
          </QuestionnaireItem>
        </Questionnaire>
      )}
    </Typed>
  ),
  "calendar ar": (
    <Calendar
      locale="ar-EG"
      weekStartsOn={6}
      showWeekNumber
      selected={DAY}
      today={TODAY}
    />
  ),
  "calendar ar latin": (
    <Calendar
      locale="ar-EG-u-nu-latn"
      weekStartsOn={6}
      selected={DAY}
      today={TODAY}
    />
  ),
  // Trình duyệt cũ lấy lịch Hồi giáo cho ar-SA.
  "calendar hijri": (
    <Calendar
      locale="ar-SA-u-ca-islamic-umalqura"
      weekStartsOn={0}
      selected={DAY}
      today={TODAY}
      dayContent={() => "•"}
    />
  ),
  "calendar fa": (
    <Calendar locale="fa-IR" weekStartsOn={6} selected={DAY} today={TODAY} />
  ),
  "calendar he": (
    <Calendar locale="he-IL" weekStartsOn={0} selected={DAY} today={TODAY} />
  ),
  "calendar th": (
    <Calendar locale="th-TH" weekStartsOn={0} selected={DAY} today={TODAY} />
  ),
  "picker ar": (
    <Typed>
      {(show) => (
        <DatePicker
          mode="range"
          locale="ar-EG"
          weekStartsOn={6}
          today={TODAY}
          aria-label="Stay"
          onValueChange={(r) => show(isoRangeText(r))}
        />
      )}
    </Typed>
  ),
  "picker monday": (
    <Typed>
      {(show) => (
        <DatePicker
          mode="range"
          today={TODAY}
          aria-label="Stay"
          onValueChange={(r) => show(isoRangeText(r))}
        />
      )}
    </Typed>
  ),
  "picker sheet fa": (
    <DatePicker
      presentation="sheet"
      locale="fa-IR"
      weekStartsOn={6}
      defaultValue={DAY}
      today={TODAY}
      aria-label="Birthday"
    />
  ),
  "picker sheet range": (
    <DatePicker
      mode="range"
      presentation="sheet"
      locale="ar-EG"
      weekStartsOn={6}
      today={TODAY}
      aria-label="Stay"
    />
  ),
  "events month": (
    <EventCalendar
      events={EVENTS}
      locale="ar-EG"
      weekStartsOn={6}
      defaultDate={DAY}
      today={TODAY}
      className="w-240"
    />
  ),
  // Khung hẹp như điện thoại: ngày đông việc ghi "+N" dưới ba chấm.
  "events phone": (
    <EventCalendar
      events={BUSY}
      locale="ar-EG"
      weekStartsOn={6}
      defaultDate={DAY}
      today={TODAY}
      className="w-88"
    />
  ),
  "events week": (
    <EventCalendar
      events={EVENTS}
      locale="fa-IR"
      weekStartsOn={6}
      defaultView="week"
      defaultDate={DAY}
      today={TODAY}
      className="w-240"
    />
  ),
  "events agenda": (
    <EventCalendar
      events={EVENTS}
      locale="ar-EG"
      defaultView="agenda"
      defaultDate={DAY}
      today={TODAY}
      className="w-240"
    />
  ),
  planner: (
    <DayPlanner
      events={EVENTS}
      locale="ar-EG"
      weekStartsOn={6}
      defaultDate={DAY}
      today={TODAY}
      className="w-96"
    />
  ),
  slots: (
    <div className="w-96">
      <TimeSlotPicker
        slots={SLOTS}
        locale="ar-EG"
        weekStartsOn={6}
        today={TODAY}
      />
    </div>
  ),
  schedule: (
    <ResourceSchedule
      resources={ROOMS}
      events={EVENTS}
      scale="days"
      date={DAY}
      locale="ar-EG"
      weekStartsOn={6}
      today={TODAY}
      className="w-240"
    />
  ),
  gantt: (
    <GanttChart
      tasks={TASKS}
      locale="fa-IR"
      weekStartsOn={6}
      today={TODAY}
      className="w-240"
    />
  ),
  heatmap: (
    <CalendarHeatmap
      label="Visits"
      data={VISITS}
      locale="fa-IR"
      weekStartsOn={6}
      className="w-120"
    />
  ),
  locales: (
    <output>{["fa-IR", "ar-EG", "th-TH"].map(dateLocale).join(" ")}</output>
  ),
}

export default function DigitsReview() {
  return (
    <DirectionProvider direction="rtl">
      <div dir="rtl" className="flex flex-col gap-4xl p-xl tablet:p-4xl">
        <h1 dir="ltr" className="text-lg font-semibold text-primary">
          Digits, calendars and week starts of other languages
        </h1>
        <div className="flex flex-wrap items-start gap-4xl">
          {Object.entries(CASES).map(([name, content]) => (
            <figure
              key={name}
              data-case={name}
              className="flex max-w-full min-w-0 flex-col gap-md rounded-lg p-xl inset-ring inset-ring-(--color-border-secondary)"
            >
              <figcaption dir="ltr" className="text-xs text-tertiary">
                {name}
              </figcaption>
              {content}
            </figure>
          ))}
        </div>
      </div>
    </DirectionProvider>
  )
}
