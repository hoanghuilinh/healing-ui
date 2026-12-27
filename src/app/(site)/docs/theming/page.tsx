import Link from "next/link"

import { CodeBlock, Section } from "@/components/DocSection"
import { PageActions } from "@/components/PageActions"
import { ThemeScope } from "@/components/ThemeScope"
import { docMetadata } from "@/lib/page-metadata"
import { Badge } from "@/registry/healing/ui/badge"
import { Button } from "@/registry/healing/ui/button"

export const metadata = docMetadata("/docs/theming")

// Trục chủ đề lấy theo docs/ui-rules.md B1 (collection Figma tương ứng).
const AXES = [
  ["data-theme", "light · dark", "3. Color: sáng, tối. Lớp .dark vẫn dùng được (next-themes)."],
  [
    "data-brand",
    "blue · orange · amber · yellow · lime · green · emerald · cyan · violet · rose",
    "1. Brand: màu thương hiệu (nút chính, liên kết, focus).",
  ],
  ["data-neutral", "neutral · stone · taupe · mist · olive", "2. Neutral: tông xám của nền, chữ, viền."],
  ["data-radius", "default · ultra-rounded", "4.2 Radius: ultra-rounded biến nút thành viên thuốc."],
  [
    "data-font",
    "inter · m-plus-2 · geist-mono · tasa-orbiter · mona-sans · archivo · allo · fraunces · onest · bricolage-grotesque",
    "6. Typography: bộ font. Font phải được nạp (next/font) mới hiện đúng.",
  ],
] as const

const WHOLE_PAGE = `// app/layout.tsx: cả trang
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="vi"
      data-brand="violet"
      data-neutral="stone"
      data-radius="default"
    >
      <body>{children}</body>
    </html>
  )
}`

const NESTED = `import { Button } from "@/components/ui/button"

// Một vùng riêng: chỉ phần bên trong đổi
<section data-brand="rose" data-theme="dark">
  <Button>Đăng ký</Button>
</section>`

const DARK_MODE = `// app/layout.tsx
import { ThemeProvider } from "next-themes"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    // suppressHydrationWarning: next-themes gắn lớp lên thẻ html trước khi React chạy
    <html lang="vi" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}`

const OVERRIDE = `/* app/globals.css, sau dòng @import tokens.css */
:root {
  --button-radius-md: 6px;
}`

export default function ThemingPage() {
  return (
    <div className="flex max-w-prose flex-col gap-6xl py-7xl">
      <header className="flex flex-col gap-md">
        <h1 className="text-display-sm font-semibold">Theming</h1>
        <p className="text-md text-tertiary">
          Component chỉ dùng token (biến CSS sinh từ Figma), không có màu viết
          tay. Đổi chủ đề bằng thuộc tính HTML, giống đặt mode trên frame trong
          Figma: không phải sửa component.
        </p>
        <p className="text-md text-tertiary">
          Muốn chọn nhanh và chép mã:{" "}
          <Link href="/create" className="text-brand-secondary underline underline-offset-2">
            trang Create
          </Link>
          .
        </p>
        <PageActions />
      </header>

      <Section id="axes" title="Các trục chủ đề">
        <div tabIndex={0} className="relative overflow-x-auto">
          <table className="w-full table-fixed text-left text-sm">
            <caption className="sr-only">Thuộc tính chủ đề</caption>
            <thead className="text-tertiary">
              <tr className="border-b border-secondary">
                <th scope="col" className="w-32 py-sm pr-xl font-medium">
                  Thuộc tính
                </th>
                <th scope="col" className="py-sm pr-xl font-medium">
                  Giá trị
                </th>
                <th scope="col" className="py-sm font-medium">
                  Đổi gì
                </th>
              </tr>
            </thead>
            <tbody>
              {AXES.map(([attr, values, what]) => (
                <tr key={attr} className="border-b border-secondary align-top">
                  <td className="py-sm pr-xl font-mono text-primary">{attr}</td>
                  <td className="py-sm pr-xl text-secondary [overflow-wrap:anywhere]">
                    {values}
                  </td>
                  <td className="py-sm text-secondary">{what}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section
        id="try"
        title="Thử ngay"
        note="Đổi brand, neutral, sáng tối cho khung bên dưới."
      >
        <ThemeScope>
          <div className="flex flex-wrap items-center gap-md">
            <Button>Primary</Button>
            <Button hierarchy="secondary">Secondary</Button>
            <Button hierarchy="tertiary">Tertiary</Button>
            <Badge color="brand">Brand</Badge>
            <Badge color="gray">Gray</Badge>
          </div>
        </ThemeScope>
      </Section>

      <Section
        id="scope"
        title="Cả trang hoặc một vùng"
        note="Đặt trên thẻ html cho cả trang, hoặc trên một khung bất kỳ: khung trong ghi đè khung ngoài."
      >
        <CodeBlock code={WHOLE_PAGE} />
        <CodeBlock code={NESTED} />
      </Section>

      <Section
        id="dark-mode"
        title="Sáng tối"
        note='Dùng next-themes với attribute="class" (lớp .dark), hoặc đặt data-theme="dark". Token tự đổi, không viết dark: cho màu.'
      >
        <CodeBlock code={DARK_MODE} />
      </Section>

      <Section
        id="override"
        title="Ghi đè một token"
        note="Cần lệch khỏi Figma ở một chỗ: ghi đè biến sau khi nạp tokens.css. Nên báo lại để cân nhắc đưa vào Figma, tránh hai nguồn lệch nhau."
      >
        <CodeBlock code={OVERRIDE} />
      </Section>
    </div>
  )
}
