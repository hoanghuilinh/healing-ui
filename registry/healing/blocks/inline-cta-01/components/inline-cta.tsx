"use client"

import * as React from "react"
import CircleCheckIcon from "@healing-icons/react/outline/circle-check"
import EnvelopeIcon from "@healing-icons/react/outline/envelope"
import Layers2Icon from "@healing-icons/react/outline/layers-2"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { Field, FieldLabel } from "@/registry/healing/ui/field"
import { FileTypeIcon } from "@/registry/healing/ui/file-type-icon"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/healing/ui/input-group"
import { Link } from "@/registry/healing/ui/link"
import { PaymentMethodIcon } from "@/registry/healing/ui/payment-method-icon"

// Block inline-cta-01 đến 07 (Figma Inline CTA 1255:131915): khối kêu gọi hành động chèn giữa nội dung ứng dụng. Khung
// rộng tối đa 768, viền border-secondary bo 12, bóng xs; tiêu đề Text md Semibold (h3), mô tả Text sm tertiary, cách 2; nội dung cách 20.
// Từ tablet là bản desktop của Figma: nút xếp ngang (phụ trước, chính sau), cỡ sm. Mobile: nút rộng đầy, nút chính lên trên.
// image: ảnh trái 239 (mobile trên, cao 200), chữ và nút phải, đệm 24 (mobile 20 dọc, 16 ngang).
// actions: chữ và hai nút, đệm 24 (mobile 16).
// email-field: ô email có nhãn (Input group md, icon thư) và nút md, rộng 400 (mobile xếp dọc, cách 12).
// change-plan: thẻ gói (viền bo 8, từ tablet nền bg-primary-alt): đầu thẻ Featured icon sm và tên gói, có vạch dưới; thân thẻ giá Display sm, mô tả, hai nút.
// upgrade-plan: ba dòng lợi ích (icon tròn có dấu tích màu success, tên, mô tả Text md), hai nút.
// payment-method: thẻ phương thức thanh toán: logo 46 x 32, tên, hạn, email nhận hoá đơn; nút Edit (mobile là link).
// receipt: tệp hoá đơn (icon tệp 40, tên, dung lượng) và hai nút; mobile bỏ khung thẻ, nút xuống dưới.
// Đệm mobile Figma khác nhau theo type (16, 20, 24): code theo đúng từng type để khớp chiều cao.
// Ảnh là ô nền (bg-tertiary). Thay bằng <img> thì giữ các class của ô: viền ảnh vẽ bằng outline nên hiện cả trên ảnh.

export type InlineCtaType =
  | "image"
  | "actions"
  | "email-field"
  | "change-plan"
  | "upgrade-plan"
  | "payment-method"
  | "receipt"

/** Hai nút: phụ trước, chính sau (desktop); mobile xếp dọc, nút chính lên trên, rộng đầy. */
function Actions({
  secondary,
  primary,
  stack = true,
  className,
}: {
  secondary: string
  primary: string
  stack?: boolean
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex gap-xl",
        stack
          ? "flex-col-reverse tablet:flex-row [&>*]:w-full tablet:[&>*]:w-auto"
          : "flex-row flex-wrap",
        className
      )}
    >
      <Button size="sm" hierarchy="secondary">
        {secondary}
      </Button>
      <Button size="sm">{primary}</Button>
    </div>
  )
}

function Heading({
  id,
  title,
  description,
}: {
  id: string
  title: string
  description: string
}) {
  return (
    <div className="flex flex-col gap-xxs">
      <h3 id={id} className="text-md font-semibold text-primary">
        {title}
      </h3>
      <p className="text-sm text-tertiary">{description}</p>
    </div>
  )
}

const INNER = "rounded-md inset-ring-1 inset-ring-(--color-border-secondary)"

function EmailForm() {
  const id = React.useId()
  const [done, setDone] = React.useState(false)
  return (
    <form
      className="flex flex-col gap-xl tablet:w-[400px] tablet:flex-row tablet:items-end tablet:gap-2xl print:break-inside-avoid"
      onSubmit={(event) => {
        event.preventDefault()
        setDone(true)
      }}
    >
      <Field className="flex-1">
        <FieldLabel htmlFor={`${id}-email`}>Email</FieldLabel>
        <InputGroup>
          <InputGroupAddon>
            <EnvelopeIcon />
          </InputGroupAddon>
          <InputGroupInput
            id={`${id}-email`}
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            required
          />
        </InputGroup>
      </Field>
      <Button type="submit">Subscribe</Button>
      <p role="status" className="sr-only">
        {done ? "Thanks for subscribing." : ""}
      </p>
    </form>
  )
}

const BENEFITS = [
  { title: "Unlimited projects", text: "Create as many as you need." },
  { title: "Advanced analytics", text: "Track every metric in real time." },
  {
    title: "Priority support",
    text: "Get answers from our team within one hour.",
  },
]

type Content = {
  title: string
  description: string
  pad: string
}

const CONTENT: Record<InlineCtaType, Content> = {
  image: {
    title: "Join our design community",
    description:
      "Meet other designers, share your work and get honest feedback.",
    pad: "px-2xl py-3xl tablet:p-4xl",
  },
  actions: {
    title: "Your free trial ends in 7 days",
    description:
      "Upgrade now to keep your projects, files and team in one place.",
    pad: "px-2xl py-3xl tablet:p-4xl",
  },
  "email-field": {
    title: "Get product updates",
    description:
      "Stay up to date with new features and releases. No spam, ever.",
    pad: "px-2xl py-3xl tablet:p-4xl",
  },
  "change-plan": {
    title: "Change your plan",
    description: "Pick the plan that fits your team.",
    pad: "px-2xl py-3xl tablet:p-4xl",
  },
  "upgrade-plan": {
    title: "Upgrade to Pro",
    description: "Unlock more for your growing team.",
    pad: "px-2xl py-3xl tablet:p-4xl",
  },
  "payment-method": {
    title: "Payment method",
    description: "Change how you pay for your plan.",
    pad: "px-2xl py-3xl tablet:p-4xl",
  },
  receipt: {
    title: "Your receipt is ready",
    description: "Download the invoice for your records.",
    pad: "px-2xl py-3xl tablet:p-4xl",
  },
}

