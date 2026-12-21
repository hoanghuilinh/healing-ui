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
import { Link } from "@/registry/healing/ui/link"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/healing/ui/select"
import { Textarea } from "@/registry/healing/ui/textarea"

// Block contact-10 (Figma Contact section 1438:267698, type simple-form-03): nửa trái là form, nửa phải là ảnh tràn mép.
// Desktop hai nửa 50%; nửa trái đệm trên dưới 96, khối rộng 448 giữa; ảnh cao bằng section, không bo góc, là ô nền trang trí
// aria-hidden (mobile ẩn như Figma). Mobile đệm 64, lề 16. Tiêu đề Display md Semibold, mô tả Text xl (mobile lg) có link email,
// cách 20 (mobile 16), cách form 48. Form: trường như contact-02, nhóm Services 6 ô (2 cột cách 64, hàng cách 16), nút Get started.
// Figma để trống nhãn 6 ô Services (FB-104): code dùng nhãn mẫu. Figma chỉ có theme default.

const COUNTRIES = [
  { value: "US", label: "US", code: "+1" },
  { value: "VN", label: "VN", code: "+84" },
  { value: "GB", label: "GB", code: "+44" },
  { value: "SG", label: "SG", code: "+65" },
]
const MAX = 500
const SERVICES = [
  "Website design",
  "UX design",
  "User research",
  "Content creation",
  "Strategy & consulting",
  "Other",
]

type ContactSplitFormProps = Omit<React.ComponentProps<"section">, "title"> & {
  title?: React.ReactNode
  description?: React.ReactNode
}

export function ContactSplitForm({
  title = "Let’s level up your brand, together",
  description = (
    <>
      You can reach us anytime via{" "}
      <Link
        size="md"
        hierarchy="color"
        href="mailto:hi@example.com"
        className="text-lg font-normal tablet:text-xl"
      >
        hi@example.com
      </Link>
    </>
  ),
  className,
  ...props
}: ContactSplitFormProps) {
  const id = React.useId()
  const [country, setCountry] = React.useState("US")
  const [message, setMessage] = React.useState("")
  const [sent, setSent] = React.useState(false)
  const code = COUNTRIES.find((c) => c.value === country)?.code
  return (
    <section className={cn("flex bg-primary", className)} {...props}>
      <div className="flex flex-1 justify-center px-2xl py-8xl tablet:px-3xl tablet:py-10xl">
        <div className="flex w-full flex-col gap-7xl tablet:w-[448px]">
          <div className="flex flex-col gap-2xl tablet:gap-3xl">
            <h2 className="text-display-md font-semibold text-primary">
              {title}
            </h2>
            <p className="text-lg text-tertiary tablet:text-xl">
              {description}
            </p>
          </div>
          <form
            className="flex w-full flex-col gap-5xl"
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
              {/* Không bọc Field: Field gắn cùng id cho mọi ô bên trong (Select và ô số), nên dùng Label htmlFor như contact-02. */}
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
              <fieldset className="flex flex-col gap-2xl">
                <legend className="mb-2xl text-sm font-medium text-secondary">
                  Services
                </legend>
                <div className="grid grid-cols-2 gap-x-8xl gap-y-2xl">
                  {SERVICES.map((service) => (
                    <Field key={service} orientation="horizontal" size="sm">
                      <Checkbox name="services" value={service} size="sm" />
                      <FieldLabel>{service}</FieldLabel>
                    </Field>
                  ))}
                </div>
              </fieldset>
            </div>
            <div className="flex flex-col gap-2xl">
              <Button type="submit" size="xl" className="w-full">
                Get started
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
        </div>
      </div>
      <div aria-hidden className="hidden flex-1 bg-tertiary desktop:block" />
    </section>
  )
}
