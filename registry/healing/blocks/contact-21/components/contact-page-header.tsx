import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import { ContactForm } from "@/registry/healing/blocks/contact-02/components/contact-form-section"
import { ContactChannels } from "@/registry/healing/blocks/contact-03/components/contact-channels"
import { ContactCardGrid } from "@/registry/healing/blocks/contact-06/components/contact-cards"
import { ContactServicesForm } from "@/registry/healing/blocks/contact-10/components/contact-split-form"
import { MapMockup } from "@/registry/healing/blocks/contact-14/components/contact-channels-map"
import { ContactWorldMapBody } from "@/registry/healing/blocks/contact-20/components/contact-world-map"
import { Link } from "@/registry/healing/ui/link"
import LocationIcon from "@healing-icons/react/outline/location"
import { HeaderSection } from "@/registry/healing/blocks/header-03/components/header-section-header-03"

// Block contact-21 đến 23 (Figma Contact page header 1457:244929): đầu trang Liên hệ = Header section (h1, actions none) và phần
// dưới không có đệm trên, đệm dưới 96 (mobile 64), khung 1280 lề 20 (mobile 16).
// simple-links-01: Header center, 3 kênh liên hệ chữ giữa như contact-03.
// simple-links-02: Header left, 4 thẻ liên hệ như contact-06.
// simple-form: Header center, form liên hệ như contact-02 rộng 480 giữa khung (mobile tràn rộng).
// Block contact-24 đến 26 (form-and-image-01, form-and-image-02, form-and-map): không có Header section; tiêu đề h1 và form trong
// khối 448, ảnh hoặc bản đồ là ô trang trí (ảnh aria-hidden, bản đồ role img) chỉ hiện từ desktop như Figma. Mobile đệm 64, lề 16,
// tiêu đề 36 (Display lg bản mobile), mô tả Text lg cách 16, cách form 48.
// form-and-image-01: đệm trên 64 dưới 96, khung 1280 hai cột 588 cách 64; khối 448 giữa cột trái; ảnh cao 800 bên phải;
// tiêu đề Display md, mô tả Text xl cách 20.
// form-and-image-02: ảnh tràn mép nửa trái; nửa phải đệm 96, khối 448 giữa; tiêu đề Display lg, mô tả có link email cách 24;
// form có nhóm Services như contact-10 (2 cột ở mọi cỡ, như Figma).
// Block contact-27, 28 (map-01, map-02): Header center và phần dưới cách 64 (mobile 48).
// map-01: bản đồ cao 400 (mobile 320) là ô role img như contact-14, ba địa điểm (.Contact text icon-top-centered): icon vị trí 24
// fg-brand-primary, tên Text lg Semibold, mô tả Text md cách 4, link md; các phần cách 16 (mobile 12); 3 cột cách 32, mobile xếp dọc
// cách 40. Figma để link địa điểm là hi@company.com, code giữ như vậy.
// map-02: bản đồ chấm có ghim văn phòng (chỉ từ desktop) và ba kênh chữ giữa như contact-20.
// form-and-map: nửa trái như form-and-image-02 (khối giữa theo chiều dọc, cao tối thiểu 960), bản đồ tràn mép nửa phải.

export type ContactPageHeaderType =
  | "simple-links-01"
  | "simple-links-02"
  | "simple-form"
  | "form-and-image-01"
  | "form-and-image-02"
  | "form-and-map"
  | "map-01"
  | "map-02"

type SplitType = "form-and-image-01" | "form-and-image-02" | "form-and-map"

type ContactPageHeaderProps = React.ComponentProps<"div"> & {
  type?: ContactPageHeaderType
}

const HEADER: Record<
  Exclude<ContactPageHeaderType, SplitType>,
  { alignment: "center" | "left"; title: string; description: string }
> = {
  "simple-links-01": {
    alignment: "center",
    title: "We’d love to hear from you",
    description: "Our friendly team is always here to chat.",
  },
  "simple-links-02": {
    alignment: "left",
    title: "We’d love to hear from you",
    description: "Our friendly team is always here to chat.",
  },
  "simple-form": {
    alignment: "center",
    title: "Get in touch",
    description: "We’d love to hear from you. Please fill out this form.",
  },
  "map-01": {
    alignment: "center",
    title: "Our locations",
    description: "Come visit our friendly team at one of our offices.",
  },
  "map-02": {
    alignment: "center",
    title: "We’d love to hear from you",
    description: "We have offices and teams all around the world.",
  },
}

const LOCATIONS = [
  { title: "Retail store", description: "Mon-Sat 9am to 5pm." },
  { title: "Showroom", description: "Mon-Fri 9am to 5pm." },
  { title: "Head office", description: "Mon-Fri 9am to 5pm." },
]

function Body({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className="bg-primary pb-8xl tablet:pb-10xl">
      <div
        className={cn(
          "mx-auto w-full max-w-[1280px] px-2xl tablet:px-3xl",
          className
        )}
      >
        {children}
      </div>
    </div>
  )
}

