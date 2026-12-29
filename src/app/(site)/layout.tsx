import { SiteFooter } from "@/components/SiteFooter"
import { SiteHeader } from "@/components/SiteHeader"
import { SITE_NAME } from "@/lib/site"
import { SkipLink } from "@/registry/healing/ui/skip-link"

// Khung của website: skip link, thanh trên, vùng main, chân trang. Không đặt ở layout gốc, để trang xem riêng của block (src/app/view) khỏi tải
// mã của thanh trên và ô tìm.
export default function SiteLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      {/* Trình đọc tin tìm thấy kênh RSS từ trang nào cũng được (React đưa thẻ link lên head). */}
      <link
        rel="alternate"
        type="application/rss+xml"
        title={`${SITE_NAME} Changelog`}
        href="/rss.xml"
      />
      <SkipLink>Bỏ qua tới nội dung chính</SkipLink>
      <SiteHeader />
      <main id="main" data-site="" className="outline-none">
        {children}
      </main>
      <SiteFooter />
    </>
  )
}
