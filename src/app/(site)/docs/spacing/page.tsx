import { Section, StackedTable } from "@/components/DocSection"
import { DocsPage } from "@/components/DocsPage"
import { PageActions } from "@/components/PageActions"
import { readCssTokens, resolveToken, type CssToken } from "@/lib/css-tokens"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/spacing")

// Đọc thẳng từ file token lúc build: đổi biến trong Figma, chạy tokens:build là trang đổi theo.
const PRIMITIVES = readCssTokens("primitives.css")
const DIMENSION = readCssTokens("dimension.css")
const ALL = new Map(
  [...PRIMITIVES, ...DIMENSION].map((t) => [t.name, t.value] as const)
)

const SEMANTIC = DIMENSION.filter((t) => /^--spacing-[a-z0-9]+$/.test(t.name))
const CONTROL = DIMENSION.filter((t) => t.name.startsWith("--control-height-"))
const ICON = DIMENSION.filter((t) => t.name.startsWith("--icon-size-"))
const WIDTH = DIMENSION.filter((t) => t.name.startsWith("--width-"))

const px = (t: CssToken) => resolveToken(t.value, ALL)
const ref = (t: CssToken) =>
  t.value.startsWith("var(") ? t.value.slice(4, -1) : ""

// Màn hẹp: tên và giá trị một dòng, class dòng dưới, thanh mẫu dòng cuối.
const COLUMNS = [
  {
    head: "Token",
    className: "font-mono text-primary tablet:whitespace-nowrap",
  },
  {
    head: "Class",
    className:
      "font-mono text-secondary max-tablet:col-span-full max-tablet:row-start-2 tablet:whitespace-nowrap",
  },
  {
    head: "Giá trị",
    className:
      "font-mono whitespace-nowrap text-secondary max-tablet:text-right",
  },
  { head: "Mẫu", className: "tablet:w-1/3 max-tablet:col-span-full" },
]

function TokenTable({
  caption,
  tokens,
  cls,
  bar,
}: {
  caption: string
  tokens: CssToken[]
  cls: (name: string) => string
  bar: "width" | "square"
}) {
  return (
    <StackedTable
      caption={caption}
      columns={COLUMNS}
      rowClassName="align-middle max-tablet:grid max-tablet:grid-cols-[minmax(0,1fr)_auto] max-tablet:gap-x-xl"
      rows={tokens.map((t) => [
        t.name,
        t.name,
        cls(t.name),
        <>
          {px(t)}
          {ref(t) ? <span className="text-tertiary"> ({ref(t)})</span> : null}
        </>,
        // Class sinh động không được Tailwind quét, nên mẫu dùng thẳng biến CSS.
        <span
          key="bar"
          aria-hidden
          className="relative block overflow-hidden"
          style={{
            height: bar === "width" ? "var(--spacing-xl)" : `var(${t.name})`,
          }}
        >
          <span
            className="absolute top-0 left-0 rounded-xs bg-brand-solid"
            style={{
              width: `var(${t.name})`,
              height: bar === "width" ? "var(--spacing-xl)" : `var(${t.name})`,
            }}
          />
        </span>,
      ])}
    />
  )
}

export default function SpacingPage() {
  return (
    <DocsPage path="/docs/spacing">
      <header className="flex flex-col gap-md">
        <h1 className="text-display-sm font-semibold">Spacing</h1>
        <p className="max-w-(--paragraph-max-width) text-tertiary">
          Collection 4. Dimension trong Figma (4.1 Spacing, 4.3 Width, 4.4
          Size). Component chỉ dùng tên ngữ nghĩa (p-md, gap-xl), không dùng số
          gốc. Trang đọc thẳng từ tokens.css lúc build.
        </p>
        <PageActions />
      </header>

      <Section
        id="spacing"
        title="Spacing"
        note="Khoảng cách, padding, gap. Dùng với p-, m-, gap-, space-: ví dụ gap-md, px-xl."
      >
        <TokenTable
          caption="Token spacing"
          tokens={SEMANTIC}
          cls={(n) => `p-${n.slice("--spacing-".length)}`}
          bar="width"
        />
      </Section>

      <Section
        id="control-height"
        title="Control height"
        note="Chiều cao chung của nút, ô nhập, select cùng size, để các control xếp cạnh nhau thẳng hàng."
      >
        <TokenTable
          caption="Token control height"
          tokens={CONTROL}
          cls={(n) => `h-(${n})`}
          bar="square"
        />
      </Section>

      <Section
        id="icon-size"
        title="Icon size"
        note="Cỡ icon @healing-icons/react. Nút 2xs, xs dùng 16 px; từ sm dùng 20 px. Icon đặt trong component thì component tự lo cỡ và màu; muốn màu khác thì đặt class màu ngay trên icon."
      >
        <TokenTable
          caption="Token icon size"
          tokens={ICON}
          cls={(n) => `size-(${n})`}
          bar="square"
        />
      </Section>

      <Section
        id="width"
        title="Width"
        note="Bề rộng của khối nội dung, hộp thoại, menu, cùng thang với Tailwind. Dùng với w-, min-w-, max-w-, basis-: ví dụ max-w-md. Thanh mẫu bị cắt theo bề rộng cột."
      >
        <TokenTable
          caption="Token width"
          tokens={WIDTH}
          cls={(n) => `max-w-${n.slice("--width-".length)}`}
          bar="width"
        />
      </Section>
    </DocsPage>
  )
}
