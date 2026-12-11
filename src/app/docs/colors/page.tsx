import type { Metadata } from "next"

import { ThemeScope } from "@/components/ThemeScope"
import colorTokens from "@/lib/generated/color-tokens.json"
import contrast from "@/lib/generated/contrast.json"
import { CONTAINER } from "@/lib/site"
import { cn } from "@/registry/healing/lib/utils"

export const metadata: Metadata = { title: "Colors" }

type ColorToken = (typeof colorTokens)[number]

// Tỉ lệ thấp nhất của token trên mọi nền đã đo (pnpm tokens:contrast, 100 tổ hợp).
const worstByFg = new Map<string, (typeof contrast)[number]>()
for (const c of contrast) {
  const prev = worstByFg.get(c.fg)
  if (!prev || c.worst / c.min < prev.worst / prev.min) worstByFg.set(c.fg, c)
}

const MAIN_GROUPS = [
  "Text",
  "Foreground",
  "Border",
  "Background",
  "Focus ring",
  "Chart",
  "Alpha",
]
const CLASS_PREFIX: Record<string, string> = {
  Text: "text-",
  Foreground: "text-",
  Border: "border-",
  "Focus ring": "ring-",
}

function Swatch({ token }: { token: ColorToken }) {
  const ratio = worstByFg.get(token.name)
  const prefix = CLASS_PREFIX[token.group] ?? "bg-"
  return (
    <li className="flex items-center gap-lg">
      <span
        aria-hidden
        className="size-10 shrink-0 rounded-md border border-border-secondary"
        style={{ backgroundColor: `var(${token.cssVar})` }}
      />
      <div className="flex min-w-0 flex-col">
        <code className="text-xs truncate font-mono text-text-primary">
          {prefix}
          {token.name}
        </code>
        <span className="text-xs font-mono text-text-tertiary">
          {token.light} · {token.dark}
        </span>
        {ratio && (
          <span className="text-xs text-text-tertiary">
            Thấp nhất {ratio.worst.toFixed(2)}:1 trên {ratio.bg} (mốc{" "}
            {ratio.min}
            {ratio.known ? `, ${ratio.known}` : ""})
          </span>
        )}
      </div>
    </li>
  )
}

function Group({ title, tokens }: { title: string; tokens: ColorToken[] }) {
  return (
    <section className="flex flex-col gap-xl" aria-labelledby={`g-${title}`}>
      <h2 id={`g-${title}`} className="text-lg font-semibold">
        {title}{" "}
        <span className="text-sm font-normal text-text-tertiary">
          ({tokens.length})
        </span>
      </h2>
      <ul className="grid grid-cols-1 gap-xl tablet:grid-cols-2 desktop:grid-cols-3">
        {tokens.map((t) => (
          <Swatch key={t.name} token={t} />
        ))}
      </ul>
    </section>
  )
}

function NestedDemo() {
  const card =
    "flex flex-col gap-lg rounded-lg border border-border-secondary bg-bg-primary p-2xl text-text-primary"
  const chip =
    "w-fit rounded-md bg-bg-brand-solid px-lg py-xs text-sm font-medium text-text-on-brand-solid"
  return (
    <div data-brand="orange" data-testid="nest-1" className={card}>
      <p className="text-sm">data-brand=&quot;orange&quot;</p>
      <span className={chip}>Nút brand</span>
      <div data-neutral="stone" data-testid="nest-2" className={card}>
        <p className="text-sm text-text-secondary">
          + data-neutral=&quot;stone&quot;
        </p>
        <div data-theme="dark" data-testid="nest-3" className={card}>
          <p className="text-sm text-text-secondary">
            + data-theme=&quot;dark&quot;
          </p>
          <span className={chip}>Nút brand</span>
        </div>
      </div>
    </div>
  )
}

export default function ColorsPage() {
  const utility = colorTokens.filter((t) => t.group.startsWith("Utility "))
  return (
    <div className={cn(CONTAINER, "flex flex-col gap-6xl py-7xl")}>
      <header className="flex flex-col gap-md">
        <h1 className="text-display-sm font-semibold">Colors</h1>
        <p className="max-w-(--paragraph-max-width) text-text-tertiary">
          {colorTokens.length} màu semantic của collection 3. Color trong Figma.
          Mã hex ghi giá trị Sáng · Tối ở brand Blue, neutral Neutral; ô màu
          dùng biến CSS nên đổi theo chủ đề. Tỉ lệ tương phản lấy từ{" "}
          <code>pnpm tokens:contrast</code> (thấp nhất trên 10 brand × 5 neutral
          × sáng, tối).
        </p>
      </header>

      <section className="flex flex-col gap-xl" aria-labelledby="nest">
        <h2 id="nest" className="text-lg font-semibold">
          Đổi chủ đề trên một khung con
        </h2>
        <p className="text-sm max-w-(--paragraph-max-width) text-text-tertiary">
          Giống đặt mode trên frame trong Figma: thuộc tính data-brand,
          data-neutral, data-theme áp dụng cho mọi thứ bên trong, lồng nhiều cấp
          vẫn đúng.
        </p>
        <NestedDemo />
      </section>

      <ThemeScope>
        <div className="flex flex-col gap-6xl">
          {MAIN_GROUPS.map((g) => (
            <Group
              key={g}
              title={g}
              tokens={colorTokens.filter((t) => t.group === g)}
            />
          ))}
          <Group title="Utility" tokens={utility} />
        </div>
      </ThemeScope>
    </div>
  )
}
