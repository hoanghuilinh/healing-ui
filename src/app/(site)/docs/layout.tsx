import { DocsBar } from "@/components/DocsBar"
import { DocsNav } from "@/components/DocsNav"
import { DocsPager } from "@/components/DocsPager"
import { CONTAINER } from "@/lib/site"
import { cn } from "@/registry/healing/lib/utils"

// Khung docs: mục lục bên trái từ mốc desktop. Màn hẹp: thanh dính ở đầu màn hình, mục lục mở bằng nút; trình duyệt tắt JavaScript
// thì mục lục hiện ở đầu trang, cuộn riêng (khoảng 180 mục).
export default function DocsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        CONTAINER,
        // Trên giấy là khối thường: khung cuộn, bảng nằm trong cột của một hàng flex thì Chrome cắt mất dòng cuối ở mép tờ.
        "flex flex-col desktop:flex-row desktop:gap-4xl print:block"
      )}
    >
      <DocsBar />
      <aside className="overflow-y-auto max-desktop:hidden desktop:sticky desktop:top-0 desktop:h-svh desktop:w-56 desktop:shrink-0 desktop:border-r desktop:border-secondary desktop:py-7xl desktop:pr-xl print:hidden noscript:max-desktop:block noscript:max-desktop:max-h-80 noscript:max-desktop:border-b noscript:max-desktop:border-secondary noscript:max-desktop:py-xl">
        <DocsNav />
      </aside>
      {/* Màn hẹp: nội dung xếp lớp riêng để không ví dụ nào đè lên thanh dính. Màn rộng không có thanh thì không tách: cả nội dung
          sang một lớp vẽ trong suốt là chữ mất làm mịn theo điểm ảnh con ở màn 1x. */}
      <div className="group/docs min-w-0 flex-1 max-desktop:isolate">
        {children}
        <DocsPager />
      </div>
    </div>
  )
}
