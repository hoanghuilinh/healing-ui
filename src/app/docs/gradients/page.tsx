import type { Metadata } from "next"

import { ThemeScope } from "@/components/ThemeScope"
import gradientTokens from "@/lib/generated/gradient-tokens.json"
import { CONTAINER } from "@/lib/site"
import { cn } from "@/registry/healing/lib/utils"

export const metadata: Metadata = { title: "Gradients" }

type GradientToken = (typeof gradientTokens)[number]

const GROUPS = ["Brand", "Neutral", "Chung"]
const GROUP_NOTE: Record<string, string> = {
  Brand: "Màu gắn 1. Brand Scale: đổi theo data-brand.",
  Neutral: "Màu gắn 2. Neutral Scale: đổi theo data-neutral.",
  Chung:
    "Viền nền đậm của nút (style nút): trắng 12% xuống 0%, chỉ thấy trên nền đậm nên ô mẫu đặt trên bg-brand-solid.",
}

function Swatch({ token }: { token: GradientToken }) {
  // Gradient trong suốt (viền skeuomorphic) chỉ thấy trên nền đậm.
  const onSolid = token.group === "Chung"
  return (
    <li className="flex flex-col gap-md">
      <span
        aria-hidden
        className={cn(
          "h-20 w-full rounded-md border border-secondary",
          onSolid && "bg-brand-solid"
        )}
        style={{ backgroundImage: `var(${token.cssVar})` }}
      />
      <div className="flex min-w-0 flex-col">
        <code className="text-xs truncate font-mono text-primary">
          {token.cssVar}
        </code>
        <span className="text-xs text-tertiary">{token.figma}</span>
      </div>
    </li>
  )
}

export default function GradientsPage() {
  return (
    <div className={cn(CONTAINER, "flex flex-col gap-6xl py-7xl")}>
      <header className="flex flex-col gap-md">
        <h1 className="text-display-sm font-semibold">Gradients</h1>
        <p className="max-w-(--paragraph-max-width) text-tertiary">
          {gradientTokens.length} paint style gradient có dòng Code trong Figma
          (<code>Gradient/&lt;tên&gt;</code> thành{" "}
          <code>--gradient-&lt;tên&gt;</code>). Dùng trong class:{" "}
          <code>bg-(image:--gradient-brand-600-500-90deg)</code>.
        </p>
      </header>

      <ThemeScope>
        <div className="flex flex-col gap-6xl">
          {GROUPS.map((g) => {
            const tokens = gradientTokens.filter((t) => t.group === g)
            if (!tokens.length) return null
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
                <ul className="grid grid-cols-1 gap-xl tablet:grid-cols-2 desktop:grid-cols-3">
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
