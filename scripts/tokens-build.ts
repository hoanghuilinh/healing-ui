// pnpm tokens:build: tokens/*.json -> registry/healing/tokens/*.css và registry/healing/lib/cn-config.ts.
// Theo docs/tokens-plan.md mục 3, 4, 6. Tên biến CSS lấy từ Code syntax (Web) trong Figma; thiếu thì dừng.
//
// Cách đổi chủ đề:
// - Sáng, tối: màu 3. Color viết bằng light-dark(); thuộc tính color-scheme (.dark, [data-theme]) chọn vế.
// - Brand, neutral: khối 3. Color khai báo lại trên [data-brand], [data-neutral], [data-theme] để khung con
//   đổi chủ đề đúng như đặt mode trên frame trong Figma.
// - Radius, font: [data-radius], [data-font]. Breakpoint: media query, mobile trước.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { DISABLED, forcedColorsCss } from "./lib/forced-colors.ts"
import {
  loadTokens,
  resolveColor,
  splitAlias,
  toHex,
  type Collection,
  type ModeValue,
  type Token,
} from "./lib/tokens.ts"

const OUT = "registry/healing/tokens"
const CN_OUT = "registry/healing/lib/cn-config.ts"
const all = loadTokens()
const col = (slug: string): Collection => {
  const c = all.get(slug)
  if (!c) throw new Error(`Thiếu tokens/${slug}.json`)
  return c
}

// ---------- Kiểm tra đầu vào (tokens-plan mục 8) ----------
const errors: string[] = []
const bySyntax = new Map<string, Token>()
for (const c of all.values())
  for (const t of c.tokens.values()) {
    if (t.type === "boolean") continue // BOOLEAN không sang CSS (FB-5)
    if (!t.codeSyntax) errors.push(`Thiếu Code syntax: ${c.name} / ${t.path}`)
    else if (!/^--[a-z0-9-]+$/.test(t.codeSyntax))
      errors.push(`Code syntax sai dạng: ${t.codeSyntax}`)
    else if (bySyntax.has(t.codeSyntax))
      errors.push(`Code syntax trùng: ${t.codeSyntax}`)
    else bySyntax.set(t.codeSyntax, t)
  }

function target(alias: string): Token {
  const [slug, path] = splitAlias(alias)
  const t = all.get(slug)?.tokens.get(path)
  if (!t) throw new Error(`Alias trỏ tới biến không tồn tại: ${alias}`)
  return t
}

// Mode -> slug thuộc tính HTML. Mode mới chưa có ở đây thì dừng.
const MODE_SLUG: Record<string, Record<string, string>> = {
  brand: Object.fromEntries(
    col("brand").modes.map((m) => [m, m.toLowerCase()])
  ),
  neutral: Object.fromEntries(
    col("neutral").modes.map((m) => [m, m.toLowerCase()])
  ),
  radius: { Default: "default", "Ultra rounded": "ultra-rounded" },
  typography: Object.fromEntries(
    col("typography").modes.map((m) => [
      m,
      m.toLowerCase().replace(/\s+/g, "-"),
    ])
  ),
  tactile: Object.fromEntries(col("tactile").modes.map((m) => [m, m])),
}
const EXPECTED_MODES: Record<string, string[]> = {
  color: ["Light", "Dark"],
  breakpoint: ["Desktop", "Tablet", "Mobile"],
  radius: ["Default", "Ultra rounded"],
}
for (const [slug, modes] of Object.entries(EXPECTED_MODES))
  if (col(slug).modes.join() !== modes.join())
    errors.push(
      `${slug}: mode mới chưa có cách xuất (${col(slug).modes.join(", ")})`
    )

if (errors.length) {
  console.error(errors.join("\n"))
  process.exit(1)
}

// ---------- Giá trị ----------
const FONT_WEIGHT: Record<string, number> = {
  thin: 100,
  hairline: 100,
  extralight: 200,
  ultralight: 200,
  light: 300,
  regular: 400,
  normal: 400,
  book: 400,
  italic: 400,
  oblique: 400,
  medium: 500,
  semibold: 600,
  demibold: 600,
  bold: 700,
  extrabold: 800,
  ultrabold: 800,
  black: 900,
  heavy: 900,
}
function fontWeight(style: string, where: string): number {
  const key =
    style
      .toLowerCase()
      .replace(/italic|oblique/g, "")
      .replace(/[\s-]/g, "") || "regular"
  const n = FONT_WEIGHT[key]
  if (!n)
    throw new Error(`Không quy đổi được font weight "${style}" (${where})`)
  return n
}

const FONT_FALLBACK: Record<string, string> = {
  "font-family-mono":
    'ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace',
}
const SANS_FALLBACK =
  'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'

const fontSlug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")

const rem = (px: number) => `${+(px / 16).toFixed(4)}rem`

function unitFor(t: Token, n: number): string {
  const cs = t.codeSyntax!
  if (/^--(font-size|line-height)-/.test(cs)) return rem(n)
  if (/^--duration-/.test(cs)) return `${n}ms`
  if (/^--opacity-/.test(cs)) return `${n / 100}`
  if (n === 0) return "0"
  return `${n}px`
}

function value(t: Token, v: ModeValue): string {
  if (typeof v === "string" && v.startsWith("{"))
    return `var(${target(v).codeSyntax})`
  if (typeof v === "object") {
    const pct = +(v.alpha * 100).toFixed(2)
    return `color-mix(in srgb, var(${target(v.$alias).codeSyntax}) ${pct}%, transparent)`
  }
  if (typeof v === "number") return unitFor(t, v)
  if (typeof v === "boolean")
    throw new Error(`Biến BOOLEAN không sang CSS: ${t.codeSyntax}`)
  if (t.type === "color") return v.toLowerCase()
  // Móc --font-<tên>: app nạp font (next/font, @font-face tên băm) đặt biến này; không đặt thì dùng tên gốc.
  if (t.type === "fontFamily")
    return `var(--font-${fontSlug(v)}, "${v}"), ${FONT_FALLBACK[t.codeSyntax!.slice(2)] ?? SANS_FALLBACK}`
  if (/^--font-weight-/.test(t.codeSyntax!))
    return String(fontWeight(v, t.codeSyntax!))
  return v
}

const decl = (t: Token, v: string) => `  ${t.codeSyntax}: ${v};`
const block = (selector: string, lines: string[]) =>
  lines.length ? `${selector} {\n${lines.join("\n")}\n}\n` : ""
const header = (what: string) =>
  `/* Sinh bởi pnpm tokens:build từ tokens/*.json (Figma [HL] Design System). Không sửa tay. */\n/* ${what} */\n\n`

const files: Record<string, string> = {}
const tokensOf = (slug: string) =>
  [...col(slug).tokens.values()].filter((t) => t.type !== "boolean")
const only = (t: Token) => Object.values(t.modes)[0]

// 0. Primitives: hằng số, không sinh class.
files["primitives.css"] =
  header("0. Primitives") +
  block(
    ":root",
    tokensOf("primitives").map((t) => decl(t, value(t, only(t))))
  )