function Body({ type }: { type: InlineCtaType }) {
  switch (type) {
    case "image":
    case "actions":
      return (
        <Actions
          secondary={type === "image" ? "Learn more" : "Dismiss"}
          primary={type === "image" ? "Join now" : "Upgrade plan"}
        />
      )
    case "email-field":
      return <EmailForm />
    case "change-plan":
      return (
        <div
          className={cn(
            "flex flex-col bg-primary tablet:bg-primary-alt",
            INNER
          )}
        >
          <div className="flex items-center gap-xl py-xl ps-2xl pe-3xl shadow-[inset_0_-1px_0_var(--color-border-secondary)] forced-colors:border-b">
            <FeaturedIcon size="sm" type="soft" color="brand">
              <Layers2Icon />
            </FeaturedIcon>
            <p className="text-md font-semibold text-secondary">Basic plan</p>
          </div>
          <div className="flex flex-col gap-3xl p-2xl">
            <div className="flex flex-col gap-xs">
              <p className="flex items-end gap-xs">
                <span className="text-display-md font-semibold text-secondary tablet:text-display-sm">
                  $10
                </span>
                <span className="text-sm text-tertiary">per month</span>
              </p>
              <p className="text-sm text-tertiary">
                Includes up to 10 users, 20 GB of storage and basic reporting.
              </p>
            </div>
            <Actions secondary="Cancel" primary="Change plan" stack={false} />
          </div>
        </div>
      )
    case "upgrade-plan":
      return (
        <>
          <ul className="flex flex-col gap-2xl">
            {BENEFITS.map((b) => (
              <li key={b.title} className="flex items-start gap-xl">
                <CircleCheckIcon
                  aria-hidden
                  className="size-6 shrink-0 text-(--color-check-icon-fg-success)"
                />
                <div className="flex flex-col text-md">
                  <p className="font-medium text-secondary">{b.title}</p>
                  <p className="text-tertiary">{b.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <Actions secondary="Maybe later" primary="Upgrade now" />
        </>
      )
    case "payment-method":
      return (
        <div className={cn("flex items-start gap-xl p-2xl", INNER)}>
          <PaymentMethodIcon size="md" />
          <div className="flex min-w-0 flex-1 flex-col gap-md">
            <div className="flex items-start justify-between gap-md">
              <div className="flex flex-col text-sm">
                <p className="font-medium text-secondary">
                  Card ending in 1234
                </p>
                <p className="text-tertiary">Expires 06/2028</p>
              </div>
              <Button
                size="sm"
                hierarchy="secondary"
                className="hidden tablet:inline-flex"
              >
                Edit<span className="sr-only"> payment method</span>
              </Button>
              <Link
                hierarchy="gray"
                render={<button type="button" />}
                className="tablet:hidden"
              >
                Edit<span className="sr-only"> payment method</span>
              </Link>
            </div>
            <p className="flex items-center gap-sm text-sm text-tertiary">
              <EnvelopeIcon
                aria-hidden
                className="size-3 shrink-0 text-fg-quaternary"
              />
              billing@example.com
            </p>
          </div>
        </div>
      )
    case "receipt":
      return (
        <div className="flex flex-col gap-3xl tablet:flex-row tablet:items-center tablet:justify-between tablet:gap-2xl tablet:rounded-md tablet:p-2xl tablet:inset-ring-1 tablet:inset-ring-(--color-border-secondary)">
          <div className="flex min-w-0 items-center gap-xl">
            <FileTypeIcon format="pdf" />
            <div className="flex flex-col text-sm">
              <p className="font-medium text-secondary">Invoice-2026-11.pdf</p>
              <p className="text-tertiary">120 KB</p>
            </div>
          </div>
          <Actions secondary="View" primary="Download" />
        </div>
      )
  }
}

type InlineCtaProps = React.ComponentProps<"section"> & {
  type?: InlineCtaType
}

export function InlineCta({
  type = "image",
  className,
  ...props
}: InlineCtaProps) {
  const id = React.useId()
  const content = CONTENT[type]
  const inner = (
    <div className={cn("flex flex-1 flex-col gap-3xl", content.pad)}>
      <Heading
        id={`${id}-title`}
        title={content.title}
        description={content.description}
      />
      <Body type={type} />
    </div>
  )
  return (
    <section
      aria-labelledby={`${id}-title`}
      data-slot="inline-cta"
      data-type={type}
      className={cn(
        "flex w-full max-w-[768px] flex-col overflow-hidden rounded-xl bg-primary shadow-xs inset-ring-1 inset-ring-(--color-border-secondary) print:break-inside-avoid",
        type === "image" && "tablet:flex-row",
        className
      )}
      {...props}
    >
      {type === "image" ? (
        <div
          aria-hidden
          className="h-[200px] shrink-0 rounded-t-xl bg-tertiary outline-1 -outline-offset-1 outline-(--color-border-image) outline-solid tablet:h-auto tablet:w-[239px] tablet:rounded-none tablet:rounded-s-xl"
        />
      ) : null}
      {inner}
    </section>
  )
}
