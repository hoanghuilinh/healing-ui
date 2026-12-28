import * as React from "react"
import LocationIcon from "@healing-icons/react/outline/location"

import { cn } from "@/registry/healing/lib/utils"

// Block contact-15 (Figma Contact section 1438:267698, type icons-and-image): dải nền bg-secondary có phần đầu và 2 văn phòng,
// ảnh rộng đè lên mép dưới dải 96 (mobile 64). Dải: đệm trên 96, dưới 160 (mobile 64, 112); desktop phần đầu rộng 664 và danh sách
// rộng 512 cách 64, mobile xếp dọc cách 48. Văn phòng (.Contact text icon-left): icon 24 brand lùi 2, cách chữ 16, tên Text lg Semibold,
// địa chỉ Text md cách 4 (mobile xuống dòng sau tên phố); các văn phòng cách 32 (mobile 40). Ảnh cao 560 (mobile 240), shadow-3xl,
// là ô nền trang trí aria-hidden; đệm dưới section 96 (mobile 64).
// theme brand: dải nền bg-brand-section, chữ on-brand, icon trắng.

type Office = { city: string; street: string; locality: string }

const OFFICES: Office[] = [
  {
    city: "Melbourne",
    street: "100 Flinders Street",
    locality: "Melbourne VIC 3000 AU",
  },
  {
    city: "Sydney",
    street: "100 George Street",
    locality: "Sydney NSW 2000 AU",
  },
]

type ContactOfficesImageProps = Omit<
  React.ComponentProps<"section">,
  "title"
> & {
  theme?: "default" | "brand"
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  offices?: Office[]
}

export function ContactOfficesImage({
  theme = "default",
  subheading = "Contact us",
  title = "Chat to our friendly team",
  description = "We’d love to hear from you! Please get in touch.",
  offices = OFFICES,

  className,
  ...props
}: ContactOfficesImageProps) {
  const brand = theme === "brand"
  return (
    <section
      data-theme={theme}
      className={cn("bg-primary pb-8xl tablet:pb-10xl", className)}
      {...props}
    >
      <div
        className={cn(
          "pt-8xl pb-[112px] tablet:pt-10xl tablet:pb-[160px]",
          brand ? "bg-brand-section" : "bg-secondary"
        )}
      >
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7xl px-2xl tablet:px-3xl desktop:flex-row desktop:justify-between desktop:gap-8xl">
          <div className="flex max-w-[664px] flex-col gap-2xl tablet:gap-3xl">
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
          <ul className="flex flex-col gap-6xl tablet:gap-5xl desktop:w-[512px] desktop:shrink-0">
            {offices.map((office) => (
              <li
                key={office.city}
                className="flex gap-2xl print:break-inside-avoid"
              >
                <span
                  aria-hidden
                  className={cn(
                    "flex size-6 shrink-0 pt-xxs [&_svg]:size-6",
                    brand ? "text-primary-on-brand" : "text-fg-brand-primary"
                  )}
                >
                  <LocationIcon />
                </span>
                <div className="flex flex-col gap-xs">
                  <h3
                    className={cn(
                      "text-lg font-semibold",
                      brand ? "text-primary-on-brand" : "text-primary"
                    )}
                  >
                    {office.city}
                  </h3>
                  <address
                    className={cn(
                      "text-md not-italic",
                      brand ? "text-tertiary-on-brand" : "text-tertiary"
                    )}
                  >
                    <span className="block tablet:inline">
                      {office.street}
                      <span className="hidden tablet:inline">,</span>
                    </span>{" "}
                    {office.locality}
                  </address>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto -mt-8xl w-full max-w-[1280px] px-2xl tablet:-mt-10xl tablet:px-3xl">
        <div
          aria-hidden
          className="h-[240px] bg-tertiary shadow-3xl tablet:h-[560px]"
        />
      </div>
    </section>
  )
}
