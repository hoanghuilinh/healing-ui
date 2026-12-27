import EnvelopeIcon from "@healing-icons/react/outline/envelope"

import { PromoBanner } from "@/registry/healing/blocks/promo-banner-01/components/promo-banner"
import { SubscribeForm } from "@/registry/healing/blocks/promo-banner-01/components/subscribe-form"

// Promo banner có ô đăng ký nhận tin (Figma type text-field): dải tràn ngang ở mép trên trang và thẻ nổi trong trang,
// hai theme. Dự án thật chỉ dùng một kiểu.
const CONTENT = {
  type: "text-field",
  icon: <EnvelopeIcon />,
  title: "We’ve just announced our Series A!",
  description:
    "Be the first to hear about new components, updates, and design resources.",
} as const

export default function Page() {
  return (
    <div className="flex flex-col gap-7xl pb-7xl">
      <PromoBanner {...CONTENT} layout="full-width">
        <SubscribeForm />
      </PromoBanner>
      <div className="mx-auto w-full max-w-320 px-2xl tablet:px-5xl">
        <PromoBanner {...CONTENT} aria-label="Series A, floating">
          <SubscribeForm />
        </PromoBanner>
      </div>
      <PromoBanner
        {...CONTENT}
        layout="full-width"
        theme="brand"
        aria-label="Series A, brand"
      >
        <SubscribeForm />
      </PromoBanner>
      <div className="mx-auto w-full max-w-320 px-2xl tablet:px-5xl">
        <PromoBanner
          {...CONTENT}
          theme="brand"
          aria-label="Series A, brand, floating"
        >
          <SubscribeForm />
        </PromoBanner>
      </div>
    </div>
  )
}
