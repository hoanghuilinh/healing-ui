import type { Metadata } from "next"

import { CodeBlock, PropsTable, Section } from "@/components/DocSection"
import { BadgeGroup } from "@/registry/healing/ui/badge-group"
import {
  BADGE_GROUP_COLORS,
  BADGE_GROUP_POSITIONS,
  BADGE_GROUP_SIZES,
  BADGE_GROUP_TYPES,
} from "@/registry/healing/ui/badge-group-variants"

export const metadata: Metadata = { title: "Badge group" }

const FIGMA =
  "https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1046-8088"

const PROPS = [
  ["label", "ReactNode: chữ của Badge bên trong (bắt buộc)", "không có"],
  ["children", "ReactNode: câu thông báo (Figma message)", "không có"],
  ["badge", "leading · trailing: Badge trước hoặc sau câu", "leading"],
  ["type", "pill-color · badge-modern", "pill-color"],
  ["color", "gray · brand · error · warning · success", "gray"],
  ["size", "md · lg: cao 28, 32 px", "md"],
  ["showIcon", "boolean: mũi tên chỉ hướng", "true"],
  ["href", "string: có là thẻ a, không có là thẻ button", "không có"],
  ["render", "ReactElement: thay thẻ, ví dụ Next Link", "không có"],
] as const

const INSTALL = `npx shadcn add @healing/badge-group`

const CODE = `import Link from "next/link"
import { BadgeGroup } from "@/components/ui/badge-group"

<BadgeGroup href="/roadmap" label="New" color="brand">
  Read about our 2026 roadmap
</BadgeGroup>
<BadgeGroup render={<Link href="/changelog" />} label="v2.4" badge="trailing">
  See what's new
</BadgeGroup>
<BadgeGroup type="badge-modern" color="success" label="Live" onClick={openDemo}>
  Watch the demo
</BadgeGroup>`

export default function BadgeGroupPage() {
  return (
    <div className="flex flex-col gap-6xl py-7xl">
      <header className="flex flex-col gap-md">
        <div className="flex flex-wrap items-center gap-md">
          <h1 className="text-display-sm font-semibold">Badge group</h1>
          <span className="rounded-full border border-success-subtle bg-success-primary px-md py-xxs text-sm font-medium text-success-primary">
            Stable
          </span>
        </div>
        <p className="max-w-prose text-md text-tertiary">
          Một câu thông báo ngắn kèm Badge, bấm được: dẫn tới bài viết, trang
          mới, bản cập nhật. Hay đặt trên tiêu đề Hero, Pricing, Blog. Tên khác:
          Announcement, Pill link.
        </p>
        <p className="text-sm text-tertiary">
          Nguồn:{" "}
          <a
            className="text-brand-secondary underline underline-offset-2"
            href={FIGMA}
          >
            Badge group trong Figma
          </a>
          .
        </p>
      </header>

      {BADGE_GROUP_TYPES.map((t) => (
        <Section
          key={t}
          id={t}
          title={t === "pill-color" ? "Pill color" : "Badge modern"}
          note={
            t === "pill-color"
              ? "Nền, viền, chữ theo color. Rê chuột hoặc Tab để xem hover, focus."
              : "Khung trung tính trên nền nhiều màu; color chỉ tô chấm."
          }
        >
          <div className="flex flex-col gap-xl">
            {BADGE_GROUP_POSITIONS.map((p) => (
              <div key={p} className="flex flex-col gap-md">
                <code className="font-mono text-sm text-tertiary">
                  badge={p}
                </code>
                <div className="flex flex-wrap items-center gap-md">
                  {BADGE_GROUP_COLORS.map((c) => (
                    <BadgeGroup
                      key={c}
                      href={`#${t}`}
                      type={t}
                      badge={p}
                      color={c}
                      label="New"
                    >
                      {c} message
                    </BadgeGroup>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>
      ))}

      <Section
        id="size"
        title="Size và mũi tên"
        note="md 28 px (Badge sm), lg 32 px (Badge md). showIcon tắt mũi tên."
      >
        <div className="flex flex-col gap-md">
          {BADGE_GROUP_SIZES.map((s) => (
            <div key={s} className="flex flex-wrap items-center gap-md">
              <code className="w-12 font-mono text-sm text-tertiary">{s}</code>
              <BadgeGroup href="#size" size={s} color="brand" label="New">
                Read the roadmap
              </BadgeGroup>
              <BadgeGroup
                href="#size"
                size={s}
                color="brand"
                label="New"
                showIcon={false}
              >
                No arrow
              </BadgeGroup>
              <BadgeGroup
                href="#size"
                size={s}
                type="badge-modern"
                badge="trailing"
                color="success"
                label="v2.4"
              >
                See what&apos;s new
              </BadgeGroup>
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="install"
        title="Cài đặt"
        note="Cài kèm Badge, Dot, token và cn."
      >
        <CodeBlock code={INSTALL} />
      </Section>

      <Section id="usage" title="Cách dùng">
        <CodeBlock code={CODE} />
        <PropsTable caption="Props của Badge group" rows={PROPS} />
      </Section>

      <Section id="figma-diff" title="Khác Figma">
        <ul className="flex list-disc flex-col gap-xs pl-xl text-sm text-secondary">
          <li>
            Trục <code className="font-mono">state</code> (default, hover,
            focused) là CSS, không thành prop.
          </li>
          <li>
            Có <code className="font-mono">href</code> là liên kết, không có là
            nút; Figma không phân biệt.
          </li>
          <li>
            badge-modern color gray: chấm gray (Linh chọn, FB-26); Figma đang
            sửa 10 biến thể còn chấm success.
          </li>
          <li>
            Trailing: mũi tên là icon của Badge bên trong; showIcon tắt icon đó
            (Figma tắt bằng iconTrailing của Badge lồng, FB-29).
          </li>
        </ul>
      </Section>

      <Section id="a11y" title="Trợ năng">
        <ul className="flex list-disc flex-col gap-xs pl-xl text-sm text-secondary">
          <li>
            Liên kết: Enter mở. Nút: Enter và Space. Focus ring theo type.
          </li>
          <li>
            Tên đọc ghép label và câu, có dấu hai chấm ẩn: &quot;New: Read about
            our 2026 roadmap&quot;.
          </li>
          <li>Mũi tên và chấm trang trí, ẩn với trình đọc màn hình.</li>
          <li>Chiều cao 28 px đạt vùng bấm 24 px (WCAG 2.5.8).</li>
        </ul>
      </Section>
    </div>
  )
}
