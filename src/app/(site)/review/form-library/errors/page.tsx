"use client"

import * as React from "react"

import { Button } from "@/registry/healing/ui/button"
import { DateInput } from "@/registry/healing/ui/date-input"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldItem,
  FieldLabel,
} from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"
import { RadioGroup, RadioGroupItem } from "@/registry/healing/ui/radio-group"

type ErrorProps = React.ComponentProps<typeof FieldError>
type Case = [
  invalid: boolean | undefined,
  errors: ErrorProps["errors"],
  children?: React.ReactNode,
]

/** invalid của Field, errors và children của FieldError, như thư viện form đưa ra: có phần tử trống, câu trùng, lỗi không kèm câu nào. */
const CASES: Record<string, Case> = {
  one: [true, [undefined, { message: "Too short" }]],
  many: [
    true,
    [{ message: "Too short" }, "No digit", { message: "Too short" }],
  ],
  silent: [true, [{ message: "" }, {}, null]],
  nothing: [true, null],
  "no error": [false, null],
  "not yet": [false, ["Too short"]],
  "on its own": [undefined, ["Too short"]],
  browser: [undefined, []],
  // {error && "Câu lỗi"} lúc chưa có lỗi: false hoặc chuỗi trống.
  "blank text": [true, undefined, ""],
  "blank parts": [true, undefined, [false, ""]],
  "blank, browser": [undefined, undefined, false],
  "own text": [true, ["Too short"], "Written here"],
}

/** Khung có tabIndex của riêng nơi dùng thì focus() dừng ở khung, không đi tiếp vào lựa chọn bên trong. */
function OwnTabIndex() {
  const frame = React.useRef<HTMLDivElement>(null)
  return (
    <div className="flex max-w-80 flex-col items-start gap-xl">
      <RadioGroup ref={frame} tabIndex={-1} aria-label="Own tabIndex">
        <FieldItem>
          <RadioGroupItem value="a" />
          <FieldLabel>First</FieldLabel>
        </FieldItem>
      </RadioGroup>
      <Button
        size="xs"
        hierarchy="secondary"
        onClick={() => frame.current?.focus()}
      >
        Focus the frame
      </Button>
    </div>
  )
}

/** Nơi dùng viết riêng câu cho từng loại lỗi: câu ô tự báo là loại customError. */
function ByKind() {
  return (
    <Field data-case="by kind" className="max-w-80">
      <FieldLabel>Label of by kind</FieldLabel>
      <DateInput required />
      <FieldDescription>Hint text</FieldDescription>
      <FieldError match="valueMissing">Written for empty</FieldError>
      <FieldError match="customError" />
    </Field>
  )
}

export default function FieldErrorsPage() {
  return (
    <div className="flex flex-col gap-3xl p-4xl">
      <h1 className="text-lg font-semibold">Lỗi của thư viện form</h1>
      {Object.entries(CASES).map(([name, [invalid, errors, children]]) => (
        <Field
          key={name}
          data-case={name}
          invalid={invalid}
          validationMode="onBlur"
          className="max-w-80"
        >
          <FieldLabel>{`Label of ${name}`}</FieldLabel>
          <Input required={name.endsWith("browser")} />
          <FieldDescription>Hint text</FieldDescription>
          <FieldError errors={errors}>{children}</FieldError>
        </Field>
      ))}
      <ByKind />
      <OwnTabIndex />
    </div>
  )
}