// 1. Brand, 2. Neutral: mỗi mode một khối; mode đầu là mặc định ở :root.
for (const slug of ["brand", "neutral"]) {
  const c = col(slug)
  files[`${slug}.css`] =
    header(`${c.name}: data-${slug}`) +
    c.modes
      .map((m, i) => {
        const sel = `[data-${slug}="${MODE_SLUG[slug][m]}"]`
        return block(
          i === 0 ? `:root, ${sel}` : sel,
          tokensOf(slug).map((t) => decl(t, value(t, t.modes[m])))
        )
      })
      .join("\n")
}

// 3. Color: một khối light-dark(), khai báo lại trên mọi phần tử đổi chủ đề.
const SEMANTIC_SCOPE = ":root, [data-theme], [data-brand], [data-neutral]"
const lightDark = (t: Token) => {
  const l = value(t, t.modes.Light)
  const d = value(t, t.modes.Dark)
  return l === d ? l : `light-dark(${l}, ${d})`
}
files["color.css"] =
  header(
    "3. Color: sáng, tối bằng color-scheme; khai báo lại để khung con đổi brand, neutral"
  ) +
  `:root, [data-theme="light"] {\n  color-scheme: light;\n}\n\n.dark, [data-theme="dark"] {\n  color-scheme: dark;\n}\n\n` +
  // Lúc in: next-themes ghi color-scheme vào style của <html>, nên phải !important.
  `/* Trên giấy luôn là giao diện sáng: chữ đậm trên nền trắng, không tốn mực. */\n@media print {\n  .dark, [data-theme="dark"] {\n    color-scheme: light !important;\n  }\n}\n\n` +
  block(
    SEMANTIC_SCOPE,
    tokensOf("color").map((t) => decl(t, lightDark(t)))
  )

// 4.1 Spacing, 4.3 Width, 4.4 Size, 4.5 Motion: một mode.
files["dimension.css"] =
  header("4.1 Spacing, 4.3 Width, 4.4 Size, 4.5 Motion") +
  block(
    ":root",
    ["spacing", "width", "size", "motion"].flatMap((s) =>
      tokensOf(s).map((t) => decl(t, value(t, only(t))))
    )
  )

// 4.2 Radius: data-radius.
{
  const c = col("radius")
  files["radius.css"] =
    header("4.2 Radius: data-radius") +
    c.modes
      .map((m, i) => {
        const sel = `[data-radius="${MODE_SLUG.radius[m]}"]`
        const toks = tokensOf("radius").filter(
          (t) => i === 0 || t.modes[m] !== t.modes[c.modes[0]]
        )
        return block(
          i === 0 ? `:root, ${sel}` : sel,
          toks.map((t) => decl(t, value(t, t.modes[m])))
        )
      })
      .join("\n")
}

// 5. Breakpoint: mobile ở :root, tablet và desktop bằng media query (chỉ biến khác mức trước).
{
  // Letter-spacing chữ Display theo cỡ chữ của từng mức, như text style Figma (Display md 36 trở lên -2%, 4xl 128 -2.5%,
  // 5xl 160 -3%, 7xl 248 -4%; sm 30, xs 24 bằng 0). Figma chưa có biến letter-spacing: bảng quét getLocalTextStylesAsync
  // 18/12/2026. Mobile dùng style nhỏ hơn (Display sm 30 cho tiêu đề md) nên tracking cũng theo cỡ chữ thật, không theo tên.
  const trackingFor = (px: number) => (px >= 248 ? -4 : px >= 160 ? -3 : px >= 128 ? -2.5 : px >= 36 ? -2 : 0)
  const trackingDecls = (list: Token[], m: string) =>
    list
      .filter((t) => t.codeSyntax?.startsWith("--font-size-display-"))
      .map((t) => `${t.codeSyntax!.replace("--font-size-", "--letter-spacing-")}: ${trackingFor(Number(t.modes[m])) / 100}em;`)
  const tablet = Number(only(bySyntax.get("--breakpoint-tablet")!))
  const desktop = Number(only(bySyntax.get("--breakpoint-desktop")!))
  const toks = tokensOf("breakpoint")
  const changed = (m: string, prev: string) =>
    toks.filter(
      (t) => JSON.stringify(t.modes[m]) !== JSON.stringify(t.modes[prev])
    )
  files["breakpoint.css"] =
    header(
      `5. Breakpoint: Mobile mặc định, Tablet từ ${tablet}px, Desktop từ ${desktop}px`
    ) +
    block(
      ":root",
      [...toks.map((t) => decl(t, value(t, t.modes.Mobile))), ...trackingDecls(toks, "Mobile").map((l) => "  " + l)]
    ) +
    `\n@media (width >= ${tablet}px) {\n` +
    block(
      ":root",
      [
        ...changed("Tablet", "Mobile").map((t) => "  " + decl(t, value(t, t.modes.Tablet))),
        ...trackingDecls(changed("Tablet", "Mobile"), "Tablet").map((l) => "    " + l),
      ]
    )
      .replace(/^/gm, "  ")
      .trimEnd() +
    `\n}\n\n@media (width >= ${desktop}px) {\n` +
    block(
      ":root",
      [
        ...changed("Desktop", "Tablet").map((t) => "  " + decl(t, value(t, t.modes.Desktop))),
        ...trackingDecls(changed("Desktop", "Tablet"), "Desktop").map((l) => "    " + l),
      ]
    )
      .replace(/^/gm, "  ")
      .trimEnd() +
    "\n}\n"
}

// 6. Typography: data-font. Font weight quy đổi tên style sang số (FB-4).
{
  const c = col("typography")
  // Bộ font dùng chung một font cho tiêu đề và thân bài thì tiêu đề trỏ về thân bài: dự án chỉ đổi --font-family-body là đổi cả hai.
  const sameFont = (t: Token, m: string) =>
    t.codeSyntax === "--font-family-display" && t.modes[m] === bySyntax.get("--font-family-body")!.modes[m]
  files["typography.css"] =
    header(
      "6. Typography: data-font. Font weight là số; biến *-italic cần thêm font-style: italic"
    ) +
    c.modes
      .map((m, i) => {
        const sel = `[data-font="${MODE_SLUG.typography[m]}"]`
        return block(
          i === 0 ? `:root, ${sel}` : sel,
          tokensOf("typography").map((t) => decl(t, sameFont(t, m) ? "var(--font-family-body)" : value(t, t.modes[m])))
        )
      })
      .join("\n") +
    `
/*
 * Từ dài không có dấu cách (email, đường dẫn, mã, tên tệp) xuống dòng thay vì tràn khỏi khung; chữ thường không đổi.
 * break-word chứ không phải anywhere: anywhere tính lại bề rộng nhỏ nhất nên cột bảng bị ép còn vài ký tự.
 */
@layer base {
  body {
    overflow-wrap: break-word;
  }
}
${touchText()}${typedNumbers()}`
}

