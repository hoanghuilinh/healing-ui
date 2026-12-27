import { SiteHeader } from "@/components/SiteHeader"
import { SkipLink } from "@/registry/healing/ui/skip-link"

/**
 * Khung của website: skip link, thanh trên, vùng main. Nằm ở src/app/(site)/layout.tsx chứ không ở layout gốc, để trang xem riêng của
 * block (src/app/view) không phải tải mã của thanh trên và ô tìm.
 */
export function SiteFrame({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SkipLink>Bỏ qua tới nội dung chính</SkipLink>
      <SiteHeader />
      <main id="main" data-site="" className="outline-none">
        {children}
      </main>
    </>
  )
}
