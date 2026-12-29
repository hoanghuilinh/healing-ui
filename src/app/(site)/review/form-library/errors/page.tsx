"use client"

import * as React from "react"

import { Button } from "@/registry/healing/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldItem,
  FieldLabel,
} from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"
import { RadioGroup, RadioGroupItem } from "@/registry/healing/ui/radio-group"

type Errors = React.ComponentProps<typeof FieldError>["errors"]

/** invalid của Field và errors của FieldError, như thư viện form đưa ra: có phần tử trống, câu trùng, lỗi không kèm câu nào. */
const CASES: Record<string, [invalid: boolean | undefined, errors: Errors]> = {
  one: [true, [undefined, { message: "Too short" }]],
  many: [
    true,
    [{ message: "Too short" }, "No digit", { message: "Too short" }],
  ],
  silent: [true, [{ message: "" }, {}, null]],
  "not yet": [false, ["Too short"]],
  "on its own": [undefined, ["Too short"]],
  browser: [undefined, []],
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

export default function FieldErrorsPage() {
  return (
    <div className="flex flex-col gap-3xl p-4xl">
      <h1 className="text-lg font-semibold">Lỗi của thư viện form</h1>
      {Object.entries(CASES).map(([name, [invalid, errors]]) => (
        <Field
          key={name}
          data-case={name}
          invalid={invalid}
          validationMode="onBlur"
          className="max-w-80"
        >
          <FieldLabel>{`Label of ${name}`}</FieldLabel>
          <Input required={name === "browser"} />
          <FieldDescription>Hint text</FieldDescription>
          <FieldError errors={errors} />
        </Field>
      ))}
      <OwnTabIndex />
    </div>
  )
}
