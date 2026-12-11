import type { Metadata } from "next"

import "./globals.css"
import { SiteHeader } from "@/components/SiteHeader"
import { ThemeProvider } from "@/components/ThemeProvider"
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/site"

// Font lấy theo text style Figma ở Giai đoạn 1 (next/font, subset latin + vietnamese).
export const metadata: Metadata = {
  title: { default: SITE_NAME, template: `%s · ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="vi" suppressHydrationWarning className="antialiased">
      <body>
        <ThemeProvider>
          <SiteHeader />
          <main id="main">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  )
}
