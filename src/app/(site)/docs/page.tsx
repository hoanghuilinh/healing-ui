import Link from "next/link"

import { DocsFrame } from "@/components/DocsPage"
import { PageActions } from "@/components/PageActions"
import { BLOCKS } from "@/lib/blocks"
import { COMPONENTS } from "@/lib/generated/components"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs")

const LINK = "text-brand-secondary underline underline-offset-4"

export default function IntroductionPage() {
  const ready = COMPONENTS.filter((c) => c.hasPage).length
  return (
    <DocsFrame
      items={[
        { id: "library", title: "Thư viện độc lập" },
        { id: "start", title: "Bắt đầu" },
      ]}
      className="max-w-(--paragraph-max-width) gap-3xl"
    >
      <header className="flex flex-col gap-md">
        <h1 className="text-display-sm font-semibold">Introduction</h1>
        <p className="text-lg text-tertiary">
          Healing UI là thư viện component dựng từ design system Figma
          &quot;[HL] Design System&quot;, để dev và designer dùng chung một
          nguồn.
        </p>
        <PageActions />
      </header>
      <section
        className="flex flex-col gap-md [&>p+p]:mt-md"
        aria-labelledby="library"
      >
        <h2 id="library" className="scroll-mt-xl text-xl font-semibold">
          Thư viện độc lập
        </h2>
        <p className="text-secondary">
          Healing UI có style, tên và API riêng. Component được phân phối qua
          shadcn registry (namespace <code>@healing</code>): bạn chép mã nguồn
          vào dự án và sửa được như mã của mình. Hành vi bàn phím, ARIA dựng
          trên Base UI.
        </p>
        <p className="text-secondary">
          Tên component theo chuẩn ARIA (W3C APG) và tên phổ biến giữa các hệ
          thống lớn. Tên quen thuộc khác (ví dụ Modal cho Dialog) vẫn tìm được
          bằng ô Search.
        </p>
      </section>
      <section className="flex flex-col gap-md" aria-labelledby="start">
        <h2 id="start" className="scroll-mt-xl text-xl font-semibold">
          Bắt đầu
        </h2>
        <ul className="flex list-disc flex-col gap-sm pl-3xl text-secondary">
          <li>
            <Link href="/docs/installation" className={LINK}>
              Installation
            </Link>
            : một lệnh cho dự án Next.js hoặc Vite, rồi thêm component khi cần.
          </li>
          <li>
            <Link href="/docs/colors" className={LINK}>
              Foundations
            </Link>
            : màu, chữ, khoảng cách, bo góc, đổ bóng.
          </li>
          <li>
            <Link href="/docs/forms" className={LINK}>
              Forms
            </Link>
            : kiểm và gửi form, có hoặc không có thư viện form.
          </li>
          <li>
            <Link href="/docs/components" className={LINK}>
              Components
            </Link>
            : {ready} trang, mỗi trang có ví dụ, mã chép được và bảng props.
          </li>
          <li>
            <Link href="/blocks" className={LINK}>
              Blocks
            </Link>
            : {BLOCKS.length} khối và trang dựng sẵn từ component.
          </li>
          <li>
            <Link href="/docs/figma" className={LINK}>
              Figma
            </Link>
            : đọc bản thiết kế rồi dựng bằng đúng component và class.
          </li>
          <li>
            <Link href="/docs/accessibility" className={LINK}>
              Accessibility
            </Link>
            : phần component đã lo sẵn, phần bạn cần làm.
          </li>
          <li>
            <Link href="/docs/ai-assistants" className={LINK}>
              AI assistants
            </Link>
            : để trợ lý AI đọc docs và cài component giúp bạn.
          </li>
        </ul>
      </section>
    </DocsFrame>
  )
}
