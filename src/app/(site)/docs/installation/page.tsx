import Link from "next/link"

import { CodeBlock, PropsTable, Section } from "@/components/DocSection"
import { DocsPage } from "@/components/DocsPage"
import { PackageCommand } from "@/components/PackageCommand"
import { PageActions } from "@/components/PageActions"
import { INIT_COMMAND } from "@/lib/install"
import { docMetadata } from "@/lib/page-metadata"
import { SITE_URL } from "@/lib/site"

export const metadata = docMetadata("/docs/installation")

const LINK = "text-brand-secondary underline underline-offset-2"

const FIRST_PAGE = `// app/page.tsx
import PlusIcon from "@healing-icons/react/outline/plus"

import { Button } from "@/components/ui/button"

export default function Page() {
  return (
    <main className="flex flex-col items-start gap-3xl p-5xl">
      <div className="flex flex-col gap-xs">
        <h1 className="font-display text-display-xs font-semibold">
          Việc hôm nay
        </h1>
        <p className="text-tertiary">Chưa có việc nào.</p>
      </div>
      <Button iconLeading={<PlusIcon />}>Thêm việc</Button>
    </main>
  )
}`

const FILES = [
  [
    "components.json",
    "Khai báo registry @healing, nên từ đây chỉ cần gõ tên: @healing/dialog.",
    "",
  ],
  [
    "styles/healing/",
    "Token: màu, chữ, khoảng cách, bo góc, đổ bóng, bản sáng và tối. Đừng sửa tay, bản mới sẽ ghi đè; đổi màu thương hiệu, bo góc, font theo trang Theming.",
    "",
  ],
  [
    "app/globals.css",
    "Thêm dòng nạp token, nối font và bo góc vào theme của Tailwind. CSS khác của bạn giữ nguyên.",
    "",
  ],
  [
    "app/layout.tsx",
    "Nạp Inter bằng next/font, có đủ dấu tiếng Việt. Khối mã dùng Geist Mono: create-next-app nạp sẵn, dự án khác thì thêm @healing/font-geist-mono.",
    "",
  ],
  [
    "lib/utils.ts, lib/cn-config.ts",
    "Hàm cn ghép class, hiểu các tên riêng của Healing UI như p-2xl, text-display-xs.",
    "",
  ],
] as const

const COMPONENTS_JSON = `{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "base-nova",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "",
    "css": "app/globals.css",
    "baseColor": "neutral",
    "cssVariables": true
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  },
  "registries": {
    "@healing": "${SITE_URL}/r/{name}.json"
  }
}`

const GLOBALS = `/* app/globals.css */
@import "tailwindcss";
@import "../styles/healing/tokens.css";`

const LAYOUT = `// app/layout.tsx
import { Geist_Mono, Inter } from "next/font/google"

import "./globals.css"

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi" className={\`\${inter.variable} \${geistMono.variable}\`}>
      <body>{children}</body>
    </html>
  )
}`

const ITALIC_NEXT = `// app/layout.tsx
import { Inter } from "next/font/google"

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  style: ["normal", "italic"],
  variable: "--font-inter",
})`

const ITALIC_VITE = `/* src/index.css */
@import "@fontsource-variable/inter";
@import "@fontsource-variable/inter/wght-italic.css";`

const ICONS = `import CheckIcon from "@healing-icons/react/outline/check"
import CreditCardIcon from "@healing-icons/react/outline/credit-card"
import CircleCheckFillIcon from "@healing-icons/react/fill/circle-check"`

const OLD_FILES = `find . -name node_modules -prune -o -name "*.tsx" -print | while read -r f; do
  [ -f "\${f%x}" ] && case "$f" in */lib/*) echo "$f" ;; *) echo "\${f%x}" ;; esac
done`

const JEST_NEXT = `import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  transpilePackages: ["@healing-icons/react"],
}

export default nextConfig`

const JEST_CONFIG = String.raw`transformIgnorePatterns: ["/node_modules/(?!(\\.pnpm/)?@healing-icons)"],`

