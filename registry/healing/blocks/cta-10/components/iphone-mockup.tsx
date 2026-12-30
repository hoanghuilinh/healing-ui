import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"

// Khung iPhone (Figma "iPhone mockup" 17919:10491, gốc 418 x 852; trong các khối là 314 x 640, trên điện thoại 284 x 579). Thân máy,
// thanh trạng thái và thanh home vẽ bằng SVG, màn hình đặt theo phần trăm, nên đổi bề rộng (className w-...) là cả khung co giãn theo.
// Màu thân máy cố định (máy luôn tối, không theo theme); màn hình dùng token nên theo theme sáng, tối.
// Nội dung màn hình truyền qua children (ảnh chụp app thì để <img className="block w-full" />, gốc 375 px). Khung chỉ là hình minh hoạ
// nên ẩn khỏi trình đọc màn hình (aria-hidden) và lớp bên trong giữ chiều trái sang phải ở mọi trang (dir); khung ngoài theo trang để
// đặt chỗ bằng start, end.

type IphoneMockupProps = React.ComponentProps<"div">

/** Viền trong của thân máy: ô màn hình bo góc, khuyết tai thỏ ở cạnh trên. */
const HOLE =
  "M107.6 24.3V28.7L107.6 29.2C107.6 41 117 50.5 128.8 50.5H288.6C300.3 50.5 309.8 41 309.8 29.2V24.3C309.8 21.3 312.3 18.8 315.2 18.8H328C347.8 18.8 357.8 18.8 365.7 21.8 378.1 26.6 388 36.4 392.7 48.9 395.7 56.9 395.7 66.9 395.7 86.8V763.2C395.7 783.1 395.7 793.1 392.7 801.1 388 813.6 378.1 823.4 365.7 828.2 357.8 831.2 347.8 831.2 328 831.2H89.4C69.5 831.2 59.6 831.2 51.7 828.2 39.2 823.4 29.4 813.6 24.7 801.1 21.7 793.1 21.7 783.1 21.7 763.2V86.8C21.7 66.9 21.7 56.9 24.7 48.9 29.4 36.4 39.2 26.6 51.7 21.8 59.6 18.8 69.5 18.8 89.4 18.8H102.1C105.1 18.8 107.6 21.3 107.6 24.3Z"

