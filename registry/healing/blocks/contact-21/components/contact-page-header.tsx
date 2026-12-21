import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import { ContactForm } from "@/registry/healing/blocks/contact-02/components/contact-form-section"
import { ContactChannels } from "@/registry/healing/blocks/contact-03/components/contact-channels"
import { ContactCardGrid } from "@/registry/healing/blocks/contact-06/components/contact-cards"
import { HeaderSection } from "@/registry/healing/blocks/header-03/components/header-section"

// Block contact-21 đến 23 (Figma Contact page header 1457:244929): đầu trang Liên hệ = Header section (h1, actions none) và phần
// dưới không có đệm trên, đệm dưới 96 (mobile 64), khung 1280 lề 20 (mobile 16).
// simple-links-01: Header center, 3 kênh liên hệ chữ giữa như contact-03.
// simple-links-02: Header left, 4 thẻ liên hệ như contact-06.
// simple-form: Header center, form liên hệ như contact-02 rộng 480 giữa khung (mobile tràn rộng).

export type ContactPageHeaderType =
  "simple-links-01" | "simple-links-02" | "simple-form"

type ContactPageHeaderProps = React.ComponentProps<"div"> & {
  type?: ContactPageHeaderType
}

const HEADER: Record<
  ContactPageHeaderType,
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
}

function Body({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-primary pb-8xl tablet:pb-10xl">
      <div className="mx-auto w-full max-w-[1280px] px-2xl tablet:px-3xl">
        {children}
      </div>
    </div>
  )
}

export function ContactPageHeader({
  type = "simple-form",
  className,
  ...props
}: ContactPageHeaderProps) {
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
      {type === "simple-form" && (
        <Body>
          <ContactForm className="mx-auto tablet:w-[480px]" />
        </Body>
      )}
    </div>
  )
}
