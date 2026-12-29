import Link from "next/link"

import { CodeBlock, PropsTable, Section } from "@/components/DocSection"
import { DocsPage } from "@/components/DocsPage"
import { PackageCommand } from "@/components/PackageCommand"
import { PageActions } from "@/components/PageActions"
import { docMetadata } from "@/lib/page-metadata"
import { SITE_URL } from "@/lib/site"

export const metadata = docMetadata("/docs/monorepo")

const LINK = "text-brand-secondary underline underline-offset-2"

const PACKAGES = "@base-ui/react @healing-icons/react"

const USE = `// apps/web/app/page.tsx
import { Button } from "@workspace/ui/components/button"

export default function Page() {
  return (
    <main className="p-3xl">
      <Button>Thêm việc</Button>
    </main>
  )
}`

const ALIASES = `{
  "aliases": {
    "components": "@/components",
    "hooks": "@/hooks",
    "lib": "@workspace/ui/lib",
    "utils": "@workspace/ui/lib/utils",
    "ui": "@workspace/ui/components"
  }
}`

const PLACES = [
  ["packages/ui/src/components", "Component, app nào cũng nhập được.", ""],
  [
    "packages/ui/src/lib",
    "Hàm mà component dùng chung: cn, labels, form-reset…",
    "",
  ],
  [
    "packages/ui/src/styles",
    "globals.css và token trong thư mục healing. Mọi app nạp chung globals.css này.",
    "",
  ],
  [
    "apps/web/app, apps/web/components",
    "Trang và các phần của block, để bạn sửa riêng cho app đó.",
    "",
  ],
  [
    "apps/web/styles/healing",
    "Bản chép thừa của token, CLI để lại mỗi lần cài từ app. Không file nào nạp nó, xoá được.",
    "",
  ],
] as const

export default function MonorepoPage() {
  return (
    <DocsPage path="/docs/monorepo" className="max-w-(--paragraph-max-width)">
      <header className="flex flex-col gap-md">
        <h1 className="text-display-sm font-semibold">Monorepo</h1>
        <p className="text-lg text-tertiary">
          Component nằm trong một gói dùng chung, app nào cũng nhập được. CLI
          của shadcn tự đặt từng file vào đúng gói.
        </p>
        <PageActions />
      </header>

      <Section id="new" title="Dự án mới">
        <div className="flex flex-col gap-4xl">
          <Section
            level={3}
            id="create"
            title="1. Tạo monorepo"
            note="CLI hỏi khuôn (Next.js, Vite, TanStack Start, React Router, Astro) và tên dự án, rồi cài token, font và cấu hình cho cả app lẫn gói ui."
          >
            <PackageCommand
              command={`shadcn@latest init --monorepo ${SITE_URL}/r/base-monorepo.json`}
            />
          </Section>
          <Section
            level={3}
            id="app-packages"
            title="2. Thêm hai gói vào app"
            note="Vào thư mục apps/web rồi chạy. Block nhập icon và hàm của Base UI thẳng từ hai gói này, mà pnpm không cho app dùng nhờ gói khai báo ở packages/ui."
          >
            <PackageCommand packages={PACKAGES} />
          </Section>
          <Section
            level={3}
            id="add"
            title="3. Thêm component"
            note="Vẫn ở apps/web: component vào packages/ui, block vào app. Khuôn của shadcn có sẵn một Button, --overwrite thay nó bằng bản của Healing UI."
          >
            <PackageCommand command="shadcn@latest add @healing/button --overwrite" />
          </Section>
          <Section level={3} id="use" title="4. Dùng trong app">
            <CodeBlock code={USE} />
          </Section>
        </div>
      </Section>

      <Section
        id="existing"
        title="Monorepo đã có shadcn"
        note="Nên làm trên một nhánh git riêng. Ví dụ dùng tên @workspace/ui như khuôn của shadcn: gói của bạn tên khác thì thay vào."
      >
        <div className="flex flex-col gap-4xl">
          <Section
            level={3}
            id="registry"
            title="1. Khai báo registry"
            note="Chạy hai lần: một lần trong apps/web, một lần trong packages/ui."
          >
            <PackageCommand
              command={`shadcn@latest registry add "@healing=${SITE_URL}/r/{name}.json"`}
            />
          </Section>
          <Section
            level={3}
            id="alias"
            title="2. Trỏ alias lib vào gói ui"
            note="Sửa dòng lib trong apps/web/components.json. Khuôn của shadcn để @/lib: hàm dùng chung sẽ vào app, component ở gói ui không tìm thấy."
          >
            <CodeBlock code={ALIASES} />
          </Section>
          <Section
            level={3}
            id="tokens"
            title="3. Cài token và font"
            note="Chạy trong packages/ui. Hỏi ghi đè utils.ts thì chọn y: hàm cn mới hiểu thêm các tên riêng như p-2xl, text-display-xs."
          >
            <PackageCommand command="shadcn@latest add @healing/base-monorepo" />
          </Section>
          <Section
            level={3}
            id="components"
            title="4. Thêm gói và component"
            note="Chạy trong apps/web."
          >
            <PackageCommand packages={PACKAGES} />
            <PackageCommand command="shadcn@latest add @healing/button @healing/dialog --overwrite" />
          </Section>
        </div>
        <p className="text-sm text-secondary">
          Component shadcn còn lại sẽ đổi giao diện, chỗ nào truyền prop riêng
          của Button shadcn thì báo lỗi kiểu. Cách chuyển: mục{" "}
          <Link href="/docs/installation#existing" className={LINK}>
            Dự án đã dùng shadcn
          </Link>
          .
        </p>
      </Section>

      <Section id="files" title="File nằm ở đâu">
        <PropsTable
          caption="Nơi CLI đặt từng loại file trong monorepo"
          heads={["Thư mục", "Nội dung"]}
          rows={PLACES}
        />
      </Section>

      <Section
        id="update"
        title="Lấy bản mới"
        note="Component: chạy lệnh add kèm --overwrite trong apps/web. Token: chạy trong packages/ui."
      >
        <PackageCommand command="shadcn@latest add @healing/tokens --overwrite" />
      </Section>
    </DocsPage>
  )
}
