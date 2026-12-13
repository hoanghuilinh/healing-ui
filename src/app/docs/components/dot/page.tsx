import type { Metadata } from "next"
import { BellIcon } from "@healing-icons/react"

import { CodeBlock, PropsTable, Section } from "@/components/DocSection"
import { BADGE_COLORS } from "@/registry/healing/ui/badge-variants"
import { Dot } from "@/registry/healing/ui/dot"

export const metadata: Metadata = { title: "Dot" }

const FIGMA_DOT =
  "https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17189-48207"
const FIGMA_BASE =
  "https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1046-12310"

const SIZES = ["sm", "md", "lg"] as const
const VARIANTS = ["solid", "outline", "highlighted"] as const

const PROPS = [
  ["size", "sm · md · lg: chấm 6, 8, 10 px", "sm"],
  [
    "color",
    "gray · brand · error · warning · success · slate · sky · blue · indigo · purple · pink · orange",
    "gray",
  ],
  [
    "variant",
    "solid · outline · highlighted (Figma .Dot: trục style)",
    "solid",
  ],
  ["ring", "true: viền tách 2 px màu nền (Figma Dot: showRing)", "false"],
] as const

const INSTALL = `npx shadcn add @healing/dot`

const CODE = `import { Dot } from "@/components/ui/dot"

<Dot color="success" />
<Dot size="md" color="error" ring />
<Dot variant="outline" />
<Dot variant="highlighted" color="success" />`

export default function DotPage() {
  return (
    <div className="flex flex-col gap-6xl py-7xl">
      <header className="flex flex-col gap-md">
        <div className="flex flex-wrap items-center gap-md">
          <h1 className="text-display-sm font-semibold">Dot</h1>
          <span className="rounded-full border border-success-subtle bg-success-primary px-md py-xxs text-sm font-medium text-success-primary">
            Stable
          </span>
        </div>
        <p className="max-w-prose text-md text-tertiary">
          Chấm trạng thái cạnh chữ (online, đang chạy), hoặc chấm báo trên icon.
          Luôn đi kèm chữ: màu không mang nghĩa một mình. Tên khác: Status dot,
          Indicator.
        </p>
        <p className="text-sm text-tertiary">
          Nguồn:{" "}
          <a
            className="text-brand-secondary underline underline-offset-2"
            href={FIGMA_DOT}
          >
            Dot
          </a>{" "}
          và{" "}
          <a
            className="text-brand-secondary underline underline-offset-2"
            href={FIGMA_BASE}
          >
            .Dot
          </a>{" "}
          trong Figma: hai component, một Dot trong code.
        </p>
      </header>

      <Section
        id="variant"
        title="Variant và size"
        note="solid mặc định; outline chấm rỗng; highlighted có quầng cùng màu, dùng cho trạng thái đang hoạt động."
      >
        <div className="flex flex-col gap-md">
          {VARIANTS.map((v) => (
            <div key={v} className="flex flex-wrap items-center gap-xl">
              <code className="w-28 font-mono text-sm text-tertiary">{v}</code>
              {SIZES.map((s) => (
                <span key={s} className="flex items-center gap-sm text-sm">
                  <Dot variant={v} size={s} color="success" />
                  {s}
                </span>
              ))}
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="color"
        title="Color"
        note="Màu utility 500, 12 màu như Badge."
      >
        <div className="flex flex-wrap items-center gap-xl">
          {BADGE_COLORS.map((c) => (
            <span key={c} className="flex items-center gap-sm text-sm">
              <Dot color={c} size="md" />
              {c}
            </span>
          ))}
        </div>
      </Section>

      <Section
        id="ring"
        title="Chấm báo trên icon"
        note="ring tách chấm khỏi icon hoặc avatar bên dưới bằng viền màu nền."
      >
        <div className="flex items-center gap-3xl">
          {SIZES.map((s) => (
            <span
              key={s}
              className="relative inline-flex size-10 items-center justify-center rounded-md text-fg-secondary inset-ring inset-ring-(--color-border-primary) [&_svg]:size-5"
            >
              <BellIcon aria-hidden="true" />
              <Dot
                size={s}
                color="error"
                ring
                className="absolute top-sm right-sm"
              />
              <span className="sr-only">Thông báo mới, size {s}</span>
            </span>
          ))}
        </div>
      </Section>

      <Section
        id="install"
        title="Cài đặt"
        note="Badge cài kèm Dot. Cài riêng khi cần chấm đứng một mình."
      >
        <CodeBlock code={INSTALL} />
      </Section>

      <Section id="usage" title="Cách dùng">
        <CodeBlock code={CODE} />
        <PropsTable caption="Props của Dot" rows={PROPS} />
      </Section>

      <Section id="figma-diff" title="Khác Figma">
        <ul className="flex list-disc flex-col gap-xs pl-xl text-sm text-secondary">
          <li>
            Figma có hai component: Dot (size, color, showRing) và .Dot (size,
            style) nằm trong Badge, Tag, Select. Code gộp làm một.
          </li>
          <li>
            Trục <code className="font-mono">style</code> của .Dot thành{" "}
            <code className="font-mono">variant</code> (style trùng thuộc tính
            React); <code className="font-mono">showRing</code> thành{" "}
            <code className="font-mono">ring</code>.
          </li>
          <li>
            Khung 1 px quanh chấm của .Dot do component cha thêm (Badge dùng{" "}
            <code className="font-mono">p-px</code>).
          </li>
          <li>
            Quầng highlighted theo màu chấm (utility 100); Figma luôn là
            success.
          </li>
        </ul>
      </Section>

      <Section id="a11y" title="Trợ năng">
        <ul className="flex list-disc flex-col gap-xs pl-xl text-sm text-secondary">
          <li>
            Trang trí: aria-hidden. Nghĩa nằm ở chữ bên cạnh hoặc chữ ẩn
            (sr-only) cho chấm báo trên icon (WCAG 1.4.1).
          </li>
          <li>
            Chấm báo đổi liên tục: đặt aria-live=&quot;polite&quot; ở vùng chứa
            chữ.
          </li>
        </ul>
      </Section>
    </div>
  )
}
