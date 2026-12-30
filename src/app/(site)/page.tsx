// Trang chủ: người lạ hiểu Healing UI là gì, thấy component chạy thật và biết cài bằng lệnh nào.
// Số đếm đọc từ mục lục, danh sách block và tokens lúc build, không gõ tay.
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { Activity } from "react"

import type { Metadata } from "next"
import Link from "next/link"
import AccessibilityIcon from "@healing-icons/react/outline/accessibility"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"
import CodeIcon from "@healing-icons/react/outline/code"
import ColorPaletteIcon from "@healing-icons/react/outline/color-palette"
import LanguageIcon from "@healing-icons/react/outline/language"
import SparkleIcon from "@healing-icons/react/outline/sparkle"
import TerminalIcon from "@healing-icons/react/outline/terminal"

import { FigmaToCode } from "@/components/home/FigmaToCode"
import {
  AssistantGlimpse,
  BlocksGlimpse,
  ChartsGlimpse,
  ComponentsGlimpse,
} from "@/components/home/Glimpses"
import { Showcase } from "@/components/home/Showcase"
import { PackageCommand } from "@/components/PackageCommand"
import { BLOCKS } from "@/lib/blocks"
import { DOC_SECTIONS } from "@/lib/generated/doc-sections"
import { INIT_COMMAND } from "@/lib/install"
import { CONTAINER, DOCS_NAV } from "@/lib/site"
import { cn } from "@/registry/healing/lib/utils"
import { BadgeGroup } from "@/registry/healing/ui/badge-group"
import { buttonVariants } from "@/registry/healing/ui/button-variants"

/** Số component Stable, đọc cột "Trạng thái" của docs/figma-map.md. */
function countStable(): number {
  const md = readFileSync(join(process.cwd(), "docs", "figma-map.md"), "utf8")
  const status = new Map<string, string>()
  for (const line of md.split("\n")) {
    if (!line.startsWith("| ")) continue
    const cells = line.split("|").map((c) => c.trim())
    // | Đợt | Component | Node | File code | API spec | Figma | Code | Trạng thái | Lệch |
    const [, , name, , , , , , state] = cells
    if (name && /^(Planned|Aligned|Stable)$/.test(state ?? "")) {
      // Base Figma có dấu chấm đầu (.Label); mục lục dùng tên không dấu chấm.
      status.set(name.replace(/^\./, ""), state)
    }
  }
  const components = pages("Components")
  for (const { label } of components) {
    // Build dừng nếu mục lục có component mà figma-map không có dòng: hai nguồn lệch nhau.
    if (!status.has(label)) {
      throw new Error(`docs/figma-map.md thiếu dòng cho "${label}" (DOCS_NAV)`)
    }
  }
  return components.filter(({ label }) => status.get(label) === "Stable").length
}

/** Các mục đã có trang của một cụm trong mục lục docs. */
const pages = (title: string) =>
  (DOCS_NAV.find((group) => group.title === title)?.items ?? []).filter(
    (item) => item.href
  )

/** Số màu brand: số mode của collection 1. Brand. */
function countBrands(): number {
  const json = JSON.parse(
    readFileSync(join(process.cwd(), "tokens", "brand.json"), "utf8")
  ) as { $extensions: { "com.figma": { modes: string[] } } }
  return json.$extensions["com.figma"].modes.length
}

const HEADING =
  "text-display-xs font-semibold text-balance tablet:text-display-sm"
const LEAD =
  "max-w-(--paragraph-max-width) text-md text-tertiary tablet:text-lg"
const TEXT_LINK =
  "text-brand-secondary underline underline-offset-2 focus-visible:rounded-xs focus-visible:shadow-focus-ring focus-visible:outline-none"

/** Tin mới nhất của trang Changelog (mục đầu tiên). */
const news = DOC_SECTIONS.find((s) => s.href === "/docs/changelog")!

/** Tên và câu giới thiệu: src/app/layout.tsx. */
export const metadata: Metadata = { alternates: { canonical: "/" } }

