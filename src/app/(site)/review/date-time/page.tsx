"use client"

import * as React from "react"
import { Form } from "@base-ui/react/form"
import CircleQuestionIcon from "@healing-icons/react/outline/circle-question"

import { LabelsProvider } from "@/registry/healing/lib/labels"
import { LABELS_JA } from "@/registry/healing/lib/labels-ja"
import { LABELS_VI } from "@/registry/healing/lib/labels-vi"
import { Button } from "@/registry/healing/ui/button"
import type { DateRange } from "@/registry/healing/ui/calendar"
import { DateInput } from "@/registry/healing/ui/date-input"
import { DatePicker } from "@/registry/healing/ui/date-picker"
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/healing/ui/dialog"
import { Field, FieldError, FieldLabel } from "@/registry/healing/ui/field"
import {
  InputGroupAddon,
  InputGroupButton,
} from "@/registry/healing/ui/input-group"
import { TimePicker } from "@/registry/healing/ui/time-picker"

// Trang thử của tests/date-input.spec.ts, tests/time-picker.spec.ts và tests/date-picker.spec.ts: ô ngày, ô giờ, nút chọn ngày
// trong form, trong Dialog, khi nơi dùng đổi giá trị, và ở tiếng Việt, tiếng Nhật.

function Case({ name, children }: React.PropsWithChildren<{ name: string }>) {
  return (
    <section
      aria-label={name}
      className="flex flex-col gap-xl rounded-lg border border-secondary p-2xl"
    >
      <h2 className="text-md font-semibold">{name}</h2>
      {children}
    </section>
  )
}

function BookingFields() {
  return (
    <>
      <Field validationMode="onBlur">
        <FieldLabel>Pickup time</FieldLabel>
        <TimePicker name="pickup" required />
        <FieldError />
      </Field>
      <Field validationMode="onBlur">
        <FieldLabel>Meeting</FieldLabel>
        <DateInput showTime name="meeting" size="md" required />
        <FieldError />
      </Field>
      <Field validationMode="onBlur">
        <FieldLabel>Stay</FieldLabel>
        <DateInput
          mode="range"
          size="md"
          startName="check-in"
          endName="check-out"
          aria-label="Stay"
        />
        <FieldError />
      </Field>
      <Button type="submit">Book</Button>
    </>
  )
}

const entries = (form: HTMLFormElement) =>
  [...new FormData(form)].map(([k, v]) => `${k}=${v}`).join(" ")

function NativeForm() {
  const [sent, setSent] = React.useState("")
  return (
    <form
      className="flex flex-col gap-xl"
      onSubmit={(e) => {
        e.preventDefault()
        setSent(entries(e.currentTarget))
      }}
    >
      <BookingFields />
      <output>{sent}</output>
    </form>
  )
}

function BaseForm() {
  const [sent, setSent] = React.useState("")
  return (
    <Form
      className="flex flex-col gap-xl"
      onSubmit={(e) => {
        e.preventDefault()
        setSent(entries(e.currentTarget))
      }}
    >
      <BookingFields />
      <output>{sent}</output>
    </Form>
  )
}

const DAY = new Date(2026, 9, 8, 14, 30)

function Controlled() {
  const [day, setDay] = React.useState<Date>()
  const [moment, setMoment] = React.useState<Date>()
  const [stay, setStay] = React.useState<DateRange>()
  const [time, setTime] = React.useState<string | null>(null)
  return (
    <>
      <DateInput aria-label="Day" value={day} onValueChange={setDay} />
      <DateInput
        aria-label="Moment"
        showTime
        value={moment}
        onValueChange={setMoment}
      >
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            icon={<CircleQuestionIcon />}
            accessibleLabel="About this field"
          />
        </InputGroupAddon>
      </DateInput>
      <DateInput
        mode="range"
        aria-label="Trip"
        value={stay}
        onValueChange={setStay}
      />
      <TimePicker aria-label="Alarm" value={time} onValueChange={setTime} />
      <div className="flex gap-md">
        <Button
          hierarchy="secondary"
          onClick={() => {
            setDay(undefined)
            setMoment(undefined)
            setStay(undefined)
            setTime(null)
          }}
        >
          Clear all
        </Button>
        <Button
          hierarchy="secondary"
          onClick={() => {
            setDay(DAY)
            setMoment(DAY)
            setStay({ from: DAY, to: new Date(2026, 9, 14) })
            setTime("14:30")
          }}
        >
          Fill all
        </Button>
      </div>
      <output>
        {[
          day?.toDateString() ?? "none",
          moment?.toString().slice(0, 21) ?? "none",
          `${stay?.from?.toDateString() ?? "none"} to ${stay?.to?.toDateString() ?? "none"}`,
          time ?? "none",
        ].join(" | ")}
      </output>
    </>
  )
}

function InDialog() {
  return (
    <Dialog>
      <DialogTrigger render={<Button hierarchy="secondary" />}>
        Open dialog
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>New reminder</DialogTitle>
        </DialogHeader>
        <DialogBody className="flex flex-col gap-xl p-2xl">
          <TimePicker aria-label="Reminder time" />
          <DateInput aria-label="Reminder" showTime />
        </DialogBody>
      </DialogContent>
    </Dialog>
  )
}

