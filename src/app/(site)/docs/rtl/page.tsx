import { Noto_Sans_Arabic, Noto_Sans_Hebrew } from "next/font/google"
import Link from "next/link"

import {
  CodeBlock,
  InstallFirst,
  PropsTable,
  Section,
} from "@/components/DocSection"
import { DocsPage } from "@/components/DocsPage"
import { PackageCommand } from "@/components/PackageCommand"
import { PageActions } from "@/components/PageActions"
import { RtlDemo } from "@/components/RtlDemo"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/rtl")

// Chỉ ví dụ của trang này dùng: Inter không có chữ Ả Rập, chữ Do Thái.
const arabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-arabic",
  display: "swap",
  preload: false,
})
const hebrew = Noto_Sans_Hebrew({
  subsets: ["hebrew"],
  variable: "--font-hebrew",
  display: "swap",
  preload: false,
})

const C = ({ children }: { children: string }) => (
  <code className="font-mono whitespace-nowrap text-primary">{children}</code>
)

const LAYOUT = `// app/layout.tsx
import { DirectionProvider } from "@/components/ui/direction"
import { LabelsProvider } from "@/lib/labels"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <DirectionProvider direction="rtl">
          <LabelsProvider locale="ar-EG">{children}</LabelsProvider>
        </DirectionProvider>
      </body>
    </html>
  )
}`

const SETUP = [
  [
    "dir trên thẻ html",
    "Bố cục, lề, góc bo, mũi tên. Trình duyệt và trình đọc màn hình cũng dựa vào đây.",
    "",
  ],
  [
    "DirectionProvider",
    "Phím mũi tên, vuốt, kéo, và phía mở của menu, popover, drawer.",
    "",
  ],
  [
    "LabelsProvider",
    "Chữ số, tên tháng, thứ tự ngày tháng theo locale; chữ có sẵn trong component theo labels.",
    "",
  ],
] as const

const PART = `import { DirectionProvider } from "@/components/ui/direction"

// Chỉ vùng này viết từ phải sang trái, phần còn lại của trang giữ nguyên
export function ArabicPreview({ children }: { children: React.ReactNode }) {
  return (
    <DirectionProvider direction="rtl">
      <div lang="ar" dir="rtl">
        {children}
      </div>
    </DirectionProvider>
  )
}`

const FONT = `// app/layout.tsx
import { Inter, Noto_Sans_Arabic } from "next/font/google"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const arabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-arabic",
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={\`\${inter.variable} \${arabic.variable}\`}
    >
      <body>{children}</body>
    </html>
  )
}`

const FONT_CSS = `/* app/globals.css, sau các dòng @import */
:root {
  --font-family-body: var(--font-inter), var(--font-arabic), sans-serif;
  --font-family-display: var(--font-inter), var(--font-arabic), sans-serif;
}`

const TURNS = [
  [
    "Bố cục",
    "Danh sách, bảng, form, tab, phân trang, breadcrumb, lịch, thanh bên: cột đầu đứng bên phải.",
    "",
  ],
  [
    "Thanh từ ít tới nhiều",
    "Slider, Progress, Meter ngang, Rating, Steps, Timeline, Gantt chart, Funnel chart, Bar list: bắt đầu từ bên phải.",
    "",
  ],
  [
    "Icon chỉ hướng",
    "Mũi tên, chevron, gửi, hoàn tác, thụt lề, danh sách, thanh bên. Dấu kiểm, đồng hồ, kính lúp, logo thì giữ.",
    "",
  ],
  [
    "Hình vẽ trong block",
    "Mũi tên vẽ tay, hoa văn nền, mép cắt chéo. Hình của bạn có hướng thì thêm rtl:-scale-x-100.",
    "",
  ],
  [
    "Phím và cử chỉ",
    "Đi theo chiều nhìn thấy: ở Slider, phím mũi tên trái làm tăng; vuốt sang phải tới slide kế tiếp.",
    "",
  ],
  [
    "Khung nổi",
    "Mặc định mở theo chiều đọc. side ghi left, right là cạnh thật của màn hình; inline-start, inline-end đổi theo trang.",
    "",
  ],
] as const