function Intro({
  large,
  children,
}: {
  large?: boolean
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2xl",
        large ? "tablet:gap-4xl" : "tablet:gap-3xl"
      )}
    >
      <h1
        className={cn(
          "text-display-lg font-semibold text-primary",
          !large && "tablet:text-display-md"
        )}
      >
        Contact us
      </h1>
      <p className="text-lg text-tertiary tablet:text-xl">{children}</p>
    </div>
  )
}

function Split({
  type,
  className,
  ...props
}: React.ComponentProps<"div"> & { type: SplitType }) {
  if (type === "form-and-image-01") {
    return (
      <div
        data-slot="contact-page-header"
        data-type={type}
        className={cn(
          "bg-primary py-8xl tablet:pt-8xl tablet:pb-10xl",
          className
        )}
        {...props}
      >
        <div className="mx-auto grid w-full max-w-[1280px] gap-8xl px-2xl tablet:px-3xl desktop:grid-cols-2 max-desktop:print:block">
          <div className="flex items-center justify-center">
            <div className="flex w-full flex-col gap-7xl tablet:w-[448px]">
              <Intro>Our friendly team would love to hear from you.</Intro>
              <ContactForm />
            </div>
          </div>
          <div
            aria-hidden
            className="hidden h-[800px] bg-tertiary desktop:block"
          />
        </div>
      </div>
    )
  }
  const image = type === "form-and-image-02"
  const media = image ? (
    <div aria-hidden className="hidden bg-tertiary desktop:block" />
  ) : (
    <MapMockup
      label="Map showing our office in Melbourne"
      className="hidden desktop:flex"
    />
  )
  return (
    <div
      data-slot="contact-page-header"
      data-type={type}
      className={cn(
        "grid bg-primary desktop:grid-cols-2 max-desktop:print:block",
        !image && "desktop:min-h-[960px]",
        className
      )}
      {...props}
    >
      {image && media}
      <div className="flex items-center justify-center px-2xl py-8xl tablet:px-3xl tablet:py-10xl">
        <div className="flex w-full flex-col gap-7xl tablet:w-[448px]">
          {image ? (
            <Intro large>
              You can reach us anytime via{" "}
              <Link
                size="md"
                hierarchy="color"
                href="mailto:hi@example.com"
                className="text-lg font-normal tablet:text-xl"
              >
                hi@example.com
              </Link>
            </Intro>
          ) : (
            <Intro large>Our friendly team would love to hear from you.</Intro>
          )}
          {image ? <ContactServicesForm /> : <ContactForm />}
        </div>
      </div>
      {!image && media}
    </div>
  )
}

export function ContactPageHeader({
  type = "simple-form",
  className,
  ...props
}: ContactPageHeaderProps) {
  if (
    type === "form-and-image-01" ||
    type === "form-and-image-02" ||
    type === "form-and-map"
  ) {
    return <Split type={type} className={className} {...props} />
  }
  const header = HEADER[type]
  return (
    <div
      data-slot="contact-page-header"
      data-type={type}
      className={cn("flex flex-col", className)}
      {...props}
    >
      <HeaderSection
        alignment={header.alignment}
        subheading="Contact us"
        title={header.title}
        description={header.description}
      />
      {type === "simple-links-01" && (
        <ContactChannels
          aria-label="Contact channels"
          className="pt-0 tablet:pt-0"
        />
      )}
      {type === "simple-links-02" && (
        <Body>
          <ContactCardGrid />
        </Body>
      )}
      {type === "map-01" && (
        <Body className="flex flex-col gap-7xl tablet:gap-8xl">
          <MapMockup
            label="Map showing our locations"
            className="h-[320px] w-full tablet:h-[400px]"
          />
          <ul className="grid gap-6xl text-center tablet:grid-cols-3 tablet:gap-5xl">
            {LOCATIONS.map((location) => (
              <li
                key={location.title}
                className="flex flex-col items-center gap-xl tablet:gap-2xl print:break-inside-avoid"
              >
                <LocationIcon
                  aria-hidden
                  className="size-6 text-fg-brand-primary"
                />
                <div className="flex flex-col gap-xs">
                  <h2 className="text-lg font-semibold text-primary">
                    {location.title}
                  </h2>
                  <p className="text-md text-tertiary">
                    {location.description}
                  </p>
                </div>
                <Link size="md" hierarchy="color" href="mailto:hi@company.com">
                  hi@company.com
                </Link>
              </li>
            ))}
          </ul>
        </Body>
      )}
      {type === "map-02" && (
        <Body className="flex flex-col gap-7xl tablet:gap-8xl print:block print:space-y-7xl">
          <ContactWorldMapBody />
        </Body>
      )}
      {type === "simple-form" && (
        <Body>
          <ContactForm className="mx-auto tablet:w-[480px]" />
        </Body>
      )}
    </div>
  )
}
