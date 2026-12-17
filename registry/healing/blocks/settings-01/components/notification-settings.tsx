"use client"

import * as React from "react"

import { Button } from "@/registry/healing/ui/button"
import { Checkbox } from "@/registry/healing/ui/checkbox"
import { CheckboxGroup } from "@/registry/healing/ui/checkbox-group"
import { Field, FieldContent, FieldDescription, FieldItem, FieldLabel } from "@/registry/healing/ui/field"
import { SectionHeader } from "@/registry/healing/ui/page-header"
import { RadioGroup, RadioGroupItem } from "@/registry/healing/ui/radio-group"
import { Switch } from "@/registry/healing/ui/switch"

// Nội dung tab Notifications của block settings-01 (Figma Settings page 17152:5001, type notifications):
// Section header md có Cancel, Save changes; mỗi hàng: cột nhãn 280 (Text sm Semibold secondary, mô tả tertiary) và cột điều
// khiển (các mục cách 16), hàng cách 32 theo chiều ngang; giữa các hàng có kẻ, các khối cách 24. Mobile: nhãn trên điều khiển.

function Row({ id, title, description, children }: { id: string; title: string; description: string; children: React.ReactNode }) {
  return (
    <div role="group" aria-labelledby={`${id}-title`} className="flex flex-col gap-2xl desktop:flex-row desktop:gap-5xl">
      <div className="flex flex-col gap-xxs desktop:w-70 desktop:shrink-0">
        <h3 id={`${id}-title`} className="text-sm font-semibold text-secondary">
          {title}
        </h3>
        <p className="text-sm text-tertiary">{description}</p>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2xl desktop:max-w-160">{children}</div>
    </div>
  )
}

const ACTIVITY = [
  { id: "mentions", label: "Mentions and replies", hint: "When someone mentions you or replies to your comment.", on: true },
  { id: "tasks", label: "Task updates", hint: "When a task you follow changes status or due date.", on: true },
  { id: "digest", label: "Weekly digest", hint: "A short recap of your team activity every Monday.", on: false },
]

const CHANNELS = [
  { value: "email", label: "Email", hint: "Sent to olivia@example.com." },
  { value: "push", label: "Push notifications", hint: "On your phone and desktop app." },
  { value: "sms", label: "SMS", hint: "Only for security alerts." },
]

const THEMES = [
  { value: "light", label: "Light", hint: "A clean, bright interface." },
  { value: "dark", label: "Dark", hint: "Easier on the eyes in low light." },
  { value: "system", label: "System", hint: "Follows your device setting." },
]

export function NotificationSettings() {
  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    // Lưu cài đặt của sản phẩm ở đây.
    event.preventDefault()
  }
  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4xl">
      <SectionHeader
        size="md"
        title="Notifications"
        description="Choose what you get notified about and how."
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
      <Row id="activity" title="Activity" description="Get notified when something happens in your workspace.">
        {ACTIVITY.map((item) => (
          <Field key={item.id} orientation="horizontal" size="lg" className="justify-between gap-xl">
            <FieldContent>
              <FieldLabel size="md">{item.label}</FieldLabel>
              <FieldDescription>{item.hint}</FieldDescription>
            </FieldContent>
            <Switch name={item.id} size="md" defaultChecked={item.on} />
          </Field>
        ))}
      </Row>
      <hr className="border-secondary" />
      <Row id="channels" title="Delivery channels" description="Pick where notifications are delivered.">
        <CheckboxGroup aria-labelledby="channels-title" defaultValue={["email", "push"]} className="gap-2xl">
          {CHANNELS.map((c) => (
            <FieldItem key={c.value} size="md">
              <Checkbox value={c.value} size="md" />
              <FieldContent>
                <FieldLabel>{c.label}</FieldLabel>
                <FieldDescription>{c.hint}</FieldDescription>
              </FieldContent>
            </FieldItem>
          ))}
        </CheckboxGroup>
      </Row>
      <hr className="border-secondary" />
      <Row id="appearance" title="Appearance" description="Choose how the app looks to you.">
        <RadioGroup aria-labelledby="appearance-title" name="theme" defaultValue="light" className="gap-2xl">
          {THEMES.map((t) => (
            <FieldItem key={t.value} size="md">
              <RadioGroupItem value={t.value} size="md" />
              <FieldContent>
                <FieldLabel>{t.label}</FieldLabel>
                <FieldDescription>{t.hint}</FieldDescription>
              </FieldContent>
            </FieldItem>
          ))}
        </RadioGroup>
      </Row>
    </form>
  )
}
