import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"

import { CreditCard, type CreditCardTheme } from "./credit-card"

// Sân khấu thẻ ngân hàng của Features section (Figma icons-and-mockup-06 đến 08, tabs-mockup-10 đến 12): ô nền và các thẻ
// đặt bằng ma trận relativeTransform của Figma (đã nhân tỉ lệ thẻ so với khung gốc 316 x 190).
// variant "fan": ô bg-tertiary 664 x 640, hai thẻ xoay -30 và -60 độ tràn ra ngoài ô.
// variant "stack": ô bg-tertiary bo 16 cao 560, 4 thẻ isometric chồng cách 64 kèm bóng mờ dưới cùng.
// variant "spread": ô nền brand 800 sang 700 cao 560, 3 thẻ kính mờ xoè dần từ isometric tới -60 độ.
// Mobile: ô tràn hết bề ngang (lề âm theo khung chứa), cao 320, thẻ nhỏ lại theo Figma breakpoint mobile (khung 393 căn giữa).
// Chỉ là hình minh hoạ nên aria-hidden và phần hình giữ chiều trái sang phải ở trang viết từ phải sang trái (dir).

type Matrix = [number, number, number, number, number, number]

type Placement = {
  theme?: CreditCardTheme
  cardholder?: string
  shadow?: boolean
  // Figma relativeTransform [[a, c, tx], [b, d, ty]] viết thành [a, c, tx, b, d, ty], kèm bề rộng thẻ.
  mobile: { width: number; m: Matrix }
  desktop: { width: number; m: Matrix }
}

export type CreditCardStageVariant = "fan" | "stack" | "spread"

const LAYOUTS: Record<
  CreditCardStageVariant,
  { box: string; cards: Placement[] }
> = {
  fan: {
    box: "bg-tertiary desktop:h-[640px] desktop:print:border-y-[36px]",
    cards: [
      {
        theme: "brand-dark",
        cardholder: "Phoenix Baker",
        mobile: { width: 265, m: [0.866, -0.5, 92.457, 0.5, 0.866, 74.258] },
        desktop: {
          width: 496,
          m: [0.866, -0.499, 106.054, 0.501, 0.866, 158.852],
        },
      },
      {
        theme: "transparent",
        cardholder: "Olivia Rhye",
        mobile: { width: 265, m: [0.5, -0.866, 251.284, 0.866, 0.5, -31.506] },
        desktop: {
          width: 496,
          m: [0.499, -0.866, 402.449, 0.866, 0.501, -38.858],
        },
      },
    ],
  },
  stack: {
    box: "bg-tertiary desktop:h-[560px] desktop:rounded-2xl",
    cards: [
      {
        shadow: true,
        mobile: { width: 259, m: [0.866, -0.866, 151.693, 0.5, 0.5, 144.471] },
        desktop: { width: 375, m: [0.866, -0.866, 223, 0.5, 0.5, 272] },
      },
      {
        theme: "gray-dark",
        cardholder: "Phoenix Baker",
        mobile: { width: 259, m: [0.866, -0.866, 151.693, 0.5, 0.5, 100.354] },
        desktop: { width: 375, m: [0.866, -0.866, 223, 0.5, 0.5, 208] },
      },
      {
        theme: "transparent",
        cardholder: "Olivia Rhye",
        mobile: { width: 259, m: [0.866, -0.866, 151.693, 0.5, 0.5, 56.234] },
        desktop: { width: 375, m: [0.866, -0.866, 223, 0.5, 0.5, 144] },
      },
      {
        theme: "brand-dark",
        cardholder: "Lana Steiner",
        mobile: { width: 259, m: [0.866, -0.866, 151.693, 0.5, 0.5, 12.117] },
        desktop: { width: 375, m: [0.866, -0.866, 223, 0.5, 0.5, 80] },
      },
      {
        theme: "transparent-gradient",
        cardholder: "Demi Wilkinson",
        mobile: { width: 259, m: [0.866, -0.866, 151.693, 0.5, 0.5, -32] },
        desktop: { width: 375, m: [0.866, -0.866, 223, 0.5, 0.5, 16] },
      },
    ],
  },
  spread: {
    box: "bg-linear-[23deg] from-(--color-brand-800) from-8% to-(--color-brand-700) to-92% desktop:h-[560px] desktop:print:border-y-[56px]",
    cards: [
      {
        theme: "transparent-gradient",
        cardholder: "Phoenix Baker",
        mobile: { width: 312, m: [0.866, -0.866, 176.969, 0.5, 0.5, 111.844] },
        desktop: {
          width: 479,
          m: [0.866, -0.866, 257.552, 0.501, 0.501, 231.697],
        },
      },
      {
        theme: "transparent-gradient",
        cardholder: "Olivia Rhye",
        mobile: {
          width: 312,
          m: [0.707, -0.966, 211.144, 0.707, 0.259, 39.654],
        },
        desktop: {
          width: 479,
          m: [0.706, -0.966, 309.953, 0.708, 0.259, 120.813],
        },
      },
      {
        theme: "transparent-gradient",
        cardholder: "Lana Steiner",
        mobile: { width: 312, m: [0.5, -1, 246.657, 0.866, 0, -23.361] },
        desktop: { width: 479, m: [0.499, -1, 364.407, 0.866, 0, 24.021] },
      },
    ],
  },
}

