"use client"

import * as React from "react"
import { Form } from "@base-ui/react/form"

import { Button } from "@/registry/healing/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/registry/healing/ui/field"

/** Một trường trong form của riêng nó. Nút Send ghi ra giá trị mà form nhận được; chưa gửi được thì để trống. */
export function FormCase({
  name,
  children,
  ...field
}: React.PropsWithChildren<{
  name: string
  disabled?: boolean
  invalid?: boolean
}>) {
  const [sent, setSent] = React.useState<unknown>()
  return (
    <Form
      data-case={name}
      className="flex max-w-144 flex-col items-start gap-xl rounded-lg border border-secondary p-2xl"
      onFormSubmit={(values) => setSent(values)}
    >
      <Field name="value" {...field}>
        <FieldLabel>{`Label of ${name}`}</FieldLabel>
        {children}
        <FieldDescription>{`Hint of ${name}`}</FieldDescription>
        <FieldError>{field.invalid && `Error of ${name}`}</FieldError>
      </Field>
      <Button type="submit" size="xs" hierarchy="secondary">
        Send
      </Button>
      <output data-result className="text-sm text-tertiary">
        {sent === undefined ? null : JSON.stringify(sent)}
      </output>
    </Form>
  )
}
