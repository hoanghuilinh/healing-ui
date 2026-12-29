import Link from "next/link"
import {
  Children,
  cloneElement,
  Fragment,
  isValidElement,
  type ComponentProps,
  type ReactNode,
} from "react"

import { CodeBlock, InstallFirst, PropsTable, Section } from "@/components/DocSection"
import { ExamplesSection } from "@/components/ExamplesSection"
import { LabelsTable } from "@/components/LabelsTable"
import { PackageCommand } from "@/components/PackageCommand"
import { PageActions } from "@/components/PageActions"
import { ShadcnMap } from "@/components/ShadcnMap"
import type { ShadcnMapRow } from "@/lib/shadcn-map"
import { COMPONENTS } from "@/lib/generated/components"
import { COMPONENT_LABELS } from "@/lib/generated/labels"
import { TEMPLATE_SECTIONS } from "@/lib/template-sections"
import { Badge } from "@/registry/healing/ui/badge"

// Template trang component (CLAUDE.md A12), thứ tự cố định: mô tả tổng quan, Installation, Usage,
// Composition, Accessibility, so sánh với component dễ nhầm, Examples (demo từng biến thể), API Reference,
// Khác shadcn, Khác Figma. Mục không truyền thì không hiện. Mục lục "Trên trang này" lấy đúng các mục đang hiện;
// chỉ hiện từ 80rem (bằng --container-max-width-desktop), vì Figma chỉ có mốc tablet, desktop và ở 1024 px chỗ nội dung quá hẹp.

export type Status = "Planned" | "Aligned" | "Stable"

export type ApiPart = {
  /** Tên phần con trong code, ví dụ IconButtonGroupItem. */
  name: string
  rows: readonly (readonly [string, string, string])[]
  /** Tên hai cột khi bảng không phải props (mẫu AI Elements): bỏ cột Mặc định. */
  heads?: readonly [string, string]
}

const STATUS_COLOR = { Planned: "gray", Aligned: "blue", Stable: "success" } as const

/** Trang gồm nhiều file component: nhóm chữ của từng file. Các trang khác: nhóm trùng slug. */
const LABEL_GROUPS: Record<string, readonly string[]> = {
  "color-picker": ["color-picker", "color-picker-popover", "color-picker-modal"],
  chart: ["chart", "chart-legend-row"],
  "input-group": ["color-input"],
}

const LIST = "flex list-disc flex-col gap-xs pl-xl text-sm text-secondary"

export function DocList({ children }: { children: ReactNode }) {
  return <ul className={LIST}>{children}</ul>
}

/** Gắn vào mỗi ví dụ mã của chính nó (scripts/docs-build.ts rút từ trang docs). */
function withCode(examples: ReactNode, codes: Record<string, string>): ReactNode {
  return Children.map(examples, (child) => {
    if (!isValidElement(child)) return child
    if (child.type === Fragment)
      return withCode((child.props as { children?: ReactNode }).children, codes)
    if (child.type !== Section) return child
    const section = child.props as ComponentProps<typeof Section>
    return cloneElement(child, { code: codes[section.id] } as Partial<typeof section>)
  })
}

