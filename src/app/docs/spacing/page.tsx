import type { Metadata } from "next"

import { Section } from "@/components/DocSection"
import { readCssTokens, resolveToken, type CssToken } from "@/lib/css-tokens"

export const metadata: Metadata = { title: "Spacing" }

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
    <div tabIndex={0} className="relative overflow-x-auto">
      <table className="w-full text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="text-tertiary">
          <tr className="border-b border-secondary">
            <th scope="col" className="py-sm pr-xl font-medium">
              Token
            </th>
            <th scope="col" className="py-sm pr-xl font-medium">
              Class
            </th>
            <th scope="col" className="py-sm pr-xl font-medium">
              Giá trị
            </th>
            <th scope="col" className="w-1/3 py-sm font-medium">
              <span className="sr-only">Mẫu</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {tokens.map((t) => (
            <tr key={t.name} className="border-b border-secondary align-middle">
              <td className="py-sm pr-xl font-mono whitespace-nowrap text-primary">
                {t.name}
              </td>
              <td className="py-sm pr-xl font-mono whitespace-nowrap text-secondary">
                {cls(t.name)}
              </td>
              <td className="py-sm pr-xl font-mono whitespace-nowrap text-secondary">
                {px(t)}
                {ref(t) ? (
                  <span className="text-tertiary"> ({ref(t)})</span>
                ) : null}
              </td>
              <td className="py-sm">
                {/* Class sinh động không được Tailwind quét, nên mẫu dùng thẳng biến CSS. */}
                <span
                  aria-hidden
                  className="relative block overflow-hidden"
                  style={{
                    height:
                      bar === "width" ? "var(--spacing-xl)" : `var(${t.name})`,
                  }}
                >
                  <span
                    className="absolute top-0 left-0 rounded-xs bg-brand-solid"
                    style={
                      bar === "width"
                        ? {
                            width: `var(${t.name})`,
                            height: "var(--spacing-xl)",
                          }
                        : { width: `var(${t.name})`, height: `var(${t.name})` }
                    }
                  />
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function SpacingPage() {
  return (
    <div className="flex flex-col gap-6xl py-7xl">
      <header className="flex flex-col gap-md">
        <h1 className="text-display-sm font-semibold">Spacing</h1>
        <p className="max-w-(--paragraph-max-width) text-tertiary">
          Collection 4. Dimension trong Figma (4.1 Spacing, 4.3 Width, 4.4
          Size). Component chỉ dùng tên ngữ nghĩa (p-md, gap-xl), không dùng số
          gốc. Trang đọc thẳng từ tokens.css lúc build.
        </p>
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
        note="Cỡ icon @healing-icons/react. Nút 2xs, xs dùng 16 px; từ sm dùng 20 px."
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
        note="Bề rộng tối đa của khối nội dung, hộp thoại, menu. Thanh mẫu bị cắt theo bề rộng cột."
      >
        <TokenTable
          caption="Token width"
          tokens={WIDTH}
          cls={(n) => `max-w-(${n})`}
          bar="width"
        />
      </Section>
    </div>
  )
}
