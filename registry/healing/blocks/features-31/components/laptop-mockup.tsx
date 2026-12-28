import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"

import { MockupDesktopDashboard } from "./desktop-dashboard"

// Khung laptop (Figma "Macbook Pro mockup" trong Features section icons-and-image-01): Figma là ảnh bitmap 768 x 449 có màn
// hình 621 x 388 ở (76, 14). Code vẽ lại bằng khối: nắp viền đen bo 22, camera, màn hình hiện dashboard mẫu 1200 x 800 thu
// nhỏ (621 / 1200), đế xám có khấc mở nắp và bóng dưới. Bỏ chữ thương hiệu trên đế. Dựng ở cỡ gốc rồi thu nhỏ bằng
// transform: đặt bề rộng (w-...) cùng biến --mockup-scale = bề rộng / 768 cho từng breakpoint. Chỉ là hình minh hoạ nên aria-hidden
// và phần hình giữ chiều trái sang phải ở trang viết từ phải sang trái (dir); khung ngoài theo trang để đặt chỗ bằng start, end.

type LaptopMockupProps = React.ComponentProps<"div"> & {
  /** Nội dung màn hình ở cỡ 1200 x 800; mặc định là dashboard mẫu. */
  screen?: React.ReactNode
}

export function LaptopMockup({
  className,
  screen = <MockupDesktopDashboard />,
  ...props
}: LaptopMockupProps) {
  return (
    <div
      aria-hidden="true"
      data-slot="laptop-mockup"
      className={cn(
        "relative aspect-[768/449] w-[768px] shrink-0 select-none [--mockup-scale:1] print:break-inside-avoid print:contain-size",
        className
      )}
      {...props}
    >
      <div
        dir="ltr"
        className="absolute top-0 left-0 h-[449px] w-[768px] origin-[0_0] scale-(--mockup-scale)"
      >
        <div className="absolute top-0 left-[62px] h-[410px] w-[649px] rounded-t-[22px] bg-(--color-black) ring-2 ring-utility-neutral-300">
          <span className="absolute top-[7px] left-[321px] size-1 rounded-full bg-utility-neutral-700" />
          <div className="absolute top-[14px] left-[14px] h-[388px] w-[621px] overflow-hidden bg-primary">
            <div className="h-[800px] w-[1200px] origin-[0_0] scale-[0.5175]">
              {screen}
            </div>
          </div>
        </div>
        <div className="absolute top-[406px] left-[7px] h-[40px] w-[754px] rounded-t-[4px] rounded-b-[28px] bg-utility-neutral-300 shadow-[inset_0_2px_0_var(--color-alpha-white-30)]">
          <span className="absolute top-0 left-1/2 h-[8px] w-[120px] -translate-x-1/2 rounded-b-[8px] bg-utility-neutral-400" />
        </div>
        <span className="absolute top-[441px] left-[-13px] h-[8px] w-[781px] rounded-full bg-(--color-alpha-black-10) blur-sm" />
      </div>
    </div>
  )
}
