import type { Metadata } from "next"

import { ThemeScope } from "@/components/ThemeScope"
import effectTokens from "@/lib/generated/effect-tokens.json"
import { cn } from "@/registry/healing/lib/utils"

export const metadata: Metadata = { title: "Shadows" }

type EffectToken = (typeof effectTokens)[number]

const GROUPS = ["Shadow", "Focus ring", "Backdrop blur"]
const GROUP_NOTE: Record<string, string> = {
  Shadow:
    "Effect style Shadows/Base. Màu bóng gắn biến 3. Color nên đổi theo chủ đề. Ở chế độ tối bóng gần như không thấy (bóng tối trên nền tối, giống Figma): lớp nổi ở chế độ tối phân tách bằng viền border-secondary và nền sáng hơn, không dựa vào bóng.",
  "Focus ring":
    "Effect style Focus rings: khe 2 px lấy bg-primary của khung chứa, vòng 2 px màu focus-ring. Dùng với focus-visible:.",
  "Backdrop blur":
    "Effect style Backdrop blurs: làm mờ nội dung phía sau lớp nền trong suốt (overlay, glass).",
}

function Label({ token }: { token: EffectToken }) {
  return (
    <div className="flex min-w-0 flex-col">
      <code className="truncate font-mono text-xs text-primary">
        {token.className}
      </code>
      <span className="text-xs text-tertiary">{token.figma}</span>
    </div>
  )
}

function ShadowSwatch({ token }: { token: EffectToken }) {
  // Class sinh động không được Tailwind quét, nên mẫu dùng thẳng biến CSS.
  return (
    <li className="flex flex-col gap-lg">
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
    <section className="flex flex-col gap-xl" aria-labelledby="g-demo">
      <div className="flex flex-col gap-xs">
        <h2 id="g-demo" className="text-lg font-semibold">
          Focus trên phần tử thật
        </h2>
        <p className="text-sm text-tertiary">
          Hàng trên: bấm Tab để focus. Hàng dưới: luôn hiện vòng focus. Chỉ minh
          hoạ effect style, chưa phải component Button, Input.
        </p>
      </div>
      {row(true)}
      {row(false)}
    </section>
  )
}

function BlurSwatch({ token }: { token: EffectToken }) {
  return (
    <li className="flex flex-col gap-lg">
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

export default function ShadowsPage() {
  return (
    <div className="flex flex-col gap-6xl py-7xl">
      <header className="flex flex-col gap-md">
        <h1 className="text-display-sm font-semibold">Shadows</h1>
        <p className="max-w-(--paragraph-max-width) text-tertiary">
          {effectTokens.length} effect style có dòng Code trong Figma. Thứ tự
          lớp đã đảo cho CSS (Figma xếp từ dưới lên); blur bằng bán kính Figma
          chia 2, như Dev Mode.
        </p>
      </header>

      <ThemeScope>
        <div className="flex flex-col gap-6xl rounded-xl bg-secondary p-3xl">
          <FocusDemo />
          {GROUPS.map((g) => {
            const tokens = effectTokens.filter((t) => t.group === g)
            if (!tokens.length) return null
            const Swatch = g === "Backdrop blur" ? BlurSwatch : ShadowSwatch
            return (
              <section
                key={g}
                className="flex flex-col gap-xl"
                aria-labelledby={`g-${g}`}
              >
                <div className="flex flex-col gap-xs">
                  <h2 id={`g-${g}`} className="text-lg font-semibold">
                    {g}{" "}
                    <span className="text-sm font-normal text-tertiary">
                      ({tokens.length})
                    </span>
                  </h2>
                  <p className="text-sm text-tertiary">{GROUP_NOTE[g]}</p>
                </div>
                <ul className="grid grid-cols-1 gap-3xl tablet:grid-cols-2 desktop:grid-cols-4">
                  {tokens.map((t) => (
                    <Swatch key={t.cssVar} token={t} />
                  ))}
                </ul>
              </section>
            )
          })}
        </div>
      </ThemeScope>
    </div>
  )
}
