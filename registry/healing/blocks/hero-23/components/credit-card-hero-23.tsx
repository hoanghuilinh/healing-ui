import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"

// Thẻ ngân hàng mẫu (Figma "Credit card mockup" 1291:157837, khung gốc 316 x 190, bo 16). Dựng 9 theme: brand-dark, gray-dark
// (nền chuyển màu 900 sang 700), transparent (kính mờ: nền đen 10%, lớp trắng mờ dần, blur nền 12), transparent-gradient (kính
// mờ thêm đốm 4 màu nhoè ở góc trên trái), và 5 theme có dải tối neutral-800 (bản của block Hero): gray-strip, gradient-strip,
// salmon-strip (dải nửa dưới), gray-strip-vertical, gradient-strip-vertical (dải trái rộng 228). Phần màu của theme strip:
// gray neutral-100, gradient xanh sang hồng, salmon hồng nhạt (Figma để mã màu không gắn biến nên code dùng biến gần nhất).
// Chữ trên dải tối và trên nền đậm màu trắng; tên thương hiệu và biểu tượng không chạm trên phần màu nhạt màu tối.
// Logo hãng thẻ của Figma (logo thương hiệu thật) thay bằng hình chip trung tính. Chỉ là hình minh hoạ, đặt trong khung aria-hidden;
// thẻ giữ chiều trái sang phải ở trang viết từ phải sang trái (dir).

export type CreditCardTheme =
  | "brand-dark"
  | "gray-dark"
  | "transparent"
  | "transparent-gradient"
  | "gray-strip"
  | "gradient-strip"
  | "salmon-strip"
  | "gray-strip-vertical"
  | "gradient-strip-vertical"

const THEMES: Record<CreditCardTheme, string> = {
  "brand-dark": "bg-linear-45 from-(--color-brand-900) to-(--color-brand-700)",
  "gray-dark":
    "bg-linear-45 from-(--color-neutral-900) to-(--color-neutral-700)",
  transparent:
    "bg-(--color-black)/10 bg-linear-150 from-(--color-white)/30 to-transparent backdrop-blur-md",
  "transparent-gradient":
    "bg-(--color-black)/10 bg-linear-150 from-(--color-white)/30 to-transparent backdrop-blur-md",
  "gray-strip": "bg-(--color-neutral-100)",
  "gradient-strip":
    "bg-linear-to-b from-(--color-blue-300) to-(--color-pink-200)",
  "salmon-strip": "bg-(--color-rose-100)",
  "gray-strip-vertical": "bg-(--color-neutral-100)",
  "gradient-strip-vertical":
    "bg-linear-to-b from-(--color-pink-200) to-(--color-violet-300)",
}

// Dải tối của theme strip và màu chữ trên phần màu nhạt (tên thương hiệu ở góc trên trái, biểu tượng không chạm góc trên phải).
const STRIP: Partial<
  Record<
    CreditCardTheme,
    { vertical: boolean; brandInk: string; payInk: string }
  >
> = {
  "gray-strip": {
    vertical: false,
    brandInk: "text-(--color-neutral-700)",
    payInk: "text-(--color-neutral-700)",
  },
  "gradient-strip": { vertical: false, brandInk: "", payInk: "" },
  "salmon-strip": {
    vertical: false,
    brandInk: "text-(--color-neutral-700)",
    payInk: "text-(--color-neutral-700)",
  },
  "gray-strip-vertical": {
    vertical: true,
    brandInk: "",
    payInk: "text-(--color-neutral-700)",
  },
  "gradient-strip-vertical": { vertical: true, brandInk: "", payInk: "" },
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
  const strip = STRIP[theme]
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
      {strip ? (
        <span
          className={cn(
            "absolute bg-(--color-neutral-800)",
            strip.vertical
              ? "inset-y-0 left-0 w-[228px]"
              : "inset-x-0 bottom-0 h-[95px]"
          )}
        />
      ) : null}
      <svg
        viewBox="0 0 20 24"
        className={cn(
          "absolute top-[20px] right-[20px] h-[24px] w-[20px]",
          strip?.payInk
        )}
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
        <text
          x="20"
          y="35"
          className={cn("text-md font-semibold", strip?.brandInk)}
        >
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
