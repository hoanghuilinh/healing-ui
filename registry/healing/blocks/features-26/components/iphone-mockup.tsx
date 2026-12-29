import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"

// Khung iPhone dựng bằng CSS (Figma "iPhone mockup" 17919:10491, bản thu nhỏ trong Newsletter: 314x640, mobile 284x579).
// Mọi kích thước bên trong tính theo phần trăm của khung nên đổi bề rộng (className w-...) là khung co giãn theo.
// Màu thân máy cố định (máy luôn tối, không theo theme); màn hình dùng token nên theo theme sáng, tối.
// Nội dung màn hình truyền qua children; khung chỉ là hình minh hoạ nên ẩn khỏi trình đọc màn hình (aria-hidden)
// và lớp bên trong giữ chiều trái sang phải ở mọi trang (dir); khung ngoài theo trang để đặt chỗ bằng start, end.

type IphoneMockupProps = React.ComponentProps<"div">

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
        {/* Nút cạnh máy: gạt im lặng, tăng giảm âm lượng (trái), nguồn (phải) */}
        <span className="absolute top-[15.8%] left-0 h-[3.4%] w-[1%] rounded-l-xs bg-(--color-neutral-700)" />
        <span className="absolute top-[21.6%] left-0 h-[6.6%] w-[1%] rounded-l-xs bg-(--color-neutral-700)" />
        <span className="absolute top-[29.6%] left-0 h-[6.6%] w-[1%] rounded-l-xs bg-(--color-neutral-700)" />
        <span className="absolute top-[24.4%] right-0 h-[10.6%] w-[1%] rounded-r-xs bg-(--color-neutral-700)" />
        {/* Thân máy, viền sáng và bóng đổ */}
        <div className="absolute inset-y-0 right-[0.6%] left-[0.6%] rounded-[16.5%/8.1%] bg-(--color-neutral-800) shadow-3xl ring-1 ring-(--color-neutral-600) ring-inset">
          <div className="absolute inset-[1.3%_1.3%_0.6%] rounded-[15.5%/7.6%] bg-(--color-neutral-950)" />
        </div>
        {/* Màn hình */}
        <div className="absolute top-[2.2%] left-[5.1%] h-[95.3%] w-[89.8%] overflow-hidden rounded-[13%/6%] bg-primary">
          <div className="flex h-[4.8%] items-center justify-between px-[8%] text-[11px] font-semibold text-primary">
            <span>9:41</span>
            <span className="flex items-end gap-[3px]">
              <span className="h-[4px] w-[3px] rounded-[1px] bg-current" />
              <span className="h-[6px] w-[3px] rounded-[1px] bg-current" />
              <span className="h-[8px] w-[3px] rounded-[1px] bg-current" />
              <span className="ms-[3px] h-[9px] w-[18px] rounded-[3px] border border-current p-px">
                <span className="block h-full w-3/4 rounded-[1px] bg-current" />
              </span>
            </span>
          </div>
          {/* Tai thỏ: loa và camera */}
          <div className="absolute top-0 left-1/2 flex h-[4.6%] w-[57%] -translate-x-1/2 items-center justify-center gap-[6%] rounded-b-[14px] bg-(--color-neutral-950)">
            <span className="h-[4px] w-[22%] rounded-full bg-(--color-neutral-800)" />
            <span className="size-[9px] rounded-full bg-(--color-neutral-800) ring-2 ring-(--color-neutral-900)" />
          </div>
          <div className="h-[95.2%] overflow-hidden">{children}</div>
          {/* Thanh home */}
          <span className="absolute bottom-[1.2%] left-1/2 h-[4px] w-[36%] -translate-x-1/2 rounded-full bg-(--color-text-primary)" />
        </div>
      </div>
    </div>
  )
}
