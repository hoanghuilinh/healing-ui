"use client"

import * as React from "react"
import LocationIcon from "@healing-icons/react/outline/location"
import MsgsIcon from "@healing-icons/react/outline/msgs"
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
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/healing/ui/input-group"
import { Link } from "@/registry/healing/ui/link"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/healing/ui/select"
import { Textarea } from "@/registry/healing/ui/textarea"
import { SocialLogo } from "@/registry/healing/ui/social-button"

// Block contact-11 (Figma Contact section 1438:267698, type simple-form-05): cột thông tin nền brand rộng 416 bên trái, form bên phải.
// Cột trái (aside): đệm 48 (mobile 64 trên dưới, lề 16), nội dung trên và mạng xã hội dưới (space-between); tiêu đề Display xs
// Semibold, mô tả Text lg cách 16; 3 kênh (.Contact text icon-left) cách 32: icon 24, tên Text lg Semibold, mô tả Text md cách 4,
// link md cách 20; mạng xã hội 24 cách 32. Cột phải: đệm trên dưới 96 (mobile 64), khối 448 giữa: tiêu đề Display md, mô tả có
// link email, form có nhóm Services và nút Get started như contact-10. Figma mobile bỏ cột thông tin; code giữ lại, xếp trên form
// để không mất kênh liên hệ. Figma chỉ có theme default (nền cột là bg-brand-section).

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

type Channel = {
  icon: React.ReactNode
  title: string
  description: string
  action: string
  href: string
}

