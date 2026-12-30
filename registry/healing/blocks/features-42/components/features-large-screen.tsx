import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"

import { ScreenMockup, ScreenPlain } from "./screen-mockup"

// Block features-41, 42 (Figma Features section 1344:104, type large-screen-mockup-01, 02): chữ đầu căn giữa (subheading, tiêu đề,
// mô tả), cách 64 (mobile 48) là một màn hình lớn. Desktop: màn hình rộng 1216 chỉ lộ 560 phần trên, tràn ra mép dưới section
// (bị cắt, section không đệm dưới). Mobile: màn hình nhỏ hiện đủ, section đệm dưới 64.
// variant modern (large-screen-mockup-01): Modern screen mockup 1216 x 816 (mobile 343 x 230).
// variant plain (large-screen-mockup-02): Screen mockup 3:2 cỡ 2xl 1216 x 810 không bóng (mobile cao 228: Figma kéo bản 3:2 thành
// 361 x 228; code giữ tỉ lệ 3:2 nên rộng 342, căn giữa). Figma chỉ có theme default.

export type FeaturesLargeScreenVariant = "modern" | "plain"

type FeaturesLargeScreenProps = React.ComponentProps<"section"> & {
  variant?: FeaturesLargeScreenVariant
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  /** Nội dung màn hình (cỡ 1200 x 800); mặc định là dashboard mẫu. */
  screen?: React.ReactNode
}

export function FeaturesLargeScreen({
  variant = "modern",
  subheading = "Features",
  title = "Cutting-edge features for advanced analytics",
  description = "Powerful, self-serve product and growth analytics to help you convert, engage, and retain more users. Trusted by over 4,000 startups.",
  screen,
  className,
  ...props
}: FeaturesLargeScreenProps) {
  const screenProps = screen === undefined ? {} : { screen }
  return (
    <section
      className={cn(
        "overflow-hidden bg-primary py-8xl tablet:py-10xl desktop:pb-0",
        // Kiểu plain: nền xám nhạt từ mép trên tới khoảng giữa màn hình mẫu.
        variant === "plain" &&
          "relative isolate before:absolute before:inset-x-0 before:top-0 before:bottom-[228px] before:-z-1 before:bg-secondary tablet:before:bottom-[428px] desktop:before:bottom-[464px]",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7xl px-2xl tablet:gap-8xl tablet:px-3xl">
        <div className="mx-auto flex max-w-[768px] flex-col gap-2xl text-center tablet:gap-3xl">
          <div className="flex flex-col gap-xl">
            <p className="text-sm font-semibold text-brand-secondary tablet:text-md">
              {subheading}
            </p>
            <h2 className="text-display-md font-semibold text-primary">
              {title}
            </h2>
          </div>
          <p className="text-lg text-tertiary tablet:text-xl">{description}</p>
        </div>
        {variant === "modern" ? (
          <div className="flex h-[230px] items-start justify-center tablet:h-[430px] desktop:h-[560px] print:break-inside-avoid">
            <ScreenMockup
              {...screenProps}
              className="w-[343px] [--mockup-scale:0.28207] tablet:w-[640px] tablet:[--mockup-scale:calc(640/1216)] desktop:w-[1216px] desktop:[--mockup-scale:1]"
            />
          </div>
        ) : (
          <div className="flex h-[228px] items-start justify-center tablet:h-[428px] desktop:h-[560px] print:break-inside-avoid">
            <ScreenPlain {...screenProps} size="2xl" shadow={false} />
          </div>
        )}
      </div>
    </section>
  )
}
