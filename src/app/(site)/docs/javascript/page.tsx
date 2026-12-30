import Link from "next/link"

import { CodeBlock, Section } from "@/components/DocSection"
import { DocsPage } from "@/components/DocsPage"
import { PackageCommand } from "@/components/PackageCommand"
import { PageActions } from "@/components/PageActions"
import { INIT_COMMAND } from "@/lib/install"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/javascript")

const LINK = "text-brand-secondary underline underline-offset-2"

const COMPONENTS_JSON = `{
  "tsx": false
}`

const JSCONFIG = `{
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"]
    }
  }
}`

export default function JavaScriptPage() {
  return (
    <DocsPage path="/docs/javascript" className="max-w-(--paragraph-max-width)">
      <header className="flex flex-col gap-md">
        <h1 className="text-display-sm font-semibold">JavaScript</h1>
        <p className="text-lg text-tertiary">
          Component viết bằng TypeScript, CLI của shadcn đổi sang JavaScript khi
          cài. Nếu chọn được thì nên dùng TypeScript: sai tên prop hay giá trị
          là trình soạn mã báo ngay.
        </p>
        <PageActions />
      </header>

      <Section id="new" title="Dự án mới">
        <div className="flex flex-col gap-4xl">
          <Section
            level={3}
            id="create"
            title="1. Tạo dự án Next.js"
            note="Xong thì vào thư mục: cd my-app."
          >
            <PackageCommand command="create-next-app@latest my-app --js --yes" />
          </Section>
          <Section
            level={3}
            id="layout"
            title="2. Đổi tên layout.js thành layout.jsx"
            note="CLI chỉ tìm layout.jsx để nạp font Inter. Để nguyên layout.js thì trang chạy nhưng sai font, và không có thông báo nào."
          >
            <CodeBlock code="mv app/layout.js app/layout.jsx" />
          </Section>
          <Section level={3} id="init" title="3. Cài Healing UI">
            <PackageCommand command={INIT_COMMAND} />
          </Section>
          <Section
            level={3}
            id="add"
            title="4. Thêm component"
            note="File về là .jsx và .js, không còn khai báo kiểu."
          >
            <PackageCommand command="shadcn@latest add @healing/button" />
          </Section>
        </div>
        <p className="text-sm text-secondary">
          Rồi{" "}
          <Link href="/docs/installation#first-page" className={LINK}>
            thay trang mẫu
          </Link>{" "}
          bằng trang trong docs Installation: mã đó chạy nguyên trong page.js.
        </p>
      </Section>

      <Section
        id="existing"
        title="Dự án có sẵn"
        note="Vẫn lệnh init ở trên. Trước khi chạy, xem ba chỗ này."
      >
        <p className="text-sm text-secondary">
          components.json, nếu dự án đã dùng shadcn: tsx phải là false. Chưa
          dùng thì lệnh init tự đặt.
        </p>
        <CodeBlock code={COMPONENTS_JSON} />
        <p className="text-sm text-secondary">
          jsconfig.json: alias @/ trỏ vào thư mục gốc, hoặc ./src/* nếu mã nằm
          trong src.
        </p>
        <CodeBlock code={JSCONFIG} />
        <p className="text-sm text-secondary">
          layout.js: đổi tên thành layout.jsx. Lỡ chạy init trước rồi mới đổi
          tên thì nạp font bằng lệnh:
        </p>
        <PackageCommand command="shadcn@latest add @healing/font-inter" />
      </Section>

      <Section id="samples" title="Đọc mã mẫu">
        <p className="text-sm text-secondary">
          Mã mẫu trong docs là TypeScript. Phần lớn chép vào file .jsx là chạy;
          đoạn nào có khai báo kiểu thì bỏ phần đó, ví dụ
          useState&lt;string[]&gt;([]) thành useState([]).
        </p>
        <p className="text-sm text-secondary">
          Không có trình soạn mã nhắc giá trị hợp lệ thì tra bảng API Reference
          ở cuối trang của từng component.
        </p>
      </Section>
    </DocsPage>
  )
}
