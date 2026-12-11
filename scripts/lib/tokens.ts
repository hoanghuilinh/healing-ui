// Đọc tokens/*.json (DTCG xuất từ Figma) và resolve alias theo mode.
// Dùng chung cho tokens-contrast và tokens-build.
import { readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"

export type ModeValue =
  string | number | boolean | { $alias: string; alpha: number }
export type Token = {
  path: string // "Colors/Text/text-primary"
  collection: string // slug: "color"
  type: string
  codeSyntax?: string
  scopes: string[]
  modes: Record<string, ModeValue> // mode -> giá trị
}
export type Collection = {
  slug: string
  name: string
  modes: string[]
  tokens: Map<string, Token>
}

// Mode đang chọn cho từng collection nhiều mode, ví dụ { color: "Light", brand: "Blue", neutral: "Neutral" }.
export type ModeContext = Record<string, string>

export function loadTokens(dir = "tokens"): Map<string, Collection> {
  const out = new Map<string, Collection>()
  for (const file of readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .sort()) {
    const slug = file.replace(/\.json$/, "")
    const json = JSON.parse(readFileSync(join(dir, file), "utf8"))
    const meta = json.$extensions?.["com.figma"] ?? {}
    const modes: string[] = meta.modes ?? []
    const tokens = new Map<string, Token>()
    const walk = (node: Record<string, unknown>, prefix: string[]) => {
      for (const [key, value] of Object.entries(node)) {
        if (key.startsWith("$") || !value || typeof value !== "object") continue
        // Nhóm Archive trong Figma: biến không còn dùng, giữ lại để tra cứu; code bỏ qua (CS-010).
        if (prefix.length === 0 && key === "Archive") continue
        const v = value as Record<string, unknown>
        const path = [...prefix, key]
        if ("$value" in v) {
          const fig = ((
            v.$extensions as Record<string, Record<string, unknown>>
          )?.["com.figma"] ?? {}) as {
            codeSyntax?: string
            scopes?: string[]
            modes?: Record<string, ModeValue>
          }
          tokens.set(path.join("/"), {
            path: path.join("/"),
            collection: slug,
            type: String(v.$type),
            codeSyntax: fig.codeSyntax,
            scopes: fig.scopes ?? [],
            modes: fig.modes ?? {
              [modes[0] ?? "Value"]: v.$value as ModeValue,
            },
          })
        } else walk(v, path)
      }
    }
    walk(json, [])
    out.set(slug, { slug, name: meta.collection ?? slug, modes, tokens })
  }
  return out
}

export type Rgba = { r: number; g: number; b: number; a: number }

export function parseHex(hex: string): Rgba {
  const h = hex.replace("#", "")
  if (!/^[0-9a-f]{6}([0-9a-f]{2})?$/i.test(h))
    throw new Error(`Màu không đúng dạng hex: ${hex}`)
  const n = (i: number) => parseInt(h.slice(i, i + 2), 16) / 255
  return { r: n(0), g: n(2), b: n(4), a: h.length === 8 ? n(6) : 1 }
}

// "{color.Colors.Text.text-primary}" -> ["color", "Colors/Text/text-primary"]
export function splitAlias(alias: string): [string, string] {
  const m = /^\{([^.]+)\.(.+)\}$/.exec(alias)
  if (!m) throw new Error(`Alias không đúng dạng: ${alias}`)
  return [m[1], m[2].split(".").join("/")]
}

// Resolve một token màu ra RGBA theo ngữ cảnh mode. Alias kèm alpha nhân thêm độ trong suốt.
export function resolveColor(
  all: Map<string, Collection>,
  slug: string,
  path: string,
  ctx: ModeContext,
  seen: string[] = []
): Rgba {
  const key = `${slug}.${path}`
  if (seen.includes(key))
    throw new Error(`Alias vòng: ${[...seen, key].join(" -> ")}`)
  const col = all.get(slug)
  const token = col?.tokens.get(path)
  if (!col || !token)
    throw new Error(
      `Không thấy token ${key}${seen.length ? ` (từ ${seen.at(-1)})` : ""}`
    )
  const mode =
    col.modes.length > 1
      ? (ctx[slug] ?? col.modes[0])
      : Object.keys(token.modes)[0]
  const value = token.modes[mode]
  if (value === undefined)
    throw new Error(`Token ${key} không có mode "${mode}"`)
  if (typeof value === "string" && value.startsWith("{")) {
    const [s, p] = splitAlias(value)
    return resolveColor(all, s, p, ctx, [...seen, key])
  }
  if (typeof value === "object") {
    const [s, p] = splitAlias(value.$alias)
    const base = resolveColor(all, s, p, ctx, [...seen, key])
    return { ...base, a: base.a * value.alpha }
  }
  if (typeof value !== "string") throw new Error(`Token ${key} không phải màu`)
  return parseHex(value)
}

export function toHex({ r, g, b, a }: Rgba): string {
  const h = (x: number) =>
    Math.round(x * 255)
      .toString(16)
      .padStart(2, "0")
  return `#${h(r)}${h(g)}${h(b)}${a < 1 ? h(a) : ""}`
}

// Phủ màu trong suốt lên nền đặc.
export function over(fg: Rgba, bg: Rgba): Rgba {
  const a = fg.a
  return {
    r: fg.r * a + bg.r * (1 - a),
    g: fg.g * a + bg.g * (1 - a),
    b: fg.b * a + bg.b * (1 - a),
    a: 1,
  }
}

// Tỉ lệ tương phản WCAG 2.x.
export function contrast(a: Rgba, b: Rgba): number {
  const lum = ({ r, g, b }: Rgba) => {
    const c = (x: number) =>
      x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4
    return 0.2126 * c(r) + 0.7152 * c(g) + 0.0722 * c(b)
  }
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}
