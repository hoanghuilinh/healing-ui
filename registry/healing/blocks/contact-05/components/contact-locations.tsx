import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"

// Block contact-05 (Figma Contact section 1438:267698, type simple-icons-04): danh sách địa điểm.
// Đệm trên dưới 96 (mobile 64), khung 1280 lề 20 (mobile 16). Desktop hai cột cách 64: đầu rộng 360, lưới địa điểm
// 2 cột rộng 320 cách ngang 64, cách dọc 32, căn giữa phần còn lại. Mobile xếp dọc: đầu và danh sách cách 48, địa điểm cách 24.
// Đầu: subheading Text md Semibold (mobile sm) brand cách tiêu đề 12, tiêu đề Display md Semibold, mô tả Text xl (mobile lg)
// cách 20 (mobile 16). Địa điểm (.Contact text không icon): tên Text lg Semibold, địa chỉ Text md hai dòng cách 4.
// theme brand: nền bg-brand-section, chữ on-brand.

type Location = { city: string; lines: string[] }

const LOCATIONS: Location[] = [
  {
    city: "Melbourne",
    lines: ["100 Flinders Street", "Melbourne VIC 3000 AU"],
  },
  { city: "Sydney", lines: ["100 George Street", "Sydney NSW 2000 AU"] },
  { city: "Byron Bay", lines: ["100 Jonson Street", "Byron Bay NSW 2481 AU"] },
  { city: "London", lines: ["100 Oxford Street", "London W1D 1LL UK"] },
  {
    city: "San Francisco",
    lines: ["100 Market Street", "San Francisco, CA 94105 USA"],
  },
  { city: "Sweden", lines: ["Drottninggatan 100", "111 60 Stockholm SE"] },
]

type ContactLocationsProps = Omit<React.ComponentProps<"section">, "title"> & {
  theme?: "default" | "brand"
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  locations?: Location[]
}

export function ContactLocations({
  theme = "default",
  subheading = "Our locations",
  title = "Visit our stores",
  description = "Find us at these locations.",
  locations = LOCATIONS,
  className,
  ...props
}: ContactLocationsProps) {
  const brand = theme === "brand"
  return (
    <section
      data-theme={theme}
      className={cn(
        "py-8xl tablet:py-10xl",
        brand ? "bg-brand-section" : "bg-primary",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7xl px-2xl tablet:px-3xl desktop:flex-row desktop:gap-8xl">
        <div className="flex flex-col gap-2xl tablet:gap-3xl desktop:w-[360px] desktop:shrink-0">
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
        <ul className="grid gap-4xl tablet:grid-cols-[repeat(2,minmax(0,320px))] tablet:gap-x-8xl tablet:gap-y-5xl desktop:flex-1 desktop:justify-center">
          {locations.map((location) => (
            <li key={location.city} className="flex flex-col gap-xs">
              <h3
                className={cn(
                  "text-lg font-semibold",
                  brand ? "text-primary-on-brand" : "text-primary"
                )}
              >
                {location.city}
              </h3>
              <address
                className={cn(
                  "text-md not-italic",
                  brand ? "text-tertiary-on-brand" : "text-tertiary"
                )}
              >
                {location.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
