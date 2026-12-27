"use client"

import * as React from "react"
import TextAlignCenterIcon from "@healing-icons/react/outline/text-align-center"
import TextAlignLeftIcon from "@healing-icons/react/outline/text-align-left"
import TextAlignRightIcon from "@healing-icons/react/outline/text-align-right"

import { SAMPLE, SAVED_COLORS } from "@/lib/color-samples"
import { Calendar, type DateRange } from "@/registry/healing/ui/calendar"
import { Checkbox } from "@/registry/healing/ui/checkbox"
import { CheckboxGroup } from "@/registry/healing/ui/checkbox-group"
import { Chip, ChipGroup } from "@/registry/healing/ui/chip"
import { ColorInput } from "@/registry/healing/ui/color-input"
import { ColorPicker } from "@/registry/healing/ui/color-picker"
import { ColorPickerPopover } from "@/registry/healing/ui/color-picker-popover"
import {
  FillPicker,
  FillPickerPopover,
} from "@/registry/healing/ui/fill-picker"
import { GradientPicker } from "@/registry/healing/ui/gradient-picker"
import { ImageFillPicker } from "@/registry/healing/ui/image-fill-picker"
import {
  ColorSwatchGroup,
  ColorSwatchGroupItem,
} from "@/registry/healing/ui/color-swatch-group"
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
} from "@/registry/healing/ui/combobox"
import { DateInput } from "@/registry/healing/ui/date-input"
import { DatePicker } from "@/registry/healing/ui/date-picker"
import { Field, FieldItem, FieldLabel } from "@/registry/healing/ui/field"
import { FileUploadDropzone } from "@/registry/healing/ui/file-upload"
import { ImageUpload } from "@/registry/healing/ui/image-upload"
import {
  InlineField,
  InlineFieldColor,
  InlineFieldInput,
  InlineFieldNumber,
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
import { Label } from "@/registry/healing/ui/label"
import { NativeSelect } from "@/registry/healing/ui/native-select"
import { NumberInput } from "@/registry/healing/ui/number-input"
import { PasswordInput } from "@/registry/healing/ui/password-input"
import { RadioGroup, RadioGroupItem } from "@/registry/healing/ui/radio-group"
import { RatingInput, RatingScale } from "@/registry/healing/ui/rating"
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
import { Slider } from "@/registry/healing/ui/slider"
import { SliderField } from "@/registry/healing/ui/slider-field"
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
import {
  WheelPicker,
  WheelPickerColumn,
} from "@/registry/healing/ui/wheel-picker"

// Mọi loại ô nhập, mỗi loại một mẫu có sẵn giá trị. Dùng ở hai trang thử của tests/field-controls.spec.ts: đặt trong Field
// (page.tsx) và đứng riêng, tự đặt tên (named/page.tsx).

const FRUITS = { apple: "Apple", banana: "Banana", mango: "Mango" }
const CITIES = ["Hanoi", "Hue", "Da Nang"]

function CurrencySelect() {
  return (
    <Select items={{ USD: "USD", VND: "VND" }} defaultValue="USD">
      <SelectTrigger aria-label="Currency">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="USD">USD</SelectItem>
        <SelectItem value="VND">VND</SelectItem>
      </SelectContent>
    </Select>
  )
}

/** Tên và gợi ý tự đặt. */
type Own = Pick<
  React.AriaAttributes,
  "aria-label" | "aria-labelledby" | "aria-describedby"
>

function OneDay(props: Own) {
  const [day, setDay] = React.useState<Date | undefined>(new Date(2026, 9, 8))
  return <Calendar selected={day} onSelect={setDay} {...props} />
}

function ManyDays(props: Own) {
  const [days, setDays] = React.useState([
    new Date(2026, 9, 8),
    new Date(2026, 9, 12),
  ])
  return (
    <Calendar mode="multiple" selected={days} onSelect={setDays} {...props} />
  )
}

function SomeDays(props: Own) {
  const [range, setRange] = React.useState<DateRange>({
    from: new Date(2026, 9, 8),
    to: new Date(2026, 9, 12),
  })
  return (
    <Calendar mode="range" selected={range} onSelect={setRange} {...props} />
  )
}

export const CASES: Record<string, React.ReactElement> = {
  input: <Input defaultValue="A" />,
  "input-select-start": (
    <InputGroup>
      <InputGroupAddon>
        <CurrencySelect />
      </InputGroupAddon>
      <InputGroupInput defaultValue="120" />
    </InputGroup>
  ),
  "input-select-end": (
    <InputGroup>
      <InputGroupInput defaultValue="120" />
      <InputGroupAddon align="inline-end">
        <CurrencySelect />
      </InputGroupAddon>
    </InputGroup>
  ),
  "input-group": (
    <InputGroup>
      <InputGroupText>https://</InputGroupText>
      <InputGroupInput defaultValue="a.vn" />
    </InputGroup>
  ),
  textarea: <Textarea defaultValue="A" />,
  "password-input": <PasswordInput defaultValue="abcd" />,
  "number-input": <NumberInput defaultValue={3} />,
  "inline-field": (
    <InlineField label="Name">
      <InlineFieldInput defaultValue="Button" />
    </InlineField>
  ),
  "inline-field-number": (
    <InlineField label="Width">
      <InlineFieldNumber defaultValue={120} />
    </InlineField>
  ),
  "inline-field-color": (
    <InlineField label="Fill">
      <InlineFieldColor defaultValue={SAMPLE.blue} />
    </InlineField>
  ),
  "input-otp": (
    <InputOTP length={4}>
      <InputOTPGroup>
        {[0, 1, 2, 3].map((index) => (
          <InputOTPSlot key={index} index={index} />
        ))}
      </InputOTPGroup>
    </InputOTP>
  ),
  "search-bar": <SearchBar defaultValue="a" />,
  "tag-input": <TagInput defaultValue={["one", "two"]} />,
  "tag-input-select": (
    <TagInput defaultValue={["one"]} trailing={<CurrencySelect />} />
  ),
  "color-input": <ColorInput defaultValue={SAMPLE.blue} />,
  "color-picker": <ColorPicker defaultValue={SAMPLE.blue} />,
  "color-picker-swatches": (
    <ColorPicker
      variant="swatches"
      defaultValue={SAMPLE.blue}
      swatches={SAVED_COLORS}
    />
  ),
  "gradient-picker": <GradientPicker />,
  "image-fill-picker": <ImageFillPicker />,
  "fill-picker": <FillPicker />,
  "fill-picker-popover": <FillPickerPopover trigger="button" />,
  "color-picker-popover-select": (
    <ColorPickerPopover trigger="select" defaultValue={SAMPLE.blue} />
  ),
  "color-picker-popover": <ColorPickerPopover defaultValue={SAMPLE.blue} />,
  "native-select": (
    <NativeSelect defaultValue="a">
      <option value="a">A</option>
      <option value="b">B</option>
    </NativeSelect>
  ),
  select: (
    <Select items={FRUITS} defaultValue="apple">
      <SelectTrigger>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {Object.entries(FRUITS).map(([value, label]) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  ),
  combobox: (
    <Combobox items={CITIES} defaultValue="Hue">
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
  "combobox-chips": (
    <Combobox items={CITIES} multiple defaultValue={["Hue"]}>
      <ComboboxChips>
        <ComboboxValue>
          {(cities: string[]) => (
            <>
              {cities.map((city) => (
                <ComboboxChip key={city}>{city}</ComboboxChip>
              ))}
              <ComboboxChipsInput />
            </>
          )}
        </ComboboxValue>
      </ComboboxChips>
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
  "date-input": <DateInput defaultValue={new Date(2026, 9, 8)} />,
  "date-input-time": (
    <DateInput showTime defaultValue={new Date(2026, 9, 8, 9, 30)} />
  ),
  "date-input-range": (
    <DateInput
      mode="range"
      defaultValue={{ from: new Date(2026, 9, 8), to: new Date(2026, 9, 12) }}
    />
  ),
  "date-picker": <DatePicker defaultValue={new Date(2026, 9, 8)} />,
  "date-picker-range": (
    <DatePicker
      mode="range"
      defaultValue={{ from: new Date(2026, 9, 8), to: new Date(2026, 9, 12) }}
    />
  ),
  "date-picker-modal": (
    <DatePicker
      presentation="modal"
      times={["09:30", "10:00"]}
      defaultValue={new Date(2026, 9, 8, 9, 30)}
    />
  ),
  "date-picker-sheet": (
    <DatePicker
      presentation="sheet"
      times={["09:30", "10:00"]}
      defaultValue={new Date(2026, 9, 8, 9, 30)}
    />
  ),
  "time-picker": <TimePicker defaultValue="09:30" />,
  slider: <Slider defaultValue={40} />,
  "slider-field": <SliderField label="Radius" defaultValue={8} />,
  "slider-range": (
    <Slider defaultValue={[20, 60]} thumbLabels={["Lowest", "Highest"]} />
  ),
  "rating-input": <RatingInput defaultValue={4} />,
  "rating-scale": <RatingScale options={{ from: 1, to: 5 }} defaultValue="4" />,
  "segmented-control": (
    <SegmentedControl defaultValue="week">
      <SegmentedControlItem value="day">Day</SegmentedControlItem>
      <SegmentedControlItem value="week">Week</SegmentedControlItem>
      <SegmentedControlItem value="month">Month</SegmentedControlItem>
    </SegmentedControl>
  ),
  "color-swatch-group": (
    <ColorSwatchGroup defaultValue="red">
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
    <TimeSlotGroup defaultValue="09:30">
      <TimeSlot value="09:00">9:00 AM</TimeSlot>
      <TimeSlot value="09:30">9:30 AM</TimeSlot>
    </TimeSlotGroup>
  ),
  "time-slot-picker": (
    <TimeSlotPicker
      defaultValue={new Date(2026, 9, 9, 9, 30)}
      slots={[
        { start: new Date(2026, 9, 9, 9, 0) },
        { start: new Date(2026, 9, 9, 9, 30) },
      ]}
      today={new Date(2026, 9, 8)}
    />
  ),
  calendar: <OneDay />,
  "calendar-multiple": <ManyDays />,
  "calendar-range": <SomeDays />,
  "wheel-picker": (
    <WheelPicker>
      <WheelPickerColumn
        name="hour"
        aria-label="Hour"
        options={["08", "09", "10"]}
        defaultValue="09"
      />
      <WheelPickerColumn
        name="minute"
        aria-label="Minute"
        options={["00", "30"]}
        defaultValue="30"
      />
    </WheelPicker>
  ),
  "radio-group": (
    <RadioGroup defaultValue="b">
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
  "checkbox-group": (
    <CheckboxGroup defaultValue={["b"]}>
      <FieldItem>
        <Checkbox value="a" />
        <FieldLabel>Option A</FieldLabel>
      </FieldItem>
      <FieldItem>
        <Checkbox value="b" />
        <FieldLabel>Option B</FieldLabel>
      </FieldItem>
    </CheckboxGroup>
  ),
  "toggle-group": (
    <ToggleGroup defaultValue={["center"]}>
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
      <ToggleGroupItem
        value="right"
        icon={<TextAlignRightIcon />}
        accessibleLabel="Right"
      />
    </ToggleGroup>
  ),
  "chip-group": (
    <ChipGroup multiple defaultValue={["news", "tips"]}>
      <Chip value="news">News</Chip>
      <Chip value="tips">Tips</Chip>
      <Chip value="offers">Offers</Chip>
    </ChipGroup>
  ),
  "radio-group-ids": (
    <RadioGroup defaultValue="b">
      <div className="flex items-center gap-md">
        <RadioGroupItem value="a" id="plan-a" />
        <Label htmlFor="plan-a">Plan A</Label>
      </div>
      <div className="flex items-center gap-md">
        <RadioGroupItem value="b" id="plan-b" />
        <Label htmlFor="plan-b">Plan B</Label>
      </div>
    </RadioGroup>
  ),
  "radio-group-other": (
    <RadioGroup defaultValue="other">
      <FieldItem>
        <RadioGroupItem value="a" />
        <FieldLabel>Plan A</FieldLabel>
      </FieldItem>
      <FieldItem>
        <RadioGroupItem value="other" />
        <FieldLabel>Other</FieldLabel>
      </FieldItem>
      <Field name="note">
        <Input aria-label="Other plan" defaultValue="Plan C" />
      </Field>
    </RadioGroup>
  ),
  "radio-group-mixed": (
    <RadioGroup defaultValue="on">
      <FieldItem>
        <RadioGroupItem value="never" />
        <FieldLabel>Never</FieldLabel>
      </FieldItem>
      <FieldItem>
        <RadioGroupItem value="on" />
        <FieldLabel>On</FieldLabel>
        <DateInput aria-label="End date" defaultValue={new Date(2026, 9, 8)} />
      </FieldItem>
      <FieldItem>
        <RadioGroupItem value="after" />
        <FieldLabel>After</FieldLabel>
        <NumberInput aria-label="Times" defaultValue={3} />
      </FieldItem>
      <Switch aria-label="Notify me" />
    </RadioGroup>
  ),
  checkbox: <Checkbox />,
  switch: <Switch />,
  "file-upload": <FileUploadDropzone hint="PDF, up to 5 MB" />,
  "image-upload": <ImageUpload description="PNG or JPG" />,
  "rich-text-editor": <RichTextEditor />,
}
