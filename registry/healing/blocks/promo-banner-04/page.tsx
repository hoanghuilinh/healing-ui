"use client"

import { PromoBanner } from "@/registry/healing/blocks/promo-banner-01/components/promo-banner"
import { Countdown } from "@/registry/healing/blocks/promo-banner-04/components/countdown"

// Promo banner đếm ngược (Figma type countdown), cao 48. Ưu đãi mẫu hết hạn lúc nửa đêm hôm nay theo giờ người xem; dự án thật
// truyền giờ kết thúc dạng ISO lấy từ máy chủ và chỉ dùng cho hạn có thật.
const midnight = () => new Date(new Date().setHours(24, 0, 0, 0))

const CONTENT = {
  type: "countdown",
  title: "Our winter sale ends tonight!",
  description: "Get 20% off every annual plan until the timer runs out.",
} as const

export default function Page() {
  return (
    <div className="flex flex-col gap-7xl pb-7xl">
      <PromoBanner {...CONTENT} layout="full-width">
        <Countdown endsAt={midnight} />
      </PromoBanner>
      <div className="mx-auto w-full max-w-320 px-2xl tablet:px-5xl">
        <PromoBanner {...CONTENT} aria-label="Winter sale, floating">
          <Countdown endsAt={midnight} />
        </PromoBanner>
      </div>
      <PromoBanner
        {...CONTENT}
        layout="full-width"
        theme="brand"
        aria-label="Winter sale, brand"
      >
        <Countdown endsAt={midnight} />
      </PromoBanner>
      <div className="mx-auto w-full max-w-320 px-2xl tablet:px-5xl">
        <PromoBanner
          {...CONTENT}
          theme="brand"
          aria-label="Winter sale, brand, floating"
        >
          <Countdown endsAt={midnight} />
        </PromoBanner>
      </div>
    </div>
  )
}
