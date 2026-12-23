import { PromoBanner } from "@/registry/healing/blocks/promo-banner-01/components/promo-banner"

// Promo banner mỏng chỉ có chữ (Figma type slim), cao 48: thông báo ngắn ở mép trên trang.
const CONTENT = {
  type: "slim",
  title: "We’ve just announced our Series A!",
  description:
    "Be the first to hear about new components, updates, and design resources.",
} as const

export default function Page() {
  return (
    <div className="flex flex-col gap-7xl pb-7xl">
      <PromoBanner {...CONTENT} layout="full-width" />
      <div className="mx-auto w-full max-w-320 px-2xl tablet:px-5xl">
        <PromoBanner {...CONTENT} aria-label="Series A, floating" />
      </div>
      <PromoBanner
        {...CONTENT}
        layout="full-width"
        theme="brand"
        aria-label="Series A, brand"
      />
      <div className="mx-auto w-full max-w-320 px-2xl tablet:px-5xl">
        <PromoBanner
          {...CONTENT}
          theme="brand"
          aria-label="Series A, brand, floating"
        />
      </div>
    </div>
  )
}
