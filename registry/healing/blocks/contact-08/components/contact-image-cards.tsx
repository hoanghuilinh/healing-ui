import * as React from "react"
import LocationIcon from "@healing-icons/react/outline/location"
import MsgsIcon from "@healing-icons/react/outline/msgs"
import PhoneIcon from "@healing-icons/react/outline/phone"

import { cn } from "@/registry/healing/lib/utils"
import { Badge } from "@/registry/healing/ui/badge"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import { Link } from "@/registry/healing/ui/link"

// Block contact-08 (Figma Contact section 1438:267698, type icon-cards-03): phần đầu căn giữa, ảnh rộng, 3 thẻ liên hệ.
// Đệm trên dưới 96 (mobile 64), khung 1280 lề 20 (mobile 16). Đầu rộng tối đa 768: Badge lg (điện thoại md) outline-pill brand cách tiêu đề 16,
// tiêu đề Display md Semibold, mô tả Text xl (mobile lg) cách 20 (mobile 16). Đầu cách ảnh 64, ảnh cách thẻ 96 (mobile đều 48).
// Ảnh cao 560 (mobile 240), không bo góc; là ô nền trang trí aria-hidden để thay bằng ảnh thật.
// Thẻ như contact-06 (nền bg-secondary, đệm 24, Featured icon lg brand solid cách nội dung 64, mobile 48), 3 cột cách 32, mobile cách 24.
// Figma chỉ có theme default.

type Card = {
  icon: React.ReactNode
  title: string
  description: string
  action: React.ReactNode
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
    icon: <LocationIcon />,
    title: "Visit us",
    description: "Visit our office HQ.",
    action: (
      <span className="whitespace-pre-line">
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

type ContactImageCardsProps = Omit<React.ComponentProps<"section">, "title"> & {
  badge?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  cards?: Card[]
}

export function ContactImageCards({
  badge = "Contact us",
  title = "We’d love to hear from you",
  description = "Chat to our friendly team.",
  cards = CARDS,
  className,
  ...props
}: ContactImageCardsProps) {
  return (
    <section
      className={cn("bg-primary py-8xl tablet:py-10xl", className)}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col px-2xl tablet:px-3xl">
        <div className="mx-auto flex max-w-[768px] flex-col items-center gap-2xl text-center tablet:gap-3xl">
          <div className="flex flex-col items-center gap-2xl">
            <Badge type="outline-pill" color="brand" className="tablet:hidden">
              {badge}
            </Badge>
            <Badge
              type="outline-pill"
              size="lg"
              color="brand"
              className="hidden tablet:inline-flex"
            >
              {badge}
            </Badge>
            <h2 className="text-display-md font-semibold text-primary">
              {title}
            </h2>
          </div>
          <p className="text-lg text-tertiary tablet:text-xl">{description}</p>
        </div>
        <div
          aria-hidden
          className="mt-7xl h-[240px] w-full bg-tertiary tablet:mt-8xl tablet:h-[560px]"
        />
        <ul className="mt-7xl grid gap-4xl tablet:mt-10xl tablet:grid-cols-3 tablet:gap-5xl">
          {cards.map((card) => (
            <li
              key={card.title}
              className="flex flex-col items-start gap-7xl bg-secondary p-4xl forced-edge tablet:gap-8xl desktop:min-h-[290px] print:break-inside-avoid"
            >
              <FeaturedIcon size="lg" color="brand" type="solid">
                {card.icon}
              </FeaturedIcon>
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