// Ma trận CSS matrix(a, b, c, d, tx, ty); thẻ dựng ở khung gốc 316 nên nhân tỉ lệ; bóng dựng đúng kích thước nên không nhân.
function toCss({ width, m }: { width: number; m: Matrix }, scale: boolean) {
  const s = scale ? width / 316 : 1
  const [a, c, tx, b, d, ty] = m
  return `matrix(${a * s}, ${b * s}, ${c * s}, ${d * s}, ${tx}, ${ty})`
}

export function CreditCardStage({
  variant = "fan",
  className,
}: {
  variant?: CreditCardStageVariant
  className?: string
}) {
  const layout = LAYOUTS[variant]
  return (
    <div
      aria-hidden="true"
      data-slot="credit-card-stage"
      className={cn(
        "relative -mx-2xl h-[320px] tablet:-mx-3xl desktop:mx-0 print:break-inside-avoid",
        // Thẻ nhô ra ngoài ô: trên giấy thêm viền trong suốt để phần nhô nằm cùng tờ với ô.
        "print:box-content print:border-y-[44px] print:border-transparent print:bg-clip-padding print:contain-size",
        layout.box,
        className
      )}
    >
      <div
        dir="ltr"
        className="absolute inset-y-0 left-1/2 w-[393px] -translate-x-1/2 desktop:left-0 desktop:w-full desktop:translate-x-0"
      >
        {layout.cards.map((card, i) => {
          const style = {
            "--card-m": toCss(card.mobile, !card.shadow),
            "--card-d": toCss(card.desktop, !card.shadow),
          } as React.CSSProperties
          const position =
            "absolute top-0 left-0 origin-[0_0] [transform:var(--card-m)] desktop:[transform:var(--card-d)]"
          return card.shadow ? (
            <div
              key={i}
              style={
                {
                  ...style,
                  "--shadow-w": `${card.mobile.width}px`,
                  "--shadow-dw": `${card.desktop.width}px`,
                } as React.CSSProperties
              }
              className={cn(
                position,
                "aspect-[375/226] w-(--shadow-w) rounded-3xl bg-(--color-neutral-900) opacity-15 blur-[16px] desktop:w-(--shadow-dw)"
              )}
            />
          ) : (
            <CreditCard
              key={i}
              style={style}
              theme={card.theme}
              cardholder={card.cardholder}
              className={position}
            />
          )
        })}
      </div>
    </div>
  )
}
