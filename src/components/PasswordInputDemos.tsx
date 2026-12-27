"use client"

import * as React from "react"
import LockIcon from "@healing-icons/react/outline/lock"

import { Field, FieldDescription, FieldLabel } from "@/registry/healing/ui/field"
import {
  PasswordInput,
  PasswordStrength,
  getPasswordRules,
  getPasswordStrength,
} from "@/registry/healing/ui/password-input"

/** Tạo mật khẩu mới: ô có nút mắt, thước đo và điều kiện cập nhật khi gõ. */
export function PasswordNewDemo({ initial = "" }: { initial?: string }) {
  const [value, setValue] = React.useState(initial)
  const rules = getPasswordRules(value)
  const id = React.useId()
  return (
    <Field className="max-w-80">
      <FieldLabel>New password</FieldLabel>
      <PasswordInput
        icon={<LockIcon />}
        autoComplete="new-password"
        value={value}
        onValueChange={(v) => setValue(v)}
        aria-describedby={`${id}-strength`}
      />
      <PasswordStrength id={`${id}-strength`} strength={getPasswordStrength(value, rules)} rules={rules} />
    </Field>
  )
}

/** Đăng nhập: chỉ ô có nút mắt, không đo độ mạnh. */
export function PasswordSignInDemo() {
  return (
    <Field className="max-w-80">
      <FieldLabel>Password</FieldLabel>
      <PasswordInput defaultValue="healing-ui" />
      <FieldDescription>Pasting from a password manager works.</FieldDescription>
    </Field>
  )
}