/**
 * iPhone phóng to cả trang khi người dùng chạm vào ô có chữ dưới 16 px, rồi để nguyên như vậy nên trang tràn ngang. Cỡ xs và sm của
 * các ô dùng chữ 14 px. Khai báo lại biến ngay trên ô thì text-xs, text-sm của component lẫn của nơi dùng đều thành cỡ md (16/24) mà
 * không cần luật nào mạnh hơn; font-size và line-height lo cho ô lấy chữ của khung ngoài (1lh trong line-height là của khung ngoài).
 * Dòng phải cao 24: trình duyệt xén chữ ở mép dòng, dòng 20 làm mất dấu của chữ hoa như Ẩ, Ỗ. Theo loại con trỏ chứ không theo bề
 * rộng màn: iPhone xoay ngang rộng hơn 768 px vẫn phóng.
 */
function touchText() {
  const size = "max(16px, var(--font-size-text-md))"
  const leading = "var(--line-height-text-md)"
  const typed = [
    'input:where(:not([type="button"], [type="submit"], [type="reset"]))',
    "textarea",
    "select",
    '[contenteditable]:not([contenteditable="false"])',
  ]
  return `
/* Máy cảm ứng: chữ trong ô gõ được không nhỏ hơn 16 px, nếu không iPhone phóng to cả trang khi chạm vào ô. */
@layer base {
  @media (pointer: coarse) {
    ${typed.join(",\n    ")} {
      --font-size-text-xs: ${size};
      --font-size-text-sm: ${size};
      --line-height-text-xs: ${leading};
      --line-height-text-sm: ${leading};
      font-size: max(16px, 1em);
      line-height: max(${leading}, 1lh);
    }
  }
}
`
}

/**
 * Ở trang viết từ phải sang trái, ô nhập đảo dấu và các cụm số: gõ -5 thấy "5-", gõ số thẻ thấy bốn cụm ngược thứ tự, gõ tới dấu @ của
 * email thấy "@olivia". plaintext cho chữ trong ô tự chọn chiều theo chữ cái đầu tiên, không có chữ cái thì từ trái sang phải; chữ vẫn
 * đứng ở đầu ô như các ô khác. Số điện thoại thì chuẩn HTML đã cho viết từ trái sang phải và canh trái, Safari cũ chưa làm nên ghi lại.
 */
function typedNumbers() {
  const typed = [
    '[type="number"]',
    '[type="email"]',
    '[type="url"]',
    '[inputmode="numeric"]',
    '[inputmode="decimal"]',
  ]
  return `
/* Trang viết từ phải sang trái: số, email, đường dẫn gõ vào ô vẫn hiện đúng thứ tự đã gõ. */
@layer base {
  input[type="tel"]:not([dir]) {
    direction: ltr;
  }
  input:where(${typed.join(", ")}) {
    @variant rtl {
      text-align: right;
      &,
      &::placeholder {
        unicode-bidi: plaintext;
      }
    }
  }
}
`
}

// 4.7 Button: token cấp component, không sinh class; khai báo lại như 3. Color vì trỏ vào màu semantic.
// Từ 11/12/2026 (CS-012) cả collection nằm trong nhóm Archive (style nút dùng effect style chung),
// nên chỉ sinh file khi còn biến ngoài Archive.
const buttonTokens = tokensOf("button")
if (buttonTokens.length)
  files["components/button.css"] =
    header("4.7 Button: token cấp component, không sinh class") +
    block(
      SEMANTIC_SCOPE,
      buttonTokens.map((t) => decl(t, value(t, only(t))))
    )

// 4.6 Tactile: theo data-tactile-tone trên component.
{
  const c = col("tactile")
  files["components/tactile.css"] =
    header("4.6 Tactile: đặt data-tactile-tone trên component") +
    c.modes
      .map((m) =>
        block(
          `[data-tactile-tone="${MODE_SLUG.tactile[m]}"]`,
          tokensOf("tactile").map((t) => decl(t, value(t, t.modes[m])))
        )
      )
      .join("\n")
}

// ---------- Effect style (tokens-plan mục 5): tokens/styles/effects.json ----------
// Shadow: Figma xếp effect từ dưới lên, CSS box-shadow từ trên xuống, nên đảo thứ tự.
// Màu shadow là biến 3. Color: khai báo trong SEMANTIC_SCOPE để khung con đổi chủ đề vẫn đúng.
// Blur: bán kính Figma gấp đôi độ lệch chuẩn của CSS blur() (Dev Mode cũng chia 2).
type Dim = { value: number; unit: string }
type ShadowLayer = { color: string; offsetX: Dim; offsetY: Dim; blur: Dim; spread: Dim; inset: boolean }
type EffectToken = { name: string; code: string; type: "shadow" | "dimension"; value: ShadowLayer[] | Dim }
const EFFECTS_FILE = "tokens/styles/effects.json"
const effects: EffectToken[] = []
{
  const walk = (node: Record<string, unknown>, path: string[]) => {
    for (const [k, v] of Object.entries(node)) {
      if (k.startsWith("$") || !v || typeof v !== "object") continue
      const o = v as Record<string, unknown>
      if ("$value" in o) {
        const code = (o.$extensions as { "com.figma": { code: string } })["com.figma"].code
        effects.push({ name: [...path, k].join("/"), code, type: o.$type as EffectToken["type"], value: o.$value as EffectToken["value"] })
      } else walk(o, [...path, k])
    }
  }
  walk(JSON.parse(readFileSync(EFFECTS_FILE, "utf8")), [])
}
const px = (d: Dim) => (d.value === 0 ? "0" : `${+d.value.toFixed(2)}${d.unit}`)
const shadowCss = (layers: ShadowLayer[]) =>
  [...layers]
    .reverse()
    .map((l) => {
      const color =
        typeof l.color === "string" && l.color.startsWith("{")
          ? `var(${target(l.color).codeSyntax})`
          : l.color
      return `${l.inset ? "inset " : ""}${px(l.offsetX)} ${px(l.offsetY)} ${px(l.blur)} ${px(l.spread)} ${color}`
    })
    .join(", ")
const effectCss = (e: EffectToken) =>
  e.type === "shadow"
    ? shadowCss(e.value as ShadowLayer[])
    : px({ value: (e.value as Dim).value / 2, unit: "px" })
const effectSeen = new Set<string>()
for (const e of effects) {
  if (!/^--(shadow|blur)-[a-z0-9-]+$/.test(e.code)) throw new Error(`${e.name}: tên Code sai dạng ${e.code}`)
  if (effectSeen.has(e.code) || bySyntax.has(e.code)) throw new Error(`${e.name}: tên Code trùng ${e.code}`)
  effectSeen.add(e.code)
}
const shadowEffects = effects.filter((e) => e.type === "shadow")
const blurEffects = effects.filter((e) => e.type === "dimension")
files["effects.css"] =
  header("Effect style: shadow, focus ring (khai báo lại để khung con đổi chủ đề), backdrop blur") +
  block(SEMANTIC_SCOPE, shadowEffects.map((e) => `  ${e.code}: ${effectCss(e)};`)) +
  "\n" +
  block(":root", blurEffects.map((e) => `  ${e.code}: ${effectCss(e)};`))