export function IphoneMockup({
  className,
  children,
  ...props
}: IphoneMockupProps) {
  return (
    <div
      aria-hidden="true"
      data-slot="iphone-mockup"
      className={cn(
        "relative aspect-[314/640] w-[284px] select-none desktop:w-[314px] print:break-inside-avoid print:contain-size",
        className
      )}
      {...props}
    >
      <div dir="ltr" className="absolute inset-0">
        <div className="absolute inset-x-[1%] inset-y-[0.3%] rounded-[16.6%/8%] bg-(--color-neutral-900) shadow-[12px_12px_24px_-2px_color-mix(in_srgb,var(--color-black)_8%,transparent),24px_24px_48px_-3px_color-mix(in_srgb,var(--color-black)_20%,transparent)]" />
        <div className="absolute top-[2.2%] left-[5%] h-[95.4%] w-[89.8%] overflow-hidden rounded-[12%/5.5%] bg-primary">
          <div className="absolute inset-x-0 top-[3.8%] bottom-0 overflow-hidden">
            {children}
          </div>
        </div>
        <svg
          viewBox="0 0 418 852"
          fill="none"
          className="absolute inset-0 size-full"
        >
          {/* Nút cạnh máy: gạt im lặng, tăng giảm âm lượng (trái), nguồn (phải) */}
          <path
            d="M1.5 134.7H5V166.4H1.5A1.5 1.5 0 0 1 0 164.9V136.2A1.5 1.5 0 0 1 1.5 134.7ZM1.5 196.2H5V257.6H1.5A1.5 1.5 0 0 1 0 256.1V197.7A1.5 1.5 0 0 1 1.5 196.2ZM1.5 277.4H5V338.8H1.5A1.5 1.5 0 0 1 0 337.3V278.9A1.5 1.5 0 0 1 1.5 277.4ZM415.9 217.9H412V318H415.9A1.5 1.5 0 0 0 417.4 316.5V219.4A1.5 1.5 0 0 0 415.9 217.9Z"
            className="fill-(--color-neutral-800)"
          />
          {/* Thân máy: viền kim loại, mặt đen, vạch ăng-ten */}
          <path
            fillRule="evenodd"
            d={`M6.1 44.5C3 54.2 3 66.2 3 90.2V759.8C3 783.8 3 795.8 6.1 805.5 12.4 825.1 27.8 840.5 47.3 846.8 56.9 850 68.9 850 92.7 850H324.6C348.5 850 360.4 850 370.1 846.8 389.6 840.5 404.9 825.1 411.3 805.5 414.4 795.8 414.4 783.8 414.4 759.8V90.2C414.4 66.2 414.4 54.2 411.3 44.5 404.9 24.9 389.6 9.5 370.1 3.2 360.4 0 348.5 0 324.6 0H92.7C68.9 0 56.9 0 47.3 3.2 27.8 9.5 12.4 24.9 6.1 44.5Z${HOLE}`}
            className="fill-(--color-neutral-800)"
          />
          <path
            fillRule="evenodd"
            d={`M10.8 46C7.9 55 7.9 66 7.9 88.2V761.8C7.9 784 7.9 795 10.8 804 16.6 822.1 30.8 836.3 48.8 842.1 57.7 845 68.7 845 90.8 845H326.6C348.6 845 359.7 845 368.6 842.1 386.6 836.3 400.7 822.1 406.6 804 409.5 795 409.5 784 409.5 761.8V88.2C409.5 66 409.5 55 406.6 46 400.7 27.9 386.6 13.7 368.6 7.9 359.7 5 348.6 5 326.6 5H90.8C68.7 5 57.7 5 48.8 7.9 30.8 13.7 16.6 27.9 10.8 46Z${HOLE}`}
            className="fill-(--color-neutral-900)"
          />
          <path
            d="M326.6 0H332.5V5H326.6ZM409.5 85.2H414.4V91.1H409.5ZM3 85.2H7.9V91.1H3ZM3 758.9H7.9V764.8H3ZM409.5 758.9H414.4V764.8H409.5ZM84.9 845H90.8V850H84.9Z"
            className="fill-(--color-neutral-700)"
          />
          {/* Tai thỏ: loa và camera */}
          <rect
            x="184.5"
            y="28.7"
            width="48.4"
            height="6"
            rx="3"
            className="fill-(--color-neutral-800)"
          />
          <circle
            cx="250.6"
            cy="31.7"
            r="7.9"
            className="fill-(--color-neutral-800)"
          />
          <circle
            cx="250.6"
            cy="31.7"
            r="4.9"
            className="fill-(--color-neutral-900)"
          />
          {/* Thanh trạng thái: giờ, sóng, wifi, pin; dưới cùng là thanh home */}
          <g className="fill-(--color-text-primary)">
            <text x="54.5" y="47" className="text-[15px] font-semibold">
              9:41
            </text>
            <path d="M330.7 36.7H329.7A1 1 0 0 0 328.7 37.7V46.3A1 1 0 0 0 329.7 47.3H330.7A1 1 0 0 0 331.7 46.3V37.7A1 1 0 0 0 330.7 36.7ZM325 39H326A1 1 0 0 1 327 40V46.3A1 1 0 0 1 326 47.3H325A1 1 0 0 1 324 46.3V40A1 1 0 0 1 325 39ZM321.3 41.3H320.3A1 1 0 0 0 319.3 42.3V46.3A1 1 0 0 0 320.3 47.3H321.3A1 1 0 0 0 322.3 46.3V42.3A1 1 0 0 0 321.3 41.3ZM316.7 43.3H315.7A1 1 0 0 0 314.7 44.3V46.3A1 1 0 0 0 315.7 47.3H316.7A1 1 0 0 0 317.7 46.3V44.3A1 1 0 0 0 316.7 43.3Z" />
            <path
              fillRule="evenodd"
              d="M344.3 38.6C346.5 38.6 348.7 39.5 350.3 41 350.4 41.1 350.6 41.1 350.7 41L351.9 39.8C351.9 39.8 352 39.7 352 39.6 352 39.5 351.9 39.4 351.9 39.4 347.7 35.3 341 35.3 336.8 39.4 336.7 39.4 336.7 39.5 336.7 39.6 336.7 39.7 336.7 39.8 336.8 39.8L337.9 41C338.1 41.1 338.3 41.1 338.4 41 340 39.5 342.1 38.6 344.3 38.6ZM344.3 42.4C345.5 42.4 346.7 42.9 347.6 43.7 347.7 43.8 347.9 43.8 348.1 43.7L349.2 42.5C349.3 42.4 349.3 42.4 349.3 42.3 349.3 42.2 349.3 42.1 349.2 42 346.5 39.5 342.2 39.5 339.5 42 339.4 42.1 339.4 42.2 339.4 42.3 339.4 42.4 339.4 42.4 339.5 42.5L340.6 43.7C340.7 43.8 340.9 43.8 341 43.7 341.9 42.9 343.1 42.4 344.3 42.4ZM346.6 45C346.6 45 346.6 45.1 346.5 45.2L344.6 47.2C344.5 47.3 344.4 47.3 344.3 47.3 344.2 47.3 344.2 47.3 344.1 47.2L342.1 45.2C342 45.1 342 45 342 45 342 44.9 342.1 44.8 342.1 44.7 343.4 43.7 345.3 43.7 346.5 44.7 346.6 44.8 346.6 44.9 346.6 45Z"
            />
            <rect x="359" y="38.3" width="18" height="7.4" rx="1.3" />
            <path d="M380 40V44A2.2 2.2 0 0 0 380 40Z" opacity="0.4" />
            <rect x="142" y="818" width="134" height="5" rx="2.5" />
          </g>
          <rect
            x="357.5"
            y="36.8"
            width="21"
            height="10.3"
            rx="2.2"
            opacity="0.35"
            className="stroke-(--color-text-primary)"
          />
        </svg>
      </div>
    </div>
  )
}
