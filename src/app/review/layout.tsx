import type { Metadata } from "next"

// Trang dựng hàng mẫu để chụp so với Figma (scripts/review/README.md). Không nằm trong mục lục, không index.
export const metadata: Metadata = {
  title: "Review",
  robots: { index: false, follow: false },
}

export default function ReviewLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
