"use client"

import * as React from "react"
import { Form } from "@base-ui/react/form"

import { Button } from "@/registry/healing/ui/button"
import { Field, FieldError, FieldLabel } from "@/registry/healing/ui/field"

import { CASES } from "../../field-controls/required/cases"
import { save } from "../save"

// Trang thử của tests/form-reset.spec.ts: mọi ô đều bắt buộc và lúc đầu còn trống. Gửi xong thì form nhập lại, ô lại trống, nhưng
// người dùng vừa gửi thành công nên không ô nào được báo thiếu.

function RequiredCase({
  name,
  children,
}: React.PropsWithChildren<{ name: string }>) {
  const [sent, action] = React.useActionState(save, undefined)
  return (
    <Form
      data-case={name}
      action={action}
      className="flex max-w-144 flex-col items-start gap-xl rounded-lg border border-secondary p-2xl"
    >
      <Field name="value">
        <FieldLabel>{`Label of ${name}`}</FieldLabel>
        {children}
        <FieldError />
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
    </Form>
  )
}

export default function RequiredFormResetPage() {
  return (
    <div className="flex flex-col gap-3xl p-4xl">
      <h1 className="text-lg font-semibold">Form nhập lại, ô bắt buộc</h1>
      {Object.entries(CASES).map(([name, control]) => (
        <RequiredCase key={name} name={name}>
          {control}
        </RequiredCase>
      ))}
    </div>
  )
}
