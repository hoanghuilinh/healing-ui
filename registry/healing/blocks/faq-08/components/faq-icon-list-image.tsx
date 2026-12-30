import * as React from "react"
import ArrowsOppositeDirectionXIcon from "@healing-icons/react/outline/arrows-opposite-direction-x"
import BanIcon from "@healing-icons/react/outline/ban"
import FileContentIcon from "@healing-icons/react/outline/file-content"
import HeartIcon from "@healing-icons/react/outline/heart"

import { cn } from "@/registry/healing/lib/utils"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"

// Block faq-08 (Figma FAQ section 1360:3728, type simple-03): đệm trên dưới 96 (mobile 64), các khối cách 64 (mobile 48); khung 1280 lề 20 (mobile 16).
// Đầu mục trái: dòng phụ "Support" Text md Semibold brand (mobile sm) cách 12, h2, mô tả. Thân: danh sách 512 bên trái (mục cách 48,
// mobile 40; Figma Feature text featured-icon-left: icon 48, mobile 40, cách chữ 16, chữ lùi xuống 10, mobile 6) và ảnh 664x560
// bên phải cách 64, giữa theo chiều dọc; dưới desktop ảnh xuống dưới, cao 240 (tablet 400). Không có thẻ liên hệ.
// Ảnh là khung giữ chỗ bg-tertiary như các block blog. theme brand: nền bg-brand-section, chữ on-brand, Featured icon brand solid.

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
]

type FaqIconListImageProps = React.ComponentProps<"section"> & {
  theme?: "default" | "brand"
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  items?: FaqEntry[]
}

export function FaqIconListImage({
  theme = "default",
  subheading = "Support",
  title = "Frequently asked questions",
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
}: FaqIconListImageProps) {
  const brand = theme === "brand"
  const headingId = React.useId()
  return (
    <section
      data-slot="faq-icon-list-image"
      data-theme={theme}
      aria-labelledby={props["aria-label"] ? undefined : headingId}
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
              "text-lg tablet:text-xl",
              brand ? "text-tertiary-on-brand" : "text-tertiary"
            )}
          >
            {description}
          </p>
        </div>

        <div className="flex flex-col gap-7xl desktop:flex-row desktop:items-center desktop:gap-8xl">
          <ul className="flex flex-col gap-6xl tablet:gap-7xl desktop:w-[512px] desktop:shrink-0">
            {items.map((item) => (
              <li
                key={item.question}
                className="flex items-start gap-2xl print:break-inside-avoid"
              >
                <FeaturedIcon
                  size="lg"
                  color={brand ? "brand" : "gray"}
                  type={brand ? "solid" : "modern"}
                  className="size-10 shrink-0 tablet:size-12 [&_svg]:size-5 tablet:[&_svg]:size-6"
                >
                  {item.icon}
                </FeaturedIcon>
                <div className="flex flex-col gap-xs pt-sm tablet:pt-lg">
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
            aria-hidden
            className="h-60 w-full bg-tertiary tablet:h-[400px] desktop:h-[560px] desktop:flex-1"
          />
        </div>
      </div>
    </section>
  )
}
