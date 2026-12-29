"use client"

import * as React from "react"
import { Accordion } from "@base-ui/react/accordion"
import CircleMinusIcon from "@healing-icons/react/outline/circle-minus"
import CirclePlusIcon from "@healing-icons/react/outline/circle-plus"

import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { Button } from "@/registry/healing/ui/button"

// Block faq-01 (Figma FAQ section 1360:3728, type accordion-01): đệm trên dưới 96 (mobile 64), ba khối cách 64 (mobile 48).
// Đầu trang chữ giữa tối đa 768: Display md Semibold (36, mobile 30), mô tả Text xl (mobile lg) cách 20 (mobile 16).
// Danh sách hỏi đáp rộng 768, mục cách 32; từ mục thứ hai có viền trên và đệm trên 24 (Figma FAQ item divider=true;
// viền vẽ bằng bóng inset để không cộng 1 px chiều cao, như nét viền bên trong của Figma).
// Mục: câu hỏi Text md Semibold, trả lời Text md cách 4, link sm; icon 24 bên phải (cộng khi đóng, trừ khi mở), cách 16.
// Dùng Base UI Accordion (nút bấm có aria-expanded, panel gắn với nút) vì Accordion của thư viện chỉ có kiểu chevron.
// Thẻ liên hệ: nền bg-secondary bo 16, đệm 32 32 40 (mobile 32 20), các phần cách 32 (mobile 24), avatar 48 56 48 chồng 16, chữ cách 8, nút xl.
// theme brand: nền bg-brand-section, thẻ bg-brand-section-subtle, chữ on-brand, viền border-brand-alt.

type FaqEntry = { question: string; answer: React.ReactNode; href?: string }

const FAQS: FaqEntry[] = [
  {
    question: "Is there a free trial available?",
    answer:
      "Yes, you can try us for free for 30 days. If you want, we’ll provide you with a free, personalized 30-minute onboarding call to get you up and running as soon as possible.",
    href: "#free-trial",
  },
  {
    question: "Can I change my plan later?",
    answer: "Of course. Our pricing scales with your company. Chat to our friendly team to find a solution that works for you.",
  },
  {
    question: "What is your cancellation policy?",
    answer: "We understand that things change. You can cancel your plan at any time and we’ll refund you the difference already paid.",
  },
  {
    question: "Can other info be added to an invoice?",
    answer: "At the moment, the only way to add additional information to invoices is to add the information to the workspace’s name.",
  },
  {
    question: "How does billing work?",
    answer: "Plans are per workspace, not per account. You can upgrade one workspace, and still have any number of free workspaces.",
  },
  {
    question: "How do I change my account email?",
    answer: "You can change the email address associated with your account by going to your account settings from a laptop or desktop.",
  },
]

type FaqSectionProps = React.ComponentProps<"section"> & {
  theme?: "default" | "brand"
  title?: React.ReactNode
  description?: React.ReactNode
  items?: FaqEntry[]
}