export default function HomePage() {
  const contents = [
    {
      href: "/docs/components",
      title: "Component",
      count: countStable(),
      text: "Từ nút, ô nhập, bảng, lịch tới trình soạn thảo. Mỗi trang có ví dụ, mã và bảng prop.",
      glimpse: <ComponentsGlimpse />,
    },
    {
      href: "/blocks",
      title: "Block",
      count: BLOCKS.length,
      text: "Đăng nhập, bảng điều khiển, trang giới thiệu, bảng giá, email: ghép sẵn, chép về rồi sửa.",
      glimpse: <BlocksGlimpse />,
    },
    {
      href: "/charts",
      title: "Biểu đồ",
      count: pages("Charts").length,
      text: "Đường, cột, tròn, phễu, Sankey, bản đồ 34 tỉnh, thành. Số liệu có cả bản chữ cho trình đọc màn hình.",
      glimpse: <ChartsGlimpse />,
    },
    {
      href: "/docs/components#ai-elements",
      title: "Giao diện AI",
      count: pages("AI Elements").length,
      text: "Khung hỏi đáp, ô soạn câu lệnh, tiến trình suy nghĩ, trích nguồn, kết quả công cụ.",
      glimpse: <AssistantGlimpse />,
    },
  ]
  const reasons = [
    {
      icon: CodeIcon,
      title: "Mã là của bạn",
      text: "Lệnh cài chép mã nguồn vào dự án, giấy phép MIT. Muốn khác đi thì sửa thẳng trong tệp.",
    },
    {
      icon: AccessibilityIcon,
      title: "Ai cũng dùng được",
      text: "Phím bấm theo hướng dẫn của W3C, chữ đủ tương phản. Trang nào cũng qua bộ kiểm axe ở cả sáng và tối.",
      link: { href: "/docs/accessibility", label: "Cách kiểm" },
    },
    {
      icon: ColorPaletteIcon,
      title: `Sáng, tối, ${countBrands()} màu thương hiệu`,
      text: "Đổi bằng một thuộc tính trên thẻ html. Bo góc, tông xám, phông chữ cũng vậy.",
      link: { href: "/docs/theming", label: "Theming" },
    },
    {
      icon: LanguageIcon,
      title: "Nhiều ngôn ngữ, hai chiều chữ",
      text: "Có sẵn bộ chữ tiếng Việt, Anh, Nhật. Trang viết từ phải sang trái thì component tự soi gương.",
      link: { href: "/docs/rtl", label: "Phải sang trái" },
    },
    {
      icon: TerminalIcon,
      title: "Hợp với dự án đang có",
      text: "Cài bằng lệnh shadcn quen thuộc vào Next.js, Vite, React Router, qua được TypeScript và ESLint nghiêm ngặt.",
      link: { href: "/docs/installation", label: "Cài đặt" },
    },
    {
      icon: SparkleIcon,
      title: "Trợ lý AI đọc được",
      text: "Mỗi trang docs có bản Markdown, cả thư viện có llms.txt. Trợ lý tìm và cài component giúp bạn.",
      link: { href: "/docs/ai-assistants", label: "Dùng với trợ lý AI" },
    },
  ]

  return (
    <div
      className={cn(
        CONTAINER,
        "flex flex-col gap-8xl py-7xl desktop:gap-10xl desktop:py-9xl"
      )}
    >
      <section
        aria-labelledby="hero"
        className="flex flex-col items-center gap-4xl"
      >
        {/* w-full: tên tin dài hơn màn hình thì kết thúc bằng "…", không đẩy cả cột ra ngoài. */}
        <div className="flex w-full flex-col items-center gap-xl text-center">
          <BadgeGroup href="/docs/changelog" label="Mới" color="brand">
            {news.title}
          </BadgeGroup>
          <h1
            id="hero"
            className="max-w-208 text-display-md font-semibold text-balance tablet:text-display-lg desktop:text-display-xl"
          >
            Dựng giao diện React đúng như trong Figma
          </h1>
          <p className="max-w-192 text-lg text-balance text-tertiary tablet:text-xl">
            Component, block, biểu đồ và giao diện AI, vẽ trong Figma rồi viết
            lại bằng cùng một bộ tên và màu. Cài bằng một lệnh, mã nằm trong dự
            án của bạn.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-lg">
          <Link
            href="/docs/installation"
            className={buttonVariants({ size: "xl" })}
          >
            <span className="px-xxs">Bắt đầu</span>
            <ArrowRightIcon
              data-slot="button-icon"
              aria-hidden
              className="rtl:-scale-x-100"
            />
          </Link>
          <Link
            href="/docs/components"
            className={buttonVariants({ size: "xl", hierarchy: "secondary" })}
          >
            <span className="px-xxs">Xem component</span>
          </Link>
        </div>
        <div className="w-full max-w-184">
          <PackageCommand command={INIT_COMMAND} />
        </div>
      </section>

      {/* Activity chia trang thành từng phần cho React gắn sự kiện, giữa hai phần trình duyệt kịp nhận chạm và cuộn. */}
      <Activity>
        <Showcase />
      </Activity>

      <section aria-labelledby="figma-code" className="flex flex-col gap-3xl">
        <div className="flex flex-col gap-sm">
          <h2 id="figma-code" className={HEADING}>
            Một bộ tên cho cả Figma và mã
          </h2>
          <p className={LEAD}>
            Thuộc tính trong Figma và prop trong mã mang cùng tên, cùng giá trị:
            người thiết kế chọn gì, người viết mã gõ đúng chữ đó. Chỗ nào buộc
            phải khác thì trang của component ghi rõ.
          </p>
        </div>
        <Activity>
          <FigmaToCode />
        </Activity>
      </section>

      <section aria-labelledby="contents" className="flex flex-col gap-3xl">
        <h2 id="contents" className={HEADING}>
          Trong thư viện có gì
        </h2>
        <ul className="grid gap-xl tablet:grid-cols-2 desktop:grid-cols-4">
          {contents.map(({ href, title, count, text, glimpse }) => (
            <li
              key={title}
              className="group relative flex flex-col gap-xl rounded-3xl border border-secondary p-md pb-xl hover:border-primary has-focus-visible:shadow-focus-ring"
            >
              {glimpse}
              <div className="flex flex-col gap-xs px-md">
                <h3 className="flex items-baseline justify-between gap-md text-lg font-semibold">
                  <Link
                    href={href}
                    className="outline-none after:absolute after:inset-0"
                  >
                    {title}
                  </Link>
                  <span className="text-md font-medium text-tertiary tabular-nums">
                    {count}
                  </span>
                </h3>
                <p className="text-sm text-pretty text-tertiary">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="reasons" className="flex flex-col gap-4xl">
        <h2 id="reasons" className={HEADING}>
          Những việc đã làm sẵn cho bạn
        </h2>
        <ul className="grid gap-x-6xl gap-y-5xl tablet:grid-cols-2 desktop:grid-cols-3">
          {reasons.map(({ icon: Icon, title, text, link }) => (
            <li key={title} className="flex flex-col gap-md">
              <Icon aria-hidden className="size-6 text-fg-brand-secondary" />
              <h3 className="mt-xs text-lg font-semibold">{title}</h3>
              <p className="text-md text-pretty text-tertiary">
                {text}
                {link && (
                  <>
                    {" "}
                    <Link href={link.href} className={TEXT_LINK}>
                      {link.label}
                    </Link>
                  </>
                )}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
