"use client"

import * as React from "react"
import { Form } from "@base-ui/react/form"

import { SAMPLE } from "@/lib/color-samples"
import { Button } from "@/registry/healing/ui/button"
import { Checkbox } from "@/registry/healing/ui/checkbox"
import { CheckboxGroup } from "@/registry/healing/ui/checkbox-group"
import { ColorPicker } from "@/registry/healing/ui/color-picker"
import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/registry/healing/ui/combobox"
import { DateInput } from "@/registry/healing/ui/date-input"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldItem,
  FieldLabel,
} from "@/registry/healing/ui/field"
import { ImageFillPicker } from "@/registry/healing/ui/image-fill-picker"
import { Input } from "@/registry/healing/ui/input"
import { NativeSelect } from "@/registry/healing/ui/native-select"
import { NumberInput } from "@/registry/healing/ui/number-input"
import { PasswordInput } from "@/registry/healing/ui/password-input"
import { RadioGroup, RadioGroupItem } from "@/registry/healing/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/healing/ui/select"
import { Switch } from "@/registry/healing/ui/switch"

// Trang thử của tests/form-reset.spec.ts: những cách dùng form mà việc nhập lại dễ sai. Mỗi form có cùng tám ô.

const ROOMS = { a: "Room A", b: "Room B", c: "Room C" }
const CITIES = [
  { value: "han", label: "Hanoi" },
  { value: "hue", label: "Hue" },
]

type FieldActions = NonNullable<
  NonNullable<React.ComponentProps<typeof Field>["actionsRef"]>["current"]
>

type Values = {
  title: string
  count: number
  room: string | null
  city: string | null
  floor: string
  plan: string | null
  extras: string[]
  remind: boolean
}

const START: Values = {
  title: "Weekly",
  count: 3,
  room: "a",
  city: "han",
  floor: "1",
  plan: "day",
  extras: ["screen"],
  remind: false,
}

/** Đọc lại đúng những gì form gửi lên, như một Server Action. */
const read = (data: FormData): Values => ({
  title: String(data.get("title")),
  count: Number(data.get("count")),
  room: data.get("room") as string | null,
  city: data.get("city") as string | null,
  floor: String(data.get("floor")),
  plan: data.get("plan") as string | null,
  extras: data.getAll("extras").map(String),
  remind: data.get("remind") === "on",
})

/** Hoặc giá trị đầu, hoặc giá trị do trang giữ. */
type Give = <Key extends keyof Values>(
  key: Key
) => {
  value?: Values[Key]
  defaultValue?: Values[Key]
  onValueChange?: (next: Values[Key]) => void
}

function Fields({ give, form }: { give: Give; form?: string }) {
  const title = give("title")
  const count = give("count")
  const floor = give("floor")
  const remind = give("remind")
  return (
    <>
      <Field name="title">
        <FieldLabel>Title</FieldLabel>
        <Input form={form} {...title} />
      </Field>
      <Field name="count">
        <FieldLabel>Count</FieldLabel>
        <NumberInput
          form={form}
          value={count.value}
          defaultValue={count.defaultValue}
          onValueChange={(next) => count.onValueChange?.(next ?? 0)}
        />
      </Field>
      <Field name="room">
        <FieldLabel>Room</FieldLabel>
        <Select items={ROOMS} form={form} {...give("room")}>
          <SelectTrigger>
            <SelectValue placeholder="Choose" />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(ROOMS).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <FieldError />
      </Field>
      <Field name="city">
        <FieldLabel>City</FieldLabel>
        <CityField form={form} {...give("city")} />
      </Field>
      <Field name="floor">
        <FieldLabel>Floor</FieldLabel>
        <NativeSelect
          form={form}
          value={floor.value}
          defaultValue={floor.defaultValue}
          onChange={(event) => floor.onValueChange?.(event.currentTarget.value)}
        >
          <option value="1">Floor 1</option>
          <option value="2">Floor 2</option>
          <option value="3">Floor 3</option>
        </NativeSelect>
      </Field>
      <Field name="plan">
        <FieldLabel>Plan</FieldLabel>
        <RadioGroup form={form} {...give("plan")}>
          <FieldItem>
            <RadioGroupItem value="day" />
            <FieldLabel>Day</FieldLabel>
          </FieldItem>
          <FieldItem>
            <RadioGroupItem value="week" />
            <FieldLabel>Week</FieldLabel>
          </FieldItem>
        </RadioGroup>
      </Field>
      <Field name="extras">
        <FieldLabel>Extras</FieldLabel>
        <CheckboxGroup {...give("extras")}>
          <FieldItem>
            <Checkbox form={form} value="screen" />
            <FieldLabel>Screen</FieldLabel>
          </FieldItem>
          <FieldItem>
            <Checkbox form={form} value="tea" />
            <FieldLabel>Tea</FieldLabel>
          </FieldItem>
        </CheckboxGroup>
        <FieldError />
      </Field>
      <Field name="remind" orientation="horizontal">
        <Switch
          form={form}
          checked={remind.value}
          defaultChecked={remind.defaultValue}
          onCheckedChange={remind.onValueChange}
        />
        <FieldLabel>Remind</FieldLabel>
      </Field>
    </>
  )
}