const JEST_SETUP = `window.PointerEvent ??= MouseEvent as typeof PointerEvent
Element.prototype.setPointerCapture ??= () => {}
Element.prototype.releasePointerCapture ??= () => {}
Element.prototype.hasPointerCapture ??= () => false`

const CSP = `style-src-attr 'unsafe-inline';
img-src 'self' blob:;`

const CSP_LAYOUT = `// app/layout.tsx
import { CSPProvider } from "@base-ui/react/csp-provider"

import "sonner/dist/styles.css"
import "./globals.css"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi">
      <body>
        <CSPProvider disableStyleElements>{children}</CSPProvider>
      </body>
    </html>
  )
}`

export default function InstallationPage() {
  return (
    <DocsPage
      path="/docs/installation"
      className="max-w-(--paragraph-max-width)"
    >
      <header className="flex flex-col gap-md">
        <h1 className="text-display-sm font-semibold">Installation</h1>
        <p className="text-lg text-tertiary">
          Một lệnh cài token, font và cấu hình; component nào cần thì thêm sau.
          Mã nằm trong dự án của bạn. Cần React 19 và Tailwind CSS v4.
        </p>
        <PageActions />
      </header>

      <Section
        id="new"
        title="Dự án mới"
        note={
          <>
            Next.js, một app, viết bằng TypeScript. Nhiều app dùng chung
            component: trang{" "}
            <Link href="/docs/monorepo" className={LINK}>
              Monorepo
            </Link>
            . Không dùng TypeScript: trang{" "}
            <Link href="/docs/javascript" className={LINK}>
              JavaScript
            </Link>
            .
          </>
        }
      >
        <div className="flex flex-col gap-4xl">
          <Section
            level={3}
            id="create"
            title="1. Tạo dự án Next.js"
            note="Xong thì vào thư mục: cd my-app."
          >
            <PackageCommand command="create-next-app@latest my-app --yes" />
          </Section>
          <Section
            level={3}
            id="init"
            title="2. Cài Healing UI"
            note="Không hỏi câu nào. Dự án tạo bằng create-t3-app cũng dùng lệnh này."
          >
            <PackageCommand command={INIT_COMMAND} />
          </Section>
          <Section
            level={3}
            id="add"
            title="3. Thêm component"
            note="Component phụ thuộc được cài kèm, ví dụ Date picker kéo theo Calendar, Popover, Button."
          >
            <PackageCommand command="shadcn@latest add @healing/button" />
          </Section>
          <Section
            level={3}
            id="first-page"
            title="4. Thay trang mẫu"
            note="Trang mẫu của create-next-app dùng cỡ và breakpoint mặc định của Tailwind nên sẽ lệch: thay bằng trang này rồi chạy dự án."
          >
            <CodeBlock code={FIRST_PAGE} />
          </Section>
        </div>
      </Section>

      <Section
        id="existing"
        title="Dự án đã dùng shadcn"
        note="Vẫn lệnh init ở trên. Nên làm trên một nhánh git riêng."
      >
        <ul className="flex list-disc flex-col gap-sm pl-3xl text-sm text-secondary">
          <li>
            Class đang có tiền tố, ví dụ tw:flex: bỏ tiền tố trước. Healing UI
            chưa chạy được với tiền tố, cài xong là build dừng.
          </li>
          <li>
            Hỏi ghi đè components.json: chọn y. Registry khác và alias của bạn
            được giữ lại.
          </li>
          <li>
            Hỏi cài lại component: chọn n. Nếu chọn y, CLI cài lại bản của
            shadcn.
          </li>
          <li>
            Component shadcn đang có sẽ đổi giao diện, vì vài class mang nghĩa
            khác, ví dụ bg-primary là nền trang. Xem{" "}
            <Link href="/docs/ai-assistants#habits" className={LINK}>
              bảng quy ước khác shadcn
            </Link>
            .
          </li>
          <li>
            Màu có sẵn của Tailwind (white, gray, blue…) đã tắt để mọi màu đi
            qua token: class cũ không còn sinh CSS, còn nằm trong @apply thì
            build dừng. Đổi sang token, ví dụ bg-primary, text-tertiary.
          </li>
          <li>
            Thay chúng bằng bản cùng tên của Healing UI. Prop nào đổi thì xem
            mục Khác shadcn ở trang của component đó.
          </li>
        </ul>
        <PackageCommand command="shadcn@latest add @healing/button @healing/dialog --overwrite" />
      </Section>

      <Section id="files" title="Lệnh init ghi những gì">
        <PropsTable
          caption="File mà lệnh init tạo hoặc sửa"
          heads={["File", "Nội dung"]}
          rows={FILES}
        />
      </Section>

      <Section
        id="vite"
        title="Vite"
        note={
          <>
            Dự án cần Tailwind CSS v4 và alias @/ trỏ vào src trước, theo{" "}
            <a
              href="https://ui.shadcn.com/docs/installation/vite#existing-vite-project"
              className={LINK}
            >
              hướng dẫn Vite của shadcn
            </a>
            .
          </>
        }
      >
        <p className="text-sm text-secondary">
          Chạy cùng lệnh init, rồi sửa đường dẫn token trong src/index.css, vì
          file này nằm cạnh thư mục styles:
        </p>
        <CodeBlock code={`@import "./styles/healing/tokens.css";`} />
        <p className="text-sm text-secondary">
          Khối mã dùng font Geist Mono, cài thêm:
        </p>
        <PackageCommand command="shadcn@latest add @healing/font-geist-mono" />
      </Section>

      <Section
        id="react-router"
        title="React Router"
        note="Dự án tạo bằng create-react-router đã có Tailwind CSS v4 và alias ~/. Chạy cùng lệnh init, rồi sửa hai chỗ của trang mẫu."
      >
        <ul className="flex list-disc flex-col gap-sm pl-3xl text-sm text-secondary">
          <li>
            app/app.css: xoá khối html, body. Khối này tô nền bằng màu có sẵn
            của Tailwind, Healing UI đã tắt các màu đó nên build dừng. Nền trang
            đã có trong phần lệnh init thêm vào.
          </li>
          <li>
            app/root.tsx: xoá phần links nạp Inter từ Google Fonts. Lệnh init đã
            cài Inter vào dự án.
          </li>
        </ul>
        <p className="text-sm text-secondary">
          Khối mã cần thêm Geist Mono như với Vite. Block có cả trang thì trang
          nằm trong app/routes: khai báo đường dẫn cho nó ở app/routes.ts.
        </p>
      </Section>

      <Section
        id="package-imports"
        title="Alias bắt đầu bằng #"
        note={
          <>
            Dự án khai báo alias bằng imports trong package.json, ví dụ
            #components/*, thay cho @/ trong tsconfig.json: khai báo theo{" "}
            <a
              href="https://ui.shadcn.com/docs/package-imports"
              className={LINK}
            >
              hướng dẫn của shadcn
            </a>
            .
          </>
        }
      >
        <p className="text-sm text-secondary">
          Chạy cùng lệnh init. CLI tự nhận alias và ghi import trong component
          theo đúng kiểu đó.
        </p>
      </Section>

      <Section
        id="icons"
        title="Icon"
        note={
          <>
            Component dùng bộ{" "}
            <a href="https://healing-icons.vercel.app" className={LINK}>
              Healing Icons
            </a>
            , cài kèm sẵn. Mỗi icon nhập từ đường dẫn riêng: kiểu icon, rồi tên
            viết thường.
          </>
        }
      >
        <CodeBlock code={ICONS} />
        <p className="text-sm text-secondary">
          Đừng nhập chung từ gốc của gói. Next.js 15 (webpack) sẽ báo lỗi khi
          build nếu file đó là Server Component; máy chủ dev của Next.js và Vite
          phải nạp cả bộ hơn 3.000 icon nên mở trang lâu hơn.
        </p>
      </Section>

      <Section
        id="italic"
        title="Chữ nghiêng"
        note="Lệnh init chỉ nạp Inter đứng. Trang có chữ nghiêng (trích dẫn trong bài blog, Typeset, nút Italic của Rich text editor) mà chưa nạp bộ nghiêng thì trình duyệt tự kéo xiên chữ đứng, dáng chữ khác bản thiết kế."
      >
        <p className="text-sm text-secondary">
          Next.js: thêm dòng style vào lời gọi Inter có sẵn trong layout. Font
          nặng thêm khoảng 60 KB.
        </p>
        <CodeBlock code={ITALIC_NEXT} />
        <p className="text-sm text-secondary">
          Vite, React Router: thêm một dòng nạp ngay dưới dòng của Inter.
        </p>
        <CodeBlock code={ITALIC_VITE} />
      </Section>

      <Section
        id="unit-tests"
        title="Test đơn vị"
        note="Component chạy được trong jsdom và happy-dom. Dùng Vitest thì không cần thiết lập gì thêm; dùng Jest thì cần hai việc dưới đây."
      >
        <p className="text-sm text-secondary">
          Gói icon chỉ có bản ESM nên phải cho Jest biên dịch. Dự án dùng
          next/jest khai báo trong next.config.ts:
        </p>
        <CodeBlock code={JEST_NEXT} />
        <p className="text-sm text-secondary">
          Dự án khác khai báo trong jest.config:
        </p>
        <CodeBlock code={JEST_CONFIG} />
        <p className="text-sm text-secondary">
          jsdom đi kèm Jest 30 chưa có vài hàm con trỏ mà Base UI cần, ví dụ khi
          bấm Checkbox, Switch hay kéo Slider. Thêm vào tệp ghi ở
          setupFilesAfterEnv:
        </p>
        <CodeBlock code={JEST_SETUP} />
      </Section>

      <Section id="react-compiler" title="React Compiler">
        <p className="text-sm text-secondary">
          Dự án bật hay tắt React Compiler đều dùng được, không cần thiết lập gì
          thêm. Cả bộ test hành vi đã chạy trên một bản website có bật.
        </p>
      </Section>

      <Section
        id="csp"
        title="Chính sách bảo mật nội dung (CSP)"
        note="Component không cần thẻ style hay script nào chèn thêm lúc chạy. Website đặt Content-Security-Policy chặt vẫn dùng được, không phải truyền nonce."
      >
        <p className="text-sm text-secondary">
          Chính sách của website cần cho phép hai thứ:
        </p>
        <CodeBlock code={CSP} />
        <ul className="flex list-disc flex-col gap-sm pl-3xl text-sm text-secondary">
          <li>
            style-src-attr: thuộc tính style trong HTML từ máy chủ, như màu của
            biểu đồ, độ dài thanh tiến độ, ô nhập ẩn của Select. Thiếu dòng này
            thì biểu đồ mất hình, ô ẩn hiện ra trang. Thẻ style vẫn bị chặn.
          </li>
          <li>
            blob: ảnh người dùng vừa chọn, xem trước khi tải lên máy chủ. Cần
            khi dùng Color picker có ảnh, block chat, trợ lý AI, Settings 01,
            hoặc khi bạn tự hiện ảnh vừa chọn.
          </li>
        </ul>
        <p className="text-sm text-secondary">
          Chính sách mẫu trong{" "}
          <a
            href="https://nextjs.org/docs/app/guides/content-security-policy"
            className={LINK}
          >
            docs của Next.js
          </a>{" "}
          chưa có dòng style-src-attr, nhớ thêm vào.
        </p>
        <p className="text-sm text-secondary">
          Có dùng Toast thì nạp CSS của sonner bằng tệp, vì phần sonner tự chèn
          sẽ bị chặn. CSPProvider thì tuỳ chọn: hình không đổi, chỉ để Base UI
          khỏi chèn thẻ style mà trình duyệt sẽ chặn và báo trong console.
        </p>
        <CodeBlock code={CSP_LAYOUT} />
        <p className="text-sm text-secondary">
          Sáng tối bằng next-themes: truyền nonce cho ThemeProvider, vì nó chèn
          một script chọn giao diện trước khi trang hiện.
        </p>
      </Section>

      <Section
        id="manual"
        title="Cài tay"
        note="Khi không muốn CLI sửa globals.css và layout.tsx. Kết quả giống hệt lệnh init."
      >
        <p className="text-sm text-secondary">
          Tạo components.json ở thư mục gốc. Đã có file này thì chỉ thêm phần
          registries:
        </p>
        <CodeBlock code={COMPONENTS_JSON} />
        <p className="text-sm text-secondary">Cài token:</p>
        <PackageCommand command="shadcn@latest add @healing/tokens" />
        <p className="text-sm text-secondary">
          Nạp token ngay sau Tailwind, và nạp hai font:
        </p>
        <CodeBlock code={GLOBALS} />
        <CodeBlock code={LAYOUT} />
      </Section>

      <Section
        id="update"
        title="Lấy bản mới"
        note="Mã đã chép vào dự án nên không tự đổi. Muốn cập nhật thì xem khác biệt trước, rồi ghi đè."
      >
        <PackageCommand command="shadcn@latest add @healing/button --diff button" />
        <PackageCommand command="shadcn@latest add @healing/button --overwrite" />
        <p className="text-sm text-secondary">
          Ghi đè cả token và component mà nó cần: commit phần bạn đã sửa trước,
          để so lại bằng git. Bản mới có gì: xem trang{" "}
          <Link href="/docs/changelog" className={LINK}>
            Changelog
          </Link>
          .
        </p>
        <p className="text-sm text-secondary">
          Vite, React Router: khi thêm component, CLI có thể hỏi ghi đè một file
          bạn chưa sửa. Chọn y; bản mới chỉ khác dòng &quot;use client&quot;,
          không có tác dụng ở hai loại dự án này.
        </p>
        <p className="text-sm text-secondary">
          Đã cài trước ngày 30/12/2026: một số file đổi đuôi, trong lib là .ts,
          trong components là .tsx. CLI không xoá file cũ, mà hai file trùng tên
          thì dự án có thể chạy nhầm bản cũ. Ghi đè xong, chạy lệnh này ở thư
          mục gốc: nó in ra file cũ của từng cặp trùng tên. Xem lại rồi xoá các
          file đó. Dự án JavaScript thì đổi tsx trong lệnh thành jsx.
        </p>
        <CodeBlock code={OLD_FILES} />
      </Section>

      <Section id="browsers" title="Trình duyệt">
        <p className="text-sm text-secondary">
          Chạy từ Safari 16.4 (iPhone, iPad từ iOS 16.4), Chrome và Edge 120,
          Firefox 128. Đây cũng là khoảng mà{" "}
          <a href="https://tailwindcss.com/docs/compatibility" className={LINK}>
            Tailwind CSS v4
          </a>{" "}
          hỗ trợ; trình duyệt cũ hơn không hiện đúng màu và bố cục.
        </p>
        <p className="text-sm text-secondary">
          Component chỉ gọi những hàm đã có từ các bản đó. CSS mới hơn chỉ là
          nét thêm vào, ví dụ tiêu đề tự cân các dòng: trình duyệt chưa có thì
          bỏ qua. Mỗi thay đổi của thư viện được chạy thử trên Chrome, Firefox
          và WebKit, bộ máy của Safari.
        </p>
      </Section>

      <Section id="next" title="Tiếp theo">
        <ul className="flex list-disc flex-col gap-sm pl-3xl text-sm text-secondary">
          <li>
            <Link href="/docs/theming" className={LINK}>
              Theming
            </Link>
            : màu thương hiệu, tông xám, bo góc, font, chế độ tối.
          </li>
          <li>
            <Link href="/blocks" className={LINK}>
              Blocks
            </Link>
            : trang và khối dựng sẵn, cài cùng một kiểu lệnh.
          </li>
          <li>
            <Link href="/docs/ai-assistants" className={LINK}>
              AI assistants
            </Link>
            : để trợ lý AI viết đúng component.
          </li>
        </ul>
      </Section>
    </DocsPage>
  )
}
