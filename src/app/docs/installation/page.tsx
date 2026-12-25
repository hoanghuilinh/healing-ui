import type { Metadata } from "next"

import { CodeBlock, Section } from "@/components/DocSection"
import { PackageCommand } from "@/components/PackageCommand"

export const metadata: Metadata = { title: "Installation" }

const REGISTRY = `{
  "registries": {
    "@healing": "https://healing-ui.vercel.app/r/{name}.json"
  }
}`

const GLOBALS = `/* app/globals.css */
@import "tailwindcss";
@import "../styles/healing/tokens.css";`

const USAGE = `import { Button } from "@/components/ui/button"

<Button>Lưu</Button>`

export default function InstallationPage() {
  return (
    <article className="flex max-w-(--paragraph-max-width) flex-col gap-3xl py-7xl">
      <header className="flex flex-col gap-md">
        <h1 className="text-display-sm font-semibold">Installation</h1>
        <p className="text-lg text-tertiary">
          Cài Healing UI vào dự án Next.js qua shadcn CLI.
        </p>
      </header>
      <Section
        id="init"
        title="1. Khởi tạo shadcn (Base UI)"
        note="Dự án Next.js có Tailwind CSS v4. Chọn thư viện Base UI khi được hỏi."
      >
        <PackageCommand command="shadcn@latest init" />
      </Section>
      <Section
        id="registry"
        title="2. Khai báo registry @healing"
        note="Thêm vào components.json."
      >
        <CodeBlock code={REGISTRY} />
      </Section>
      <Section
        id="tokens"
        title="3. Cài token và nạp vào CSS"
        note="Token màu, chữ, khoảng cách, bo góc, đổ bóng (sáng và tối) nằm trong một file CSS."
      >
        <PackageCommand command="shadcn@latest add @healing/tokens" />
        <CodeBlock code={GLOBALS} />
      </Section>
      <Section
        id="icons"
        title="4. Cài bộ icon"
        note="Component dùng icon từ @healing-icons/react."
      >
        <PackageCommand command="@healing-icons/react" kind="add" />
      </Section>
      <Section
        id="add"
        title="5. Thêm component"
        note="Component phụ thuộc (ví dụ Icon button cần Button) được cài kèm."
      >
        <PackageCommand command="shadcn@latest add @healing/button" />
        <CodeBlock code={USAGE} />
      </Section>
    </article>
  )
}
