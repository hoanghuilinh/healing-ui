import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"

import { MockupDesktopDashboard } from "./desktop-dashboard"

// Khung laptop (Figma "Laptop mockup" 1316:213, vẽ ở 0.75 cỡ gốc: 768 x 449). Nắp đen viền xám bo 18, camera, màn hình 621 x 388 ở
// (76, 14) hiện dashboard mẫu 1200 x 750 thu nhỏ (621 / 1200), đế mỏng 22 hai sắc xám có khấc mở nắp và bóng dưới. Màu máy cố
// định, không đổi theo dark mode như máy thật. Dựng ở cỡ gốc rồi thu nhỏ bằng transform: đặt bề rộng (w-...) cùng biến
// --mockup-scale = bề rộng / 768 cho từng breakpoint. Chỉ là hình minh hoạ nên aria-hidden và phần hình giữ chiều trái sang phải ở
// trang viết từ phải sang trái (dir); khung ngoài theo trang để đặt chỗ bằng start, end.

type LaptopMockupProps = React.ComponentProps<"div"> & {
  /** Nội dung màn hình ở cỡ 1200 x 750; mặc định là dashboard mẫu. */
  screen?: React.ReactNode
}

export function LaptopMockup({
  className,
  screen = <MockupDesktopDashboard height={900} />,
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
        <div className="absolute top-0 left-[63px] h-[424px] w-[649px] rounded-t-[18px] bg-(--color-neutral-950) inset-ring-[2.25px] inset-ring-(--color-neutral-400) forced-edge">
          <span className="absolute top-[7.5px] left-[322px] size-[3.6px] rounded-full bg-(--color-neutral-800)" />
          <div className="absolute top-[14px] left-[13px] h-[388px] w-[621px] overflow-hidden bg-primary">
            <div className="h-[750px] w-[1200px] origin-[0_0] scale-[0.5175]">
              {screen}
            </div>
          </div>
        </div>
        <div className="absolute top-[421.5px] left-[7.5px] h-[22.5px] w-[753px] overflow-hidden rounded-t-[3px] rounded-b-[10.5px] bg-(--color-neutral-300) forced-edge">
          <span className="absolute top-0 left-[324px] h-[6.75px] w-[105px] rounded-b-[6px] bg-(--color-neutral-400)" />
          <span className="absolute inset-x-0 bottom-0 h-[7.5px] bg-(--color-neutral-400)" />
        </div>
        <span className="absolute top-[441px] left-[-13px] h-[8px] w-[781px] rounded-full bg-(--color-alpha-black-10) blur-sm" />
      </div>
    </div>
  )
}