const STAYS = [
  [
    "Số và mã",
    "Số điện thoại, số thẻ, mã một lần, giờ phút, +5, 99+, phím tắt: đọc từ trái sang phải ở mọi ngôn ngữ.",
    "",
  ],
  [
    "Tên riêng",
    "Tên tệp, email, tên người đọc theo chữ cái đầu của chính nó; dài quá thì cắt ở cuối, không mất phần đầu.",
    "",
  ],
  [
    "Tin nhắn",
    "Bubble, Message, Assistant message, Prompt input đọc và canh theo ngôn ngữ của chính tin đó, không theo trang.",
    "",
  ],
  [
    "Biểu đồ có trục",
    "Area, Bar, Line, Scatter, Heatmap, Radar, Sankey, Treemap, bản đồ. Tiêu đề, chú thích và tooltip theo trang.",
    "",
  ],
  [
    "Vòng và cung tròn",
    "Activity gauge, Meter dạng cung, Progress tròn, Spinner: chạy theo chiều kim đồng hồ.",
    "",
  ],
  [
    "Trình phát và mã nguồn",
    "Audio player, Video player, Code block, vùng chọn màu, dải chuyển màu.",
    "",
  ],
] as const

const NUMBERS = `import { Calendar } from "@/components/ui/calendar"
import { LabelsProvider } from "@/lib/labels"

export function DeliveryDate() {
  return (
    // ٢٠٢٦, tuần bắt đầu Thứ bảy. Muốn chữ số 2026: locale="ar-EG-u-nu-latn"
    <LabelsProvider locale="ar-EG">
      <Calendar weekStartsOn={6} />
    </LabelsProvider>
  )
}`

const OWN = `import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"

// ps, pe, text-start thay cho pl, pr, text-left: không cần class rtl: nào khác
export function OrderLink({ name, change }: { name: string; change: string }) {
  return (
    <a
      href="/orders"
      className="flex items-center gap-lg border-s border-secondary ps-2xl pe-lg"
    >
      <span className="flex-1 truncate text-start">{name}</span>
      {/* bdi giữ "+5%" không thành "5%+" trong câu tiếng Ả Rập */}
      <bdi>{change}</bdi>
      <ArrowRightIcon className="size-4 rtl:-scale-x-100" />
    </a>
  )
}`

const TYPED = `import { AssistantMessage } from "@/components/ui/assistant-message"

// Mỗi đoạn đọc và canh theo ngôn ngữ của chính nó
export function Answer({ paragraphs }: { paragraphs: string[] }) {
  return (
    <AssistantMessage from="assistant">
      {paragraphs.map((text) => (
        <p key={text} dir="auto">
          {text}
        </p>
      ))}
    </AssistantMessage>
  )
}`

const CLASSES = [
  ["ms-*, me-*", "ml-*, mr-*", ""],
  ["ps-*, pe-*", "pl-*, pr-*", ""],
  ["start-*, end-*", "left-*, right-*", ""],
  ["text-start", "text-left", ""],
  ["text-end", "text-right", ""],
  ["border-s", "border-l", ""],
  ["border-e", "border-r", ""],
  ["rounded-s-*", "rounded-l-*", ""],
  ["rounded-ee-*", "rounded-br-*", ""],
] as const

const LINK = "text-brand-secondary underline underline-offset-2"
const LIST = "flex list-disc flex-col gap-xs pl-xl text-sm text-secondary"

