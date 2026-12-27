// Các lựa chọn theme của trang Create và mã app/layout.tsx sinh ra từ đó. Tách khỏi ThemeCreator để scripts/docs-samples.ts
// kiểm được mã sinh ra ở mọi font.

export const BRANDS = {
  blue: "Blue",
  orange: "Orange",
  amber: "Amber",
  yellow: "Yellow",
  lime: "Lime",
  green: "Green",
  emerald: "Emerald",
  cyan: "Cyan",
  violet: "Violet",
  rose: "Rose",
}
/** Màu nền nút chính của từng brand (--color-brand-solid): ô chọn màu ở trang chủ và trang Create. */
export const BRAND_SOLID: Record<keyof typeof BRANDS, string> = {
  blue: "var(--color-blue-600)",
  orange: "var(--color-orange-700)",
  amber: "var(--color-amber-400)",
  yellow: "var(--color-yellow-400)",
  lime: "var(--color-lime-400)",
  green: "var(--color-green-700)",
  emerald: "var(--color-emerald-700)",
  cyan: "var(--color-cyan-700)",
  violet: "var(--color-violet-600)",
  rose: "var(--color-rose-600)",
}
export const NEUTRALS = {
  neutral: "Neutral",
  stone: "Stone",
  taupe: "Taupe",
  mist: "Mist",
  olive: "Olive",
}
export const RADII = { default: "Default", "ultra-rounded": "Ultra rounded" }
export const THEMES = { auto: "Theo máy", light: "Sáng", dark: "Tối" }
export const FONTS = {
  inter: "Inter",
  "m-plus-2": "M PLUS 2",
  "geist-mono": "Geist Mono",
  "tasa-orbiter": "TASA Orbiter",
  "mona-sans": "Mona Sans",
  archivo: "Archivo",
  fraunces: "Fraunces",
  onest: "Onest",
  "bricolage-grotesque": "Bricolage Grotesque",
}
// Google Fonts chưa có tập chữ tiếng Việt cho các bộ này.
export const NO_VIETNAMESE = ["tasa-orbiter", "onest", "geist-mono"]

export const AXES = {
  brand: BRANDS,
  neutral: NEUTRALS,
  radius: RADII,
  font: FONTS,
  theme: THEMES,
}
export type Axis = keyof typeof AXES
export type Choice = Record<Axis, string>
export const DEFAULTS: Choice = {
  brand: "blue",
  neutral: "neutral",
  radius: "default",
  font: "inter",
  theme: "auto",
}
export const NAMES = Object.keys(AXES) as Axis[]

export const changed = (choice: Choice) =>
  NAMES.filter((axis) => choice[axis] !== DEFAULTS[axis])

/** Mã app/layout.tsx cho lựa chọn: chỉ ghi trục khác mặc định; font khác Inter kèm phần nạp next/font. */
export function layoutCode(choice: Choice) {
  const attrs = changed(choice).map((axis) => `data-${axis}="${choice[axis]}"`)
  if (choice.font === "geist-mono" || choice.font === "inter") {
    const loader = choice.font === "inter" ? "Inter" : "Geist_Mono"
    return fontLayout([[loader, choice.font]], attrs)
  }
  const fonts: [string, string][] = [
    [
      FONTS[choice.font as keyof typeof FONTS].replaceAll(" ", "_"),
      choice.font,
    ],
  ]
  // Hai bộ này chỉ đổi font tiêu đề, thân bài vẫn là Inter.
  if (choice.font === "fraunces" || choice.font === "bricolage-grotesque")
    fonts.push(["Inter", "inter"])
  return fontLayout(fonts, attrs)
}

function fontLayout(fonts: [string, string][], attrs: string[]) {
  const name = (slug: string) =>
    slug.replace(/-(\w)/g, (_, c: string) => c.toUpperCase())
  const loads = fonts.map(
    ([loader, slug]) => `const ${name(slug)} = ${loader}({
  subsets: ["latin", "${NO_VIETNAMESE.includes(slug) ? "latin-ext" : "vietnamese"}"],
  variable: "--font-${slug}",
})`
  )
  const variables = fonts.map(([, slug]) => `${name(slug)}.variable`)
  const className =
    variables.length > 1
      ? `{\`${variables.map((v) => `\${${v}}`).join(" ")}\`}`
      : `{${variables[0]}}`
  // Vừa 80 cột thì một dòng, không thì mỗi thuộc tính một dòng, như Prettier.
  const props = ['lang="vi"', `className=${className}`, ...attrs]
  const line = `<html ${props.join(" ")}>`
  const html =
    line.length <= 76 ? line : `<html\n      ${props.join("\n      ")}\n    >`
  return `import { ${fonts.map(([loader]) => loader).join(", ")} } from "next/font/google"

import "./globals.css"

${loads.join("\n")}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    ${html}
      <body>{children}</body>
    </html>
  )
}`
}
