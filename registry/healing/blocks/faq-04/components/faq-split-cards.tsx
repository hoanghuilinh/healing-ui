"use client"

import * as React from "react"
import { Accordion } from "@base-ui/react/accordion"
import CircleMinusIcon from "@healing-icons/react/outline/circle-minus"
import CirclePlusIcon from "@healing-icons/react/outline/circle-plus"

import { cn } from "@/registry/healing/lib/utils"
import { Link } from "@/registry/healing/ui/link"

// Block faq-04 (Figma FAQ section 1360:3728, type accordion-04): bố cục hai cột như faq-03, mục hỏi đáp dạng thẻ như faq-02.
// Đệm trên dưới 96 (mobile 64); khung 1280 lề 20 (mobile 16). Desktop (từ 1024) hai cột 588 cách 64; dưới desktop xếp dọc cách 48.
// Cột chữ: "Support" Text md Semibold brand (mobile sm) cách tiêu đề 12, h2 Display md Semibold, mô tả Text lg cách 20 (mobile 16).
// Cột hỏi đáp: mục cách 16, mỗi mục là thẻ bo 16 đệm 24 (mobile 20), mục đang mở có nền bg-secondary (brand: bg-brand-section-subtle);
// icon 24 bên phải cách câu hỏi 16 (mobile 8), trả lời lùi phải theo icon. Dùng Base UI Accordion như faq-01. theme brand: nền bg-brand-section.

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
    answer:
      "Of course. Our pricing scales with your company. Chat to our friendly team to find a solution that works for you.",
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "We understand that things change. You can cancel your plan at any time and we’ll refund you the difference already paid.",
  },
  {
    question: "Can other info be added to an invoice?",
    answer:
      "At the moment, the only way to add additional information to invoices is to add the information to the workspace’s name.",
  },
  {
    question: "How does billing work?",
    answer:
      "Plans are per workspace, not per account. You can upgrade one workspace, and still have any number of free workspaces.",
  },
  {
    question: "How do I change my account email?",
    answer:
      "You can change the email address associated with your account by going to your account settings from a laptop or desktop.",
  },
]

type FaqSectionProps = React.ComponentProps<"section"> & {
  theme?: "default" | "brand"
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  items?: FaqEntry[]
}

export function FaqSplitCards({
  theme = "default",
  subheading = "Support",
  title = "FAQs",
  description = (
    <>
      Everything you need to know about the product and billing. Can’t find the
      answer you’re looking for? Please{" "}
      <a
        href="#contact"
        className="rounded-xs box-decoration-clone underline underline-offset-2 outline-none focus-visible:shadow-focus-ring"
      >
        chat to our friendly team
      </a>
      .
    </>
  ),
  items = FAQS,
  className,
  ...props
}: FaqSectionProps) {
  const brand = theme === "brand"
  const headingId = React.useId()
  return (
    <section
      data-slot="faq-split-cards"
      data-theme={theme}
      aria-labelledby={props["aria-label"] ? undefined : headingId}
      className={cn(
        "py-8xl tablet:py-10xl",
        brand ? "bg-brand-section" : "bg-primary",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7xl px-2xl tablet:px-3xl desktop:flex-row desktop:gap-8xl">
        <div className="flex flex-col gap-2xl tablet:gap-3xl desktop:flex-1">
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
              id={headingId}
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
              "text-lg",
              brand ? "text-tertiary-on-brand" : "text-tertiary"
            )}
          >
            {description}
          </p>
        </div>

        <Accordion.Root
          defaultValue={[0]}
          className="flex flex-col gap-2xl desktop:flex-1"
        >
          {items.map((item, index) => (
            <Accordion.Item
              key={item.question}
              value={index}
              className={cn(
                "rounded-2xl p-3xl tablet:p-4xl print:break-inside-avoid data-open:forced-edge",
                brand
                  ? "data-open:bg-brand-section-subtle"
                  : "data-open:bg-secondary"
              )}
            >
              <Accordion.Header render={<h3 />} className="flex">
                <Accordion.Trigger className="group/faq-trigger flex flex-1 cursor-pointer items-start gap-md rounded-xs text-start tablet:gap-2xl outline-none focus-visible:shadow-focus-ring">
                  <span
                    className={cn(
                      "flex-1 text-md font-semibold",
                      brand ? "text-primary-on-brand" : "text-primary"
                    )}
                  >
                    {item.question}
                  </span>
                  <span
                    aria-hidden
                    className={cn(
                      "flex [&_svg]:size-6",
                      brand ? "text-tertiary-on-brand" : "text-fg-quaternary"
                    )}
                  >
                    <CirclePlusIcon className="group-data-panel-open/faq-trigger:hidden" />
                    <CircleMinusIcon className="hidden group-data-panel-open/faq-trigger:block" />
                  </span>
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Panel className="flow-root h-(--accordion-panel-height) transition-[height,clip-path] [transition-behavior:normal,allow-discrete] duration-200 ease-[var(--easing-enter),step-end] data-ending-style:h-0 data-ending-style:ease-[var(--easing-enter),step-start] data-ending-style:[clip-path:inset(-4px)] data-starting-style:h-0 data-starting-style:[clip-path:inset(-4px)] motion-reduce:transition-none">
                {/* Lùi phải theo icon (24 và khoảng cách) như Figma: chữ trả lời không chạy dưới icon. */}
                <div className="flex flex-col items-start gap-xs pe-5xl pt-xs tablet:pe-6xl">
                  <p
                    className={cn(
                      "text-md",
                      brand ? "text-tertiary-on-brand" : "text-tertiary"
                    )}
                  >
                    {item.answer}
                  </p>
                  {item.href && (
                    <Link
                      href={item.href}
                      hierarchy={brand ? "white" : "color"}
                    >
                      Learn more
                      <span className="sr-only">
                        {" "}
                        about {item.question.replace(/\?$/, "").toLowerCase()}
                      </span>
                    </Link>
                  )}
                </div>
              </Accordion.Panel>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  )
}
