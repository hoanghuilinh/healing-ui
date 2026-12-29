import * as React from "react"
import ArrowsOppositeDirectionXIcon from "@healing-icons/react/outline/arrows-opposite-direction-x"
import BanIcon from "@healing-icons/react/outline/ban"
import CreditCardRefreshIcon from "@healing-icons/react/outline/credit-card-refresh"
import EnvelopeIcon from "@healing-icons/react/outline/envelope"
import FileContentIcon from "@healing-icons/react/outline/file-content"
import HeartIcon from "@healing-icons/react/outline/heart"

import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { Button } from "@/registry/healing/ui/button"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"

// Block faq-06 (Figma FAQ section 1360:3728, type simple-01): đệm trên dưới 96 (mobile 64), các khối cách 64 (mobile 48); khung 1280 lề 20 (mobile 16).
// Đầu mục giữa, rộng 768: h2 Display md Semibold, mô tả Text xl (mobile lg) cách 20 (mobile 16). Lưới 3 cột 392 cách 32, hàng cách 64
// (tablet 2 cột; mobile một cột cách 40). Mỗi mục (Figma Feature text featured-icon-top-centered): Featured icon gray modern 48 (mobile 40),
// chữ cách 16: câu hỏi Text lg Semibold, trả lời Text md cách 4, căn giữa. Thẻ liên hệ giữa như faq-01 (nhóm avatar, nút xl).
// theme brand: nền bg-brand-section, chữ on-brand, Featured icon brand solid.

type FaqEntry = {
  icon: React.ReactNode
  question: string
  answer: React.ReactNode
}

const FAQS: FaqEntry[] = [
  {
    icon: <HeartIcon />,
    question: "Is there a free trial available?",
    answer:
      "Yes, you can try us for free for 30 days. Our friendly team will work with you to get you up and running as soon as possible.",
  },
  {
    icon: <ArrowsOppositeDirectionXIcon />,
    question: "Can I change my plan later?",
    answer:
      "Of course. Our pricing scales with your company. Chat to our friendly team to find a solution that works for you.",
  },
  {
    icon: <BanIcon />,
    question: "What is your cancellation policy?",
    answer:
      "We understand that things change. You can cancel your plan at any time and we’ll refund you the difference already paid.",
  },
  {
    icon: <FileContentIcon />,
    question: "Can other info be added to an invoice?",
    answer:
      "At the moment, the only way to add additional information to invoices is to add the information to the workspace’s name.",
  },
  {
    icon: <CreditCardRefreshIcon />,
    question: "How does billing work?",
    answer:
      "Plans are per workspace, not per account. You can upgrade one workspace, and still have any number of free workspaces.",
  },
  {
    icon: <EnvelopeIcon />,
    question: "How do I change my account email?",
    answer:
      "You can change the email address associated with your account by going to your account settings from a laptop or desktop.",
  },
]

type FaqIconGridCenteredProps = React.ComponentProps<"section"> & {
  theme?: "default" | "brand"
  title?: React.ReactNode
  description?: React.ReactNode
  items?: FaqEntry[]
}

export function FaqIconGridCentered({
  theme = "default",
  title = "Frequently asked questions",
  description = "Everything you need to know about the product and billing.",
  items = FAQS,
  className,
  ...props
}: FaqIconGridCenteredProps) {
  const brand = theme === "brand"
  const headingId = React.useId()
  return (
    <section
      data-slot="faq-icon-grid-centered"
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
        <div className="mx-auto flex max-w-[768px] flex-col gap-2xl text-center tablet:gap-3xl">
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

        <ul className="grid gap-6xl tablet:grid-cols-2 tablet:gap-x-5xl tablet:gap-y-8xl desktop:grid-cols-3">
          {items.map((item) => (
            <li
              key={item.question}
              className="flex flex-col items-center gap-2xl text-center print:break-inside-avoid"
            >
              <FeaturedIcon
                size="lg"
                color={brand ? "brand" : "gray"}
                type={brand ? "solid" : "modern"}
                className="size-10 shrink-0 tablet:size-12 [&_svg]:size-5 tablet:[&_svg]:size-6"
              >
                {item.icon}
              </FeaturedIcon>
              <div className="flex flex-col gap-xs">
                <h3
                  className={cn(
                    "text-lg font-semibold",
                    brand ? "text-primary-on-brand" : "text-primary"
                  )}
                >
                  {item.question}
                </h3>
                <p
                  className={cn(
                    "text-md",
                    brand ? "text-tertiary-on-brand" : "text-tertiary"
                  )}
                >
                  {item.answer}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div
          className={cn(
            "flex w-full flex-col items-center gap-4xl rounded-2xl px-3xl py-5xl text-center tablet:gap-5xl tablet:px-5xl tablet:pb-6xl print:break-inside-avoid",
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
            <Avatar size="xl" color="pink" className="-ms-2xl mt-md">
              <AvatarFallback className="ps-2xl">AF</AvatarFallback>
            </Avatar>
          </div>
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
          <Button size="xl" render={<a href="#contact" />}>
            Get in touch
          </Button>
        </div>
      </div>
    </section>
  )
}
