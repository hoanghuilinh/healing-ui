import type { Metadata } from "next"
import { BellIcon } from "@healing-icons/react"

import { CodeBlock, PropsTable, Section } from "@/components/DocSection"
import { CountBadge } from "@/registry/healing/ui/count-badge"

export const metadata: Metadata = { title: "Count badge" }

const FIGMA =
  "https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18532-4469"

const SIZES = ["sm", "md", "lg"] as const
const COLORS = ["error", "brand", "gray"] as const
const TYPES = ["solid", "soft"] as const

const PROPS = [
  ["count", "Số đếm (bắt buộc)", ""],
  ["max", "Lớn hơn max thì hiện max+", "99"],
  ["size", "sm · md · lg: cao 16, 20, 24 px", "sm"],
  ["color", "error · brand · gray", "error"],
  ["type", "solid · soft", "solid"],
  ["ring", "true: viền tách 2 px màu nền (Figma: showRing)", "false"],
] as const

const INSTALL = `npx shadcn add @healing/count-badge`

const CODE = `import { CountBadge } from "@/components/ui/count-badge"

<CountBadge count={3} />
<CountBadge count={128} />            // 99+
<CountBadge count={12} color="gray" type="soft" size="md" />

// Trên icon: badge trang trí, nghĩa nằm ở aria-label của nút
<button aria-label="Thông báo, 3 chưa đọc" className="relative">
  <BellIcon aria-hidden="true" />
  <CountBadge count={3} ring aria-hidden="true" className="absolute -top-1 -right-1" />
</button>`

export default function CountBadgePage() {
  return (
    <div className="flex flex-col gap-6xl py-7xl">
      <header className="flex flex-col gap-md">
        <div className="flex flex-wrap items-center gap-md">
          <h1 className="text-display-sm font-semibold">Count badge</h1>
          <span className="rounded-full border border-success-subtle bg-success-primary px-md py-xxs text-sm font-medium text-success-primary">
            Stable
          </span>
        </div>
        <p className="max-w-prose text-md text-tertiary">
          Số đếm chưa đọc trên icon, tab, mục điều hướng. Một chữ số là hình
          tròn; số dài giãn ngang. Tên khác: Notification badge, Counter.
        </p>
        <p className="text-sm text-tertiary">
          Nguồn:{" "}
          <a
            className="text-brand-secondary underline underline-offset-2"
            href={FIGMA}
          >
            Count badge
          </a>{" "}
          trong Figma.
        </p>
      </header>

      <Section
        id="type"
        title="Type và color"
        note="solid nổi bật (mặc định error); soft nhẹ hơn, cùng màu với Badge soft."
      >
        <div className="flex flex-col gap-md">
          {TYPES.map((t) => (
            <div key={t} className="flex flex-wrap items-center gap-xl">
              <code className="w-28 font-mono text-sm text-tertiary">{t}</code>
              {COLORS.map((c) => (
                <span key={c} className="flex items-center gap-sm text-sm">
                  <CountBadge type={t} color={c} count={3} />
                  <CountBadge type={t} color={c} count={128} />
                  {c}
                </span>
              ))}
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="size"
        title="Size"
        note="Cao 16, 20, 24 px; rộng tối thiểu bằng chiều cao."
      >
        <div className="flex flex-wrap items-center gap-xl">
          {SIZES.map((s) => (
            <span key={s} className="flex items-center gap-sm text-sm">
              <CountBadge size={s} count={8} />
              <CountBadge size={s} count={24} />
              <CountBadge size={s} count={999} />
              {s}
            </span>
          ))}
        </div>
      </Section>

      <Section
        id="ring"
        title="Trên icon"
        note="ring tách badge khỏi icon bên dưới bằng viền màu nền, không đổi kích thước."
      >
        <div className="flex items-center gap-3xl">
          {SIZES.map((s, i) => (
            <span
              key={s}
              className="relative inline-flex size-10 items-center justify-center rounded-md text-fg-secondary inset-ring inset-ring-(--color-border-primary) [&_svg]:size-5"
            >
              <BellIcon aria-hidden="true" />
              <CountBadge
                size={s}
                count={[3, 12, 120][i]}
                ring
                aria-hidden="true"
                className="absolute -top-xs -right-xs"
              />
              <span className="sr-only">
                Thông báo, {[3, 12, 120][i]} chưa đọc
              </span>
            </span>
          ))}
        </div>
      </Section>

      <Section id="install" title="Cài đặt">
        <CodeBlock code={INSTALL} />
      </Section>

      <Section id="usage" title="Cách dùng">
        <CodeBlock code={CODE} />
        <PropsTable caption="Props của CountBadge" rows={PROPS} />
      </Section>

      <Section id="figma-diff" title="Khác Figma">
        <ul className="flex list-disc flex-col gap-xs pl-xl text-sm text-secondary">
          <li>
            <code className="font-mono">count</code> là số;{" "}
            <code className="font-mono">max</code> tự đổi số lớn thành{" "}
            <code className="font-mono">99+</code> (Figma ghi tay).
          </li>
          <li>
            <code className="font-mono">showRing</code> thành{" "}
            <code className="font-mono">ring</code>, như Dot.
          </li>
        </ul>
      </Section>

      <Section id="a11y" title="Trợ năng">
        <ul className="flex list-disc flex-col gap-xs pl-xl text-sm text-secondary">
          <li>
            Không để trình đọc màn hình đọc số trơn. Badge trên icon: thêm
            aria-hidden cho badge, đặt aria-label đủ nghĩa ở nút chứa
            (&quot;Thông báo, 3 chưa đọc&quot;).
          </li>
          <li>
            Số đổi theo thời gian thực: aria-live=&quot;polite&quot; ở vùng
            chứa, không đặt trên từng badge.
          </li>
          <li>Màu không mang nghĩa một mình: số luôn hiện.</li>
        </ul>
      </Section>
    </div>
  )
}
