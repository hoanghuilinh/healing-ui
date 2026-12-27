import Link from "next/link"

import {
  CodeBlock,
  InstallFirst,
  PropsTable,
  Section,
} from "@/components/DocSection"
import { PackageCommand } from "@/components/PackageCommand"
import { TypesetDemo } from "@/components/TypesetDemo"
import { pageMetadata } from "@/lib/page-metadata"
import { CONTAINER } from "@/lib/site"
import { cn } from "@/registry/healing/lib/utils"

export const metadata = pageMetadata(
  "/typeset",
  "Typeset",
  "Bọc HTML thường (Markdown, CMS, trình soạn văn bản) để có ngay kiểu chữ và khoảng cách của Healing UI."
)

const USAGE = `import { Typeset } from "@/components/ui/typeset"

// Bài viết: thẻ HTML thường, hoặc component Markdown bạn đang dùng, đặt vào trong
<Typeset render={<article />}>
  <h1>Thiết kế cho người thật</h1>
  <p>Đoạn mở đầu…</p>
</Typeset>

// HTML từ CMS hay Rich text editor: lọc mã độc trước khi hiện (ví dụ gói sanitize-html)
export function Terms({ html }: { html: string }) {
  return <Typeset size="sm" dangerouslySetInnerHTML={{ __html: html }} />
}`

const LINK = "text-brand-secondary underline underline-offset-2"

const PROPS = [
  ["size", "md: bài viết · sm: tài liệu, điều khoản", "md"],
  ["render", "đổi thẻ, ví dụ <article />", "<div />"],
  [
    "className",
    'đổi bề rộng dòng, ví dụ "max-w-(--width-3xl)"',
    "rộng tối đa 672",
  ],
] as const

// Typeset (CLAUDE.md A12): kiểu chữ cho nội dung dài viết bằng HTML thường.
export default function TypesetPage() {
  return (
    <div className={cn(CONTAINER, "flex flex-col gap-6xl py-6xl")}>
      <header className="flex flex-col gap-md">
        <h1 className="text-display-sm font-semibold">Typeset</h1>
        <p className="max-w-(--paragraph-max-width) text-tertiary">
          Bọc HTML thường (Markdown, CMS, trình soạn văn bản) để có ngay kiểu
          chữ và khoảng cách của Healing UI. Số đo lấy từ trang bài viết trong
          Figma.
        </p>
      </header>
      <Section id="preview" title="Xem trước">
        <TypesetDemo />
      </Section>
      <Section id="installation" title="Installation">
        <PackageCommand command="shadcn@latest add @healing/typeset" />
        <InstallFirst />
      </Section>
      <Section id="usage" title="Usage">
        <CodeBlock code={USAGE} />
      </Section>
      <Section id="api" title="API Reference">
        <PropsTable caption="Props của Typeset" rows={PROPS} />
      </Section>
      <Section id="notes" title="Lưu ý">
        <ul className="flex max-w-(--paragraph-max-width) list-disc flex-col gap-xs ps-xl text-sm text-secondary">
          <li>
            Component Healing đặt trực tiếp giữa bài giữ nguyên hình; chỉ thẻ
            HTML thường nhận kiểu.
          </li>
          <li>
            Bảng rộng và khối mã: đặt tabIndex=0 để cuộn được bằng phím trên
            điện thoại.
          </li>
          <li>
            Trích dẫn và thẻ em là chữ nghiêng: nạp thêm bộ nghiêng của font,
            xem{" "}
            <Link href="/docs/installation#italic" className={LINK}>
              Installation
            </Link>
            .
          </li>
          <li>
            Typeset không lọc HTML. Nội dung người dùng nhập phải lọc trước khi
            đưa vào.
          </li>
        </ul>
      </Section>
    </div>
  )
}
