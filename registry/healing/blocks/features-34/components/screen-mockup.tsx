import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"

import { MockupDesktopDashboard } from "./desktop-dashboard"

// Khung màn hình (Figma "Modern screen mockup" 8268:120483): ở cỡ gốc 1216x816 là viền ngoài đệm 4 bo 32 (bg-primary, viền
// border-secondary-alt, bóng đổ), lớp trong đệm 4 bo 28, khung ảnh 1200x800 bo 24 viền 2 utility-neutral-200. Mọi bản nhỏ hơn
// trong Figma là bản thu nhỏ đều của cỡ gốc, nên code dựng ở cỡ gốc rồi thu nhỏ bằng transform: đặt bề rộng (w-...) cùng biến
// --mockup-scale = bề rộng / 1216 cho từng breakpoint.
// ScreenPlain (Figma "Screen mockup 3:2" 1293:158480) là màn hình phẳng: chỉ nội dung thu nhỏ, còn viền máy (nằm ngoài khung),
// bo góc và bóng có số riêng cho từng cỡ. Bóng đổ của một lớp hẹp hơn khung, nằm phía sau, nên hai bên chỉ thấy mờ.
// Chỉ là hình minh hoạ nên aria-hidden và phần hình giữ chiều trái sang phải ở trang viết từ phải sang trái (dir); khung ngoài
// theo trang để đặt chỗ bằng start, end.

type MockupProps = React.ComponentProps<"div"> & {
  /** Nội dung màn hình ở cỡ 1200x800; mặc định là dashboard mẫu. */
  screen?: React.ReactNode
}

export function ScreenMockup({
  className,
  screen = <MockupDesktopDashboard />,
  ...props
}: MockupProps) {
  return (
    <div
      aria-hidden="true"
      data-slot="screen-mockup"
      className={cn(
        "relative aspect-[1216/816] w-[1216px] shrink-0 select-none [--mockup-scale:1] print:break-inside-avoid print:contain-size",
        className
      )}
      {...props}
    >
      <div
        dir="ltr"
        className="absolute top-0 left-0 h-[816px] w-[1216px] origin-[0_0] scale-(--mockup-scale) rounded-5xl bg-primary p-xs shadow-lg ring-1 ring-(--color-border-secondary-alt)"
      >
        <div className="rounded-[28px] bg-primary p-xs shadow-[inset_0_0_4px_var(--color-alpha-black-10)]">
          <div className="h-[800px] w-[1200px] overflow-hidden rounded-4xl bg-utility-neutral-50 ring-2 ring-utility-neutral-200">
            {screen}
          </div>
        </div>
      </div>
    </div>
  )
}

// Máy tính bảng (từ 768 px): rộng 640, đúng một nấc cỡ của Figma. Figma không vẽ khung nào ở giữa 393 và 1440.
const TABLET =
  "tablet:w-[640px] tablet:rounded-md tablet:[--mockup-scale:calc(640/1200)] tablet:before:inset-x-4xl"

const PLAIN = {
  sm: "tablet:w-[480px] tablet:rounded-sm tablet:[--mockup-scale:0.4] tablet:before:inset-x-3xl",
  md: TABLET,
  lg: [
    TABLET,
    "desktop:w-[768px] desktop:rounded-lg desktop:[--mockup-scale:0.64] desktop:before:inset-x-[28px] desktop:before:shadow-3xl",
  ],
  xl: [
    TABLET,
    "desktop:w-[1024px] desktop:rounded-xl desktop:[--mockup-bezel:6px] desktop:[--mockup-scale:calc(1024/1200)] desktop:before:inset-x-md desktop:before:shadow-3xl",
  ],
  "2xl": [
    TABLET,
    "desktop:w-[1216px] desktop:rounded-xl desktop:[--mockup-bezel:8px] desktop:[--mockup-scale:calc(1216/1200)] desktop:before:inset-x-md desktop:before:shadow-3xl",
  ],
}

type PlainProps = MockupProps & {
  /** Cỡ ở màn từ 1024 px: rộng 480, 640, 768, 1024 hoặc 1216. Từ 768 px rộng 640 (cỡ sm 480), hẹp hơn nữa thì 342. */
  size?: keyof typeof PLAIN
  /** Bóng đổ phía sau màn hình. */
  shadow?: boolean
}

export function ScreenPlain({
  size = "lg",
  shadow = true,
  className,
  screen = <MockupDesktopDashboard />,
  ...props
}: PlainProps) {
  return (
    <div
      aria-hidden="true"
      data-slot="screen-mockup"
      className={cn(
        "relative isolate aspect-[3/2] w-[342px] shrink-0 rounded-xs select-none [--mockup-bezel-color:var(--color-screen-mockup-border)] [--mockup-bezel:4px] [--mockup-scale:calc(342/1200)] before:absolute before:inset-x-2xl before:inset-y-0 before:-z-1 before:shadow-2xl print:break-inside-avoid print:contain-size",
        PLAIN[size],
        !shadow && "before:hidden",
        className
      )}
      {...props}
    >
      <div
        dir="ltr"
        className="absolute inset-0 overflow-hidden rounded-[inherit] bg-primary outline-[length:var(--mockup-bezel)] outline-[color:var(--mockup-bezel-color)]"
      >
        <div className="absolute top-0 left-0 h-[800px] w-[1200px] origin-[0_0] scale-(--mockup-scale)">
          {screen}
        </div>
      </div>
    </div>
  )
}
