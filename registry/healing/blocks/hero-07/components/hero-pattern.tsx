import * as React from "react"

// Nền họa tiết của Hero header section (Figma Background pattern), vẽ gần đúng bằng CSS, mờ dần từ trên xuống theo hình elip
// (Figma _Background mask): grid-md (ô 96), grid-sm (ô 64), grid-dot (chấm 24), grid-check (ô vuông xen kẽ 96), tech-grid
// (chấm dày 8). Đặt trong section có relative isolate overflow-hidden. Chỉ là trang trí nên aria-hidden.

export type HeroPattern =
  "grid-md" | "grid-sm" | "grid-dot" | "grid-check" | "tech-grid"

/** Nền họa tiết, mờ dần từ trên xuống theo hình elip (Figma _Background mask). */
export function BackgroundPattern({ pattern }: { pattern: HeroPattern }) {
  const line = "var(--color-border-secondary)"
  const styles: Record<HeroPattern, React.CSSProperties> = {
    "grid-md": {
      backgroundImage: `linear-gradient(to right, ${line} 1px, transparent 1px), linear-gradient(to bottom, ${line} 1px, transparent 1px)`,
      backgroundSize: "96px 96px",
      backgroundPosition: "center top",
    },
    "grid-sm": {
      backgroundImage: `linear-gradient(to right, ${line} 1px, transparent 1px), linear-gradient(to bottom, ${line} 1px, transparent 1px)`,
      backgroundSize: "64px 64px",
      backgroundPosition: "center top",
    },
    "grid-dot": {
      backgroundImage:
        "radial-gradient(var(--color-border-primary) 1.5px, transparent 1.5px)",
      backgroundSize: "24px 24px",
    },
    "grid-check": {
      backgroundImage: `conic-gradient(var(--color-bg-secondary) 25%, transparent 0 50%, var(--color-bg-secondary) 0 75%, transparent 0)`,
      backgroundSize: "192px 192px",
      backgroundPosition: "center top",
    },
    "tech-grid": {
      backgroundImage:
        "radial-gradient(var(--color-border-primary) 1px, transparent 1px)",
      backgroundSize: "8px 8px",
    },
  }
  return (
    <div
      aria-hidden
      data-slot="hero-pattern"
      style={styles[pattern]}
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[960px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_0%,black,transparent)] desktop:h-[1440px]"
    />
  )
}
