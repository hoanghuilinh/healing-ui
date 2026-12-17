"use client"

import * as React from "react"
import { LaptopIcon, MobileIcon } from "@healing-icons/react"

import { SettingsRow as Row } from "@/registry/healing/blocks/settings-01/components/settings-row"
import { Button } from "@/registry/healing/ui/button"
import { Field, FieldContent, FieldDescription, FieldError, FieldLabel } from "@/registry/healing/ui/field"
import { List, ListItem, ListItemContent, ListItemDescription, ListItemMedia, ListItemTitle } from "@/registry/healing/ui/list"
import { SectionHeader } from "@/registry/healing/ui/page-header"
import { PasswordInput, PasswordStrength, getPasswordStrength, type PasswordRule } from "@/registry/healing/ui/password-input"
import { Switch } from "@/registry/healing/ui/switch"

// Nội dung tab Security của block settings-01 (Figma Settings page type security): đổi mật khẩu (mật khẩu hiện tại, mới có
// Password strength, nhập lại), xác thực hai bước (Switch có mô tả), thiết bị đang đăng nhập (List md hai dòng) và nút đăng
// xuất các phiên khác.

const SESSIONS = [
  { icon: <LaptopIcon />, title: "MacBook Pro · Melbourne, Australia", detail: "Chrome · Active now" },
  { icon: <MobileIcon />, title: "iPhone 15 · Melbourne, Australia", detail: "Healing app · 2 hours ago" },
  { icon: <LaptopIcon />, title: "Windows PC · Sydney, Australia", detail: "Edge · Nov 2, 2026" },
]

// Điều kiện như getPasswordRules nhưng chữ tiếng Anh cho block.
function passwordRules(value: string): PasswordRule[] {
  return [
    { label: "At least 8 characters", met: value.length >= 8 },
    { label: "One uppercase letter", met: /\p{Lu}/u.test(value) },
    { label: "One number", met: /\d/.test(value) },
    { label: "One special character", met: /[^\p{L}\d\s]/u.test(value) },
  ]
}

const LEVELS = ["Not set", "Weak", "Fair", "Good", "Strong"] as const

export function SecuritySettings() {
  const id = React.useId()
  const [next, setNext] = React.useState("")
  const [confirm, setConfirm] = React.useState("")
  const [sessions, setSessions] = React.useState(SESSIONS)
  const rules = passwordRules(next)
  const mismatch = confirm.length > 0 && confirm !== next
  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    // Đổi mật khẩu, lưu cài đặt bảo mật của sản phẩm ở đây.
    event.preventDefault()
  }
  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4xl">
      <SectionHeader
        size="md"
        title="Security"
        description="Keep your account safe."
        divider
        actions={
          <>
            <Button type="reset" hierarchy="secondary" size="sm">
              Cancel
            </Button>
            <Button type="submit" size="sm">
              Save changes
            </Button>
          </>
        }
      />
      <Row id="password" title="Password" description="Use at least 8 characters with a number and a symbol.">
        <Field>
          <FieldLabel>Current password</FieldLabel>
          <PasswordInput name="currentPassword" autoComplete="current-password" toggleLabel="Show password" />
        </Field>
        <Field>
          <FieldLabel>New password</FieldLabel>
          <PasswordInput
            name="newPassword"
            autoComplete="new-password"
            toggleLabel="Show password"
            value={next}
            onChange={(event) => setNext(event.target.value)}
            aria-describedby={`${id}-strength`}
          />
        </Field>
        <PasswordStrength
          id={`${id}-strength`}
          strength={getPasswordStrength(next, rules)}
          rules={rules}
          label="Password strength:"
          levelText={LEVELS}
          metText="met"
          notMetText="not met"
        />
        <Field invalid={mismatch}>
          <FieldLabel>Confirm new password</FieldLabel>
          <PasswordInput name="confirmPassword" autoComplete="new-password" toggleLabel="Show password" value={confirm} onChange={(event) => setConfirm(event.target.value)} />
          <FieldError match={mismatch}>Passwords don’t match.</FieldError>
        </Field>
      </Row>
      <hr className="border-secondary" />
      <Row id="two-factor" title="Two-factor authentication" description="Add a second step when you sign in.">
        <Field orientation="horizontal" size="lg" className="justify-between gap-xl">
          <FieldContent>
            <FieldLabel size="md">Authenticator app</FieldLabel>
            <FieldDescription>Use an app such as Google Authenticator to get codes.</FieldDescription>
          </FieldContent>
          <Switch name="totp" size="md" defaultChecked />
        </Field>
        <Field orientation="horizontal" size="lg" className="justify-between gap-xl">
          <FieldContent>
            <FieldLabel size="md">Text message</FieldLabel>
            <FieldDescription>Get a code by SMS at +1 (555) 000-1234.</FieldDescription>
          </FieldContent>
          <Switch name="sms" size="md" />
        </Field>
      </Row>
      <hr className="border-secondary" />
      <Row id="sessions" title="Where you are signed in" description="Sign out of devices you do not recognise.">
        <List size="md" aria-labelledby="sessions-title">
          {sessions.map((s) => (
            <ListItem key={s.title}>
              <ListItemMedia>{s.icon}</ListItemMedia>
              <ListItemContent>
                <ListItemTitle>{s.title}</ListItemTitle>
                <ListItemDescription>{s.detail}</ListItemDescription>
              </ListItemContent>
            </ListItem>
          ))}
        </List>
        <div>
          <Button type="button" hierarchy="secondary" size="sm" disabled={sessions.length < 2} onClick={() => setSessions((cur) => cur.slice(0, 1))}>
            Sign out of all other sessions
          </Button>
        </div>
      </Row>
    </form>
  )
}
