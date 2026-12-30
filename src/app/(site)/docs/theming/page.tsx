import Link from "next/link"

import { CodeBlock, Section, StackedTable } from "@/components/DocSection"
import { DocsPage } from "@/components/DocsPage"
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
    "6. Typography: bộ font. Fraunces, Bricolage Grotesque chỉ đổi tiêu đề. Font phải được nạp (next/font) mới hiện đúng.",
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

const PRINT_COLUMNS = [
  { head: "Khi", className: "text-primary" },
  { head: "Class", className: "font-mono text-secondary tablet:whitespace-nowrap" },
  { head: "Đặt ở", className: "text-secondary" },
]

/** Khoá, rồi khi nào, class nào, đặt ở đâu. */
const PRINT_CLASSES = [
  [
    "mở khung",
    "Khung có chiều cao cố định chỉ in phần đang thấy, mà bạn cần in hết",
    "print:h-auto",
    "Khung đó hoặc khung bọc ngoài. Dùng được với Scroll area, Message scroller, Event calendar, Resizable, khung cuộn tự dựng.",
  ],
  [
    "khung có tiêu đề",
    "Khung tự dựng có tiêu đề đứng trên vùng cuộn",
    "print-frame",
    "Khung, kèm print:h-auto nếu cần in hết. Vùng cuộn bên trong thì thêm print-frame-body.",
  ],
  [
    "phần tử nổi",
    "Phần tử fixed: trình duyệt vẽ lại ở mỗi tờ, đè lên chữ",
    "print:hidden",
    "Nút nổi, thanh bên, thanh tab.",
  ],
  [
    "in từ hộp thoại",
    "Nút In nằm trong hộp thoại, mà bạn muốn in trang phía sau",
    "print:hidden",
    "DialogContent. Cách khác: đóng hộp thoại rồi mới gọi window.print().",
  ],
  [
    "phần đang giấu",
    "Phần giấu ở điện thoại hay chỉ hiện khi rê chuột: tờ A4 dọc theo bố cục điện thoại",
    "print:block",
    "Phần đó.",
  ],
  [
    "trang cao bằng màn hình",
    "Trang cao bằng màn hình: có thêm một thanh đầu trang là thừa một tờ trắng",
    "print:min-h-0",
    "Phần tử có min-h-svh.",
  ],
  [
    "khối nhỏ",
    "Khối nhỏ tự dựng bị chia đôi giữa hai tờ",
    "print:break-inside-avoid",
    "Khối đó, như cặp ô nhập hay biểu mẫu ngắn.",
  ],
  [
    "thẻ dài",
    "Thẻ dài hơn một tờ: có lúc Firefox bỏ mất phần sau tờ đầu",
    "print:break-inside-auto",
    "Card. Card chứa bảng đã có sẵn.",
  ],
  [
    "cột flex dài",
    "Khối dài có cột flex: ở mép tờ, Chrome để phần đứng sau nằm đè lên dòng cuối",
    "print:basis-auto",
    "Phần flex-1 bên trong. Phần h-full thì thêm print:h-auto.",
  ],
] as const

const PRINT = `import PencilIcon from "@healing-icons/react/outline/pencil"

import { Fab } from "@/components/ui/fab"
import { ScrollArea } from "@/components/ui/scroll-area"

export function Notes({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ScrollArea className="h-72 print:h-auto">{children}</ScrollArea>
      <section className="flex print-frame h-72 flex-col overflow-hidden print:h-auto">
        <h2 className="text-sm font-semibold">Nhật ký</h2>
        <div className="print-frame-body min-h-0 flex-1 overflow-y-auto">
          {children}
        </div>
      </section>
      <Fab
        className="fixed end-4xl bottom-4xl print:hidden"
        icon={<PencilIcon />}
      >
        Viết ghi chú
      </Fab>
    </>
  )
}`

const PRINT_ECONOMY = `/* app/globals.css, sau dòng @import tokens.css */
:root {
  -webkit-print-color-adjust: economy;
  print-color-adjust: economy;
}`

