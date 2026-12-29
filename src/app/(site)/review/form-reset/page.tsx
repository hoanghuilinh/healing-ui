"use client"

import * as React from "react"

import { Button } from "@/registry/healing/ui/button"
import { Field, FieldLabel } from "@/registry/healing/ui/field"

import { CASES } from "../field-controls/cases"
import { save } from "./save"

// Trang thử của tests/form-reset.spec.ts: form nhập lại thì mọi loại ô về giá trị đầu, cả hình lẫn giá trị gửi đi. Mỗi loại ô một
// form, ba đường nhập lại: gửi xong (React 19 tự nhập lại form sau khi action chạy xong), nút type="reset", và gọi form.reset().

function ResetCase({
  name,
  children,
}: React.PropsWithChildren<{ name: string }>) {
  const [sent, action] = React.useActionState(save, undefined)
  return (
    <form
      data-case={name}
      action={action}
      className="flex max-w-144 flex-col items-start gap-xl rounded-lg border border-secondary p-2xl"
    >
      <Field name="value">
        <FieldLabel>{`Label of ${name}`}</FieldLabel>
        {children}
      </Field>
      <div className="flex gap-md">
        <Button type="submit" size="xs" hierarchy="secondary">
          Send
        </Button>
        <Button type="reset" size="xs" hierarchy="tertiary">
          Reset
        </Button>
      </div>
      <output data-result className="text-sm text-tertiary">
        {sent}
      </output>
    </form>
  )
}

export default function FormResetPage() {
  return (
    <div className="flex flex-col gap-3xl p-4xl">
      <h1 className="text-lg font-semibold">Form nhập lại</h1>
      {Object.entries(CASES).map(([name, control]) => (
        <ResetCase key={name} name={name}>
          {control}
        </ResetCase>
      ))}
    </div>
  )
}
