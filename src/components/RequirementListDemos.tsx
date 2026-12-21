"use client"

import * as React from "react"

import { Label } from "@/registry/healing/ui/label"
import { PasswordInput } from "@/registry/healing/ui/password-input"
import { RequirementItem, RequirementList, type RequirementSize, type RequirementStatus } from "@/registry/healing/ui/requirement-list"

const RULES: { label: string; test: (v: string) => boolean }[] = [
  { label: "Ít nhất 8 ký tự", test: (v) => v.length >= 8 },
  { label: "Có chữ hoa và chữ thường", test: (v) => /[a-z]/.test(v) && /[A-Z]/.test(v) },
  { label: "Có ít nhất một chữ số", test: (v) => /\d/.test(v) },
  { label: "Có ký tự đặc biệt (! @ # …)", test: (v) => /[^A-Za-z0-9]/.test(v) },
]

/** Mật khẩu mới: dòng đổi sang met khi gõ đạt; dòng chưa đạt chỉ thành failed sau khi rời ô. */
export function PasswordRequirementsDemo({ size = "md" }: { size?: RequirementSize }) {
  const [value, setValue] = React.useState("")
  const [touched, setTouched] = React.useState(false)
  const id = React.useId()
  const status = (ok: boolean): RequirementStatus => (ok ? "met" : touched && value ? "failed" : "pending")
  return (
    <div className="flex w-full max-w-80 flex-col gap-sm">
      <Label htmlFor={`${id}-input`}>Mật khẩu mới</Label>
      <PasswordInput
        id={`${id}-input`}
        size={size}
        autoComplete="new-password"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onBlur={() => setTouched(true)}
        aria-describedby={`${id}-rules`}
      />
      <RequirementList id={`${id}-rules`} size={size}>
        {RULES.map((r) => (
          <RequirementItem key={r.label} status={status(r.test(value))}>
            {r.label}
          </RequirementItem>
        ))}
      </RequirementList>
    </div>
  )
}