const OWN_FONT = `// app/layout.tsx
import { Be_Vietnam_Pro, Lora } from "next/font/google"

const body = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-be-vietnam",
})
const display = Lora({
  subsets: ["latin", "vietnamese"],
  variable: "--font-lora",
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi" className={\`\${body.variable} \${display.variable}\`}>
      <body>{children}</body>
    </html>
  )
}`

const OWN_FONT_CSS = `/* app/globals.css, sau dòng @import tokens.css */
:root {
  --font-family-body: var(--font-be-vietnam), sans-serif;
  --font-family-display: var(--font-lora), serif;
}`

const OVERRIDE = `/* app/globals.css, sau dòng @import tokens.css */
:root {
  --button-radius-md: 6px;
}`

export default function ThemingPage() {
  return (
    <DocsPage path="/docs/theming" className="max-w-prose">
      <header className="flex flex-col gap-md [&>p+p]:mt-md">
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
        <div tabIndex={0} className="relative overflow-x-auto print:overflow-visible">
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
        id="font"
        title="Font riêng"
        note="Ngoài các bộ font có sẵn của data-font, dự án dùng được font bất kỳ. Các cỡ text-display-* là tiêu đề, dùng font tiêu đề; chữ còn lại dùng font thân bài."
      >
        <CodeBlock code={OWN_FONT} />
        <CodeBlock code={OWN_FONT_CSS} />
        <p className="text-sm text-secondary">
          Không cần font riêng cho tiêu đề thì bỏ dòng --font-family-display:
          tiêu đề dùng luôn font thân bài. Font mã đổi bằng --font-family-mono.
        </p>
      </Section>

      <Section
        id="print"
        title="In ra giấy"
        note="Trang in ra, hay lưu thành PDF, luôn ở giao diện sáng và giữ màu nền: ô đã chọn, nhãn, thanh tiến độ, biểu đồ vẫn đọc được. Không cần thiết lập gì."
      >
        <p className="text-sm text-secondary">
          Thẻ, biểu đồ, mục danh sách không bị chia đôi giữa hai tờ. Bảng rộng hiện đủ cột, tờ nào cũng có tên cột, hàng tổng chỉ
          ra ở cuối bảng. Khối mã hiện hết dòng, Carousel hiện mọi slide.
        </p>
        <p className="text-sm text-secondary">
          Toast, menu, danh sách chọn, popover, tooltip đang mở thì không in. Dialog, Drawer đang mở thì in riêng, đủ nội dung,
          không kèm trang phía sau.
        </p>
        <p className="text-sm text-secondary">Phần bạn tự dựng, thêm class khi gặp một trong các trường hợp này:</p>
        <StackedTable caption="Class cho bản in" columns={PRINT_COLUMNS} rows={PRINT_CLASSES} />
        <CodeBlock code={PRINT} />
        <p className="text-sm text-secondary">
          Firefox có{" "}
          <a
            href="https://bugzilla.mozilla.org/show_bug.cgi?id=2003822"
            className="text-brand-secondary underline underline-offset-2"
          >
            lỗi khi in phần xếp theo bề rộng khung
          </a>{" "}
          (container query). Healing đã tránh sẵn ở tỉ lệ in mặc định, là vừa bề ngang tờ giấy; người in tự đặt tỉ lệ khác thì
          lỗi đó vẫn còn.
        </p>
        <p className="text-sm text-secondary">Muốn để trình duyệt bỏ màu nền cho đỡ tốn mực:</p>
        <CodeBlock code={PRINT_ECONOMY} />
      </Section>

      <Section
        id="override"
        title="Ghi đè một token"
        note="Cần lệch khỏi Figma ở một chỗ: ghi đè biến sau khi nạp tokens.css. Nên báo lại để cân nhắc đưa vào Figma, tránh hai nguồn lệch nhau."
      >
        <CodeBlock code={OVERRIDE} />
      </Section>
    </DocsPage>
  )
}
