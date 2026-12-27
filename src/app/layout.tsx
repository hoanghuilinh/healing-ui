import type { Metadata } from "next"
import { Geist_Mono, Inter } from "next/font/google"

import "./globals.css"
import { SiteChrome, SiteMain } from "@/components/SiteChrome"
import { SiteHeader } from "@/components/SiteHeader"
import { ThemeProvider } from "@/components/ThemeProvider"
import { SkipLink } from "@/registry/healing/ui/skip-link"
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site"

// Font theo text style Figma (bộ mặc định data-font="inter"): Inter cho display, body; Geist Mono cho code.
// Token typography đọc biến --font-inter, --font-geist-mono (tokens-build: móc --font-<tên>).
// Geist Mono chưa có subset vietnamese trên Google Fonts: dấu tiếng Việt trong code rơi về font mono hệ thống.
const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
  display: "swap",
})
// Chữ nghiêng cùng tên font Inter, khai báo riêng để không tải trước: 62 kB mà chỉ vài trang có trích dẫn, bài viết mới dùng.
const interItalic = Inter({
  subsets: ["latin", "vietnamese"],
  style: "italic",
  variable: "--font-inter-italic",
  display: "swap",
  preload: false,
})
const geistMono = Geist_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-geist-mono",
  display: "swap",
})

export const metadata: Metadata = {
  title: { default: SITE_NAME, template: `%s · ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  metadataBase: new URL(SITE_URL),
  // Ảnh chia sẻ link: src/app/opengraph-image.png (1200 × 630, logo Healing UI), chữ thay thế ở opengraph-image.alt.txt.
  openGraph: { siteName: SITE_NAME, locale: "vi_VN", type: "website" },
  twitter: { card: "summary_large_image" },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="vi" suppressHydrationWarning className={`${inter.variable} ${interItalic.variable} ${geistMono.variable} antialiased`}>
      <body>
        <ThemeProvider>
          <SiteChrome>
            <SkipLink>Bỏ qua tới nội dung chính</SkipLink>
            <SiteHeader />
          </SiteChrome>
          <SiteMain>{children}</SiteMain>
        </ThemeProvider>
      </body>
    </html>
  )
}
