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

// Block contact-09 (Figma Contact section 1438:267698, type simple-form-02): ảnh bên trái, form bên phải.
// Đệm trên dưới 96 (mobile 64), khung 1280 lề 20 (mobile 16), hai cột rộng bằng nhau cách 64. Ảnh cao 768, không bo góc, là ô
// nền trang trí aria-hidden (mobile ẩn như Figma). Cột phải: khối rộng 448 giữa cột; tiêu đề Display md Semibold, mô tả Text xl
// (mobile lg) cách 20 (mobile 16), cách form 48. Form như contact-02 (trường cách 24, ô đồng ý chính sách, nút xl cách 32).
// Figma chỉ có theme default.

const COUNTRIES = [
  { value: "US", label: "US", code: "+1" },
  { value: "VN", label: "VN", code: "+84" },
  { value: "GB", label: "GB", code: "+44" },
  { value: "SG", label: "SG", code: "+65" },
]
const MAX = 500

type ContactImageFormProps = Omit<React.ComponentProps<"section">, "title"> & {
  title?: React.ReactNode
  description?: React.ReactNode
}

export function ContactImageForm({
  title = "Contact us",
  description = "Our friendly team would love to hear from you.",
  className,
  ...props
}: ContactImageFormProps) {
  const id = React.useId()
  const [country, setCountry] = React.useState("US")
  const [message, setMessage] = React.useState("")
  const [sent, setSent] = React.useState(false)
  const code = COUNTRIES.find((c) => c.value === country)?.code
  return (
    <section
      className={cn("bg-primary py-8xl tablet:py-10xl", className)}
      {...props}
    >
      <div className="mx-auto grid w-full max-w-[1280px] px-2xl tablet:px-3xl desktop:grid-cols-2 desktop:gap-8xl">
        <div
          aria-hidden
          className="hidden h-[768px] bg-tertiary desktop:block"
        />
        <div className="mx-auto flex w-full flex-col gap-7xl tablet:w-[448px] desktop:justify-center">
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
        </div>
      </div>
    </section>
  )
}
