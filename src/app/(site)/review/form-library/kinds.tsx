"use client"

import * as React from "react"
import TextAlignCenterIcon from "@healing-icons/react/outline/text-align-center"
import TextAlignLeftIcon from "@healing-icons/react/outline/text-align-left"

import { SAMPLE, SAVED_COLORS } from "@/lib/color-samples"
import type { Fill, Gradient, ImageFill } from "@/registry/healing/lib/fill"
import { Calendar, type DateRange } from "@/registry/healing/ui/calendar"
import { Checkbox } from "@/registry/healing/ui/checkbox"
import { CheckboxGroup } from "@/registry/healing/ui/checkbox-group"
import { Chip, ChipGroup } from "@/registry/healing/ui/chip"
import { ChoiceCard } from "@/registry/healing/ui/choice-card"
import { ColorInput } from "@/registry/healing/ui/color-input"
import { ColorPicker } from "@/registry/healing/ui/color-picker"
import { ColorPickerPopover } from "@/registry/healing/ui/color-picker-popover"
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
  ComboboxTrigger,
  ComboboxValue,
} from "@/registry/healing/ui/combobox"
import { DateInput } from "@/registry/healing/ui/date-input"
import { DatePicker } from "@/registry/healing/ui/date-picker"
import { FieldItem, FieldLabel } from "@/registry/healing/ui/field"
import { FileUploadDropzone } from "@/registry/healing/ui/file-upload"
import {
  FillPicker,
  FillPickerPopover,
} from "@/registry/healing/ui/fill-picker"
import { GradientPicker } from "@/registry/healing/ui/gradient-picker"
import { ImageFillPicker } from "@/registry/healing/ui/image-fill-picker"
import { ImageUpload } from "@/registry/healing/ui/image-upload"
import {
  InlineField,
  InlineFieldColor,
  InlineFieldInput,
  InlineFieldNumber,
  InlineFieldSelectTrigger,
} from "@/registry/healing/ui/inline-field"
import { Input } from "@/registry/healing/ui/input"
import {
  InputGroup,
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

import { kind, type KindProps } from "./form-kind"

const FRUITS = { apple: "Apple", banana: "Banana", mango: "Mango" }
const CITIES = ["Hanoi", "Hue", "Da Nang"]
const TODAY = new Date(2026, 9, 8)
const SOLID: Fill = { type: "solid", color: SAMPLE.blue }
const GRADIENT: Gradient = {
  type: "linear",
  stops: [
    { color: SAMPLE.blue, position: 0 },
    { color: SAMPLE.indigo, position: 100 },
  ],
}
const SLOTS = [
  { start: new Date(2026, 9, 9, 9, 0) },
  { start: new Date(2026, 9, 9, 9, 30) },
]

/**
 * Ô lúc nào cũng có một giá trị (bảng màu, kiểu nền): form chưa có gì thì đưa giá trị đang vẽ, form vẫn coi là còn trống. undefined thì
 * để nguyên, ô tự về giá trị của nó.
 */
const drawn = <Value,>(value: Value | null, start: Value) =>
  value === null || value === "" ? start : value

const fruits = (
  <SelectContent>
    {Object.entries(FRUITS).map(([value, label]) => (
      <SelectItem key={value} value={value}>
        {label}
      </SelectItem>
    ))}
  </SelectContent>
)

const cities = (
  <ComboboxList>
    {(city: string) => (
      <ComboboxItem key={city} value={city}>
        {city}
      </ComboboxItem>
    )}
  </ComboboxList>
)

/** Mọi loại ô, mỗi loại nối với thư viện form thu nhỏ đúng như docs hướng dẫn. */
export const KINDS: Record<string, React.ComponentType<KindProps>> = {
  input: kind("", ({ onChange, ...f }) => (
    <Input {...f} onChange={(event) => onChange(event.target.value)} />
  )),
  textarea: kind("", ({ onChange, ...f }) => (
    <Textarea {...f} onChange={(event) => onChange(event.target.value)} />
  )),
  "input-group": kind("", ({ onChange, ...f }) => (
    <InputGroup>
      <InputGroupText>https://</InputGroupText>
      <InputGroupInput
        {...f}
        onChange={(event) => onChange(event.target.value)}
      />
    </InputGroup>
  )),
  "password-input": kind("", ({ onChange, ...f }) => (
    <PasswordInput {...f} onChange={(event) => onChange(event.target.value)} />
  )),
  "search-bar": kind("", ({ onChange, ...f }) => (
    <SearchBar {...f} onValueChange={onChange} />
  )),
  "native-select": kind("", ({ onChange, ...f }) => (
    <NativeSelect {...f} onChange={(event) => onChange(event.target.value)}>
      <option value="">Choose</option>
      <option value="a">A</option>
    </NativeSelect>
  )),
  "number-input": kind<number | null>(null, ({ onChange, ...f }) => (
    <NumberInput {...f} onValueChange={onChange} />
  )),
  "input-otp": kind("", ({ onChange, ...f }) => (
    <InputOTP length={4} {...f} onValueChange={onChange}>
      <InputOTPGroup>
        {[0, 1, 2, 3].map((index) => (
          <InputOTPSlot key={index} index={index} />
        ))}
      </InputOTPGroup>
    </InputOTP>
  )),
  "inline-field": kind("", ({ onChange, ...f }) => (
    <InlineField label="Name">
      <InlineFieldInput
        {...f}
        onChange={(event) => onChange(event.target.value)}
      />
    </InlineField>
  )),
  "inline-field-number": kind<number | null>(null, ({ onChange, ...f }) => (
    <InlineField label="Width">
      <InlineFieldNumber {...f} onValueChange={onChange} />
    </InlineField>
  )),
  "inline-field-color": kind("", ({ value, onChange, ...f }) => (
    <InlineField label="Fill">
      <InlineFieldColor
        {...f}
        value={drawn(value, SAMPLE.blue)}
        onValueChange={onChange}
      />
    </InlineField>
  )),
  "inline-field-select": kind<string | null>(
    null,
    ({ onChange, onBlur, ref, ...f }) => (
      <InlineField label="Fruit">
        <Select items={FRUITS} {...f} onValueChange={onChange}>
          <InlineFieldSelectTrigger ref={ref} onBlur={onBlur} />
          {fruits}
        </Select>
      </InlineField>
    )
  ),
  select: kind<string | null>(null, ({ onChange, onBlur, ref, ...f }) => (
    <Select items={FRUITS} {...f} onValueChange={onChange}>
      <SelectTrigger ref={ref} onBlur={onBlur}>
        <SelectValue placeholder="Choose" />
      </SelectTrigger>
      {fruits}
    </Select>
  )),
  combobox: kind<string | null>(null, ({ onChange, onBlur, ref, ...f }) => (
    <Combobox items={CITIES} {...f} onValueChange={onChange}>
      <ComboboxInput placeholder="Search" ref={ref} onBlur={onBlur} />
      <ComboboxContent>{cities}</ComboboxContent>
    </Combobox>
  )),
  "combobox-trigger": kind<string | null>(
    null,
    ({ onChange, onBlur, ref, ...f }) => (
      <Combobox items={CITIES} {...f} onValueChange={onChange}>
        <ComboboxTrigger ref={ref} onBlur={onBlur}>
          <ComboboxValue placeholder="Choose" />
        </ComboboxTrigger>
        <ComboboxContent>
          <ComboboxInput placeholder="Search" aria-label="Search cities" />
          {cities}
        </ComboboxContent>
      </Combobox>
    )
  ),
  "combobox-chips": kind<string[]>([], ({ onChange, onBlur, ref, ...f }) => (
    <Combobox items={CITIES} multiple {...f} onValueChange={onChange}>
      <ComboboxChips>
        <ComboboxValue>
          {(chosen: string[]) => (
            <>
              {chosen.map((city) => (
                <ComboboxChip key={city}>{city}</ComboboxChip>
              ))}
              <ComboboxChipsInput ref={ref} onBlur={onBlur} />
            </>
          )}
        </ComboboxValue>
      </ComboboxChips>
      <ComboboxContent>{cities}</ComboboxContent>
    </Combobox>
  )),
  checkbox: kind(false, ({ value, onChange, ...f }) => (
    <Checkbox {...f} checked={value} onCheckedChange={onChange} />
  )),
  switch: kind(false, ({ value, onChange, ...f }) => (
    <Switch {...f} checked={value} onCheckedChange={onChange} />
  )),
  "checkbox-group": kind<string[]>([], ({ onChange, ...f }) => (
    <CheckboxGroup {...f} onValueChange={onChange}>
      <FieldItem>
        <Checkbox value="a" />
        <FieldLabel>Option A</FieldLabel>
      </FieldItem>
      <FieldItem>
        <Checkbox value="b" />
        <FieldLabel>Option B</FieldLabel>
      </FieldItem>
    </CheckboxGroup>
  )),
  "radio-group": kind<string | null>(null, ({ onChange, ...f }) => (
    <RadioGroup {...f} onValueChange={onChange}>
      <FieldItem>
        <RadioGroupItem value="a" />
        <FieldLabel>Plan A</FieldLabel>
      </FieldItem>
      <FieldItem>
        <RadioGroupItem value="b" />
        <FieldLabel>Plan B</FieldLabel>
      </FieldItem>
    </RadioGroup>
  )),
  "choice-card": kind<string | null>(null, ({ onChange, ...f }) => (
    <RadioGroup {...f} onValueChange={onChange}>
      <ChoiceCard control={<RadioGroupItem value="a" />} title="Basic" />
      <ChoiceCard control={<RadioGroupItem value="b" />} title="Business" />
    </RadioGroup>
  )),
  "segmented-control": kind<string | null>(null, ({ onChange, ...f }) => (
    <SegmentedControl {...f} onValueChange={onChange}>
      <SegmentedControlItem value="day">Day</SegmentedControlItem>
      <SegmentedControlItem value="week">Week</SegmentedControlItem>
    </SegmentedControl>
  )),
  "toggle-group": kind<string[]>([], ({ onChange, ...f }) => (
    <ToggleGroup {...f} onValueChange={onChange}>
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
  )),
  "chip-group": kind<string[]>([], ({ onChange, ...f }) => (
    <ChipGroup multiple {...f} onValueChange={onChange}>
      <Chip value="news">News</Chip>
      <Chip value="tips">Tips</Chip>
    </ChipGroup>
  )),
  "color-swatch-group": kind<string | null>(null, ({ onChange, ...f }) => (
    <ColorSwatchGroup {...f} onValueChange={onChange}>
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
  )),
  "rating-input": kind(0, ({ onChange, ...f }) => (
    <RatingInput {...f} onValueChange={onChange} />
  )),
  "rating-scale": kind<string | null>(null, ({ onChange, ...f }) => (
    <RatingScale options={{ from: 1, to: 5 }} {...f} onValueChange={onChange} />
  )),
  slider: kind(0, ({ onChange, ...f }) => (
    <Slider {...f} onValueChange={onChange} />
  )),
  "slider-field": kind(0, ({ onChange, ...f }) => (
    <SliderField label="Radius" {...f} onValueChange={onChange} />
  )),
  "date-input": kind<Date | null>(null, ({ onChange, ...f }) => (
    <DateInput {...f} onValueChange={(date) => onChange(date ?? null)} />
  )),
  "date-input-time": kind<Date | null>(null, ({ onChange, ...f }) => (
    <DateInput
      showTime
      {...f}
      onValueChange={(date) => onChange(date ?? null)}
    />
  )),
  "date-picker": kind<Date | null>(null, ({ onChange, ...f }) => (
    <DatePicker
      today={TODAY}
      {...f}
      onValueChange={(date) => onChange(date ?? null)}
    />
  )),
  "date-picker-modal": kind<Date | null>(null, ({ onChange, ...f }) => (
    <DatePicker
      presentation="modal"
      today={TODAY}
      {...f}
      onValueChange={(date) => onChange(date ?? null)}
    />
  )),
  "date-picker-sheet": kind<Date | null>(null, ({ onChange, ...f }) => (
    <DatePicker
      presentation="sheet"
      today={TODAY}
      {...f}
      onValueChange={(date) => onChange(date ?? null)}
    />
  )),
  "time-picker": kind<string | null>(null, ({ onChange, ...f }) => (
    <TimePicker {...f} onValueChange={onChange} />
  )),
  calendar: kind<Date | null>(null, ({ value, onChange, ...f }) => (
    <Calendar
      defaultMonth={TODAY}
      today={TODAY}
      {...f}
      selected={value}
      onSelect={onChange}
    />
  )),
  "calendar-range": kind<DateRange | undefined>(
    undefined,
    ({ value = {}, onChange, ...f }) => (
      <Calendar
        mode="range"
        defaultMonth={TODAY}
        today={TODAY}
        {...f}
        selected={value}
        onSelect={onChange}
      />
    )
  ),
  "time-slot-group": kind<string | null>(null, ({ onChange, ...f }) => (
    <TimeSlotGroup {...f} onValueChange={onChange}>
      <TimeSlot value="09:00">9:00 AM</TimeSlot>
      <TimeSlot value="09:30">9:30 AM</TimeSlot>
    </TimeSlotGroup>
  )),
  "time-slot-picker": kind<Date | null>(null, ({ onChange, ...f }) => (
    <TimeSlotPicker
      slots={SLOTS}
      today={TODAY}
      {...f}
      onValueChange={onChange}
    />
  )),
  "tag-input": kind<string[]>([], ({ onChange, ...f }) => (
    <TagInput {...f} onValueChange={onChange} />
  )),
  "color-input": kind("", ({ onChange, ...f }) => (
    <ColorInput {...f} onValueChange={onChange} />
  )),
  "color-picker": kind("", ({ value, onChange, ...f }) => (
    <ColorPicker
      {...f}
      value={drawn(value, SAMPLE.blue)}
      onValueChange={onChange}
    />
  )),
  "color-picker-swatches": kind("", ({ value, onChange, ...f }) => (
    <ColorPicker
      variant="swatches"
      swatches={SAVED_COLORS}
      {...f}
      value={drawn(value, SAMPLE.blue)}
      onValueChange={onChange}
    />
  )),
  "color-picker-popover": kind("", ({ value, onChange, ...f }) => (
    <ColorPickerPopover
      {...f}
      value={drawn(value, SAMPLE.blue)}
      onValueChange={onChange}
    />
  )),
  "gradient-picker": kind<Gradient | null>(
    null,
    ({ value, onChange, ...f }) => (
      <GradientPicker
        {...f}
        value={drawn(value, GRADIENT)}
        onValueChange={onChange}
      />
    )
  ),
  "image-fill-picker": kind<ImageFill | null>(null, ({ onChange, ...f }) => (
    <ImageFillPicker {...f} onValueChange={onChange} />
  )),
  "fill-picker": kind<Fill | null>(null, ({ value, onChange, ...f }) => (
    <FillPicker {...f} value={drawn(value, SOLID)} onValueChange={onChange} />
  )),
  "fill-picker-popover": kind<Fill | null>(
    null,
    ({ value, onChange, ...f }) => (
      <FillPickerPopover
        trigger="button"
        {...f}
        value={drawn(value, SOLID)}
        onValueChange={onChange}
      />
    )
  ),
  "wheel-picker": kind<string | null>(
    null,
    ({ value, onChange, onBlur, ref, ...f }) => (
      <WheelPicker ref={ref} onBlur={onBlur}>
        <WheelPickerColumn
          aria-label="Hour"
          options={["08", "09", "10"]}
          {...f}
          value={value ?? undefined}
          onValueChange={onChange}
        />
      </WheelPicker>
    )
  ),
  "file-upload": kind<File[]>([], ({ onChange, onBlur, ref, disabled }) => (
    <FileUploadDropzone
      ref={ref}
      onBlur={onBlur}
      disabled={disabled}
      hint="PDF"
      onFilesChange={onChange}
    />
  )),
  "image-upload": kind<File | null>(
    null,
    ({ onChange, onBlur, ref, disabled }) => (
      <ImageUpload
        ref={ref}
        onBlur={onBlur}
        disabled={disabled}
        description="PNG or JPG"
        onFileSelect={onChange}
      />
    )
  ),
  "rich-text-editor": kind("", ({ onChange, ...f }) => (
    <RichTextEditor {...f} onValueChange={onChange} />
  )),
}