export async function ComponentDoc({
  slug,
  status,
  description,
  figmaNodeId,
  packages,
  parts,
  usage,
  composition,
  accessibility,
  comparison,
  examples,
  api,
  shadcnDiff,
  shadcnMap,
  figmaDiff,
}: {
  /** Slug trong bảng mapping: tên và tên khác lấy từ đó. */
  slug: string
  status: Status
  description: ReactNode
  /** Node của set trong Figma, dạng 16830-14762. Bỏ trống khi Figma không có set (bảng mapping ghi "không có"). */
  figmaNodeId?: string
  /** Gói registry cần cài khi khác slug, ví dụ Map chart có một gói cho mỗi bản đồ. */
  packages?: readonly string[]
  /** Mẫu ghép (AI Elements) không có gói riêng: cài các component này rồi chép mã ở Usage. */
  parts?: readonly string[]
  usage: string
  /** Cây phần con, dạng code. */
  composition?: string
  accessibility: ReactNode
  comparison?: ReactNode
  examples: ReactNode
  api: readonly ApiPart[]
  shadcnDiff?: ReactNode
  /** Bảng đổi cách viết shadcn sang Healing UI (src/lib/shadcn-map.ts), hiện dưới danh sách Khác shadcn. */
  shadcnMap?: readonly ShadcnMapRow[]
  figmaDiff?: ReactNode
}) {
  const entry = COMPONENTS.find((c) => c.slug === slug)
  if (!entry) throw new Error(`ComponentDoc: slug "${slug}" không có trong bảng mapping`)
  const shown: (keyof typeof TEMPLATE_SECTIONS)[] = [
    "installation",
    "usage",
    ...(composition ? (["composition"] as const) : []),
    "accessibility",
    ...(comparison ? (["comparison"] as const) : []),
    "examples",
    "api-reference",
    ...(shadcnDiff ? (["shadcn-diff"] as const) : []),
    ...(figmaDiff ? (["figma-diff"] as const) : []),
  ]
  const labelGroups = (LABEL_GROUPS[slug] ?? [slug]).filter((group) => COMPONENT_LABELS[group])
  const { default: codes } = (await import(`@/lib/generated/examples/${slug}.json`)) as { default: Record<string, string> }
  const figma = figmaNodeId && `https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=${figmaNodeId}`

  return (
    <div className="flex gap-4xl print:block">
      <article className="flex min-w-0 flex-1 flex-col gap-6xl py-7xl print:py-0">
        <header className="flex flex-col gap-md">
          <div className="flex flex-wrap items-center gap-md">
            <h1 className="text-display-sm font-semibold">{entry.name}</h1>
            <Badge color={STATUS_COLOR[status]}>{status}</Badge>
          </div>
          <div className="max-w-prose text-md text-tertiary">{description}</div>
          <div className="flex flex-col gap-xl">
            {entry.aliases.length > 0 && (
              <p className="text-sm text-tertiary">
                Tên khác: {entry.aliases.join(", ")}
              </p>
            )}
            <p className="text-sm text-tertiary">
              {figma ? (
                <>
                  Nguồn:{" "}
                  <a
                    className="text-brand-secondary underline underline-offset-2"
                    href={figma}
                  >
                    {entry.name}
                  </a>{" "}
                  trong Figma.
                </>
              ) : (
                "Figma không có hình riêng: dựng theo hành vi (APG, Base UI) và token."
              )}
            </p>
          </div>
          <PageActions />
        </header>

        <Section id="installation" title={TEMPLATE_SECTIONS.installation}>
          <PackageCommand
            command={`shadcn@latest add ${(packages ?? parts ?? [slug]).map((p) => `@healing/${p}`).join(" ")}`}
          />
          {parts && (
            <p className="text-sm text-tertiary">
              {entry.name} là mẫu ghép từ các component trên: cài xong, chép mã ở mục Usage rồi sửa theo dữ liệu của bạn.
            </p>
          )}
          <InstallFirst />
        </Section>

        <Section id="usage" title={TEMPLATE_SECTIONS.usage}>
          <CodeBlock code={usage} />
        </Section>

        {composition && (
          <Section
            id="composition"
            title={TEMPLATE_SECTIONS.composition}
            note="Các phần con và cách lồng nhau."
          >
            <CodeBlock code={composition} />
          </Section>
        )}

        <Section id="accessibility" title={TEMPLATE_SECTIONS.accessibility}>
          <DocList>{accessibility}</DocList>
        </Section>

        {comparison && (
          <Section
            id="comparison"
            title={TEMPLATE_SECTIONS.comparison}
            note="Component dễ nhầm và khi nào dùng cái nào."
          >
            <DocList>{comparison}</DocList>
          </Section>
        )}

        <ExamplesSection title={TEMPLATE_SECTIONS.examples}>{withCode(examples, codes)}</ExamplesSection>

        <Section id="api-reference" title={TEMPLATE_SECTIONS["api-reference"]}>
          {api.map((part) => (
            <div key={part.name} className="flex flex-col gap-md">
              {api.length > 1 && (
                <h3 className="font-mono text-md font-semibold">{part.name}</h3>
              )}
              <PropsTable caption={part.heads ? part.name : `Props của ${part.name}`} rows={part.rows} heads={part.heads} />
            </div>
          ))}
          {labelGroups.length > 0 && (
            <div className="flex flex-col gap-md">
              <h3 className="text-md font-semibold">Chữ có sẵn</h3>
              <p className="text-sm text-tertiary">
                Đổi ngôn ngữ hoặc từng chữ bằng{" "}
                <Link href="/docs/language" className="text-brand-secondary underline underline-offset-2">
                  LabelsProvider
                </Link>
                , nhóm{" "}
                {labelGroups.map((group, i) => (
                  <span key={group}>
                    {i > 0 && ", "}
                    <code className="font-mono text-primary">{group}</code>
                  </span>
                ))}
                . Chữ trong ngoặc nhọn là giá trị ghép vào lúc chạy.
              </p>
              {labelGroups.map((group) => (
                <LabelsTable key={group} component={group} />
              ))}
            </div>
          )}
        </Section>

        {shadcnDiff && (
          <Section id="shadcn-diff" title={TEMPLATE_SECTIONS["shadcn-diff"]}>
            <DocList>{shadcnDiff}</DocList>
            {shadcnMap && (
              <ShadcnMap caption={`Đổi cách viết shadcn sang Healing UI: ${entry.name}`} rows={shadcnMap} />
            )}
          </Section>
        )}

        {figmaDiff && (
          <Section id="figma-diff" title={TEMPLATE_SECTIONS["figma-diff"]}>
            <DocList>{figmaDiff}</DocList>
          </Section>
        )}
      </article>

      <nav
        aria-label="Trên trang này"
        data-page-toc=""
        className="sticky top-0 hidden h-svh w-44 shrink-0 py-7xl text-sm min-[80rem]:block print:hidden"
      >
        <p className="mb-md text-xs font-semibold text-tertiary">Trên trang này</p>
        <ul className="flex flex-col gap-sm">
          {shown.map((id) => (
            <li key={id}>
              <a href={`#${id}`} className="text-secondary hover:text-primary">
                {TEMPLATE_SECTIONS[id]}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
