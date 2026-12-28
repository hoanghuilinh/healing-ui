"use client"

import * as React from "react"
import ChatBubbleSmileIcon from "@healing-icons/react/outline/chat-bubble-smile"
import EnvelopeIcon from "@healing-icons/react/outline/envelope"
import LocationIcon from "@healing-icons/react/outline/location"
import PhoneIcon from "@healing-icons/react/outline/phone"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { Checkbox } from "@/registry/healing/ui/checkbox"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"
import { Link } from "@/registry/healing/ui/link"
import { Textarea } from "@/registry/healing/ui/textarea"

// Block contact-13 (Figma Contact section 1438:267698, type icons-and-form): phần đầu, bên dưới là 4 kênh liên hệ (2 cột) và thẻ form.
// Đệm trên dưới 96 (mobile 64), hai khối cách 64 (mobile 48), khung 1280 lề 20 (mobile 16). Kênh (.Contact text icon-top-left):
// icon 24 brand, tên Text lg Semibold, mô tả Text md cách 4, link md; các phần cách 16 (mobile 12); lưới 2 cột cách ngang 32,
// dọc 48 (mobile xếp dọc cách 40). Thẻ form rộng 512: nền bg-secondary, bo 16, đệm 40 trên dưới 32 hai bên (mobile không có thẻ);
// form: Họ, Tên, Email, Message (bộ đếm 500), ô đồng ý chính sách, nút xl Send message cách 32.
// theme brand: nền bg-brand-section, chữ on-brand, link white; thẻ form nền bg-primary, mobile là dải rộng hết màn hình, không bo góc (đệm 32 trên dưới, 16 hai bên).

type Channel = {
  icon: React.ReactNode
  title: string
  description: string
  action: string
  href: string
}

const CHANNELS: Channel[] = [
  {
    icon: <EnvelopeIcon />,
    title: "Email",
    description: "Our friendly team is here to help.",
    action: "hi@company.com",
    href: "mailto:hi@company.com",
  },
  {
    icon: <ChatBubbleSmileIcon />,
    title: "Live chat",
    description: "Our friendly team is here to help.",
    action: "Start new chat",
    href: "#chat",
  },
  {
    icon: <LocationIcon />,
    title: "Office",
    description: "Come say hello at our office HQ.",
    action: "hi@company.com",
    href: "mailto:hi@company.com",
  },
  {
    icon: <PhoneIcon />,
    title: "Phone",
    description: "Mon-Fri from 8am to 5pm.",
    action: "+1 (555) 000-0000",
    href: "tel:+15550000000",
  },
]
const MAX = 500

type ContactChannelsFormProps = Omit<
  React.ComponentProps<"section">,
  "title"
> & {
  theme?: "default" | "brand"
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  channels?: Channel[]
}

export function ContactChannelsForm({
  theme = "default",
  subheading = "Contact us",
  title = "Chat to our friendly team",
  description = "We’d love to hear from you. Please fill out this form or shoot us an email.",
  channels = CHANNELS,
  className,
  ...props
}: ContactChannelsFormProps) {
  const brand = theme === "brand"
  const id = React.useId()
  const [message, setMessage] = React.useState("")
  const [sent, setSent] = React.useState(false)
  return (
    <section
      data-theme={theme}
      className={cn(
        "py-8xl tablet:py-10xl",
        brand ? "bg-brand-section" : "bg-primary",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7xl px-2xl tablet:gap-8xl tablet:px-3xl">
        <div className="flex max-w-[768px] flex-col gap-2xl tablet:gap-3xl">
          <div className="flex flex-col gap-xl">
            <p
              className={cn(
                "text-sm font-semibold tablet:text-md",
                brand ? "text-secondary-on-brand" : "text-brand-secondary"
              )}
            >
              {subheading}
            </p>
            <h2
              className={cn(
                "text-display-md font-semibold",
                brand ? "text-primary-on-brand" : "text-primary"
              )}
            >
              {title}
            </h2>
          </div>
          <p
            className={cn(
              "text-lg tablet:text-xl",
              brand ? "text-tertiary-on-brand" : "text-tertiary"
            )}
          >
            {description}
          </p>
        </div>
        <div className="flex flex-col gap-7xl desktop:flex-row desktop:items-start desktop:gap-8xl max-desktop:print:block max-desktop:print:space-y-7xl">
          <ul className="grid flex-1 gap-6xl tablet:grid-cols-2 tablet:gap-x-5xl tablet:gap-y-7xl">
            {channels.map((channel) => (
              <li
                key={channel.title}
                className="flex flex-col items-start gap-xl tablet:gap-2xl print:break-inside-avoid"
              >
                <span
                  aria-hidden
                  className={cn(
                    "flex size-6 [&_svg]:size-6",
                    brand ? "text-primary-on-brand" : "text-fg-brand-primary"
                  )}
                >
                  {channel.icon}
                </span>
                <div className="flex flex-col gap-xs">
                  <h3
                    className={cn(
                      "text-lg font-semibold",
                      brand ? "text-primary-on-brand" : "text-primary"
                    )}
                  >
                    {channel.title}
                  </h3>
                  <p
                    className={cn(
                      "text-md",
                      brand ? "text-tertiary-on-brand" : "text-tertiary"
                    )}
                  >
                    {channel.description}
                  </p>
                </div>
                <Link
                  size="md"
                  hierarchy={brand ? "white" : "color"}
                  href={channel.href}
                >
                  {channel.action}
                </Link>
              </li>
            ))}
          </ul>
          <form
            className={cn(
              "flex flex-col gap-5xl tablet:rounded-2xl tablet:px-5xl tablet:py-6xl tablet:forced-edge desktop:w-[512px] desktop:shrink-0",
              brand
                ? "-mx-2xl bg-primary px-2xl py-5xl tablet:mx-0"
                : "tablet:bg-secondary"
            )}
            onSubmit={(event) => {
              event.preventDefault()
              setSent(true)
            }}
          >
            <div className="flex flex-col gap-4xl">
              <div className="flex flex-col gap-4xl tablet:flex-row tablet:gap-5xl print:break-inside-avoid">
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
