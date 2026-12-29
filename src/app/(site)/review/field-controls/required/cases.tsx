"use client"

import * as React from "react"
import TextAlignCenterIcon from "@healing-icons/react/outline/text-align-center"
import TextAlignLeftIcon from "@healing-icons/react/outline/text-align-left"

import { Calendar, type DateRange } from "@/registry/healing/ui/calendar"
import { Checkbox } from "@/registry/healing/ui/checkbox"
import { Chip, ChipGroup } from "@/registry/healing/ui/chip"
import {
  ColorSwatchGroup,
  ColorSwatchGroupItem,
} from "@/registry/healing/ui/color-swatch-group"
import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/registry/healing/ui/combobox"
import { DateInput } from "@/registry/healing/ui/date-input"
import { DatePicker } from "@/registry/healing/ui/date-picker"
import { FieldItem, FieldLabel } from "@/registry/healing/ui/field"
import { ImageFillPicker } from "@/registry/healing/ui/image-fill-picker"
import {
  InlineField,
  InlineFieldInput,
} from "@/registry/healing/ui/inline-field"
import { Input } from "@/registry/healing/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/registry/healing/ui/input-group"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/registry/healing/ui/input-otp"
import { NativeSelect } from "@/registry/healing/ui/native-select"
import { NumberInput } from "@/registry/healing/ui/number-input"
import { RadioGroup, RadioGroupItem } from "@/registry/healing/ui/radio-group"
import { RatingInput } from "@/registry/healing/ui/rating"
import { RichTextEditor } from "@/registry/healing/ui/rich-text-editor"
import { SearchBar } from "@/registry/healing/ui/search-bar"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/healing/ui/segmented-control"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/healing/ui/select"
import { Switch } from "@/registry/healing/ui/switch"
import { TagInput } from "@/registry/healing/ui/tag-input"
import { Textarea } from "@/registry/healing/ui/textarea"
import { TimePicker } from "@/registry/healing/ui/time-picker"
import { TimeSlot, TimeSlotGroup } from "@/registry/healing/ui/time-slot"
import { TimeSlotPicker } from "@/registry/healing/ui/time-slot-picker"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/registry/healing/ui/toggle-group"

// Mọi loại ô bắt buộc, chưa có giá trị: cho trang này và trang form-reset/required.

const CITIES = ["Hanoi", "Hue", "Da Nang"]
const OCTOBER = new Date(2026, 9, 1)
const TODAY = new Date(2026, 9, 8)

function OneDay() {
  const [day, setDay] = React.useState<Date>()
  return (
    <Calendar
      required
      defaultMonth={OCTOBER}
      today={TODAY}
      selected={day}
      onSelect={setDay}
    />
  )
}

function SomeDays() {
  const [range, setRange] = React.useState<DateRange>({})
  return (
    <Calendar
      required
      mode="range"
      defaultMonth={OCTOBER}
      today={TODAY}
      selected={range}
      onSelect={setRange}
    />
  )
}

export const CASES: Record<string, React.ReactNode> = {
  input: <Input required />,
  "input-group": (
    <InputGroup>
      <InputGroupAddon>
        <InputGroupText>https://</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput required />
    </InputGroup>
  ),
  textarea: <Textarea required />,
  "number-input": <NumberInput required />,
  "inline-field": (
    <InlineField label="Name">
      <InlineFieldInput required />
    </InlineField>
  ),
  "input-otp": (
    <InputOTP length={2} required>
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
      </InputOTPGroup>
    </InputOTP>
  ),
  "search-bar": <SearchBar required />,
  "tag-input": <TagInput required />,
  "native-select": (
    <NativeSelect required defaultValue="">
      <option value="">Choose</option>
      <option value="a">A</option>
    </NativeSelect>
  ),
  select: (
    <Select required items={{ a: "A", b: "B" }}>
      <SelectTrigger>
        <SelectValue placeholder="Choose" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="a">A</SelectItem>
        <SelectItem value="b">B</SelectItem>
      </SelectContent>
    </Select>
  ),
  combobox: (
    <Combobox required items={CITIES}>
      <ComboboxInput placeholder="Search" />
      <ComboboxContent>
        <ComboboxList>
          {(city: string) => (
            <ComboboxItem key={city} value={city}>
              {city}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
  "date-input": <DateInput required />,
  "date-input-time": <DateInput required showTime />,
  "date-input-range": <DateInput required mode="range" />,
  "date-picker": <DatePicker required today={TODAY} />,
  "date-picker-range": <DatePicker required mode="range" today={TODAY} />,
  "time-picker": <TimePicker required />,
  "rating-input": <RatingInput required />,
  "segmented-control": (
    <SegmentedControl required>
      <SegmentedControlItem value="day">Day</SegmentedControlItem>
      <SegmentedControlItem value="week">Week</SegmentedControlItem>
    </SegmentedControl>
  ),
  "color-swatch-group": (
    <ColorSwatchGroup required>
      <ColorSwatchGroupItem
        value="blue"
        name="Blue"
        color="var(--color-utility-blue-600)"
      />
      <ColorSwatchGroupItem
        value="red"
        name="Red"
        color="var(--color-utility-red-600)"
      />
    </ColorSwatchGroup>
  ),
  "time-slot-group": (
    <TimeSlotGroup required>
      <TimeSlot value="09:00">9:00 AM</TimeSlot>
      <TimeSlot value="09:30">9:30 AM</TimeSlot>
    </TimeSlotGroup>
  ),
  "time-slot-picker": (
    <TimeSlotPicker
      required
      slots={[
        { start: new Date(2026, 9, 9, 9, 0), disabled: true },
        { start: new Date(2026, 9, 9, 9, 30) },
      ]}
      today={TODAY}
    />
  ),
  calendar: <OneDay />,
  "calendar-range": <SomeDays />,
  "radio-group": (
    <RadioGroup required>
      <FieldItem>
        <RadioGroupItem value="a" />
        <FieldLabel>Plan A</FieldLabel>
      </FieldItem>
      <FieldItem>
        <RadioGroupItem value="b" />
        <FieldLabel>Plan B</FieldLabel>
      </FieldItem>
    </RadioGroup>
  ),
  "toggle-group": (
    <ToggleGroup required>
      <ToggleGroupItem
        value="left"
        icon={<TextAlignLeftIcon />}
        accessibleLabel="Left"
      />
      <ToggleGroupItem
        value="center"
        icon={<TextAlignCenterIcon />}
        accessibleLabel="Center"
      />
    </ToggleGroup>
  ),
  "chip-group": (
    <ChipGroup required multiple>
      <Chip value="news">News</Chip>
      <Chip value="tips">Tips</Chip>
    </ChipGroup>
  ),
  checkbox: <Checkbox required />,
  switch: <Switch required />,
  "image-fill-picker": <ImageFillPicker required />,
  "rich-text-editor": <RichTextEditor required />,
}
