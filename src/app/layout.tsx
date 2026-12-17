import type { Metadata } from "next"
import { Geist_Mono, Inter } from "next/font/google"

import "./globals.css"
import { SiteChrome } from "@/components/SiteChrome"
import { SiteHeader } from "@/components/SiteHeader"
import { ThemeProvider } from "@/components/ThemeProvider"
import { SkipLink } from "@/registry/healing/ui/skip-link"
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site"

// Font theo text style Figma (bộ mặc định data-font="inter"): Inter cho display, body; Geist Mono cho code.
// Token typography đọc biến --font-inter, --font-geist-mono (tokens-build: móc --font-<tên>).
// Geist Mono chưa có subset vietnamese trên Google Fonts: dấu tiếng Việt trong code rơi về font mono hệ thống.
const inter = Inter({
  subsets: ["latin", "vietnamese"],
  style: ["normal", "italic"],
  variable: "--font-inter",
  display: "swap",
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
    <html lang="vi" suppressHydrationWarning className={`${inter.variable} ${geistMono.variable} antialiased`}>
      <body>
        <ThemeProvider>
          <SiteChrome>
            <SkipLink>Bỏ qua tới nội dung chính</SkipLink>
            <SiteHeader />
          </SiteChrome>
          <main id="main" className="outline-none">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  )
}
