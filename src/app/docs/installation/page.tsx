import type { Metadata } from "next"

import { CodeBlock } from "@/components/DocSection"
import { PackageCommand } from "@/components/PackageCommand"

export const metadata: Metadata = { title: "Installation" }

const STEPS = [
  {
    id: "init",
    title: "1. Khởi tạo shadcn (Base UI)",
    note: "Dự án Next.js có Tailwind CSS v4. Chọn thư viện Base UI khi được hỏi.",
    command: "shadcn@latest init",
  },
  {
    id: "registry",
    title: "2. Khai báo registry @healing",
    note: "Thêm vào components.json.",
    code: `{
  "registries": {
    "@healing": "https://healing-ui.vercel.app/r/{name}.json"
  }
}`,
  },
  {
    id: "tokens",
    title: "3. Cài token và nạp vào CSS",
    note: "Token màu, chữ, khoảng cách, bo góc, đổ bóng (sáng và tối) nằm trong một file CSS.",
    command: "shadcn@latest add @healing/tokens",
    code: `/* app/globals.css */
@import "tailwindcss";
@import "../styles/healing/tokens.css";`,
  },
  {
    id: "icons",
    title: "4. Cài bộ icon",
    note: "Component dùng icon từ @healing-icons/react.",
    command: "@healing-icons/react",
    kind: "add" as const,
  },
  {
    id: "add",
    title: "5. Thêm component",
    note: "Component phụ thuộc (ví dụ Icon button cần Button) được cài kèm.",
    command: "shadcn@latest add @healing/button",
    code: `import { Button } from "@/components/ui/button"

<Button>Lưu</Button>`,
  },
]

export default function InstallationPage() {
  return (
    <article className="flex max-w-(--paragraph-max-width) flex-col gap-3xl py-7xl">
      <header className="flex flex-col gap-md">
        <h1 className="text-display-sm font-semibold">Installation</h1>
        <p className="text-lg text-tertiary">
          Cài Healing UI vào dự án Next.js qua shadcn CLI.
        </p>
      </header>
      {STEPS.map((s) => (
        <section
          key={s.id}
          className="flex flex-col gap-md"
          aria-labelledby={`h-${s.id}`}
        >
          <h2 id={`h-${s.id}`} className="text-xl font-semibold">
            {s.title}
          </h2>
          <p className="text-secondary">{s.note}</p>
          {s.command && <PackageCommand command={s.command} kind={"kind" in s ? s.kind : "dlx"} />}
          {s.code && <CodeBlock code={s.code} />}
        </section>
      ))}
    </article>
  )
}