// Dữ liệu cho trang docs Shadows: tên Figma, biến CSS, class Tailwind.
{
  const EFFECT_DOCS = "src/lib/generated/effect-tokens.json"
  mkdirSync(dirname(EFFECT_DOCS), { recursive: true })
  writeFileSync(
    EFFECT_DOCS,
    JSON.stringify(
      effects.map((e) => ({
        figma: e.name,
        group: e.type === "dimension" ? "Backdrop blur" : e.code.startsWith("--shadow-focus-ring") ? "Focus ring" : "Shadow",
        cssVar: e.code,
        className: e.type === "dimension" ? `backdrop-${e.code.slice(2)}` : e.code.slice(2),
        css: effectCss(e),
      })),
      null,
      2,
    ) + "\n",
  )
}

// ---------- Paint style gradient (AI Guide spec 1 mục 8): tokens/styles/gradients.json ----------
// Figma Gradient/<tên> có dòng Code --gradient-<tên>. Màu gắn biến thì khai báo trong SEMANTIC_SCOPE.
// max (tuỳ chọn) của một điểm màu: khoảng cách xa nhất tính từ mép bắt đầu. Paint style của Figma chỉ có phần trăm;
// trong code, khung cao hơn thì đoạn chuyển vẫn ngắn như max nên chữ dài không rơi vào vùng chưa đủ tối (overlay-scrim).
type GradientToken = {
  name: string
  code: string
  angle: number
  stops: { color: string; position: number; max?: string }[]
}
const GRADIENTS_FILE = "tokens/styles/gradients.json"
const gradients: GradientToken[] = []
if (existsSync(GRADIENTS_FILE)) {
  const walk = (node: Record<string, unknown>, path: string[]) => {
    for (const [k, v] of Object.entries(node)) {
      if (k.startsWith("$") || !v || typeof v !== "object") continue
      const o = v as Record<string, unknown>
      if ("$value" in o) {
        const ext = (o.$extensions as { "com.figma": { code: string; angle: number } })["com.figma"]
        gradients.push({ name: [...path, k].join("/"), code: ext.code, angle: ext.angle, stops: o.$value as GradientToken["stops"] })
      } else walk(o, [...path, k])
    }
  }
  walk(JSON.parse(readFileSync(GRADIENTS_FILE, "utf8")), [])
}
// #rrggbbaa -> rgb(r g b / a), cùng cách viết với dòng Code trong Figma.
const gradientColor = (c: string) => {
  if (c.startsWith("{")) return `var(${target(c).codeSyntax})`
  const m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})?$/i.exec(c)
  if (!m) throw new Error(`Màu gradient không đúng dạng: ${c}`)
  const [r, g, b] = [m[1], m[2], m[3]].map((x) => parseInt(x, 16))
  const a = m[4] === undefined ? 1 : +(parseInt(m[4], 16) / 255).toFixed(2)
  return a === 1 ? `rgb(${r} ${g} ${b})` : `rgb(${r} ${g} ${b} / ${a})`
}
const gradientStop = (s: GradientToken["stops"][number]) => {
  const at = `${+(s.position * 100).toFixed(2)}%`
  if (s.max !== undefined && !/^\d+px$/.test(s.max)) throw new Error(`max của điểm màu gradient phải là px: ${s.max}`)
  return `${gradientColor(s.color)} ${s.max ? `min(${at}, ${s.max})` : at}`
}
const gradientCss = (g: GradientToken) => `linear-gradient(${g.angle}deg, ${g.stops.map(gradientStop).join(", ")})`
for (const g of gradients) {
  if (!/^--gradient-[a-z0-9-]+$/.test(g.code)) throw new Error(`${g.name}: tên Code sai dạng ${g.code}`)
  if (effectSeen.has(g.code) || bySyntax.has(g.code)) throw new Error(`${g.name}: tên Code trùng ${g.code}`)
  effectSeen.add(g.code)
}
if (gradients.length) {
  const bound = (g: GradientToken) => g.stops.some((s) => s.color.startsWith("{"))
  const decls = (xs: GradientToken[]) => xs.map((g) => `  ${g.code}: ${gradientCss(g)};`)
  const themed = gradients.filter(bound)
  const fixed = gradients.filter((g) => !bound(g))
  files["gradients.css"] =
    header("Paint style gradient: Figma Gradient/<tên> có dòng Code --gradient-<tên>") +
    [themed.length ? block(SEMANTIC_SCOPE, decls(themed)) : "", fixed.length ? block(":root", decls(fixed)) : ""]
      .filter(Boolean)
      .join("\n")
}

// Dữ liệu cho trang docs Gradients: tên Figma, biến CSS, giá trị.
{
  const GRADIENT_DOCS = "src/lib/generated/gradient-tokens.json"
  mkdirSync(dirname(GRADIENT_DOCS), { recursive: true })
  writeFileSync(
    GRADIENT_DOCS,
    JSON.stringify(
      gradients.map((g) => ({
        figma: g.name,
        group: g.name.startsWith("Gradient/overlay-")
          ? "Overlay"
          : g.name.split("/").length > 2
            ? g.name.split("/")[1]
            : "Chung",
        cssVar: g.code,
        css: gradientCss(g),
      })),
      null,
      2,
    ) + "\n",
  )
}

// ---------- Lớp Tailwind (tokens-plan mục 4) ----------
// Màu sinh class: Colors/* (trừ bóng), Utility, Alpha. Nhóm Component colors còn lại là token cấp component (FB-3).
const isClassColor = (t: Token) =>
  /^Colors\/(Text|Border|Foreground|Background|Chart)\//.test(t.path) ||
  /^Colors\/Effects\/Focus rings\//.test(t.path) ||
  /^Component colors\/(Utility|Alpha)\//.test(t.path)