export function FaqSection({
  theme = "default",
  title = "Frequently asked questions",
  description = "Everything you need to know about the product and billing.",
  items = FAQS,
  className,
  ...props
}: FaqSectionProps) {
  const brand = theme === "brand"
  const headingId = React.useId()
  return (
    <section
      data-theme={theme}
      aria-labelledby={props["aria-label"] ? undefined : headingId}
      className={cn("py-8xl tablet:py-10xl", brand ? "bg-brand-section" : "bg-primary", className)}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center gap-7xl px-2xl text-center tablet:gap-8xl tablet:px-3xl">
        <div className="flex max-w-[768px] flex-col gap-2xl tablet:gap-3xl">
          <h2 id={headingId} className={cn("text-display-md font-semibold", brand ? "text-primary-on-brand" : "text-primary")}>
            {title}
          </h2>
          <p className={cn("text-lg tablet:text-xl", brand ? "text-tertiary-on-brand" : "text-tertiary")}>{description}</p>
        </div>

        <Accordion.Root defaultValue={[0]} className="flex w-full max-w-[768px] flex-col gap-5xl text-start">
          {items.map((item, index) => (
            <Accordion.Item
              key={item.question}
              value={index}
              className={cn(index > 0 && [
                  "pt-4xl",
                  brand ? "shadow-[inset_0_1px_0_var(--color-border-brand-alt)] forced-colors:border-t" : "shadow-[inset_0_1px_0_var(--color-border-secondary)] forced-colors:border-t",
                ])}
            >
              <Accordion.Header render={<h3 />} className="flex">
                <Accordion.Trigger className="group/faq-trigger flex flex-1 cursor-pointer items-start gap-2xl rounded-xs text-start outline-none focus-visible:shadow-focus-ring">
                  <span className={cn("flex-1 text-md font-semibold", brand ? "text-primary-on-brand" : "text-primary")}>
                    {item.question}
                  </span>
                  <span aria-hidden className={cn("flex [&_svg]:size-6", brand ? "text-tertiary-on-brand" : "text-fg-quaternary")}>
                    <CirclePlusIcon className="group-data-panel-open/faq-trigger:hidden" />
                    <CircleMinusIcon className="hidden group-data-panel-open/faq-trigger:block" />
                  </span>
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Panel className="flow-root h-(--accordion-panel-height) transition-[height,clip-path] duration-200 [transition-behavior:normal,allow-discrete] ease-[var(--easing-enter),step-end] motion-reduce:transition-none data-ending-style:h-0 data-ending-style:ease-[var(--easing-enter),step-start] data-ending-style:[clip-path:inset(-4px)] data-starting-style:h-0 data-starting-style:[clip-path:inset(-4px)]">
                {/* Lùi phải theo icon (24 + 16) như Figma: chữ trả lời không chạy dưới icon. */}
                <div className="flex flex-col items-start gap-xs pe-6xl pt-xs">
                  <p className={cn("text-md", brand ? "text-tertiary-on-brand" : "text-tertiary")}>{item.answer}</p>
                  {item.href && (
                    <a
                      href={item.href}
                      className={cn(
                        "rounded-xs text-sm font-semibold outline-none hover:underline focus-visible:shadow-focus-ring",
                        brand ? "text-secondary-on-brand" : "text-brand-secondary"
                      )}
                    >
                      Learn more<span className="sr-only"> about {item.question.replace(/\?$/, "").toLowerCase()}</span>
                    </a>
                  )}
                </div>
              </Accordion.Panel>
            </Accordion.Item>
          ))}
        </Accordion.Root>

        <div
          className={cn(
            "flex w-full flex-col items-center gap-4xl rounded-2xl px-3xl py-5xl tablet:gap-5xl tablet:px-5xl tablet:pb-6xl print:break-inside-avoid",
            brand ? "bg-brand-section-subtle" : "bg-secondary"
          )}
        >
          {/* Chữ viết tắt của hai avatar bên lùi ra phía ngoài để không bị avatar giữa che. */}
          <div className="flex items-start [&>*]:ring-[1.5px] [&>*]:ring-(--color-border-white)">
            <Avatar size="xl" color="blue" className="mt-md">
              <AvatarFallback className="pe-2xl">OR</AvatarFallback>
            </Avatar>
            <Avatar size="2xl" color="purple" className="z-10 -ms-2xl">
              <AvatarFallback>PB</AvatarFallback>
            </Avatar>
            <Avatar size="xl" color="pink" className="mt-md -ms-2xl">
              <AvatarFallback className="ps-2xl">AF</AvatarFallback>
            </Avatar>
          </div>
          <div className="flex max-w-[768px] flex-col gap-md">
            <h3 className={cn("text-xl font-semibold", brand ? "text-primary-on-brand" : "text-primary")}>Still have questions?</h3>
            <p className={cn("text-md tablet:text-lg", brand ? "text-tertiary-on-brand" : "text-tertiary")}>
              Can’t find the answer you’re looking for? Please chat to our friendly team.
            </p>
          </div>
          <Button size="xl" render={<a href="#contact" />}>
            Get in touch
          </Button>
        </div>
      </div>
    </section>
  )
}
