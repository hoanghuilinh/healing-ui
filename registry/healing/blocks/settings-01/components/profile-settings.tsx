"use client"

import * as React from "react"

import { SettingsRow as Row } from "@/registry/healing/blocks/settings-01/components/settings-row"
import { Button } from "@/registry/healing/ui/button"
import { Field, FieldLabel } from "@/registry/healing/ui/field"
import { ImageUpload } from "@/registry/healing/ui/image-upload"
import { Input } from "@/registry/healing/ui/input"
import { SectionHeader } from "@/registry/healing/ui/page-header"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/registry/healing/ui/select"
import { Textarea } from "@/registry/healing/ui/textarea"

// Nội dung tab Profile của block settings-01 (Figma Settings page type profile): ảnh (Image upload ngang), họ tên hai ô
// cạnh nhau cách 16 và email, ngôn ngữ và múi giờ (Select md), giới thiệu (Textarea md). Cùng khung hàng với Notifications.

const LANGUAGES = { "en-US": "English (US)", "en-GB": "English (UK)", vi: "Tiếng Việt", ja: "日本語" }
const ZONES = { "america-la": "Pacific Time (UTC−08:00)", "europe-london": "London (UTC+00:00)", "asia-hcm": "Ho Chi Minh City (UTC+07:00)" }

export function ProfileSettings() {
  const [photo, setPhoto] = React.useState<string | undefined>(undefined)
  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    // Lưu hồ sơ của sản phẩm ở đây.
    event.preventDefault()
  }
  return (
    <form onSubmit={onSubmit} onReset={() => setPhoto(undefined)} className="flex flex-col gap-4xl">
      <SectionHeader
        size="md"
        title="Profile"
        description="Update your photo and personal details."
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
      <Row id="photo" title="Your photo" description="This will be displayed on your profile.">
        <ImageUpload
          alignment="horizontal"
          src={photo}
          alt="Your profile photo"
          onFileSelect={(file) => setPhoto(URL.createObjectURL(file))}
          onRemove={() => setPhoto(undefined)}
        />
      </Row>
      <hr className="border-secondary" />
      <Row id="personal" title="Personal info" description="Your name and email shown to teammates.">
        <div className="grid gap-2xl tablet:grid-cols-2">
          <Field>
            <FieldLabel>First name</FieldLabel>
            <Input name="firstName" defaultValue="Olivia" autoComplete="given-name" />
          </Field>
          <Field>
            <FieldLabel>Last name</FieldLabel>
            <Input name="lastName" defaultValue="Rhye" autoComplete="family-name" />
          </Field>
        </div>
        <Field>
          <FieldLabel>Email</FieldLabel>
          <Input name="email" type="email" defaultValue="olivia@example.com" autoComplete="email" />
        </Field>
      </Row>
      <hr className="border-secondary" />
      <Row id="region" title="Region" description="Used for dates, times and language.">
        <Field>
          <FieldLabel>Language</FieldLabel>
          <Select items={LANGUAGES} name="language" defaultValue="en-US">
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(LANGUAGES).map(([value, label]) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field>
          <FieldLabel>Time zone</FieldLabel>
          <Select items={ZONES} name="timeZone" defaultValue="america-la">
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(ZONES).map(([value, label]) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      </Row>
      <hr className="border-secondary" />
      <Row id="bio" title="Bio" description="Write a short introduction.">
        <Field>
          <FieldLabel className="sr-only">Bio</FieldLabel>
          <Textarea
            name="bio"
            size="md"
            defaultValue="Product designer based in Melbourne. I care about clear interfaces and calm workflows."
          />
        </Field>
      </Row>
    </form>
  )
}
