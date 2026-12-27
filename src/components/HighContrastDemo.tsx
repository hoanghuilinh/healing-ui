"use client"

import * as React from "react"
import CheckIcon from "@healing-icons/react/outline/check"

const PLANS = [
  { name: "Starter", detail: "3 projects, 1 seat" },
  { name: "Team", detail: "Unlimited projects, 10 seats" },
  { name: "Business", detail: "Single sign-on, audit log" },
]

/** Nút tự viết bằng token (không dùng component): bật tương phản cao để thấy các class forced-* làm gì. */
export function HighContrastDemo() {
  const [plan, setPlan] = React.useState("Team")
  return (
    <div className="flex flex-col gap-lg">
      <p className="text-sm text-tertiary">
        <span className="forced-colors:hidden">
          Đang xem màu thường. Bật tương phản cao theo cách ở cuối mục này để so
          sánh.
        </span>
        <span className="hidden font-medium forced-colors:inline">
          Đang xem ở chế độ tương phản cao.
        </span>
      </p>
      <div
        role="group"
        aria-label="Gói dịch vụ"
        className="grid gap-md tablet:grid-cols-3"
      >
        {PLANS.map(({ name, detail }) => (
          <button
            key={name}
            type="button"
            aria-pressed={plan === name}
            onClick={() => setPlan(name)}
            className="flex cursor-pointer items-start justify-between gap-md rounded-lg bg-secondary p-xl text-start text-sm forced-edge outline-none hover:bg-secondary-hover focus-visible:shadow-focus-ring aria-pressed:forced-highlight aria-pressed:bg-brand-primary"
          >
            <span className="flex flex-col gap-xxs">
              <span className="font-semibold text-primary">{name}</span>
              <span className="text-tertiary">{detail}</span>
            </span>
            {plan === name && (
              <CheckIcon className="size-5 shrink-0 text-fg-brand-primary" />
            )}
          </button>
        ))}
      </div>
    </div>
  )
}
