import { Section } from "@/components/DocSection"
import { DocsPage } from "@/components/DocsPage"
import { PageActions } from "@/components/PageActions"
import { readCssTokens } from "@/lib/css-tokens"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/radius")

// Đọc thẳng từ file token lúc build (radius.css sinh từ Figma 4.2 Radius, hai mode).
const DEFAULT = readCssTokens("radius.css", '[data-radius="default"]')
const ULTRA = new Map(
  readCssTokens("radius.css", '[data-radius="ultra-rounded"]').map(
    (t) => [t.name, t.value] as const
  )
)

const SEMANTIC = DEFAULT.filter((t) => /^--radius-[a-z0-9]+$/.test(t.name))
const COMPONENT = DEFAULT.filter(
  (t) => !t.name.startsWith("--radius-") && !t.name.startsWith("--avatar-")
)
const AVATAR = DEFAULT.filter((t) => t.name.startsWith("--avatar-"))

function Swatch({ name, value }: { name: string; value: string }) {
  return (
    <li className="flex flex-col gap-md">
      {/* Class sinh động không được Tailwind quét, nên mẫu dùng thẳng biến CSS. */}
      <span
        aria-hidden
        className="block size-20 border border-brand bg-brand-primary"
        style={{ borderRadius: `var(${name})` }}
      />
      <div className="flex flex-col">
        <code className="font-mono text-xs text-primary">
          rounded-{name.slice("--radius-".length)}
        </code>
        <span className="font-mono text-xs text-tertiary">{value}</span>
      </div>
    </li>
  )
}

function ComponentTable({
  caption,
  tokens,
}: {
  caption: string
  tokens: { name: string; value: string }[]
}) {
  return (
    <div
      tabIndex={0}
      className="relative overflow-x-auto print:overflow-visible"
    >
      <table className="w-full text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="text-tertiary">
          <tr className="border-b border-secondary">
            <th scope="col" className="py-sm pr-xl font-medium">
              Token
            </th>
            <th scope="col" className="py-sm pr-xl font-medium">
              default
            </th>
            <th scope="col" className="py-sm font-medium">
              ultra-rounded
            </th>
          </tr>
        </thead>
        <tbody>
          {tokens.map((t) => (
            <tr key={t.name} className="border-b border-secondary">
              <td className="py-sm pr-xl font-mono text-primary">{t.name}</td>
              <td className="py-sm pr-xl font-mono text-secondary">
                {t.value}
              </td>
              <td className="py-sm font-mono text-secondary">
                {ULTRA.get(t.name) ?? (
                  <span className="text-tertiary">như default</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function RadiusPage() {
  return (
    <DocsPage path="/docs/radius">
      <header className="flex flex-col gap-md">
        <h1 className="text-display-sm font-semibold">Radius</h1>
        <p className="max-w-(--paragraph-max-width) text-tertiary">
          Collection 4.2 Radius trong Figma, hai mode: default và ultra-rounded
          (nút, segmented control, FAB thành viên thuốc). Đổi mode bằng thuộc
          tính <code className="font-mono">data-radius</code> trên khung chứa.
          Trang đọc thẳng từ tokens.css lúc build.
        </p>
        <PageActions />
      </header>

      <Section
        id="scale"
        title="Thang radius"
        note="Dùng với rounded-: ví dụ rounded-md, rounded-xl. Giống nhau ở cả hai mode."
      >
        <ul className="grid grid-cols-2 gap-3xl tablet:grid-cols-4 desktop:grid-cols-7">
          {SEMANTIC.map((t) => (
            <Swatch key={t.name} name={t.name} value={t.value} />
          ))}
        </ul>
      </Section>

      <Section
        id="component"
        title="Radius của component"
        note="Component dùng token riêng để mode ultra-rounded đổi được hình nút mà không đụng thẻ, hộp thoại."
      >
        <ComponentTable caption="Token radius component" tokens={COMPONENT} />
      </Section>

      <Section
        id="avatar"
        title="Avatar"
        note="Avatar vuông bo góc: radius trong và radius viền ngoài (outer) theo từng size."
      >
        <ComponentTable caption="Token radius avatar" tokens={AVATAR} />
      </Section>
    </DocsPage>
  )
}
