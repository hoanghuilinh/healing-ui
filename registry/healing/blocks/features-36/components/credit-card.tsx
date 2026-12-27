import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"

// Thẻ ngân hàng mẫu (Figma "Credit card mockup" 1291:157837, khung gốc 316 x 190, bo 16). Dựng 4 theme mà section Features
// dùng: brand-dark, gray-dark (nền chuyển màu 900 sang 700), transparent (kính mờ: nền đen 10%, lớp trắng mờ dần, blur nền
// 12) và transparent-gradient (kính mờ thêm đốm 4 màu nhoè ở góc trên trái). Chữ luôn trắng như Figma.
// Logo hãng thẻ của Figma (logo thương hiệu thật) thay bằng hình chip trung tính. Chỉ là hình minh hoạ, đặt trong khung aria-hidden;
// thẻ giữ chiều trái sang phải ở trang viết từ phải sang trái (dir).

export type CreditCardTheme =
  "brand-dark" | "gray-dark" | "transparent" | "transparent-gradient"

const THEMES: Record<CreditCardTheme, string> = {
  "brand-dark": "bg-linear-45 from-(--color-brand-900) to-(--color-brand-700)",
  "gray-dark":
    "bg-linear-45 from-(--color-neutral-900) to-(--color-neutral-700)",
  transparent:
    "bg-(--color-black)/10 bg-linear-150 from-(--color-white)/30 to-transparent backdrop-blur-md",
  "transparent-gradient":
    "bg-(--color-black)/10 bg-linear-150 from-(--color-white)/30 to-transparent backdrop-blur-md",
}

type CreditCardProps = React.ComponentProps<"div"> & {
  theme?: CreditCardTheme
  cardholder?: string
  expiry?: string
  cardNumber?: string
  brand?: string
}

export function CreditCard({
  theme = "brand-dark",
  cardholder = "Olivia Rhye",
  expiry = "06/28",
  cardNumber = "1234 1234 1234 1234",
  brand = "Healing UI.",
  className,
  ...props
}: CreditCardProps) {
  return (
    <div
      data-slot="credit-card"
      dir="ltr"
      className={cn(
        "relative h-[190px] w-[316px] overflow-hidden rounded-2xl text-fg-white ring-1 ring-(--color-white)/30 ring-inset",
        THEMES[theme],
        // Tương phản cao: thẻ kính chồng lên nhau phải đặc, nếu không chữ của thẻ sau hiện lẫn vào.
        "forced-colors:bg-[Canvas] forced-colors:backdrop-blur-none",
        className
      )}
      {...props}
    >
      {theme === "transparent-gradient" ? (
        <div className="absolute top-[-16px] left-[-16px] grid size-[160px] grid-cols-2 blur-[64px]">
          <span className="bg-(--color-pink-500)" />
          <span className="bg-(--color-orange-600)" />
          <span className="bg-(--color-blue-600)" />
          <span className="bg-(--color-teal-600)" />
        </div>
      ) : null}
      <svg
        viewBox="0 0 20 24"
        className="absolute top-[20px] right-[20px] h-[24px] w-[20px]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      >
        <path d="M5 8.5a5 5 0 0 1 0 7" />
        <path d="M9 6a9 9 0 0 1 0 12" />
        <path d="M13 3.5a13 13 0 0 1 0 17" />
      </svg>
      {/* Chữ vẽ bằng SVG: thẻ là hình minh hoạ (chữ trắng trên kính mờ như Figma), không phải nội dung để đọc. */}
      <svg
        viewBox="0 0 316 190"
        className="absolute inset-0 size-full fill-current"
      >
        <text x="20" y="35" className="text-md font-semibold">
          {brand}
        </text>
        <text
          x="16"
          y="139.5"
          className="text-xs font-semibold tracking-[0.05em]"
        >
          {cardholder.toUpperCase()}
        </text>
        <text
          x="171"
          y="139.5"
          className="text-xs font-semibold tracking-[0.05em]"
        >
          {expiry}
        </text>
        <text
          x="16"
          y="168"
          className="font-mono text-md font-medium tracking-[0.04em]"
        >
          {cardNumber}
        </text>
      </svg>
      <span className="absolute top-[142px] left-[255px] flex h-[32px] w-[45px] items-center justify-center rounded-xs bg-(--color-white)/10">
        <span className="grid h-[18px] w-[24px] grid-cols-3 gap-px rounded-[4px] p-[3px] ring-1 ring-(--color-white)/70 ring-inset">
          <span className="rounded-[1px] bg-(--color-white)/50" />
          <span className="rounded-[1px] bg-(--color-white)/30" />
          <span className="rounded-[1px] bg-(--color-white)/50" />
        </span>
      </span>
    </div>
  )
}
