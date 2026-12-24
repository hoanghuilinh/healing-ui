import type { Metadata } from "next"

import Link from "next/link"

import { COMPONENTS } from "@/lib/generated/components"

export const metadata: Metadata = { title: "Introduction" }

const LINK = "text-brand-secondary underline underline-offset-4"

export default function IntroductionPage() {
  const ready = COMPONENTS.filter((c) => c.hasPage).length
  return (
    <article className="flex max-w-(--paragraph-max-width) flex-col gap-3xl py-7xl">
      <header className="flex flex-col gap-md">
        <h1 className="text-display-sm font-semibold">Introduction</h1>
        <p className="text-lg text-tertiary">
          Healing UI là thư viện component dựng từ design system Figma
          &quot;[HL] Design System&quot;, để dev và designer dùng chung một
          nguồn.
        </p>
      </header>
      <section className="flex flex-col gap-md" aria-labelledby="h-what">
        <h2 id="h-what" className="text-xl font-semibold">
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
      <section className="flex flex-col gap-md" aria-labelledby="h-start">
        <h2 id="h-start" className="text-xl font-semibold">
          Bắt đầu
        </h2>
        <ul className="flex list-disc flex-col gap-sm pl-3xl text-secondary">
          <li>
            <Link href="/docs/installation" className={LINK}>
              Installation
            </Link>
            : cài token và component vào dự án Next.js.
          </li>
          <li>
            <Link href="/docs/colors" className={LINK}>
              Foundations
            </Link>
            : màu, chữ, khoảng cách, bo góc, đổ bóng.
          </li>
          <li>
            <Link href="/docs/components" className={LINK}>
              Components
            </Link>
            : {ready} trên {COMPONENTS.length} component đã có trang; phần còn
            lại ghi &quot;Coming soon&quot;.
          </li>
          <li>
            <Link href="/docs/accessibility" className={LINK}>
              Accessibility
            </Link>
            : phần component đã lo sẵn, phần bạn cần làm.
          </li>
        </ul>
      </section>
    </article>
  )
}
