import type { Metadata } from "next"
import type { ReactNode } from "react"

import { BookmarkIcon } from "@healing-icons/react"

import { ThemeScope } from "@/components/ThemeScope"
import gradientTokens from "@/lib/generated/gradient-tokens.json"
import { cn } from "@/registry/healing/lib/utils"
import { IconButton } from "@/registry/healing/ui/icon-button"

export const metadata: Metadata = { title: "Gradients" }

type GradientToken = (typeof gradientTokens)[number]

const GROUPS = ["Brand", "Neutral", "Overlay", "Chung"]
const GROUP_NOTE: Record<string, string> = {
  Brand: "Màu gắn 1. Brand Scale: đổi theo data-brand.",
  Neutral: "Màu gắn 2. Neutral Scale: đổi theo data-neutral.",
  Overlay:
    "Đặt trên ảnh, video. Không đổi theo giao diện sáng, tối vì ảnh không đổi.",
  Chung:
    "Viền nền đậm của nút (style nút): trắng 12% xuống 0%, chỉ thấy trên nền đậm nên ô mẫu đặt trên bg-brand-solid.",
}
// Gradient trên ảnh: vẽ ở đúng chỗ dùng (ảnh sáng, chữ trắng, thẻ kính), kèm cách dùng.
const OVERLAY_USE: Record<string, { use: string; sample: ReactNode }> = {
  "--gradient-overlay-border": {
    use: "Viền sáng của nút kính (Button, Icon button hierarchy overlay). Component đã vẽ sẵn.",
    sample: (
      <IconButton
        hierarchy="overlay"
        icon={<BookmarkIcon />}
        accessibleLabel="Lưu ảnh"
        className="absolute top-xl right-xl"
      />
    ),
  },
  "--gradient-overlay-scrim": {
    use: "Sau chữ trắng đặt thẳng trên ảnh. Đệm trên 160 (pt-12xl) để chữ luôn nằm trên nền đen từ 60%.",
    sample: (
      <div className="absolute inset-x-0 bottom-0 bg-(image:--gradient-overlay-scrim) px-xl pt-12xl pb-xl text-white">
        <p className="text-md font-semibold">Đồi xanh buổi sớm</p>
        <p className="text-sm">Chữ trắng trên ảnh sáng</p>
      </div>
    ),
  },
  "--gradient-overlay-shade": {
    use: "Sau thẻ kính tối (bg-overlay-control). Không đặt chữ thẳng lên gradient này.",
    sample: (
      <div className="absolute inset-x-0 bottom-0 bg-(image:--gradient-overlay-shade) px-lg pt-7xl pb-lg">
        <div className="rounded-xl bg-overlay-control p-xl text-white ring-1 ring-(--color-border-overlay-card) backdrop-blur-lg ring-inset">
          <p className="text-md font-semibold">Đồi xanh buổi sớm</p>
          <p className="text-sm">Chữ trong thẻ kính tối</p>
        </div>
      </div>
    ),
  },
}

function OverlaySwatch({ token }: { token: GradientToken }) {
  const { use, sample } = OVERLAY_USE[token.cssVar]
  return (
    <li className="flex flex-col gap-md">
      <div className="relative h-60 w-full overflow-hidden rounded-md bg-[url(/examples/landscape.svg)] bg-cover bg-center">
        {sample}
      </div>
      <div className="flex min-w-0 flex-col">
        <code className="truncate font-mono text-xs text-primary">
          {token.cssVar}
        </code>
        <span className="text-xs text-tertiary">{token.figma}</span>
        <span className="mt-xs text-xs text-secondary">{use}</span>
      </div>
    </li>
  )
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
        <code className="truncate font-mono text-xs text-primary">
          {token.cssVar}
        </code>
        <span className="text-xs text-tertiary">{token.figma}</span>
      </div>
    </li>
  )
}

export default function GradientsPage() {
  return (
    <div className="flex flex-col gap-6xl py-7xl">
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
                  {tokens.map((t) =>
                    g === "Overlay" ? (
                      <OverlaySwatch key={t.cssVar} token={t} />
                    ) : (
                      <Swatch key={t.cssVar} token={t} />
                    )
                  )}
                </ul>
              </section>
            )
          })}
        </div>
      </ThemeScope>
    </div>
  )
}