const CHANNELS: Channel[] = [
  {
    icon: <MsgsIcon />,
    title: "Chat to us",
    description: "Our friendly team is here to help.",
    action: "hi@company.com",
    href: "mailto:hi@company.com",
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

// Logo LinkedIn chưa có trong social-logos.tsx nên vẽ tại đây (như blog-post-03). Figma còn YouTube, social-logos.tsx chưa có nên bỏ.
const LINKEDIN =
  "M22.2234 0H1.77187C0.792187 0 0 0.773438 0 1.72969V22.2656C0 23.2219 0.792187 24 1.77187 24H22.2234C23.2031 24 24 23.2219 24 22.2703V1.72969C24 0.773438 23.2031 0 22.2234 0ZM7.12031 20.4516H3.55781V8.99531H7.12031V20.4516ZM5.33906 7.43438C4.19531 7.43438 3.27188 6.51094 3.27188 5.37187C3.27188 4.23281 4.19531 3.30937 5.33906 3.30937C6.47813 3.30937 7.40156 4.23281 7.40156 5.37187C7.40156 6.50625 6.47813 7.43438 5.33906 7.43438ZM20.4516 20.4516H16.8937V14.8828C16.8937 13.5562 16.8703 11.8453 15.0422 11.8453C13.1906 11.8453 12.9094 13.2937 12.9094 14.7891V20.4516H9.35625V8.99531H12.7687V10.5609H12.8156C13.2891 9.66094 14.4516 8.70938 16.1813 8.70938C19.7859 8.70938 20.4516 11.0813 20.4516 14.1656V20.4516V20.4516Z"

const YOUTUBE =
  "M22.75 4.83C23.12 5.21 23.39 5.67 23.52 6.19C24.02 8.07 24.02 12 24.02 12C24.02 12 24.02 15.93 23.52 17.81C23.39 18.33 23.12 18.79 22.75 19.17C22.37 19.54 21.91 19.81 21.4 19.95C19.52 20.45 12.02 20.45 12.02 20.45C12.02 20.45 4.52 20.45 2.65 19.95C2.14 19.81 1.67 19.54 1.3 19.17C0.93 18.79 0.66 18.33 0.53 17.81C0.02 15.93 0.02 12 0.02 12C0.02 12 0.02 8.07 0.53 6.19C0.66 5.67 0.93 5.21 1.3 4.83C1.67 4.46 2.14 4.19 2.65 4.05C4.52 3.55 12.02 3.55 12.02 3.55C12.02 3.55 19.52 3.55 21.4 4.05C21.91 4.19 22.37 4.46 22.75 4.83ZM15.84 12L9.57 8.43V15.57L15.84 12Z"

// Hai logo mà SocialLogo chưa có, vẽ ngay tại đây.
const DRAWN = { linkedin: LINKEDIN, youtube: YOUTUBE }

const SOCIALS = [
  { social: "facebook", label: "Facebook" },
  { social: "x", label: "X" },
  { social: "linkedin", label: "LinkedIn" },
  { social: "youtube", label: "YouTube" },
  { social: "dribbble", label: "Dribbble" },
] as const

type ContactSidebarFormProps = Omit<
  React.ComponentProps<"section">,
  "title"
> & {
  sidebarTitle?: React.ReactNode
  sidebarDescription?: React.ReactNode
  channels?: Channel[]
  title?: React.ReactNode
  description?: React.ReactNode
}

export function ContactSidebarForm({
  sidebarTitle = "Get in touch",
  sidebarDescription = "We’d love to hear from you. Our friendly team is always here to chat.",
  channels = CHANNELS,
  title = "Level up your brand",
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
}: ContactSidebarFormProps) {
  const id = React.useId()
  const [country, setCountry] = React.useState("US")
  const [message, setMessage] = React.useState("")
  const [sent, setSent] = React.useState(false)
  const code = COUNTRIES.find((c) => c.value === country)?.code
  return (
    <section
      className={cn("flex flex-col bg-primary desktop:flex-row", className)}
      {...props}
    >
      <aside
        aria-label="Contact details"
        className="flex flex-col justify-between gap-5xl bg-brand-section px-2xl py-8xl forced-edge tablet:px-3xl desktop:w-[416px] desktop:shrink-0 desktop:p-7xl"
      >
        <div className="flex flex-col gap-5xl">
          <div className="flex flex-col gap-2xl">
            <h2 className="text-display-xs font-semibold text-primary-on-brand">
              {sidebarTitle}
            </h2>
            <p className="text-lg text-tertiary-on-brand">
              {sidebarDescription}
            </p>
          </div>
          <ul className="flex flex-col gap-5xl">
            {channels.map((channel) => (
              <li
                key={channel.title}
                className="flex gap-2xl print:break-inside-avoid"
              >
                <span
                  aria-hidden
                  className="flex size-6 shrink-0 text-primary-on-brand [&_svg]:size-6"
                >
                  {channel.icon}
                </span>
                <div className="flex flex-col items-start gap-3xl">
                  <div className="flex flex-col gap-xs">
                    <h3 className="text-lg font-semibold text-primary-on-brand">
                      {channel.title}
                    </h3>
                    <p className="text-md text-tertiary-on-brand">
                      {channel.description}
                    </p>
                  </div>
                  <Link size="md" hierarchy="white" href={channel.href}>
                    {channel.action}
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <ul className="flex gap-5xl">
          {SOCIALS.map((s) => (
            <li key={s.social}>
              <a
                href="#"
                aria-label={s.label}
                className="flex rounded-xs text-tertiary-on-brand outline-none focus-visible:shadow-focus-ring"
              >
                {s.social === "linkedin" || s.social === "youtube" ? (
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="size-6"
                    fill="currentColor"
                  >
                    <path fillRule="evenodd" d={DRAWN[s.social]} />
                  </svg>
                ) : (
                  <SocialLogo
                    social={s.social}
                    variant="mono"
                    className="size-6"
                  />
                )}
              </a>
            </li>
          ))}
        </ul>
      </aside>
      <div className="flex flex-1 items-center justify-center px-2xl py-8xl tablet:px-3xl tablet:py-10xl">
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
                <FieldLabel htmlFor={`${id}-phone`}>Phone number</FieldLabel>
                {/* Số điện thoại đọc từ trái sang phải ở mọi ngôn ngữ, mã nước đứng trước số. */}
                <InputGroup dir="ltr" size="lg">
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
              <fieldset className="flex flex-col gap-2xl">
                <legend className="mb-2xl text-sm font-medium text-secondary">
                  Services
                </legend>
                <div className="grid grid-flow-col grid-cols-[1fr_auto] grid-rows-3 gap-x-xl gap-y-2xl tablet:gap-x-8xl">
                  {SERVICES.map((service) => (
                    <Field key={service} orientation="horizontal" size="sm">
                      <Checkbox name="services" value={service} size="md" />
                      <FieldLabel size="md">{service}</FieldLabel>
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
    </section>
  )
}
