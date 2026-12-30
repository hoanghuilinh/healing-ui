import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { Link } from "@/registry/healing/ui/link"

// Block faq-05 (Figma FAQ section 1360:3728, type simple-04): đệm trên dưới 96 (mobile 64), các khối cách 64 (mobile 48); khung 1280 lề 20 (mobile 16).
// Đầu mục trái, rộng tối đa 768: h2 Display md Semibold, mô tả Text xl (mobile lg) cách 20 (mobile 16).
// Lưới hỏi đáp luôn mở, không icon (Figma FAQ item open=true): 3 cột 392 cách 32, hàng cách 64 (tablet 2 cột; mobile một cột cách 40).
// Mỗi mục: câu hỏi Text md Semibold, trả lời Text md cách 4, link "Learn more" sm. Thẻ liên hệ ngang: nền bg-secondary bo 16 đệm 32
// (mobile 32 20); desktop chữ trái, nút phải ngang tiêu đề; mobile xếp dọc cách 24. theme brand: nền bg-brand-section, chữ on-brand, link white.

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
    href: "#plans",
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "We understand that things change. You can cancel your plan at any time and we’ll refund you the difference already paid.",
    href: "#cancellation",
  },
  {
    question: "Can other info be added to an invoice?",
    answer:
      "At the moment, the only way to add additional information to invoices is to add the information to the workspace’s name.",
    href: "#invoices",
  },
  {
    question: "How does billing work?",
    answer:
      "Plans are per workspace, not per account. You can upgrade one workspace, and still have any number of free workspaces.",
    href: "#billing",
  },
  {
    question: "How do I change my account email?",
    answer:
      "You can change the email address associated with your account by going to your account settings from a laptop or desktop.",
    href: "#account-email",
  },
]

type FaqGridProps = React.ComponentProps<"section"> & {
  theme?: "default" | "brand"
  title?: React.ReactNode
  description?: React.ReactNode
  items?: FaqEntry[]
}

export function FaqGrid({
  theme = "default",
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
}: FaqGridProps) {
  const brand = theme === "brand"
  const headingId = React.useId()
  return (
    <section
      data-slot="faq-grid"
      data-theme={theme}
      aria-labelledby={props["aria-label"] ? undefined : headingId}
      className={cn(
        "py-8xl tablet:py-10xl",
        brand ? "bg-brand-section" : "bg-primary",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7xl px-2xl tablet:gap-8xl tablet:px-3xl print:block print:space-y-7xl">
        <div className="flex max-w-[768px] flex-col gap-2xl tablet:gap-3xl">
          <h2
            id={headingId}
            className={cn(
              "text-display-md font-semibold",
              brand ? "text-primary-on-brand" : "text-primary"
            )}
          >
            {title}
          </h2>
          <p
            className={cn(
              "text-lg tablet:text-xl",
              brand ? "text-tertiary-on-brand" : "text-tertiary"
            )}
          >
            {description}
          </p>
        </div>

        <dl className="grid gap-6xl tablet:grid-cols-2 tablet:gap-x-5xl tablet:gap-y-8xl desktop:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.question}
              className="flex flex-col items-start gap-xs"
            >
              <dt
                className={cn(
                  "text-md font-semibold",
                  brand ? "text-primary-on-brand" : "text-primary"
                )}
              >
                {item.question}
              </dt>
              <dd
                className={cn(
                  "text-md",
                  brand ? "text-tertiary-on-brand" : "text-tertiary"
                )}
              >
                {item.answer}
              </dd>
              {item.href && (
                <dd className="flex">
                  <Link href={item.href} hierarchy={brand ? "white" : "color"}>
                    Learn more
                    <span className="sr-only">
                      {" "}
                      about {item.question.replace(/\?$/, "").toLowerCase()}
                    </span>
                  </Link>
                </dd>
              )}
            </div>
          ))}
        </dl>

        <div
          className={cn(
            "flex flex-col gap-4xl rounded-2xl px-3xl py-5xl tablet:flex-row tablet:items-start tablet:justify-between tablet:gap-5xl tablet:px-5xl print:break-inside-avoid",
            brand ? "bg-brand-section-subtle" : "bg-secondary"
          )}
        >
          <div className="flex max-w-[768px] flex-col gap-md">
            <h3
              className={cn(
                "text-xl font-semibold",
                brand ? "text-primary-on-brand" : "text-primary"
              )}
            >
              Still have questions?
            </h3>
            <p
              className={cn(
                "text-md tablet:text-lg",
                brand ? "text-tertiary-on-brand" : "text-tertiary"
              )}
            >
              Can’t find the answer you’re looking for? Please chat to our
              friendly team.
            </p>
          </div>
          <Button
            size="xl"
            className="self-start tablet:self-auto"
            render={<a href="#contact" />}
          >
            Get in touch
          </Button>
        </div>
      </div>
    </section>
  )
}