const TODAY = new Date(2026, 9, 30)
const weekend = (d: Date) => d.getDay() === 0 || d.getDay() === 6

function PickerForm() {
  const [sent, setSent] = React.useState("")
  return (
    <form
      className="flex flex-wrap items-center gap-xl"
      onSubmit={(e) => {
        e.preventDefault()
        setSent(entries(e.currentTarget))
      }}
    >
      <DatePicker
        name="due"
        today={TODAY}
        defaultValue={new Date(2026, 9, 8)}
        isDateDisabled={weekend}
        fromYear={2026}
        toYear={2027}
      />
      <DatePicker
        name="call"
        today={TODAY}
        times={["09:00", "10:30"]}
        defaultValue={new Date(2026, 9, 8, 10, 30)}
      />
      <DatePicker
        mode="range"
        startName="check-in"
        endName="check-out"
        today={TODAY}
        isDateDisabled={weekend}
        defaultValue={{
          from: new Date(2026, 9, 3, 15),
          to: new Date(2026, 9, 14, 11),
        }}
      />
      <DatePicker name="off" today={TODAY} defaultValue={TODAY} disabled />
      <Button type="submit">Send</Button>
      <output>{sent}</output>
    </form>
  )
}

function ControlledPickers() {
  const [day, setDay] = React.useState<Date>()
  const [stay, setStay] = React.useState<DateRange>()
  return (
    <div className="flex flex-wrap gap-xl">
      <DatePicker today={TODAY} value={day} onValueChange={setDay} />
      <DatePicker
        mode="range"
        today={TODAY}
        value={stay}
        onValueChange={setStay}
      />
      <Button
        hierarchy="secondary"
        onClick={() => {
          setDay(undefined)
          setStay(undefined)
        }}
      >
        Clear dates
      </Button>
    </div>
  )
}

export default function Page() {
  return (
    <div className="mx-auto flex max-w-144 flex-col gap-4xl p-4xl">
      <h1 className="text-xl font-semibold">Date and time fields</h1>
      <Case name="Native form">
        <NativeForm />
      </Case>
      <Case name="Base UI form">
        <BaseForm />
      </Case>
      <Case name="Controlled">
        <Controlled />
      </Case>
      <Case name="Dialog">
        <InDialog />
      </Case>
      <Case name="Date picker form">
        <PickerForm />
      </Case>
      <Case name="Date picker controlled">
        <ControlledPickers />
      </Case>
      <Case name="Date picker edges">
        <div className="flex justify-end">
          <DatePicker today={TODAY} />
        </div>
        <Field>
          <FieldLabel>Due date</FieldLabel>
          <DatePicker today={TODAY} />
        </Field>
        <Field>
          <FieldLabel>Reminder</FieldLabel>
          <DatePicker today={TODAY} align="end" />
        </Field>
      </Case>
      <Case name="Date picker sheet">
        <div className="flex flex-wrap gap-xl">
          <DatePicker
            presentation="sheet"
            today={TODAY}
            placeholder="Date and time"
            times={["09:00", "10:30"]}
            fromYear={2025}
            toYear={2027}
          />
          <DatePicker
            presentation="sheet"
            mode="range"
            today={TODAY}
            isDateDisabled={weekend}
            hasEvent={(d) => d.getDate() === 1}
            fromYear={2026}
            toYear={2026}
            placeholder="One year"
          />
          <DatePicker
            presentation="sheet"
            mode="range"
            presets
            today={TODAY}
            defaultValue={{
              from: new Date(2025, 0, 1),
              to: new Date(2025, 11, 31, 23),
            }}
          />
        </div>
      </Case>
      <Case name="Date picker auto">
        <div className="flex flex-wrap gap-xl">
          <DatePicker presentation="auto" today={TODAY} placeholder="Day" />
          <DatePicker presentation="auto" mode="range" today={TODAY} />
        </div>
      </Case>
      <Case name="Vietnamese">
        <LabelsProvider locale="vi-VN" labels={LABELS_VI}>
          <TimePicker aria-label="Giờ hẹn" />
          <DateInput aria-label="Ngày hẹn" showTime />
          <div className="flex flex-wrap gap-xl">
            <DatePicker presentation="sheet" today={TODAY} />
            <DatePicker
              presentation="sheet"
              mode="range"
              presets
              today={TODAY}
            />
          </div>
        </LabelsProvider>
      </Case>
      <Case name="Japanese">
        <LabelsProvider locale="ja-JP" labels={LABELS_JA}>
          <TimePicker aria-label="予約時刻" format="12h" />
          <DateInput aria-label="予約日" showTime />
          <div className="flex flex-wrap gap-xl">
            <DatePicker presentation="sheet" today={TODAY} />
            <DatePicker
              presentation="sheet"
              mode="range"
              presets
              today={TODAY}
            />
          </div>
        </LabelsProvider>
      </Case>
    </div>
  )
}
