import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"

// Thẻ ngân hàng mẫu (Figma "Credit card mockup" 1291:157837, khung gốc 316 x 190, bo 16). Dựng 9 theme: brand-dark, gray-dark
// (chuyển màu 900 sang 700 từ góc dưới trái lên góc trên phải), transparent (kính mờ: nền đen 10%, lớp trắng 30% nhạt dần, nhoè nền
// 6), transparent-gradient (kính mờ thêm đốm tròn 160 bốn màu biểu đồ đậm 30%, nhoè 64, ở góc trên trái), và 5 theme có dải tối
// neutral-800: gray-strip (phần sáng neutral-100), gradient-strip (blue-300 sang pink-200), salmon-strip (rose-100) có dải ở nửa
// dưới; gray-strip-vertical (phần sáng là lớp trắng nhạt dần), gradient-strip-vertical (pink-200 sang violet-300) có dải trái
// rộng 228. Chữ, chip và sóng không chạm màu trắng, trừ tên thương hiệu và sóng đứng trên phần sáng màu xám.
// Chỉ là hình minh hoạ, đặt trong khung aria-hidden; thẻ giữ chiều trái sang phải ở trang viết từ phải sang trái (dir).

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
  "brand-dark":
    "bg-linear-to-tr from-(--color-brand-900) to-(--color-brand-700)",
  "gray-dark":
    "bg-linear-to-tr from-(--color-neutral-900) to-(--color-neutral-700)",
  transparent:
    "bg-(--color-black)/10 bg-linear-125 from-(--color-white)/30 from-3% to-transparent to-[112%] backdrop-blur-[6px]",
  "transparent-gradient":
    "bg-(--color-black)/10 bg-linear-125 from-(--color-white)/30 from-3% to-transparent to-[112%] backdrop-blur-[6px]",
  "gray-strip": "bg-(--color-neutral-100)",
  "gradient-strip":
    "bg-linear-to-b from-(--color-blue-300) to-(--color-pink-200)",
  "salmon-strip": "bg-(--color-rose-100)",
  "gray-strip-vertical":
    "bg-linear-125 from-(--color-white)/30 from-3% to-transparent to-[112%]",
  "gradient-strip-vertical":
    "bg-linear-to-b from-(--color-pink-200) to-(--color-violet-300)",
}

// Dải tối của theme strip và màu trên phần sáng (tên thương hiệu ở góc trên trái, sóng không chạm góc trên phải).
const STRIP: Partial<
  Record<
    CreditCardTheme,
    { vertical: boolean; brandInk: string; payInk: string }
  >
> = {
  "gray-strip": {
    vertical: false,
    brandInk: "text-(--color-neutral-700)",
    payInk: "text-(--color-neutral-400)",
  },
  "gradient-strip": { vertical: false, brandInk: "", payInk: "" },
  "salmon-strip": {
    vertical: false,
    brandInk: "text-(--color-neutral-700)",
    payInk: "",
  },
  "gray-strip-vertical": {
    vertical: true,
    brandInk: "",
    payInk: "text-(--color-neutral-400)",
  },
  "gradient-strip-vertical": { vertical: true, brandInk: "", payInk: "" },
}

// Viền trong 1px: trắng 30% ở góc trên trái nhạt dần còn 6% ở góc dưới phải, vẽ bằng lớp phủ có mặt nạ rỗng ruột.
const EDGE =
  "after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:bg-linear-122 after:from-(--color-white)/30 after:to-(--color-white)/6 after:p-px after:[mask-image:linear-gradient(black,black),linear-gradient(black,black)] after:[mask-clip:content-box,border-box] after:[mask-composite:exclude]"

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
        "relative h-[190px] w-[316px] overflow-hidden rounded-2xl text-fg-white",
        EDGE,
        THEMES[theme],
        // Tương phản cao: thẻ kính chồng lên nhau phải đặc, nếu không chữ của thẻ sau hiện lẫn vào.
        "forced-colors:bg-[Canvas] forced-colors:backdrop-blur-none",
        className
      )}
      {...props}
    >
      {theme === "transparent-gradient" ? (
        <div className="absolute top-[-16px] left-[-16px] grid size-[160px] grid-cols-2 overflow-hidden rounded-full blur-[64px]">
          <span className="bg-(--color-chart-5)/30" />
          <span className="bg-(--color-chart-3)/30" />
          <span className="bg-(--color-chart-1)/30" />
          <span className="bg-(--color-chart-2)/30" />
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
        strokeWidth="2.571"
        strokeLinecap="round"
      >
        <path d="M15.14 1.29C17.02 4.54 18.01 8.24 18.01 12S17.02 19.46 15.14 22.71M10.43 3.64C11.9 6.18 12.67 9.07 12.67 12S11.9 17.82 10.43 20.36M5.93 5.81C6.99 7.66 7.55 9.77 7.55 11.91S6.99 16.16 5.93 18.02M1.43 8.14C2.19 9.3 2.6 10.64 2.6 12S2.19 14.7 1.43 15.86" />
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
      {/* Chip: nền trắng 30%, đường tiếp xúc trắng 60%. */}
      <svg
        viewBox="0 0 36 26"
        className="absolute top-[145px] left-[264px] h-[26px] w-[36px]"
        fill="none"
      >
        <rect
          width="36"
          height="26"
          rx="6"
          fill="currentColor"
          fillOpacity="0.3"
        />
        <g stroke="currentColor" strokeOpacity="0.6">
          <rect x="0.5" y="0.5" width="35" height="25" rx="5.5" />
          <rect x="12.5" y="7.5" width="11" height="11" rx="2.5" />
          <path d="M1 13h11M24 13h11M18 1v6M18 19v6" />
        </g>
      </svg>
    </div>
  )
}
