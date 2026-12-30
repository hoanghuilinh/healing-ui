import Link from "next/link"

import { DocList } from "@/components/ComponentDoc"
import {
  CodeBlock,
  PropsTable,
  Section,
  StackedTable,
} from "@/components/DocSection"
import { DocsPage } from "@/components/DocsPage"
import { PageActions } from "@/components/PageActions"
import { FIGMA_MODES, FIGMA_STYLES, FIGMA_VARIABLES } from "@/lib/figma-names"
import { docMetadata } from "@/lib/page-metadata"
import { FIGMA_URL } from "@/lib/site"
import { Button } from "@/registry/healing/ui/button"

export const metadata = docMetadata("/docs/figma")

const LINK = "text-brand-secondary underline underline-offset-2"

const C = ({ children }: { children: string }) => (
  <code className="font-mono text-primary">{children}</code>
)

const NAME = { className: "text-primary tablet:w-[26%]" }
const CODE = { className: "font-mono text-secondary tablet:w-[37%]" }

const PROPS = [
  [
    "size, hierarchy, tone",
    <>
      Prop cùng tên: <C>{'<Button size="sm">'}</C>.
    </>,
    "",
  ],
  [
    "label, title, description",
    <>
      Nội dung đặt giữa hai thẻ, hoặc phần con mang tên đó: <C>CardTitle</C>,{" "}
      <C>AlertDescription</C>.
    </>,
    "",
  ],
  [
    "iconLeading, actions",
    <>
      Prop cùng tên: <C>{"iconLeading={<PlusIcon />}"}</C>.
    </>,
    "",
  ],
  [
    "showIconLeading, showBadge",
    "Thường không có prop: truyền nội dung thì hiện.",
    "",
  ],
  [
    "state = hover, focused, active",
    "Không có prop: component tự đổi khi trỏ chuột, đi phím Tab, nhấn.",
    "",
  ],
  [
    "state = disabled, loading",
    <>
      Prop <C>disabled</C>, <C>loading</C>.
    </>,
    "",
  ],
  [
    "breakpoint = desktop, mobile",
    "Không có prop: một component tự đổi theo bề rộng màn hình.",
    "",
  ],
] as const

const LAYERS = [
  ["Khung ngoài: nền", "--color-bg-primary", "bg-primary"],
  ["Khung ngoài: viền", "--color-border-secondary", "border border-secondary"],
  ["Khung ngoài: bo góc", "--radius-xl", "rounded-xl"],
  ["Khung ngoài: đệm", "--spacing-4xl", "p-4xl"],
  ["Khung ngoài: khe", "--spacing-3xl", "flex flex-col gap-3xl"],
  ["Khung ngoài: bóng", "Shadows/Base/shadow-xs", "shadow-xs"],
  ["Khung chữ: khe", "--spacing-xxs", "flex flex-col gap-xxs"],
  ["Tiêu đề: chữ", "Text md/Semibold", "text-md font-semibold"],
  ["Tiêu đề: màu", "--color-text-primary", "text-primary"],
  ["Mô tả: chữ", "Text sm/Regular", "text-sm"],
  ["Mô tả: màu", "--color-text-tertiary", "text-tertiary"],
  ["Hàng nút: khe", "--spacing-xl", "flex gap-xl"],
  [
    "Nút phụ",
    "size=sm, hierarchy=secondary",
    '<Button size="sm" hierarchy="secondary">',
  ],
] as const

const EXAMPLE = `import { Button } from "@/components/ui/button"

export function TrialNotice() {
  return (
    <section className="flex flex-col gap-3xl rounded-xl border border-secondary bg-primary p-4xl shadow-xs">
      <div className="flex flex-col gap-xxs">
        <h3 className="text-md font-semibold text-primary">
          Your free trial ends in 7 days
        </h3>
        <p className="text-sm text-tertiary">
          Upgrade now to keep your projects, files and team in one place.
        </p>
      </div>
      <div className="flex gap-xl">
        <Button size="sm" hierarchy="secondary">
          Dismiss
        </Button>
        <Button size="sm">Upgrade plan</Button>
      </div>
    </section>
  )
}`

