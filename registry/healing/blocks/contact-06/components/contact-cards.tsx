import * as React from "react"
import ChatBubbleSmileIcon from "@healing-icons/react/outline/chat-bubble-smile"
import LocationIcon from "@healing-icons/react/outline/location"
import MsgsIcon from "@healing-icons/react/outline/msgs"
import PhoneIcon from "@healing-icons/react/outline/phone"

import { cn } from "@/registry/healing/lib/utils"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import { Link } from "@/registry/healing/ui/link"

// Block contact-06 (Figma Contact section 1438:267698, type icon-cards-01): phần đầu căn trái và 4 thẻ liên hệ.
// Đệm trên dưới 96 (mobile 64), hai khối cách 64 (mobile 48), khung 1280 lề 20 (mobile 16). Đầu rộng tối đa 768:
// subheading Text md Semibold (mobile sm) brand cách tiêu đề 12, tiêu đề Display md Semibold, mô tả Text xl (mobile lg) cách 20 (mobile 16).
// Thẻ (.Contact text featured-icon-card): nền bg-secondary, không bo góc, đệm 24, cao tối thiểu 290 ở desktop; Featured icon lg
// brand solid cách nội dung 64 (mobile 48); tên Text lg Semibold, mô tả Text md cách 4, link md cách 20 (mobile 16).
// Desktop 4 cột cách 24, tablet 2 cột, mobile xếp dọc cách 24. Figma chỉ có theme default.

type Card = {
  icon: React.ReactNode
  title: string
  description: string
  action: React.ReactNode
  href: string
}

const CARDS: Card[] = [
  {
    icon: <ChatBubbleSmileIcon />,
    title: "Chat to sales",
    description: "Speak to our friendly team.",
    action: "sales@company.com",
    href: "mailto:sales@company.com",
  },
  {
    icon: <MsgsIcon />,
    title: "Chat to support",
    description: "We’re here to help.",
    // Cột hẹp hơn địa chỉ thì ngắt sau dấu @.
    action: (
      <span>
        support@
        <wbr />
        company.com
      </span>
    ),
    href: "mailto:support@company.com",
  },
  {
    icon: <LocationIcon />,
    title: "Visit us",
    description: "Visit our office HQ.",
    action: (
      <span className="desktop:whitespace-pre-line">
        {"100 Smith Street\nCollingwood VIC 3066 AU"}
      </span>
    ),
    href: "#office",
  },
  {
    icon: <PhoneIcon />,
    title: "Call us",
    description: "Mon-Fri from 8am to 5pm.",
    action: "+1 (555) 000-0000",
    href: "tel:+15550000000",
  },
]

type ContactCardsProps = Omit<React.ComponentProps<"section">, "title"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  cards?: Card[]
}

export function ContactCards({
  subheading = "Contact us",
  title = "We’d love to hear from you",
  description = "Our friendly team is always here to chat.",
  cards = CARDS,
  className,
  ...props
}: ContactCardsProps) {
  return (
    <section
      className={cn("bg-primary py-8xl tablet:py-10xl", className)}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7xl px-2xl tablet:gap-8xl tablet:px-3xl">
        <div className="flex max-w-[768px] flex-col gap-2xl tablet:gap-3xl">
          <div className="flex flex-col gap-xl">
            <p className="text-sm font-semibold text-brand-secondary tablet:text-md">
              {subheading}
            </p>
            <h2 className="text-display-md font-semibold text-primary">
              {title}
            </h2>
          </div>
          <p className="text-lg text-tertiary tablet:text-xl">{description}</p>
        </div>
        <ContactCardGrid cards={cards} />
      </div>
    </section>
  )
}

/** Lưới thẻ liên hệ (.Contact text featured-icon-card): desktop 4 cột cách 24, tablet 2 cột, mobile xếp dọc. */
export function ContactCardGrid({
  cards = CARDS,
  className,
}: {
  cards?: Card[]
  className?: string
}) {
  return (
    <ul
      className={cn(
        "grid gap-4xl tablet:grid-cols-2 desktop:grid-cols-4",
        className
      )}
    >
      {cards.map((card) => (
        <li
          key={card.title}
          className="flex flex-col items-start gap-7xl bg-secondary p-4xl forced-edge tablet:gap-8xl desktop:min-h-[290px] print:break-inside-avoid"
        >
          <FeaturedIcon size="lg" color="brand" type="solid">
            {card.icon}
          </FeaturedIcon>
          <div className="flex max-w-full flex-col items-start gap-2xl tablet:gap-3xl">
            <div className="flex flex-col gap-xs">
              <h3 className="text-lg font-semibold text-primary">
                {card.title}
              </h3>
              <p className="text-md text-tertiary">{card.description}</p>
            </div>
            {/* Màn 1024 px: địa chỉ dài hơn cột vài px thì lấn vào lề thẻ, vẫn một dòng. */}
            <Link
              size="md"
              hierarchy="color"
              href={card.href}
              className="desktop:-me-md desktop:max-w-[calc(100%+var(--spacing-md))]"
            >
              {card.action}
            </Link>
          </div>
        </li>
      ))}
    </ul>
  )
}
