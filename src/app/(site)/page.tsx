// Trang chủ: giới thiệu Healing UI cho người lạ trong 10 giây.
// Số liệu và danh sách component đọc từ repo lúc build (DOCS_NAV, docs/figma-map.md, tokens/brand.json),
// không gõ tay: component mới vào DOCS_NAV và lên Stable trong figma-map là tự hiện ở đây.
import { readFileSync } from "node:fs"
import { join } from "node:path"

import type { Metadata } from "next"
import Link from "next/link"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"
import BookOpenIcon from "@healing-icons/react/outline/book-open"
import LayersIcon from "@healing-icons/react/outline/layers"
import ColorPaletteIcon from "@healing-icons/react/outline/color-palette"

import { CONTAINER, DOCS_NAV, SITE_NAME } from "@/lib/site"
import { cn } from "@/registry/healing/lib/utils"
import { Badge } from "@/registry/healing/ui/badge"
import { buttonVariants } from "@/registry/healing/ui/button-variants"

const FIGMA_URL =
  "https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/-HL--Design-System"

/** Trạng thái từng component theo cột "Trạng thái" của docs/figma-map.md. */
function readFigmaStatus(): Map<string, string> {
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
  return status
}

/** Số màu brand: số mode của collection 1. Brand. */
function readBrandCount(): number {
  const json = JSON.parse(
    readFileSync(join(process.cwd(), "tokens", "brand.json"), "utf8")
  ) as { $extensions: { "com.figma": { modes: string[] } } }
  return json.$extensions["com.figma"].modes.length
}

function getHomeData() {
  const status = readFigmaStatus()
  const group = (title: string) =>
    DOCS_NAV.find((g) => g.title === title)?.items ?? []
  // Chỉ component đã có trang: từ giai đoạn 3a mục lục có cả component "Coming soon" (không href).
  const components = group("Components").flatMap((c) =>
    c.href ? [{ label: c.label, href: c.href }] : []
  )
  for (const c of components) {
    // Build dừng nếu mục lục có component mà figma-map không có dòng: hai nguồn lệch nhau.
    if (!status.has(c.label)) {
      throw new Error(
        `docs/figma-map.md thiếu dòng cho "${c.label}" (DOCS_NAV)`
      )
    }
  }
  return {
    stable: components.filter((c) => status.get(c.label) === "Stable"),
    foundations: group("Foundations"),
    brandCount: readBrandCount(),
  }
}

const CARD_LINK =
  "group flex items-center justify-between gap-md rounded-xl border border-secondary bg-primary px-xl py-lg text-md font-semibold text-primary outline-none hover:bg-primary-hover focus-visible:shadow-focus-ring"

/** Tên và câu giới thiệu: src/app/layout.tsx. */
export const metadata: Metadata = { alternates: { canonical: "/" } }

export default function HomePage() {
  const { stable, foundations, brandCount } = getHomeData()

  const stats = [
    {
      icon: <LayersIcon aria-hidden />,
      value: stable.length,
      label: "component Stable",
    },
    {
      icon: <BookOpenIcon aria-hidden />,
      value: foundations.length,
      label: "trang foundations",
    },
    {
      icon: <ColorPaletteIcon aria-hidden />,
      value: brandCount,
      label: "màu brand",
    },
  ]

  return (
    <div className={cn(CONTAINER, "flex flex-col gap-7xl py-7xl")}>
      <section
        aria-labelledby="hero"
        className="flex flex-col items-start gap-2xl"
      >
        <Badge color="brand" type="soft" dot>
          Figma đi trước, code đi theo
        </Badge>
        <div className="flex flex-col gap-lg">
          <h1 id="hero" className="text-display-md font-semibold text-primary">
            {SITE_NAME}
          </h1>
          <p className="max-w-(--paragraph-max-width) text-lg text-tertiary">
            Thư viện component React dựng từ [HL] Design System. Figma là nguồn
            gốc cho tên, token và hình ảnh; code đi theo, thêm hành vi và trợ
            năng, để dev và designer dùng chung một nguồn.
          </p>
        </div>
        <div className="flex flex-wrap gap-md">
          <Link href="/docs" className={buttonVariants({ size: "lg" })}>
            <span className="px-xxs">Xem tài liệu</span>
            <ArrowRightIcon aria-hidden />
          </Link>
          <a
            href={FIGMA_URL}
            target="_blank"
            rel="noreferrer"
            className={buttonVariants({ size: "lg", hierarchy: "secondary" })}
          >
            <span className="px-xxs">Mở file Figma</span>
          </a>
        </div>
      </section>

      <section aria-labelledby="stats" className="flex flex-col gap-xl">
        <h2 id="stats" className="text-lg font-semibold text-primary">
          Đã có gì
        </h2>
        <dl className="grid gap-lg tablet:grid-cols-3">
          {stats.map((s) => (
            <div
              key={s.label}
              className="grid grid-cols-[auto_1fr] items-center gap-x-lg rounded-xl border border-secondary bg-secondary px-xl py-lg"
            >
              {/* dt, dd phải là con trực tiếp (axe); dt dạng contents để icon và nhãn xếp vào lưới. */}
              <dt className="contents">
                <span className="row-span-2 text-fg-brand-secondary [&_svg]:size-6">
                  {s.icon}
                </span>
                <span className="col-start-2 row-start-2 text-sm text-tertiary">
                  {s.label}
                </span>
              </dt>
              <dd className="col-start-2 row-start-1 text-display-sm font-semibold text-primary">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="stable" className="flex flex-col gap-xl">
        <div className="flex flex-col gap-xs">
          <h2 id="stable" className="text-lg font-semibold text-primary">
            Component Stable
          </h2>
          <p className="max-w-(--paragraph-max-width) text-sm text-tertiary">
            Đủ biến thể như Figma, qua kiểm tra trợ năng, đã duyệt bằng mắt và
            cài được bằng một lệnh shadcn.
          </p>
        </div>
        <ul className="grid gap-md tablet:grid-cols-2 desktop:grid-cols-3">
          {stable.map((c) => (
            <li key={c.href}>
              <Link href={c.href} className={CARD_LINK}>
                <span className="flex items-center gap-md">
                  {c.label}
                  <Badge color="success" type="soft" size="sm">
                    Stable
                  </Badge>
                </span>
                <ArrowRightIcon
                  aria-hidden
                  className="size-5 text-fg-quaternary group-hover:text-fg-brand-secondary"
                />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
