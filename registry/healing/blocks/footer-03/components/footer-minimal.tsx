import * as React from "react"
import AsteriskIcon from "@healing-icons/react/outline/asterisk"

import { cn } from "@/registry/healing/lib/utils"

// Block footer-03 (Figma Footer 1517:334473, type small-02): logo trái, bản quyền phải; mobile xếp dọc, canh giữa, cách 48.
// Đệm trên dưới 48, khung 1280 lề 20 (mobile 16). Bản quyền Text sm text-quaternary.
// theme brand: nền bg-brand-section, bản quyền text-quaternary-on-brand.

// Logo sản phẩm: thay khối này bằng logo thật (Figma .Footer logo, cao 28).
function FooterLogo({ brand }: { brand: boolean }) {
  return (
    <a
      href="#home"
      className="flex w-fit items-center gap-md rounded-xs outline-none focus-visible:shadow-focus-ring"
    >
      <span
        aria-hidden
        className="flex size-7 items-center justify-center rounded-md bg-brand-solid text-fg-white"
      >
        <AsteriskIcon className="size-[18px]" />
      </span>
      <span
        className={cn(
          "text-lg font-semibold",
          brand ? "text-primary-on-brand" : "text-primary"
        )}
      >
        Healing UI
      </span>
    </a>
  )
}

type FooterMinimalProps = React.ComponentProps<"footer"> & {
  theme?: "default" | "brand"
  copyright?: React.ReactNode
}

export function FooterMinimal({
  theme = "default",
  copyright = "© 2077 Healing UI. All rights reserved.",
  className,
  ...props
}: FooterMinimalProps) {
  const brand = theme === "brand"
  return (
    <footer
      data-theme={theme}
      className={cn(
        "py-7xl",
        brand ? "bg-brand-section" : "bg-primary",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center gap-7xl px-2xl text-center tablet:flex-row tablet:justify-between tablet:px-3xl tablet:text-start">
        <FooterLogo brand={brand} />
        <p
          className={cn(
            "text-sm",
            brand ? "text-quaternary-on-brand" : "text-quaternary"
          )}
        >
          {copyright}
        </p>
      </div>
    </footer>
  )
}
