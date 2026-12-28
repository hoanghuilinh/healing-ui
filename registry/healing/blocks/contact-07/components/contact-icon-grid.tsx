import * as React from "react"
import LocationIcon from "@healing-icons/react/outline/location"
import MsgsIcon from "@healing-icons/react/outline/msgs"
import PhoneIcon from "@healing-icons/react/outline/phone"

import { cn } from "@/registry/healing/lib/utils"
import { Link } from "@/registry/healing/ui/link"

// Block contact-07 (Figma Contact section 1438:267698, type icon-cards-02): phần đầu rộng 360 bên trái, lưới 2x2 thẻ bên phải.
// Đệm trên dưới 96 (mobile 64), khung 1280 lề 20 (mobile 16); desktop hai cột cách 32, mobile xếp dọc cách 48.
// Đầu: subheading Text md Semibold (mobile sm) brand cách tiêu đề 12, tiêu đề Display md Semibold, mô tả Text xl (mobile lg) cách 20 (mobile 16).
// Thẻ (.Contact text icon-card): nền bg-secondary, không bo góc, đệm 24; icon 24 màu brand cách nội dung 48 (mobile 32);
// tên Text lg Semibold, mô tả Text md cách 4, link md cách 20 (mobile 16). Lưới cách 32 (mobile 24). Figma chỉ có theme default.

type Card = {
  icon: React.ReactNode
  title: string
  description: string
  action: string
  href: string
}

const CARDS: Card[] = [
  {
    icon: <MsgsIcon />,
    title: "Chat to sales",
    description: "Speak to our friendly team.",
    action: "sales@company.com",
    href: "mailto:sales@company.com",
  },
  {
    icon: <MsgsIcon />,
    title: "Chat to support",
    description: "We’re here to help.",
    action: "support@company.com",
    href: "mailto:support@company.com",
  },
  {
    icon: <LocationIcon />,
    title: "Visit us",
    description: "Visit our office HQ.",
    action: "100 Smith St, Collingwood VIC 3066 AU",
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

type ContactIconGridProps = Omit<React.ComponentProps<"section">, "title"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  cards?: Card[]
}

export function ContactIconGrid({
  subheading = "Contact us",
  title = "Get in touch",
  description = "Chat to our friendly team.",
  cards = CARDS,
  className,
  ...props
}: ContactIconGridProps) {
  return (
    <section
      className={cn("bg-primary py-8xl tablet:py-10xl", className)}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7xl px-2xl tablet:px-3xl desktop:flex-row desktop:gap-5xl">
        <div className="flex flex-col gap-2xl tablet:gap-3xl desktop:w-[360px] desktop:shrink-0">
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
        <ul className="grid flex-1 gap-4xl tablet:grid-cols-2 tablet:gap-5xl">
          {cards.map((card) => (
            <li
              key={card.title}
              className="flex flex-col items-start gap-5xl bg-secondary p-4xl forced-edge tablet:gap-7xl print:break-inside-avoid"
            >
              <span
                aria-hidden
                className="flex size-6 text-fg-brand-primary [&_svg]:size-6"
              >
                {card.icon}
              </span>
              <div className="flex flex-col items-start gap-2xl tablet:gap-3xl">
                <div className="flex flex-col gap-xs">
                  <h3 className="text-lg font-semibold text-primary">
                    {card.title}
                  </h3>
                  <p className="text-md text-tertiary">{card.description}</p>
                </div>
                <Link size="md" hierarchy="color" href={card.href}>
                  {card.action}
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
