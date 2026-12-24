"use client"

import * as React from "react"

import { FormRow } from "@/registry/healing/blocks/form-section-01/components/form-row"
import { SectionFooter } from "@/registry/healing/blocks/form-section-01/components/section-footer"
import { Button } from "@/registry/healing/ui/button"
import {
  ButtonGroup,
  ButtonGroupItem,
} from "@/registry/healing/ui/button-group"
import { ChoiceCard } from "@/registry/healing/ui/choice-card"
import { DateInput } from "@/registry/healing/ui/date-input"
import { Field, FieldError, FieldLabel } from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"
import { Link } from "@/registry/healing/ui/link"
import { SectionHeader } from "@/registry/healing/ui/page-header"
import { RadioGroup, RadioGroupItem } from "@/registry/healing/ui/radio-group"
import { Textarea } from "@/registry/healing/ui/textarea"
import { TimePicker } from "@/registry/healing/ui/time-picker"

// Biểu mẫu sửa một sự kiện. Lưu vào sản phẩm ở onSubmit; Cancel vẽ lại các trường từ giá trị đã lưu (mọi loại trường, kể cả ô giờ).

const EVENT = {
  name: "Healing UI meetup",
  about: "An evening of short talks on design systems, then food and drinks.",
  date: new Date(2027, 0, 20),
  starts: "18:30",
  ends: "21:00",
  visibility: "public",
}

const VISIBILITY = [
  {
    value: "public",
    title: "Public",
    description: "Anyone can find it on your events page.",
  },
  {
    value: "link",
    title: "Anyone with the link",
    description: "Hidden from your events page.",
  },
  {
    value: "private",
    title: "Private",
    description: "Only guests you invite can open it.",
  },
]

/** onEdit: chọn giờ trong menu không phát sự kiện change của form, nên báo riêng. */
function EventFields({ onEdit }: { onEdit: () => void }) {
  return (
    <>
      <FormRow
        id="details"
        title="Event details"
        description="Shown at the top of the event page."
        help="The name is also used in the email subject and in calendar invites."
      >
        <Field>
          <FieldLabel required>Event name</FieldLabel>
          <Input name="name" defaultValue={EVENT.name} required />
        </Field>
        <Field>
          <FieldLabel>Description</FieldLabel>
          <Textarea
            name="about"
            size="md"
            rows={4}
            defaultValue={EVENT.about}
          />
        </Field>
      </FormRow>
      <hr className="border-secondary" />
      <FormRow
        id="schedule"
        title="Date and time"
        description="Guests see the time in their own time zone."
        actions={
          <>
            <Link href="#calendar" hierarchy="gray">
              View calendar
            </Link>
            <Link href="#time-zone">Change time zone</Link>
          </>
        }
      >
        <div className="grid gap-2xl @2xl:grid-cols-[2fr_1fr_1fr]">
          <Field validationMode="onBlur">
            <FieldLabel required>Date</FieldLabel>
            <DateInput
              size="md"
              name="date"
              defaultValue={EVENT.date}
              required
            />
            <FieldError />
          </Field>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(10rem,1fr))] gap-2xl @2xl:contents">
            <Field validationMode="onBlur">
              <FieldLabel required>Starts</FieldLabel>
              <TimePicker
                name="starts"
                defaultValue={EVENT.starts}
                onValueChange={onEdit}
                required
              />
              <FieldError />
            </Field>
            <Field validationMode="onBlur">
              <FieldLabel>Ends</FieldLabel>
              <TimePicker
                name="ends"
                defaultValue={EVENT.ends}
                onValueChange={onEdit}
              />
              <FieldError />
            </Field>
          </div>
        </div>
      </FormRow>
      <hr className="border-secondary" />
      <FormRow
        id="visibility"
        group={false}
        title="Visibility"
        required
        description="Who can see this event."
      >
        <RadioGroup
          name="visibility"
          defaultValue={EVENT.visibility}
          required
          aria-labelledby="visibility-title"
        >
          {VISIBILITY.map(({ value, ...option }) => (
            <ChoiceCard
              key={value}
              size="sm"
              control={<RadioGroupItem value={value} />}
              {...option}
            />
          ))}
        </RadioGroup>
      </FormRow>
    </>
  )
}

export function EventForm() {
  const [version, setVersion] = React.useState(0)
  const [status, setStatus] = React.useState("")
  const edited = () => setStatus("")
  return (
    <form
      className="@container flex flex-col gap-4xl"
      onChange={edited}
      onSubmit={(event) => {
        event.preventDefault()
        setStatus("Changes saved.")
      }}
    >
      <SectionHeader
        size="md"
        title="Edit event"
        description="Guests get an email when the date or time changes."
      />
      <EventFields key={version} onEdit={edited} />
      <SectionFooter
        status={status}
        actions={
          <>
            <Button
              size="sm"
              hierarchy="secondary"
              onClick={() => {
                setVersion(version + 1)
                setStatus("Changes discarded.")
              }}
            >
              Cancel
            </Button>
            <Button type="submit" size="sm">
              Save changes
            </Button>
          </>
        }
      >
        <ButtonGroup aria-label="Event actions">
          <ButtonGroupItem>Preview</ButtonGroupItem>
          <ButtonGroupItem>Duplicate</ButtonGroupItem>
          <ButtonGroupItem>Archive</ButtonGroupItem>
        </ButtonGroup>
        <Link href="#events-help" hierarchy="gray">
          Learn more about events
        </Link>
      </SectionFooter>
    </form>
  )
}