const classColors = tokensOf("color").filter(isClassColor)
// Tên class ngắn (C1, như Untitled UI): Text, Background, Border vào namespace riêng của Tailwind
// (--text-color-*, --background-color-*, --border-color-*) nên viết text-primary, bg-primary, border-primary.
// inline: class trỏ thẳng var(--color-text-primary), đổi chủ đề ở khung con vẫn đúng.
// fg, Chart, Focus ring, Utility, Alpha giữ --color-* (text-fg-primary, bg-utility-red-100, ring-focus-ring).
const NAMESPACE: [RegExp, string, string][] = [
  [/^Colors\/Text\//, "text-color", "--color-text-"],
  [/^Colors\/Background\//, "background-color", "--color-bg-"],
  [/^Colors\/Border\//, "border-color", "--color-border-"],
]
const namespaced: [string, string, Token][] = []
const paletteColors: Token[] = []
for (const t of classColors) {
  const hit = NAMESPACE.find(([re]) => re.test(t.path))
  if (!hit) {
    paletteColors.push(t)
    continue
  }
  const [, ns, prefix] = hit
  if (!t.codeSyntax!.startsWith(prefix))
    throw new Error(`${t.path}: Code syntax ${t.codeSyntax} không bắt đầu bằng ${prefix}`)
  namespaced.push([ns, t.codeSyntax!.slice(prefix.length), t])
}
// Class gợi ý cho trang docs: text-primary, bg-primary, border-primary, text-fg-primary, ring-focus-ring, bg-utility-red-100.
const classNameOf = (t: Token) => {
  const hit = namespaced.find(([, , x]) => x === t)
  const UTILITY: Record<string, string> = {
    "text-color": "text",
    "background-color": "bg",
    "border-color": "border",
  }
  if (hit) return `${UTILITY[hit[0]]}-${hit[1]}`
  const name = t.codeSyntax!.replace("--color-", "")
  if (/^Colors\/Foreground\//.test(t.path)) return `text-${name}`
  if (/^Colors\/Effects\/Focus rings\//.test(t.path)) return `ring-${name}`
  return `bg-${name}`
}
const defaults = {
  color: "Light",
  brand: col("brand").modes[0],
  neutral: col("neutral").modes[0],
}
const lightHex = (t: Token) =>
  toHex(resolveColor(all, "color", t.path, defaults))

const spacingNames = tokensOf("spacing")
  .map((t) => t.codeSyntax!)
  .filter((s) => s.startsWith("--spacing-"))
// Bề rộng theo tên (w-, min-w-, max-w-, basis-) lấy token Width của Figma, md = 448 px: đúng thang Tailwind và shadcn dùng cho các class
// này. Không khai báo thì Tailwind lấy token khoảng cách cùng tên, max-w-md thành 8 px; Figma chỉ cho token khoảng cách làm gap.
const widthNames = tokensOf("width")
  .map((t) => t.codeSyntax!)
  .filter((s) => s.startsWith("--width-"))
const radiusNames = tokensOf("radius")
  .map((t) => t.codeSyntax!)
  .filter((s) => s.startsWith("--radius-"))
// Cỡ chữ: --font-size-text-sm -> class text-sm, --font-size-display-sm -> text-display-sm.
const sizeNames = tokensOf("breakpoint")
  .map((t) => t.codeSyntax!)
  .filter((s) => s.startsWith("--font-size-"))
  .map((s) => s.replace("--font-size-", ""))
const textClass = (n: string) => n.replace(/^text-/, "")
const textNames = sizeNames.map(textClass)
const easeNames = tokensOf("motion")
  .map((t) => t.codeSyntax!)
  .filter((s) => s.startsWith("--easing-"))
const bp = (s: string) => `${Number(only(bySyntax.get(s)!))}px`

files["theme.css"] =
  header(
    "Lớp Tailwind: class sinh từ token. reference: biến đã khai báo ở file khác, ở đây chỉ để Tailwind biết tên"
  ) +
  `@theme reference {\n  --color-*: initial;\n  --radius-*: initial;\n` +
  paletteColors.map((t) => `  ${t.codeSyntax}: ${lightHex(t)};`).join("\n") +
  "\n" +
  spacingNames.map((s) => `  ${s}: var(${s});`).join("\n") +
  "\n" +
  radiusNames.map((s) => `  ${s}: var(${s});`).join("\n") +
  "\n}\n\n" +
  `@theme reference {\n  --shadow-*: initial;\n  --inset-shadow-*: initial;\n  --blur-*: initial;\n` +
  shadowEffects.map((e) => `  ${e.code}: ${effectCss(e)};`).join("\n") +
  "\n" +
  blurEffects.map((e) => `  ${e.code}: ${effectCss(e)};`).join("\n") +
  "\n}\n\n" +
  `@theme inline reference {\n` +
  namespaced
    .map(([ns, name, t]) => `  --${ns}-${name}: var(${t.codeSyntax});`)
    .join("\n") +
  "\n}\n\n" +
  `/* Giữ nghĩa của Tailwind cho class trùng tên token khoảng cách: max-w-md rộng 448 px, max-w-none không giới hạn, leading-none cao bằng cỡ chữ. */\n` +
  `@theme inline reference {\n` +
  ["width", "min-width", "max-width", "flex-basis"]
    .flatMap((ns) => widthNames.map((s) => `  --${ns}-${s.replace("--width-", "")}: var(${s});`))
    .join("\n") +
  `\n  --max-width-none: none;\n  --max-height-none: none;\n  --leading-none: 1;\n}\n\n` +
  `@theme inline {\n  --text-*: initial;\n` +
  sizeNames
    .map(
      (n) =>
        `  --text-${textClass(n)}: var(--font-size-${n});\n  --text-${textClass(n)}--line-height: var(--line-height-${n});` +
        (n.startsWith("display-") ? `\n  --text-${textClass(n)}--letter-spacing: var(--letter-spacing-${n});` : "")
    )
    .join("\n") +
  `\n  --font-sans: var(--font-family-body);\n  --font-body: var(--font-family-body);\n  --font-display: var(--font-family-display);\n  --font-mono: var(--font-family-mono);\n` +
  easeNames
    .map((s) => `  --ease-${s.replace("--easing-", "")}: var(${s});`)
    .join("\n") +
  "\n}\n\n" +
  `@theme {\n  --breakpoint-*: initial;\n  --breakpoint-tablet: ${bp("--breakpoint-tablet")};\n  --breakpoint-desktop: ${bp("--breakpoint-desktop")};\n}\n\n` +
  displayFont() +
  hoverOff() +
  scrollGutter() +
  printFrame() +
  dimOnce()

/**
 * Style "Display …" của Figma dùng font-family-display, style "Text …" dùng font-family-body: bộ font Fraunces, Bricolage Grotesque chỉ
 * đổi tiêu đề. Theme của Tailwind gắn được cỡ, cao dòng, giãn chữ vào text-*, không gắn được font, nên khai báo thêm @utility cùng tên.
 * :where() không thêm độ nặng: font-mono, font-body viết cùng chỗ vẫn thắng, đứng trước hay sau cũng vậy.
 */
function displayFont() {
  return (
    `/* Cỡ display dùng font tiêu đề, như style Display của Figma. */\n` +
    textNames
      .filter((n) => n.startsWith("display-"))
      .map((n) => `@utility text-${n} {\n  :where(&) {\n    font-family: var(--font-family-display);\n  }\n}\n`)
      .join("") +
    "\n"
  )
}

/**
 * Khung bị khoá mờ 50%, nút, ô chọn bên trong cũng khoá nên tự mờ thêm lần nữa, còn 25%: nhạt hơn hẳn phần chung quanh, trong khi
 * Figma làm mờ cả khung một lần. Khai báo @utility trùng tên class của Tailwind là cộng thêm luật cho class đó (như forced-colors.css),
 * nên mọi component và code của nơi dùng đều đúng mà không phải viết gì. opacity-50 không phải vì bị khoá thì giữ nguyên.
 * Phần bên trong khoá bằng màu (thẻ của Tag input, nút cộng trừ của Number input) cũng vậy: màu khoá chồng lên lớp mờ thì chữ chỉ còn
 * hơn một phần tư độ đậm, nên trong khung đã mờ các token màu khoá trả về màu thường.
 */
function dimOnce() {
  const pairs = [
    ["text-disabled", "text-secondary"],
    ["fg-disabled", "fg-quaternary"],
    ["bg-disabled-subtle", "bg-primary"],
    ["border-disabled-subtle", "border-primary"],
  ]
  for (const n of pairs.flat()) if (!bySyntax.has(`--color-${n}`)) throw new Error(`opacity-50 trỏ tới token không có: --color-${n}`)
  return `
/* Phần bị khoá nằm trong khung bị khoá đã mờ: không mờ thêm lần nữa, không đổi sang màu khoá. */
@utility opacity-50 {
  &:is(${DISABLED}, :has(> :disabled)) {
    opacity: var(--dim, 50%);
    & > * {
      --dim: 100%;
${pairs.map(([locked, rest]) => `      --color-${locked}: var(--color-${rest});`).join("\n")}
    }
  }
}
`
}

/**
 * Class scroll-gutter: chừa rãnh cho thanh cuộn tự vẽ (Scroll area) ngay từ khung hình đầu. Có cần rãnh hay không thì JavaScript
 * chỉ biết sau khi đo, lúc đó nội dung mới hẹp lại và phần bên dưới bị đẩy đi. Dòng thời gian theo cuộn của CSS chỉ chạy khi nội
 * dung dài hơn khung, nên hoạt ảnh hai đầu giống nhau dùng được như một câu hỏi "có tràn không".
 */
function scrollGutter() {
  return `
/* Vùng cuộn có thanh cuộn tự vẽ: chừa rãnh khi nội dung dài hơn khung. Dùng: scroll-gutter [--scroll-gutter-y:--spacing(3)]. */
@keyframes scroll-gutter-x {
  from, to {
    padding-bottom: var(--scroll-gutter-x, 0px);
  }
}
@keyframes scroll-gutter-y {
  from, to {
    padding-inline-end: var(--scroll-gutter-y, 0px);
  }
}
@utility scroll-gutter {
  @supports (animation-timeline: scroll()) {
    animation: scroll-gutter-x 1ms linear both, scroll-gutter-y 1ms linear both;
    animation-timeline: scroll(self x), scroll(self y);
  }
}
`
}

/**
 * Class print-frame, print-frame-body cho khung cuộn có chiều cao do nơi dùng đặt (khung chat, vùng cuộn, lịch, ngăn bên cạnh trang).
 * Khung cuộn bị mép tờ chia đôi thì Chrome in thiếu dòng cuối, in chồng phần đã cuộn lên phần sau: mặc định giữ nguyên một khối, in phần
 * đang thấy. Muốn in hết thì nơi dùng thêm print:h-auto cho khung, hay cho một khung bao ngoài: mọi khung bên trong mở theo.
 * data-print-fit (lib/print-scroll ghi "true" ngay trước khi in lúc khung không giấu gì): khung cao theo nội dung cũng mở như vậy.
 * flex-basis, min-height về auto: khung nằm trong cột được giãn thì Chrome coi chiều cao đo lúc chưa chia tờ là cố định, dòng cuối bị cắt.
 */
function printFrame() {
  const open = '&:is([class*="print:h-auto"], [class*="print:h-auto"] *, [data-print-fit="true"], [data-print-fit="true"] *)'
  return `
/*
 * Khung cuộn khi in: phần đang thấy, nguyên một khối. Khung đó hay một khung bao ngoài có class print:h-auto thì mở hết nội dung, chia được
 * sang nhiều tờ; khung có data-print-fit mà không giấu gì cũng vậy. Dùng: print-frame ở khung, print-frame-body ở vùng cuộn bên trong.
 * --print-scroll do lib/print-scroll ghi ngay trước khi in: trên giấy vùng đó không cuộn mà lùi nội dung lên đúng phần đã cuộn, khung vắt
 * qua hai tờ vẫn đúng thứ tự. contain: paint để phần khuất không được tính là nội dung: thiếu thì Chrome in thêm tờ trắng ở cuối.
 */
@utility print-frame {
  @media print {
    break-inside: avoid;
    ${open} {
      height: auto;
      min-height: auto;
      max-height: none;
      overflow: clip;
      break-inside: auto;
    }
  }
}
@utility print-frame-body {
  @media print {
    &[style*="--print-scroll"] {
      overflow: clip !important;
      contain: paint;
      &::before {
        content: "";
        display: block;
        margin-top: var(--print-scroll);
      }
    }
    ${open} {
      flex: none;
      height: auto;
      min-height: auto;
      max-height: none;
      overflow: visible !important;
      contain: none;
      &[style*="--print-scroll"]::before {
        content: none;
      }
    }
  }
}
`
}

/**
 * Class hover-off cho ô bị khoá hoặc chỉ đọc (data-disabled:hover-off): Figma không có trạng thái trỏ cho hai trạng thái đó.
 * Màu khi trỏ lấy lại màu thường ngay ở token, nên đúng cả khi ô đang lỗi, đang chọn mà không phải viết lại từng luật hover.
 * Chỉ gồm màu của ô nhập, icon phụ, Checkbox, Radio, Switch, nút trên ảnh. Nền của tab, mục danh sách lúc thường là trong suốt
 * nên các component đó tự viết data-disabled:hover:bg-transparent.
 */
function hoverOff() {
  const pairs = [
    ["fg-quaternary-hover", "fg-quaternary"],
    ["fg-tertiary-hover", "fg-tertiary"],
    ["border-control-hover", "border-control"],
    ["border-primary-hover", "border-primary"],
    ["border-error-hover", "border-error"],
    ["bg-tertiary-hover", "bg-tertiary"],
    ["bg-brand-control-hover", "bg-brand-control"],
    ["bg-error-solid-hover", "bg-error-solid"],
    ["bg-overlay-control-hover", "bg-overlay-control"],
    ["bg-overlay-control-pressed", "bg-overlay-control"],
    ["bg-overlay-control-light-hover", "bg-overlay-control-light"],
    ["bg-overlay-control-light-pressed", "bg-overlay-control-light"],
  ]
  for (const n of pairs.flat()) if (!bySyntax.has(`--color-${n}`)) throw new Error(`hover-off trỏ tới token không có: --color-${n}`)
  return (
    `/* Ô bị khoá hoặc chỉ đọc: trỏ vào không đổi màu. Dùng: data-disabled:hover-off. */\n@utility hover-off {\n` +
    pairs.map(([hover, rest]) => `  --color-${hover}: var(--color-${rest});`).join("\n") +
    `\n}\n`
  )
}

/**
 * Biến thể trạng thái, cùng tên cùng nghĩa với shadcn/tailwind.css: :where() không thêm độ nặng, nên hover:, disabled: và className
 * của nơi dùng vẫn thắng được. Để ở đây chứ không dựa vào file của shadcn: dự án chỉ có tokens.css thì Tailwind tự hiểu data-open:
 * thành [data-open], nặng hơn một bậc, và component ra kết quả khác.
 */
function variants() {
  const on = (name: string) => `[data-${name}]:not([data-${name}="false"])`
  const states: [string, string[]][] = [
    ...["open", "closed", "checked", "unchecked"].map((s): [string, string[]] => [s, [`[data-state="${s}"]`, on(s)]]),
    ["selected", ['[data-selected="true"]']],
    ["disabled", ['[data-disabled="true"]', on("disabled")]],
    ["active", ['[data-state="active"]', on("active")]],
    ...["horizontal", "vertical"].map((s): [string, string[]] => [s, [`[data-orientation="${s}"]`]]),
  ]
  return (
    states
      .map(([name, where]) => `@custom-variant data-${name} {\n${where.map((s) => `  &:where(${s})`).join(",\n")} {\n    @slot;\n  }\n}\n`)
      .join("\n") +
    `\n/* Tối: class .dark (next-themes) hoặc data-theme="dark" trên một khung con. Trên giấy thì không: trang in ra luôn ở giao diện sáng. */\n@custom-variant dark {\n  @media not print {\n    &:is(.dark *, [data-theme="dark"] *) {\n      @slot;\n    }\n  }\n}\n\n` +
    rtlVariant()
  )
}

/**
 * rtl: của Tailwind áp cả vào khung dir="ltr" nằm trong trang viết từ phải sang trái (khối mã, biểu đồ, trình phát video), vì bộ
 * chọn [dir="rtl"] * không biết khung ở giữa. :dir(rtl) thì đúng, nhưng khi dựng cho trình duyệt cũ hơn Chrome 120 nó bị đổi thành
 * :lang(ar), :lang(he)…, cũng không biết dir. Nên bớt ra phần nằm trong khung trái sang phải; khung phải sang trái nằm trong khung đó
 * (tooltip trong biểu đồ) thì lại tính vào.
 */
function rtlVariant() {
  const inside = (...dirs: string[]) => {
    const path = dirs.map((dir) => `[dir="${dir}"]`).join(" ")
    return `${path}, ${path} *`
  }
  const rtl = `:where(:dir(rtl), ${inside("rtl")})`
  const ltr = `:where(${inside("rtl", "ltr")}):not(:where(${inside("rtl", "ltr", "rtl")}))`
  return `/* Viết từ phải sang trái: theo dir gần nhất, nên khung dir="ltr" (khối mã, biểu đồ) trong trang tiếng Ả Rập không bị lật. */\n@custom-variant rtl (&${rtl}:not(${ltr}));\n\n`
}

/**
 * Kiểu nền của trang. Nằm trong @layer base nên luật cùng lớp trong globals.css (nạp sau) đổi được. Trỏ thẳng vào token, không qua
 * class alias (bg-background, border-border): globals.css của dự án có thể đang gán lại các tên đó.
 */
function baseLayer() {
  return `@layer base {
  * {
    border-color: var(--color-border-secondary);
    outline-color: --alpha(var(--color-focus-ring) / 50%);
  }
  body {
    background-color: var(--color-bg-primary);
    color: var(--color-text-primary);
  }
  /* Khung con chọn bộ font riêng thì chữ bên trong đổi theo: font thừa kế từ trang là giá trị đã tính xong, không tự đổi. */
  body, [data-font] {
    font-family: var(--font-family-body);
  }
  /*
   * Ô chữ của component: vài đoạn văn, danh sách trong một ô cách nhau một cỡ chữ, liên kết viết bằng thẻ a trần có gạch chân. Tailwind
   * bỏ hai kiểu đó của trình duyệt nên không đặt lại thì các đoạn dính liền, liên kết trông như chữ thường. Class đặt ở nơi dùng luôn
   * thắng; ô được nơi dùng xếp bằng flex, grid thì theo gap của nơi dùng.
   */
  :where([data-slot$="-description"], [data-slot="accordion-content"] > *, [data-slot="dialog-body"], [data-slot="trace-collapsible-content-inner"]):where(:not(.flex, .grid)) > :is(p, ul, ol) + :is(p, ul, ol) {
    margin-top: 1em;
  }
  :where([data-slot$="-description"], [data-slot="accordion-content"], [data-slot="alert-title"], [data-slot="field-error"], [data-slot="bubble-body"], [data-slot="message-body"], [data-slot="assistant-message-body"]) a:not([class]) {
    text-decoration-line: underline;
    text-underline-offset: 4px;
  }
  /* Trình duyệt bỏ màu nền khi in: ô đã chọn thành ô trống, bản đồ nhiệt và thanh tiến độ mất hết số liệu. */
  @media print {
    :root {
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    /*
     * Hộp thoại, ngăn kéo đang mở che cả trang: in riêng nó, vì trang phía sau vốn đang mờ. Đã đóng, hay khung mang class print:hidden,
     * thì in trang như thường.
     */
    body:has(> * > :is([data-slot="dialog-overlay"], [data-slot="drawer-overlay"])[data-open] ~ * > [data-open]:not(.print\\:hidden)) > :not([data-base-ui-portal]) {
      display: none !important;
    }
    /* Trình duyệt không có scrollbar-gutter (Safari trước 18.2): Base UI khoá trang cao đúng một màn hình khi có khung nổi, in ra chỉ còn một tờ. */
    [data-base-ui-scroll-locked] > body {
      position: static !important;
      width: auto !important;
      height: auto !important;
      overflow: visible !important;
    }
    /*
     * Khung cắt hay khung cuộn được mở hết trên giấy (print:h-auto): Chrome không cho khung như vậy cao thêm khi mép tờ đi qua nên mất
     * mấy dòng cuối, và in xong thì đưa chỗ đang cuộn trên màn hình về đầu. clip vẫn cắt theo góc bo mà không mắc hai lỗi đó.
     */
    [class*="print:h-auto"]:is([class~="overflow-hidden"], [class~="overflow-auto"], [class~="overflow-y-auto"], [class~="overflow-scroll"], [class~="overflow-y-scroll"]):not([class*="print:overflow-"]) {
      overflow: clip !important;
    }
    /* Ô trống (chỗ đặt ảnh, gạch trang trí), ô chỉ chứa một hình (logo, icon, ảnh): nằm trọn trong một tờ, như chính thẻ img. Hoạ tiết phủ sau nội dung (absolute) thì chia theo khung chứa nó. */
    :is(div, span):is(:empty, :has(> :is(img, svg, picture, video):only-child)):not(.absolute) {
      break-inside: avoid;
    }
    /* Bảng có <caption>, kể cả loại chỉ dành cho trình đọc màn hình: Chrome để hàng tên cột đứng một mình ở cuối tờ giấy. */
    thead + tbody > tr:first-child {
      break-before: avoid;
    }
    /*
     * Firefox dàn trang ra giấy một lần rồi thôi, nên container query không kịp có hiệu lực: phần tử đổi display theo khung chứa bị mất khi
     * in (bugzil.la/2003822). Trang rộng hơn tờ giấy 3 px thì Firefox dàn lại lần hai cho vừa giấy và mọi thứ đúng chỗ.
     */
    @supports (-moz-appearance: none) {
      :root::after {
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        width: calc(100% + 3px);
        height: 1px;
      }
    }
  }
}
`
}

// Lớp alias shadcn mỏng (tokens-plan mục 6): chỉ để khung shadcn, Base UI chạy; component Healing UI không dùng.
// inline: class trỏ thẳng vào token Healing nên đổi chủ đề ở khung con vẫn đúng.
const SHADCN: [string, string][] = [
  ["background", "bg-primary"],
  ["foreground", "text-primary"],
  ["card", "bg-primary"],
  ["card-foreground", "text-primary"],
  ["popover", "bg-primary"],
  ["popover-foreground", "text-primary"],
  ["primary", "bg-brand-solid"],
  ["primary-foreground", "text-on-brand-solid"],
  ["secondary", "bg-secondary"],
  ["secondary-foreground", "text-secondary"],
  ["muted", "bg-secondary"],
  ["muted-foreground", "text-tertiary"],
  ["accent", "bg-tertiary"],
  ["accent-foreground", "text-primary"],
  ["destructive", "bg-error-solid"],
  ["border", "border-secondary"],
  ["input", "border-control"],
  ["ring", "focus-ring"],
  ["sidebar", "bg-secondary"],
  ["sidebar-foreground", "text-secondary"],
  ["sidebar-primary", "bg-brand-solid"],
  ["sidebar-primary-foreground", "text-on-brand-solid"],
  ["sidebar-accent", "bg-tertiary"],
  ["sidebar-accent-foreground", "text-primary"],
  ["sidebar-border", "border-secondary"],
  ["sidebar-ring", "focus-ring"],
]
for (const [, h] of SHADCN)
  if (!bySyntax.has(`--color-${h}`))
    throw new Error(`Alias shadcn trỏ tới token không có: --color-${h}`)
files["aliases.css"] =
  header(
    "Lớp alias shadcn mỏng (docs/tokens-plan.md mục 6). chart-1..8 dùng thẳng tên Healing"
  ) +
  `@theme inline {\n` +
  SHADCN.map(([s, h]) => `  --color-${s}: var(--color-${h});`).join("\n") +
  `\n  --radius: var(--radius-lg);\n  --font-heading: var(--font-family-display);\n}\n\n` +
  `/* globals.css của create-next-app và shadcn có sẵn --color-background: var(--background): cho hai biến đó trỏ về token Healing. */\n` +
  `:root, [data-theme], [data-brand], [data-neutral] {\n  --background: var(--color-bg-primary);\n  --foreground: var(--color-text-primary);\n}\n`

files["base.css"] = header("Biến thể data-*, dark và kiểu nền mà component dựa vào") + variants() + baseLayer()

// Chế độ tương phản cao: nạp cuối cùng để đè lên giá trị sáng, tối của color.css.
files["forced-colors.css"] =
  header("Chế độ tương phản cao (Windows Contrast Themes): token thành màu hệ thống, viền và vòng focus vẽ bằng outline") +
  forcedColorsCss(
    tokensOf("color").map((t) => t.codeSyntax!.replace("--color-", "")),
    shadowEffects.map((e) => e.code.slice(2)).filter((n) => n.startsWith("shadow-focus-ring"))
  )

files["tokens.css"] =
  header("File duy nhất app import (sau tailwindcss)") +
  [
    "primitives",
    "brand",
    "neutral",
    "color",
    "dimension",
    "radius",
    "breakpoint",
    "typography",
    ...(buttonTokens.length ? ["components/button"] : []),
    "components/tactile",
    "effects",
    ...(gradients.length ? ["gradients"] : []),
    "theme",
    "aliases",
    "base",
    "forced-colors",
  ]
    .map((f) => `@import "./${f}.css";`)
    .join("\n") +
  "\n"

for (const [name, css] of Object.entries(files)) {
  const p = join(OUT, name)
  mkdirSync(dirname(p), { recursive: true })
  writeFileSync(p, css)
}

// ---------- Dữ liệu cho trang docs Colors ----------
// Giá trị hex tính ở brand, neutral mặc định; trang docs tô màu bằng biến CSS nên vẫn đổi theo chủ đề.
const DOCS_DATA = "src/lib/generated/color-tokens.json"
const groupOf = (t: Token) => {
  const p = t.path.split("/")
  if (p[0] === "Colors") return p[1] === "Effects" ? "Focus ring" : p[1]
  return p[1] === "Utility" ? `Utility ${p[2]}` : p[1]
}
const hexAt = (t: Token, color: string) => toHex(resolveColor(all, "color", t.path, { ...defaults, color }))
mkdirSync(dirname(DOCS_DATA), { recursive: true })
writeFileSync(
  DOCS_DATA,
  JSON.stringify(
    classColors.map((t) => ({
      group: groupOf(t),
      name: t.codeSyntax!.replace("--color-", ""),
      className: classNameOf(t),
      cssVar: t.codeSyntax,
      light: hexAt(t, "Light"),
      dark: hexAt(t, "Dark"),
    })),
    null,
    2,
  ) + "\n",
)

// ---------- cn-config.ts: dạy cn các nhóm class tự đặt (tokens-plan mục 4) ----------
const list = (xs: string[]) => JSON.stringify(xs)
writeFileSync(
  CN_OUT,
  `import { createCn } from "cn/config"

// Sinh bởi pnpm tokens:build. Không sửa tay.
// cn mặc định chỉ biết thang của Tailwind; đây khai báo tên token Healing để cn("p-xs", "p-md") còn "p-md",
// cn("shadow-xs-skeuomorphic", "shadow-none") còn "shadow-none".
export const TOKEN_SPACING = ${list(spacingNames.map((s) => s.replace("--spacing-", "")))} as const
export const TOKEN_RADIUS = ${list(radiusNames.map((s) => s.replace("--radius-", "")))} as const
export const TOKEN_TEXT = ${list(textNames)} as const
export const TOKEN_SHADOW = ${list(shadowEffects.map((e) => e.code).filter((c) => c.startsWith("--shadow-")).map((c) => c.replace("--shadow-", "")))} as const

export const cn = createCn({
  extend: {
    theme: {
      spacing: [...TOKEN_SPACING],
      radius: [...TOKEN_RADIUS],
      text: [...TOKEN_TEXT],
      shadow: [...TOKEN_SHADOW],
    },
  },
})
`
)

const count = Object.values(files).reduce(
  (n, c) => n + (c.match(/^\s+--[a-z0-9-]+:/gm)?.length ?? 0),
  0
)
console.log(
  `tokens:build: ${Object.keys(files).length} file CSS trong ${OUT}, ${count} khai báo; ${CN_OUT}`
)
