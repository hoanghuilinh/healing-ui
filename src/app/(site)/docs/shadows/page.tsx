import { Section } from "@/components/DocSection"
import { DocsPage } from "@/components/DocsPage"
import { PageActions } from "@/components/PageActions"
import { ThemeScope } from "@/components/ThemeScope"
import effectTokens from "@/lib/generated/effect-tokens.json"
import { docMetadata } from "@/lib/page-metadata"
import { cn } from "@/registry/healing/lib/utils"

export const metadata = docMetadata("/docs/shadows")

type EffectToken = (typeof effectTokens)[number]

function Label({ token }: { token: EffectToken }) {
  return (
    <div className="flex min-w-0 flex-col">
      <code className="font-mono text-xs wrap-anywhere text-primary">
        {token.className}
      </code>
      <span className="text-xs text-tertiary">{token.figma}</span>
    </div>
  )
}

function ShadowSwatch({ token }: { token: EffectToken }) {
  // Class sinh động không được Tailwind quét, nên mẫu dùng thẳng biến CSS.
  return (
    <li className="flex flex-col gap-lg print:break-inside-avoid">
      <span
        aria-hidden
        className="h-20 w-full rounded-lg bg-primary"
        style={{ boxShadow: `var(${token.cssVar})` }}
      />
      <Label token={token} />
    </li>
  )
}

// Mẫu focus trên phần tử thật. Hàng trên: bấm Tab để focus. Hàng dưới: luôn hiện vòng focus để xem tĩnh.
// Chỉ minh hoạ effect style, chưa phải component Button, Input của thư viện.
const DEMO_BUTTON =
  "h-(--control-height-sm) rounded-md px-lg text-sm font-semibold outline-none"
const DEMO_PRIMARY = cn(
  DEMO_BUTTON,
  "bg-brand-solid text-on-brand-solid shadow-xs-skeuomorphic"
)
const DEMO_SECONDARY = cn(
  DEMO_BUTTON,
  "border border-primary bg-primary text-secondary shadow-xs-skeuomorphic"
)
const DEMO_INPUT =
  "h-(--control-height-sm) w-48 rounded-md border bg-primary px-md text-sm text-primary outline-none placeholder:text-placeholder"

function FocusDemo() {
  const row = (live: boolean) => (
    <div className="flex flex-wrap items-center gap-xl">
      <button
        type="button"
        tabIndex={live ? undefined : -1}
        className={cn(
          DEMO_PRIMARY,
          live
            ? "focus-visible:shadow-focus-ring-shadow-xs-skeuomorphic"
            : "shadow-focus-ring-shadow-xs-skeuomorphic"
        )}
      >
        Primary
      </button>
      <button
        type="button"
        tabIndex={live ? undefined : -1}
        className={cn(
          DEMO_SECONDARY,
          live
            ? "focus-visible:shadow-focus-ring-shadow-xs-skeuomorphic"
            : "shadow-focus-ring-shadow-xs-skeuomorphic"
        )}
      >
        Secondary
      </button>
      <input
        aria-label={live ? "Ô nhập mẫu" : "Ô nhập mẫu (đang focus)"}
        placeholder="Ô nhập"
        tabIndex={live ? undefined : -1}
        className={cn(
          DEMO_INPUT,
          live
            ? "border-primary focus-visible:border-brand focus-visible:shadow-focus-ring-shadow-xs"
            : "border-brand shadow-focus-ring-shadow-xs"
        )}
      />
      <input
        aria-label={live ? "Ô nhập lỗi mẫu" : "Ô nhập lỗi mẫu (đang focus)"}
        aria-invalid
        placeholder="Ô nhập lỗi"
        tabIndex={live ? undefined : -1}
        className={cn(
          DEMO_INPUT,
          "border-error",
          live
            ? "focus-visible:shadow-focus-ring-error-shadow-xs"
            : "shadow-focus-ring-error-shadow-xs"
        )}
      />
    </div>
  )
  return (
    <Section
      id="demo"
      title="Focus trên phần tử thật"
      note="Hàng trên: bấm Tab để focus. Hàng dưới: luôn hiện vòng focus. Chỉ minh hoạ effect style, chưa phải component Button, Input."
    >
      {row(true)}
      {row(false)}
    </Section>
  )
}

function BlurSwatch({ token }: { token: EffectToken }) {
  return (
    <li className="flex flex-col gap-lg print:break-inside-avoid">
      <span
        aria-hidden
        className="relative flex h-20 w-full items-center justify-center overflow-hidden rounded-lg bg-(image:--gradient-brand-600-500-90deg)"
      >
        <span className="text-display-xs font-semibold text-on-brand-solid">
          Aa
        </span>
        <span
          className="absolute inset-y-md right-md left-1/2 rounded-md border border-(--color-alpha-white-40) bg-alpha-white-20"
          style={{ backdropFilter: `blur(var(${token.cssVar}))` }}
        />
      </span>
      <Label token={token} />
    </li>
  )
}

/** title là tên nhóm trong effect-tokens.json. */
function Group({
  id,
  title,
  note,
}: {
  id: string
  title: string
  note: string
}) {
  const tokens = effectTokens.filter((t) => t.group === title)
  const Swatch = title === "Backdrop blur" ? BlurSwatch : ShadowSwatch
  return (
    <Section id={id} title={title} count={tokens.length} note={note}>
      <ul className="grid grid-cols-1 gap-3xl tablet:grid-cols-2 desktop:grid-cols-4">
        {tokens.map((t) => (
          <Swatch key={t.cssVar} token={t} />
        ))}
      </ul>
    </Section>
  )
}

export default function ShadowsPage() {
  return (
    <DocsPage path="/docs/shadows">
      <header className="flex flex-col gap-md">
        <h1 className="text-display-sm font-semibold">Shadows</h1>
        <p className="max-w-(--paragraph-max-width) text-tertiary">
          {effectTokens.length} effect style có dòng Code trong Figma. Thứ tự
          lớp đã đảo cho CSS (Figma xếp từ dưới lên); blur bằng bán kính Figma
          chia 2, như Dev Mode.
        </p>
        <PageActions />
      </header>

      <ThemeScope>
        <div className="flex flex-col gap-6xl rounded-xl bg-secondary p-3xl">
          <FocusDemo />
          <Group
            id="shadow"
            title="Shadow"
            note="Effect style Shadows/Base. Màu bóng gắn biến 3. Color nên đổi theo chủ đề. Ở chế độ tối bóng gần như không thấy (bóng tối trên nền tối, giống Figma): lớp nổi ở chế độ tối phân tách bằng viền border-secondary và nền sáng hơn, không dựa vào bóng."
          />
          <Group
            id="focus-ring"
            title="Focus ring"
            note="Effect style Focus rings: khe 2 px lấy bg-primary của khung chứa, vòng 2 px màu focus-ring. Dùng với focus-visible:."
          />
          <Group
            id="backdrop-blur"
            title="Backdrop blur"
            note="Effect style Backdrop blurs: làm mờ nội dung phía sau lớp nền trong suốt (overlay, glass)."
          />
        </div>
      </ThemeScope>
    </DocsPage>
  )
}
