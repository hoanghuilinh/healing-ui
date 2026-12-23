"use client"

import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { Checkbox } from "@/registry/healing/ui/checkbox"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/healing/ui/input-group"
import { Label } from "@/registry/healing/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/healing/ui/select"
import { Textarea } from "@/registry/healing/ui/textarea"

// Block contact-02 (Figma Contact section 1438:267698, type simple-form-01): đệm trên dưới 96 (mobile 64), hai khối cách 64
// (mobile 48), chữ giữa như contact-01. Form rộng 448 giữa trang (mobile tràn rộng): trường cách 24, Họ và Tên cùng hàng cách 32
// (mobile xếp dọc), Input lg, số điện thoại là Input group có Select mã vùng (Figma leading-dropdown), Message là Textarea md có
// bộ đếm 500 ký tự, ô đồng ý chính sách là Checkbox md; nút xl Send message tràn rộng cách trường 32.
// Gửi form: báo bằng dòng role="status" (nối API thật ở dự án dùng block).
// Figma chỉ có theme default cho type này (không có bản brand).

const COUNTRIES = [
  { value: "US", label: "US", code: "+1" },
  { value: "VN", label: "VN", code: "+84" },
  { value: "GB", label: "GB", code: "+44" },
  { value: "SG", label: "SG", code: "+65" },
]
const MAX = 500

type ContactFormSectionProps = React.ComponentProps<"section"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
}

export function ContactFormSection({
  subheading = "Contact us",
  title = "Get in touch",
  description = "We’d love to hear from you. Please fill out this form.",
  className,
  ...props
}: ContactFormSectionProps) {
  return (
    <section
      className={cn("bg-primary py-8xl tablet:py-10xl", className)}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center gap-7xl px-2xl tablet:gap-8xl tablet:px-3xl">
        <div className="flex max-w-[768px] flex-col gap-2xl text-center tablet:gap-3xl">
          <div className="flex flex-col gap-xl">
            <p className="text-sm font-semibold text-brand-secondary tablet:text-md">
              {subheading}
            </p>
            <h2 className="text-display-md font-semibold text-primary">
              {title}
            </h2>
          </div>
          <p className="text-lg text-tertiary tablet:text-xl">{description}</p>
        </div>
        <ContactForm className="tablet:w-[448px]" />
      </div>
    </section>
  )
}

/** Form liên hệ (Figma Form: Họ, Tên, Email, số điện thoại có mã vùng, Message có bộ đếm, ô đồng ý chính sách, nút Send message).
 * Rộng 100%; đặt bề rộng desktop qua className (contact-02 448, contact page header 480). */
export function ContactForm({ className }: { className?: string }) {
  const id = React.useId()
  const [country, setCountry] = React.useState("US")
  const [message, setMessage] = React.useState("")
  const [sent, setSent] = React.useState(false)
  const code = COUNTRIES.find((c) => c.value === country)?.code
  return (
    <form
      className={cn("flex w-full flex-col gap-5xl", className)}
      onSubmit={(event) => {
        event.preventDefault()
        setSent(true)
      }}
    >
      <div className="flex flex-col gap-4xl">
        <div className="flex flex-col gap-4xl tablet:flex-row tablet:gap-5xl">
          <Field className="flex-1">
            <FieldLabel htmlFor={`${id}-first`} required>
              First name
            </FieldLabel>
            <Input
              id={`${id}-first`}
              name="first-name"
              size="lg"
              placeholder="First name"
              autoComplete="given-name"
              required
            />
          </Field>
          <Field className="flex-1">
            <FieldLabel htmlFor={`${id}-last`} required>
              Last name
            </FieldLabel>
            <Input
              id={`${id}-last`}
              name="last-name"
              size="lg"
              placeholder="Last name"
              autoComplete="family-name"
              required
            />
          </Field>
        </div>
        <Field>
          <FieldLabel htmlFor={`${id}-email`} required>
            Email
          </FieldLabel>
          <Input
            id={`${id}-email`}
            name="email"
            type="email"
            size="lg"
            placeholder="you@company.com"
            autoComplete="email"
            required
          />
        </Field>
        {/* Không bọc Field: Field gắn cùng id cho mọi ô bên trong (Select và ô số), nên dùng Label htmlFor như ví dụ Input group. */}
        <div className="flex flex-col gap-sm">
          <Label htmlFor={`${id}-phone`}>Phone number</Label>
          <InputGroup size="lg">
            <InputGroupAddon>
              <Select
                size="lg"
                items={COUNTRIES}
                value={country}
                onValueChange={(value) => value && setCountry(value)}
              >
                <SelectTrigger aria-label="Country code">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="w-48">
                  {COUNTRIES.map((c) => (
                    <SelectItem
                      key={c.value}
                      value={c.value}
                      description={c.code}
                    >
                      {c.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </InputGroupAddon>
            <InputGroupInput
              id={`${id}-phone`}
              name="phone"
              type="tel"
              autoComplete="tel-national"
              placeholder={`${code} (555) 000-0000`}
            />
          </InputGroup>
        </div>
        <Field>
          <FieldLabel htmlFor={`${id}-message`} required>
            Message
          </FieldLabel>
          <Textarea
            id={`${id}-message`}
            name="message"
            size="md"
            placeholder="Leave us a message..."
            maxLength={MAX}
            value={message}
            onValueChange={setMessage}
            required
          />
          <FieldDescription aside={`${message.length}/${MAX}`}>
            {""}
          </FieldDescription>
        </Field>
        <Field orientation="horizontal" size="sm">
          <Checkbox name="privacy" size="md" required />
          <FieldLabel size="md">
            You agree to our friendly{" "}
            <a
              href="#privacy"
              className="rounded-xs box-decoration-clone underline underline-offset-2 outline-none focus-visible:shadow-focus-ring"
            >
              privacy policy
            </a>
            .
          </FieldLabel>
        </Field>
      </div>
      <div className="flex flex-col gap-2xl">
        <Button type="submit" size="xl" className="w-full">
          Send message
        </Button>
        <p
          role="status"
          className="text-center text-sm text-secondary empty:hidden"
        >
          {sent
            ? "Thanks for reaching out. We’ll get back to you within one business day."
            : ""}
        </p>
      </div>
    </form>
  )
}
