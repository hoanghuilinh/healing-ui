"use client"

import CookieIcon from "@healing-icons/react/outline/cookie"
import Sparkle3Icon from "@healing-icons/react/outline/sparkle-3"

import { PromoBanner } from "@/registry/healing/blocks/promo-banner-01/components/promo-banner"
import { Button } from "@/registry/healing/ui/button"

// Promo banner có một hoặc hai nút (Figma type action): tin tức với một nút, hỏi cookie với hai nút (nút phụ trước, nút
// chính sau; bấm nút nào cũng đóng khối). Khối hẹp: nút xếp dọc, rộng đầy.
const NEWS = {
  type: "action",
  icon: <Sparkle3Icon />,
  title: "We’ve just announced our Series A!",
  description:
    "Be the first to hear about new components, updates, and design resources.",
} as const

function ReadUpdate() {
  return (
    <Button size="sm" hierarchy="secondary" render={<a href="#series-a" />}>
      Read update
    </Button>
  )
}

export default function Page() {
  return (
    <div className="flex flex-col gap-7xl pb-7xl">
      <PromoBanner {...NEWS} layout="full-width">
        <ReadUpdate />
      </PromoBanner>
      <div className="mx-auto w-full max-w-320 px-2xl tablet:px-5xl">
        <PromoBanner
          type="action"
          icon={<CookieIcon />}
          title="We use cookies"
          description="They keep you signed in and show us which pages are useful."
        >
          {(close) => (
            <>
              <Button size="sm" hierarchy="secondary" onClick={close}>
                Decline
              </Button>
              <Button size="sm" onClick={close}>
                Allow
              </Button>
            </>
          )}
        </PromoBanner>
      </div>
      <PromoBanner
        {...NEWS}
        layout="full-width"
        theme="brand"
        aria-label="Series A, brand"
      >
        <ReadUpdate />
      </PromoBanner>
      <div className="mx-auto w-full max-w-320 px-2xl tablet:px-5xl">
        <PromoBanner
          {...NEWS}
          theme="brand"
          aria-label="Series A, brand, floating"
        >
          <ReadUpdate />
        </PromoBanner>
      </div>
    </div>
  )
}
