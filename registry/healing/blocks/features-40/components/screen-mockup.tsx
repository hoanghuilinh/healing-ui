import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"

import { MockupDesktopDashboard } from "./desktop-dashboard"

// Khung màn hình (Figma "Modern screen mockup" 8268:120483): ở cỡ gốc 1216x816 là viền ngoài đệm 4 bo 32 (bg-primary, viền
// border-secondary-alt, bóng đổ), lớp trong đệm 4 bo 28, khung ảnh 1200x800 bo 24 viền 2 utility-neutral-200. Mọi bản nhỏ hơn
// trong Figma là bản thu nhỏ đều của cỡ gốc, nên code dựng ở cỡ gốc rồi thu nhỏ bằng transform: đặt bề rộng (w-...) cùng biến
// --mockup-scale = bề rộng / 1216 cho từng breakpoint. ScreenPlain là "Screen mockup 3:2" (màn hình phẳng bo 10, có bóng), cỡ gốc
// 1200x800. Chỉ là hình minh hoạ nên aria-hidden
// và phần hình giữ chiều trái sang phải ở trang viết từ phải sang trái (dir); khung ngoài theo trang để đặt chỗ bằng start, end.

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
        className="absolute top-0 left-0 h-[816px] w-[1216px] origin-[0_0] scale-(--mockup-scale) rounded-5xl bg-primary p-xs shadow-xl ring-1 ring-(--color-border-secondary-alt)"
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

export function ScreenPlain({
  className,
  screen = <MockupDesktopDashboard />,
  ...props
}: MockupProps) {
  return (
    <div
      aria-hidden="true"
      data-slot="screen-mockup"
      className={cn(
        "relative aspect-[3/2] w-[1200px] shrink-0 select-none [--mockup-scale:1] print:break-inside-avoid print:contain-size",
        className
      )}
      {...props}
    >
      <div
        dir="ltr"
        className="absolute top-0 left-0 h-[800px] w-[1200px] origin-[0_0] scale-(--mockup-scale) overflow-hidden rounded-[16px] bg-primary shadow-3xl ring-1 ring-(--color-border-secondary)"
      >
        {screen}
      </div>
    </div>
  )
}