const PROMPT = `Dựng khung này bằng Healing UI: <link tới khung trong Figma>

Mô tả của mỗi component trong khung có dòng Code. Mở link đó, đọc
docs, rồi dùng đúng component ấy; đừng chép mã mẫu Figma đưa ra.
Lớp không phải component: đổi tên biến thành class theo
https://healing-ui.vercel.app/docs/figma.md.`

export default function FigmaPage() {
  return (
    <DocsPage path="/docs/figma" className="max-w-(--paragraph-max-width)">
      <header className="flex flex-col gap-md">
        <h1 className="text-display-sm font-semibold">Figma</h1>
        <p className="text-lg text-tertiary">
          Thư viện Figma và mã dùng chung tên component, thuộc tính, token.
          Trang này chỉ cách đọc một bản thiết kế rồi dựng lại bằng đúng
          component và class.
        </p>
        <PageActions />
      </header>

      <Section id="find" title="Tìm component">
        <DocList>
          <li>
            Từ Figma: chọn component, dòng <C>Code</C> trong phần mô tả là link
            tới trang docs hay block của nó.
          </li>
          <li>
            Từ docs: dòng Nguồn ở đầu trang component mở đúng chỗ trong{" "}
            <a href={FIGMA_URL} className={LINK}>
              file Figma
            </a>
            . Cần tài khoản có quyền xem file.
          </li>
          <li>
            Tên hai bên khác nhau thì gõ tên trong Figma vào ô tìm: Nav item ra{" "}
            <Link href="/docs/components/sidebar" className={LINK}>
              Sidebar
            </Link>
            , Base dialog ra{" "}
            <Link href="/docs/components/dialog" className={LINK}>
              Dialog
            </Link>
            .
          </li>
        </DocList>
      </Section>

      <Section
        id="props"
        title="Thuộc tính thành prop"
        note="Phần lớn cùng tên, cùng giá trị. Bảng này ghi cách đọc từng loại."
      >
        <PropsTable
          caption="Thuộc tính trong Figma và cách viết trong mã"
          heads={["Trong Figma", "Trong mã"]}
          rows={PROPS}
        />
        <p className="text-sm text-secondary">
          Component nào khác bản Figma thì trang của nó có mục Khác Figma.
        </p>
      </Section>

      <Section
        id="variables"
        title="Biến thành class"
        note="Dev Mode hiện biến bằng tên biến CSS trong mã, class đọc ra từ tên đó. Biến không có class riêng thì viết cả tên trong ngoặc."
      >
        <StackedTable
          caption="Biến trong Figma và class tương ứng"
          columns={[
            { head: "Loại", ...NAME },
            { head: "Biến", ...CODE },
            { head: "Class", ...CODE },
          ]}
          rows={FIGMA_VARIABLES.map(([kind, variable, classes]) => [
            variable,
            kind,
            variable,
            classes.join(", "),
          ])}
        />
        <p className="text-sm text-secondary">
          Đủ mọi biến kèm giá trị:{" "}
          <Link href="/docs/colors" className={LINK}>
            Colors
          </Link>
          ,{" "}
          <Link href="/docs/spacing" className={LINK}>
            Spacing
          </Link>
          ,{" "}
          <Link href="/docs/radius" className={LINK}>
            Radius
          </Link>
          .
        </p>
      </Section>

      <Section
        id="styles"
        title="Style thành class"
        note="Text style, effect style, gradient: tên style đọc ra tên class."
      >
        <StackedTable
          caption="Style trong Figma và class tương ứng"
          columns={[
            {
              head: "Style",
              className: "font-mono text-primary tablet:w-[45%]",
            },
            { head: "Class", className: "font-mono text-secondary" },
          ]}
          rows={FIGMA_STYLES.map((row) => [row[0], ...row])}
        />
        <p className="text-sm text-secondary">
          Xem mẫu:{" "}
          <Link href="/docs/typography" className={LINK}>
            Typography
          </Link>
          ,{" "}
          <Link href="/docs/shadows" className={LINK}>
            Shadows
          </Link>
          ,{" "}
          <Link href="/docs/gradients" className={LINK}>
            Gradients
          </Link>
          .
        </p>
      </Section>

      <Section
        id="modes"
        title="Mode thành thuộc tính HTML"
        note="Chọn mode cho một khung trong Figma giống đặt thuộc tính cho một thẻ: mọi thứ bên trong đổi theo."
      >
        <StackedTable
          caption="Collection, mode trong Figma và cách chọn trong mã"
          columns={[
            { head: "Collection", ...NAME },
            { head: "Mode", className: "text-secondary" },
            { head: "Trong mã", ...CODE },
          ]}
          rows={FIGMA_MODES.map((row) => [row[0], ...row])}
        />
        <p className="text-sm text-secondary">
          Cách dùng:{" "}
          <Link href="/docs/theming" className={LINK}>
            Theming
          </Link>
          . Collection 7. Content chỉ là chữ mẫu trong file, không sang mã.
        </p>
      </Section>

      <Section
        id="example"
        title="Ví dụ: từ khung tới mã"
        note="Khung lấy từ set Inline CTA. Bấm vào từng lớp ở Dev Mode thì thấy cột giữa."
      >
        <StackedTable
          caption="Từng lớp của khung và class tương ứng"
          columns={[
            { head: "Lớp", ...NAME },
            { head: "Dev Mode hiện", ...CODE },
            { head: "Trong mã", ...CODE },
          ]}
          rows={LAYERS.map((row) => [row[0], ...row])}
        />
        <div data-figma-example>
          <section className="flex flex-col gap-3xl rounded-xl border border-secondary bg-primary p-4xl shadow-xs">
            <div className="flex flex-col gap-xxs">
              <h3 className="text-md font-semibold text-primary" lang="en">
                Your free trial ends in 7 days
              </h3>
              <p className="text-sm text-tertiary" lang="en">
                Upgrade now to keep your projects, files and team in one place.
              </p>
            </div>
            <div className="flex gap-xl" lang="en">
              <Button size="sm" hierarchy="secondary">
                Dismiss
              </Button>
              <Button size="sm">Upgrade plan</Button>
            </div>
          </section>
        </div>
        <CodeBlock code={EXAMPLE} />
        <DocList>
          <li>
            Khung này có sẵn ở block{" "}
            <Link href="/blocks/inline-cta#inline-cta-02" className={LINK}>
              Inline CTA 02
            </Link>
            , kèm bản điện thoại: gặp set có link tới block thì cài block, không
            phải dựng lại.
          </li>
          <li>
            Viền trong Figma không chiếm chỗ, <C>border</C> của CSS thì có:
            khung trên cao hơn bản Figma 2 px.
          </li>
        </DocList>
      </Section>

      <Section
        id="assistants"
        title="Dùng với trợ lý AI"
        note="Trợ lý nối với máy chủ MCP của Figma thì đọc được tên biến, thuộc tính và dòng Code của từng component trong khung."
      >
        <p className="text-sm text-secondary">
          Cài theo{" "}
          <a
            href="https://developers.figma.com/docs/figma-mcp-server/"
            className={LINK}
          >
            hướng dẫn của Figma
          </a>
          , cài thêm{" "}
          <Link href="/docs/ai-assistants#skill" className={LINK}>
            skill Healing UI
          </Link>
          , rồi đưa link tới khung cần dựng:
        </p>
        <CodeBlock code={PROMPT} />
      </Section>
    </DocsPage>
  )
}
