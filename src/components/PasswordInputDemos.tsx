"use client"

import * as React from "react"
import { LockIcon } from "@healing-icons/react"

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
      <FieldLabel>Mật khẩu mới</FieldLabel>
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
      <FieldLabel>Mật khẩu</FieldLabel>
      <PasswordInput defaultValue="healing-ui" />
      <FieldDescription>Không chặn dán mật khẩu từ trình quản lý mật khẩu.</FieldDescription>
    </Field>
  )
}
