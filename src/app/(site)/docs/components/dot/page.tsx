import BellIcon from "@healing-icons/react/outline/bell"

import { BadgeFamilyComparison } from "@/components/BadgeFamilyComparison"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { BADGE_COLORS } from "@/registry/healing/ui/badge-variants"
import { Dot } from "@/registry/healing/ui/dot"

export const metadata = docMetadata("/docs/components/dot")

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

const CODE = `import { Dot } from "@/components/ui/dot"

<Dot color="success" />
<Dot size="md" color="error" ring />
<Dot variant="outline" />
<Dot variant="highlighted" color="success" />`

export default function DotPage() {
  return (
    <ComponentDoc
      slug="dot"
      status="Stable"
      figmaNodeId="17189-48207"
      description={
        <p>
          Chấm trạng thái cạnh chữ (online, đang chạy), hoặc chấm báo trên icon.
          Luôn đi kèm chữ: màu không mang nghĩa một mình.
        </p>
      }
      usage={CODE}
      accessibility={
        <>
          <li>
                  Trang trí: aria-hidden. Nghĩa nằm ở chữ bên cạnh hoặc chữ ẩn
                  (sr-only) cho chấm báo trên icon (WCAG 1.4.1).
                </li>
                <li>
                  Chấm báo đổi liên tục: đặt aria-live=&quot;polite&quot; ở vùng chứa
                  chữ.
                </li>
        </>
      }
      comparison={<BadgeFamilyComparison current="dot" />}
      examples={
        <>
            <Section level={3}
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

            <Section level={3}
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

            <Section level={3}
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
                      className="absolute top-sm end-sm"
                    />
                    <span className="sr-only">Thông báo mới, size {s}</span>
                  </span>
                ))}
              </div>
            </Section>

        </>
      }
      api={[{ name: "Dot", rows: PROPS }]}
      figmaDiff={
        <>
          <li>
            Figma có hai component: Dot và{" "}
            <a
              className="text-brand-secondary underline underline-offset-2"
              href={FIGMA_BASE}
            >
              .Dot
            </a>
            ; code gộp thành một Dot.
          </li>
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
        </>
      }
    />
  )
}
