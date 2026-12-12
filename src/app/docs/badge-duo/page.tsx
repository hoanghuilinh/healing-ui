import type { Metadata } from "next"

import { CodeBlock, PropsTable, Section } from "@/components/DocSection"
import { BADGE_DUO_COLORS, BadgeDuo } from "@/registry/healing/ui/badge-duo"

export const metadata: Metadata = { title: "Badge duo" }

const FIGMA =
  "https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13866-11440"

const PROPS = [
  ["label", "Phần trái, có màu, hiển thị viết hoa (bắt buộc)", ""],
  ["value", "Phần phải, nền trắng, font mono (bắt buộc)", ""],
  ["color", "brand · error · success · gray", "brand"],
] as const

const INSTALL = `npx shadcn add @healing/badge-duo`

const CODE = `import { BadgeDuo } from "@/components/ui/badge-duo"

<BadgeDuo label="Coverage" value="100%" />
<BadgeDuo label="Lỗi" value="3" color="error" />
<BadgeDuo label="Version" value="2.1.0" color="gray" />`

const EXAMPLES = [
  ["Coverage", "100%", "success"],
  ["Build", "passing", "brand"],
  ["Lỗi", "3", "error"],
  ["Version", "2.1.0", "gray"],
] as const

export default function BadgeDuoPage() {
  return (
    <div className="flex flex-col gap-6xl py-7xl">
      <header className="flex flex-col gap-md">
        <div className="flex flex-wrap items-center gap-md">
          <h1 className="text-display-sm font-semibold">Badge duo</h1>
          <span className="rounded-full border border-success-subtle bg-success-primary px-md py-xxs text-sm font-medium text-success-primary">
            Stable
          </span>
        </div>
        <p className="max-w-prose text-md text-tertiary">
          Badge hai phần: nhãn có màu và giá trị, chung một viền. Dùng cho cặp
          nhãn và giá trị ngắn. Tên khác: Split badge, Shield.
        </p>
        <p className="text-sm text-tertiary">
          Nguồn:{" "}
          <a
            className="text-brand-secondary underline underline-offset-2"
            href={FIGMA}
          >
            Badge duo
          </a>{" "}
          trong Figma.
        </p>
      </header>

      <Section
        id="color"
        title="Color"
        note="Nhãn nền utility 50, viền 200, chữ 700; gray nền 100, viền 300 để nhãn tách khỏi phần giá trị (nền bg-primary)."
      >
        <div className="flex flex-wrap items-center gap-xl">
          {BADGE_DUO_COLORS.map((c) => (
            <span key={c} className="flex items-center gap-sm text-sm">
              <BadgeDuo color={c} label="Label" value="100%" />
              {c}
            </span>
          ))}
        </div>
      </Section>

      <Section
        id="examples"
        title="Ví dụ"
        note="Một cỡ, cao 20 px. Giá trị dùng font mono cho số thẳng cột."
      >
        <div className="flex flex-wrap items-center gap-md">
          {EXAMPLES.map(([l, v, c]) => (
            <BadgeDuo key={l} label={l} value={v} color={c} />
          ))}
        </div>
      </Section>

      <Section id="install" title="Cài đặt">
        <CodeBlock code={INSTALL} />
      </Section>

      <Section id="usage" title="Cách dùng">
        <CodeBlock code={CODE} />
        <PropsTable caption="Props của BadgeDuo" rows={PROPS} />
      </Section>

      <Section id="figma-diff" title="Khác Figma">
        <ul className="flex list-disc flex-col gap-xs pl-xl text-sm text-secondary">
          <li>
            Viền 1 px vẽ bằng outline lệch vào trong (Figma: stroke trong), nên
            chiều cao vẫn 20 px.
          </li>
          <li>
            Viết hoa bằng CSS (text style Uppercase/Text xs-Medium); chữ gốc
            giữ nguyên.
          </li>
        </ul>
      </Section>

      <Section id="a11y" title="Trợ năng">
        <ul className="flex list-disc flex-col gap-xs pl-xl text-sm text-secondary">
          <li>
            Hai phần đọc liền thành một cụm (Coverage 100%); không có phần trang
            trí.
          </li>
          <li>
            Viết hoa chỉ là kiểu chữ: trình đọc màn hình đọc chữ gốc, không đánh
            vần từng chữ cái.
          </li>
          <li>Màu nhãn chỉ bổ trợ, không mang nghĩa riêng (WCAG 1.4.1).</li>
        </ul>
      </Section>
    </div>
  )
}