/** Combobox giữ cả mục, form gửi value của mục. */
function CityField({
  value,
  defaultValue,
  onValueChange,
  form,
}: {
  value?: string | null
  defaultValue?: string | null
  onValueChange?: (next: string | null) => void
  form?: string
}) {
  const find = (id?: string | null) =>
    CITIES.find((city) => city.value === id) ?? null
  return (
    <Combobox
      items={CITIES}
      form={form}
      value={value === undefined ? undefined : find(value)}
      defaultValue={find(defaultValue)}
      onValueChange={(city) => onValueChange?.(city?.value ?? null)}
    >
      <ComboboxInput />
      <ComboboxContent>
        <ComboboxList>
          {(city: (typeof CITIES)[number]) => (
            <ComboboxItem key={city.value} value={city}>
              {city.label}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

const from =
  (values: Values): Give =>
  (key) => ({ defaultValue: values[key] })

function Buttons({ form }: { form?: string }) {
  return (
    <div className="flex gap-md">
      <Button type="submit" form={form} size="xs" hierarchy="secondary">
        Send
      </Button>
      <Button type="reset" form={form} size="xs" hierarchy="tertiary">
        Reset
      </Button>
    </div>
  )
}

const FRAME =
  "flex max-w-144 flex-col items-stretch gap-xl rounded-lg border border-secondary p-2xl"

/** Gửi xong thì giá trị vừa lưu là giá trị đầu mới: form nhập lại mà người dùng không thấy gì đổi. */
function Saved() {
  const [saved, action] = React.useActionState(
    async (_: Values, data: FormData) => {
      await Promise.resolve()
      return read(data)
    },
    START
  )
  return (
    <form data-case="saved" action={action} className={FRAME}>
      <FieldGroup>
        <Fields give={from(saved)} />
      </FieldGroup>
      <Buttons />
      <output data-result>{JSON.stringify(saved)}</output>
    </form>
  )
}

type Answer = { values: Values; errors?: Record<string, string> }

async function refuse(_: Answer, data: FormData): Promise<Answer> {
  await Promise.resolve()
  return {
    values: read(data),
    errors: { room: "Taken at that time.", extras: "No tea left." },
  }
}

/** Máy chủ từ chối: trả lại giá trị đã gửi cùng câu lỗi. Lỗi phải còn đó sau khi form nhập lại. */
function Refused() {
  const [state, action] = React.useActionState(refuse, { values: START })
  return (
    <Form
      data-case="refused"
      action={action}
      errors={state.errors}
      className={FRAME}
    >
      <FieldGroup>
        <Fields give={from(state.values)} />
      </FieldGroup>
      <Buttons />
    </Form>
  )
}

/** Nơi dùng chặn việc nhập lại. */
function Stopped() {
  return (
    <form
      data-case="stopped"
      onReset={(event) => event.preventDefault()}
      className={FRAME}
    >
      <FieldGroup>
        <Fields give={from(START)} />
      </FieldGroup>
      <Buttons />
    </form>
  )
}

/** Trang giữ mọi giá trị: form nhập lại thì trang vẫn hiện, vẫn gửi giá trị của trang. */
function Controlled() {
  const [values, setValues] = React.useState(START)
  const give: Give = (key) => ({
    value: values[key],
    onValueChange: (next) => setValues((old) => ({ ...old, [key]: next })),
  })
  return (
    <form data-case="controlled" className={FRAME}>
      <FieldGroup>
        <Fields give={give} />
      </FieldGroup>
      <Buttons />
    </form>
  )
}

/** Ô đứng ngoài form, nối vào bằng thuộc tính form. */
function Outside() {
  return (
    <div data-case="outside" className={FRAME}>
      <FieldGroup>
        <Fields give={from(START)} form="far" />
      </FieldGroup>
      <form id="far">
        <Buttons />
      </form>
    </div>
  )
}

/** Dữ liệu tới sau: value lúc đầu là undefined. */
function Late() {
  const [values, setValues] = React.useState<Values>()
  return (
    <form data-case="late" className={FRAME}>
      <FieldGroup>
        <Fields give={(key) => ({ value: values?.[key] })} />
      </FieldGroup>
      <div className="flex gap-md">
        <Button
          size="xs"
          hierarchy="secondary"
          onClick={() => setValues(START)}
        >
          Load
        </Button>
        <Button
          size="xs"
          hierarchy="tertiary"
          onClick={() => setValues(undefined)}
        >
          Clear
        </Button>
      </div>
    </form>
  )
}

function RoomSelect(props: { required?: boolean; "aria-label"?: string }) {
  const { "aria-label": label, ...root } = props
  return (
    <Select items={ROOMS} {...root}>
      <SelectTrigger aria-label={label}>
        <SelectValue placeholder="Choose" />
      </SelectTrigger>
      <SelectContent>
        {Object.entries(ROOMS).map(([value, name]) => (
          <SelectItem key={value} value={value}>
            {name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

/** Trường kiểm ngay khi đổi giá trị: nhập lại thì ô bắt buộc trống mà không báo lỗi. */
function Quick() {
  return (
    <form data-case="quick" className={FRAME}>
      <Field name="room" validationMode="onChange">
        <FieldLabel>Room</FieldLabel>
        <RoomSelect required />
        <FieldError />
      </Field>
      <Buttons />
    </form>
  )
}

/** Luật riêng và lệnh kiểm đều do nơi dùng giữ: nhập lại chỉ bỏ câu lỗi, không gọi luật thêm lần nào. */
function OwnRule() {
  const actions = React.useRef<FieldActions>(null)
  const [asked, setAsked] = React.useState(0)
  return (
    <form data-case="own-rule" className={FRAME}>
      <Field
        name="title"
        actionsRef={actions}
        validate={(value) => {
          setAsked((times) => times + 1)
          return value === "Weekly" ? null : "Only Weekly here."
        }}
      >
        <FieldLabel>Title</FieldLabel>
        <Input defaultValue="Monthly" />
        <FieldError />
      </Field>
      <div className="flex gap-md">
        <Button
          size="xs"
          hierarchy="secondary"
          onClick={() => actions.current?.validate()}
        >
          Check
        </Button>
        <Button type="reset" size="xs" hierarchy="tertiary">
          Reset
        </Button>
      </div>
      <output data-asked>{asked}</output>
    </form>
  )
}

/** Những thứ không phải giá trị của ô: mật khẩu đang hiện chữ, ảnh đang tải lên, cách viết mã màu. */
function Midway() {
  const finish = React.useRef<() => void>(undefined)
  return (
    <form data-case="midway" className={FRAME}>
      <Field name="password">
        <FieldLabel>Password</FieldLabel>
        <PasswordInput />
      </Field>
      <ImageFillPicker
        name="photo"
        aria-label="Photo"
        upload={() =>
          new Promise((resolve) => {
            finish.current = () => resolve("/examples/landscape.svg")
          })
        }
      />
      <Button
        size="xs"
        hierarchy="secondary"
        onClick={() => finish.current?.()}
      >
        Finish upload
      </Button>
      <ColorPicker
        name="color"
        aria-label="Color"
        defaultValue={SAMPLE.brand}
      />
      <Buttons />
    </form>
  )
}

/** Khoảng ngày bắt buộc mà lúc đầu mới có ngày đi: rời ô thì báo thiếu ngày về, nhập lại thì thôi báo. */
function OneWay() {
  return (
    <form data-case="one-way" className={FRAME}>
      <Field name="trip">
        <FieldLabel>Trip</FieldLabel>
        <DateInput
          mode="range"
          required
          defaultValue={{ from: new Date(2026, 9, 8) }}
        />
        <FieldError />
      </Field>
      <Buttons />
    </form>
  )
}

/** Không có Field nào bao quanh, trang giữ giá trị: nhập lại xong thì form vẫn gửi đúng thứ đang hiện. */
function Bare() {
  const [remind, setRemind] = React.useState(false)
  const [quiet, setQuiet] = React.useState(true)
  const [plan, setPlan] = React.useState("day")
  const [extras, setExtras] = React.useState(["screen"])
  return (
    <form data-case="bare" className={FRAME}>
      <Checkbox
        name="remind"
        aria-label="Remind"
        checked={remind}
        onCheckedChange={setRemind}
      />
      <Switch
        name="quiet"
        aria-label="Quiet"
        checked={quiet}
        onCheckedChange={setQuiet}
      />
      <RadioGroup
        name="plan"
        aria-label="Plan"
        value={plan}
        onValueChange={setPlan}
      >
        <RadioGroupItem value="day" aria-label="Day" />
        <RadioGroupItem value="week" aria-label="Week" />
      </RadioGroup>
      <CheckboxGroup
        aria-label="Extras"
        value={extras}
        onValueChange={setExtras}
      >
        <Checkbox name="extras" value="screen" aria-label="Screen" />
        <Checkbox name="extras" value="tea" aria-label="Tea" />
      </CheckboxGroup>
      <Buttons />
    </form>
  )
}

/** Không tên, không Field: form không gửi gì từ ô này. Ô ẩn của nó giữ type hidden, trình quản lý mật khẩu không điền vào. */
function Alone() {
  return (
    <form data-case="alone" className={FRAME}>
      <RoomSelect aria-label="Alone" />
    </form>
  )
}

export default function FormResetCasesPage() {
  return (
    <div className="flex flex-col gap-3xl p-4xl">
      <h1 className="text-lg font-semibold">Form nhập lại, trường hợp riêng</h1>
      <Saved />
      <Refused />
      <Stopped />
      <Controlled />
      <Outside />
      <Late />
      <Quick />
      <OwnRule />
      <Midway />
      <OneWay />
      <Bare />
      <Alone />
    </div>
  )
}