export default function RightToLeftPage() {
  return (
    <DocsPage path="/docs/rtl">
      <header className="flex max-w-prose flex-col gap-md">
        <h1 className="text-display-sm font-semibold">Right to left</h1>
        <p className="text-md text-tertiary">
          Tiếng Ả Rập, Do Thái, Ba Tư, Urdu viết từ phải sang trái. Mọi
          component và block của Healing UI viết sẵn theo chiều đọc, nên trang ở
          các ngôn ngữ này là hình soi gương của trang tiếng Việt, không cần bản
          riêng.
        </p>
        <PageActions />
      </header>

      <Section
        id="try"
        title="Thử ngay"
        note="Đổi ngôn ngữ: bố cục, lịch, công tắc, thanh tiến độ và mũi tên đổi chiều theo, số điện thoại giữ thứ tự."
      >
        <div
          className={`${arabic.variable} ${hebrew.variable} [font-family:var(--font-inter),var(--font-arabic),var(--font-hebrew),sans-serif]`}
        >
          <RtlDemo />
        </div>
        <p className="text-sm text-tertiary">
          Xem mọi component ở chiều này: bấm Phải sang trái ở mục Examples trên
          trang của component đó. Khung xem{" "}
          <Link href="/blocks" className={LINK}>
            block
          </Link>{" "}
          cũng có nút này.
        </p>
      </Section>

      <Section
        id="setup"
        title="Cài đặt"
        note="Đặt chiều ở thẻ html và ở DirectionProvider, cùng một giá trị."
      >
        <PackageCommand command="shadcn@latest add @healing/direction" />
        <InstallFirst />
        <CodeBlock code={LAYOUT} />
        <PropsTable
          caption="Việc của từng phần"
          rows={SETUP}
          heads={["Phần", "Lo việc gì"]}
          prose
        />
        <ul className={LIST}>
          <li>
            Chưa có bộ chữ tiếng Ả Rập, Do Thái: chữ có sẵn trong component còn
            là tiếng Anh cho tới khi bạn viết bộ chữ, cách làm ở trang{" "}
            <Link href="/docs/language" className={LINK}>
              Language
            </Link>
            .
          </li>
          <li>
            Component cài trước ngày 28/12/2026 còn viết theo trái phải: cài lại
            cùng <C>@healing/tokens</C>, thêm <C>--overwrite</C>.
          </li>
        </ul>
        <h3 className="text-md font-semibold">Chỉ một vùng của trang</h3>
        <CodeBlock code={PART} />
        <p className="text-sm text-tertiary">
          Vùng viết từ trái sang phải trong trang phải sang trái cũng làm như
          vậy: đổi cả hai giá trị thành ltr. Menu, hộp thoại mở trong vùng thì
          theo chiều của vùng.
        </p>
      </Section>

      <Section
        id="font"
        title="Font chữ"
        note="Inter không có chữ Ả Rập, chữ Do Thái: thiếu font thì mỗi máy hiện một kiểu. Noto Sans đi hợp với Inter; tiếng Do Thái dùng Noto Sans Hebrew."
      >
        <CodeBlock code={FONT} />
        <CodeBlock code={FONT_CSS} />
      </Section>

      <Section
        id="turns"
        title="Phần nào đổi chiều"
        note="Theo hướng dẫn của Apple và Material cho giao diện phải sang trái."
      >
        <PropsTable
          caption="Phần đổi chiều theo trang"
          rows={TURNS}
          heads={["Đổi chiều", "Chi tiết"]}
          prose
        />
        <PropsTable
          caption="Phần giữ nguyên ở mọi trang"
          rows={STAYS}
          heads={["Giữ nguyên", "Chi tiết"]}
          prose
        />
        <p className="text-sm text-tertiary">
          Đọc thêm:{" "}
          <a
            href="https://developer.apple.com/design/human-interface-guidelines/right-to-left"
            className={LINK}
          >
            Apple Human Interface Guidelines
          </a>
          ,{" "}
          <a
            href="https://m1.material.io/usability/bidirectionality.html"
            className={LINK}
          >
            Material Design
          </a>
          .
        </p>
      </Section>

      <Section
        id="numbers"
        title="Chữ số, ngày, tuần"
        note="Theo locale của LabelsProvider. Ngày đầu tuần bạn chọn, vì một ngôn ngữ dùng ở nhiều nước có tuần khác nhau."
      >
        <CodeBlock code={NUMBERS} />
        <ul className={LIST}>
          <li>
            <C>weekStartsOn</C> nhận 0 (Chủ nhật) đến 6 (Thứ bảy). Ai Cập, Iran,
            Iraq: 6. Ả Rập Xê Út, Israel: 0. UAE, Maroc: 1.
          </li>
          <li>
            Ô ngày, giờ, số và mã một lần nhận cả ba kiểu chữ số: 456, ٤٥٦, ۴۵۶.
            Giá trị trả về luôn là 0 đến 9.
          </li>
          <li>
            Lịch luôn là dương lịch, tên tháng theo ngôn ngữ. Chưa có lịch Ba Tư
            và lịch Hồi giáo.
          </li>
        </ul>
      </Section>

      <Section
        id="own"
        title="Trong component của bạn"
        note="Viết theo đầu dòng và cuối dòng thay cho trái và phải."
      >
        <CodeBlock code={OWN} />
        <PropsTable
          caption="Class theo chiều đọc"
          rows={CLASSES}
          heads={["Viết", "Thay cho"]}
        />
        <ul className={LIST}>
          <li>
            Không phải đổi: <C>mx-*</C>, <C>px-*</C>, <C>gap-*</C>, flex, grid.
          </li>
          <li>
            Class dịch, xoay, chuyển màu theo chiều ngang cần thêm bản ngược
            lại: <C>rtl:-translate-x-4</C> đi với <C>translate-x-4</C>,{" "}
            <C>rtl:-rotate-90</C> với <C>rotate-90</C>,{" "}
            <C>rtl:bg-linear-to-l</C> với <C>bg-linear-to-r</C>.
          </li>
          <li>
            <C>start-*</C>, <C>ms-*</C> tính theo <C>dir</C> của chính phần tử:
            phần nào cần giữ trái sang phải thì đặt <C>dir=&quot;ltr&quot;</C> ở
            lớp bên trong.
          </li>
          <li>
            Cần biết chiều trong JavaScript: <C>useDirection()</C>, xem trang{" "}
            <Link href="/docs/components/direction-provider" className={LINK}>
              Direction provider
            </Link>
            .
          </li>
        </ul>
        <h3 className="text-md font-semibold">Chữ do người dùng gõ</h3>
        <p className="text-sm text-tertiary">
          Có thể khác ngôn ngữ của trang: tin tiếng Anh trong trang tiếng Ả Rập
          vẫn phải đọc từ trái sang phải. Thêm <C>dir=&quot;auto&quot;</C> thì
          trình duyệt tự chọn chiều theo chữ cái đầu tiên.
        </p>
        <CodeBlock code={TYPED} />
        <ul className={LIST}>
          <li>
            Câu truyền thẳng vào Bubble, Message, Assistant message thì không
            cần: component tự lo. Nội dung Markdown thì đặt ở từng đoạn, tiêu đề
            và danh sách.
          </li>
          <li>
            Chỉ đặt ở thẻ chứa chữ. Đặt ở khung có component bên trong thì cả
            khung đổi chiều theo chữ.
          </li>
          <li>
            Tên trên một dòng: thêm <C>truncate</C>, và{" "}
            <C>text-left rtl:text-right</C> để tên đứng ở đầu dòng của trang.
          </li>
        </ul>
      </Section>

      <Section id="shadcn" title="So với shadcn">
        <ul className={LIST}>
          <li>
            shadcn viết component theo trái phải, lệnh <C>shadcn add</C> đổi
            class lúc cài khi components.json có <C>&quot;rtl&quot;: true</C>.
            Healing UI viết sẵn theo chiều đọc, nên để true hay false đều được.
          </li>
          <li>
            Theo tài liệu của shadcn, Calendar, Pagination và Sidebar đã cài thì
            phải sửa tay. Ở đây không phải sửa.
          </li>
          <li>
            Component lấy từ registry khác mà còn viết theo trái phải thì chuyển
            từng tệp bằng lệnh của shadcn:
          </li>
        </ul>
        <PackageCommand command="shadcn@latest migrate rtl components/ui/ten-tep.tsx" />
      </Section>
    </DocsPage>
  )
}
