// Ghi tokens/*.json (chuẩn DTCG) từ các file kết quả của scripts/figma/export-variables.js.
// File kết quả của scripts/figma/export-effects.js (có khoá "styles") ghi ra tokens/styles/effects.json.
// File kết quả của scripts/figma/export-paints.js (có khoá "paints") ghi ra tokens/styles/gradients.json.
// Cách dùng: node --experimental-strip-types scripts/tokens-import.ts <file1.json> <file2.json> ...
// Mỗi collection một file; nhóm theo tên biến trong Figma (dấu "/").
// Giá trị của mode mặc định (mode đầu tiên) nằm ở $value; mọi mode nằm ở $extensions["com.figma"].modes.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { join } from "node:path"

type FigmaValue =
  | string
  | number
  | boolean
  | { ref: string; opacity: number }
type Row = [string, string, string, string[], string, Record<string, FigmaValue>]
type RawCollection = { name: string; modes: string[]; total?: number; variables: Row[] }
type RawExport = { exportedAt: string; collections: RawCollection[] }
type RawEffect = {
  type: string
  x?: number
  y?: number
  blur?: number
  spread?: number
  color?: string
  radius?: number
}
type RawStyles = {
  exportedAt: string
  styles: { name: string; code: string; effects: RawEffect[] }[]
}
type RawPaints = {
  exportedAt: string
  paints: {
    name: string
    code: string
    paints: { type: string; angle?: number; opacity?: number; stops?: { position: number; color: string }[] }[]
  }[]
}

// Tên file và gốc đường dẫn alias cho từng collection. Collection mới phải thêm vào đây (build dừng nếu thiếu).
const SLUG: Record<string, string> = {
  "0. Primitives": "primitives",
  "1. Brand": "brand",
  "2. Neutral": "neutral",
  "3. Color": "color",
  "4.1 Spacing": "spacing",
  "4.2 Radius": "radius",
  "4.3 Width": "width",
  "4.4 Size": "size",
  "4.5 Motion": "motion",
  "4.6 Tactile": "tactile",
  "4.7 Button": "button",
  "5. Breakpoint": "breakpoint",
  "6. Typography": "typography",
}

const OUT_DIR = "tokens"

function slugOf(collection: string): string {
  const slug = SLUG[collection]
  if (!slug) throw new Error(`Collection chưa có trong SLUG: "${collection}"`)
  return slug
}

// "{3. Color/Colors/Text/text-primary}" -> "{color.Colors.Text.text-primary}"
function toAlias(ref: string): string {
  const m = /^\{(.+?)\/(.+)\}$/.exec(ref)
  if (!m) throw new Error(`Alias không đúng dạng: ${ref}`)
  return `{${slugOf(m[1])}.${m[2].split("/").join(".")}}`
}

function convertValue(v: FigmaValue): unknown {
  if (typeof v === "string" && v.startsWith("{")) return toAlias(v)
  if (v && typeof v === "object" && "ref" in v) {
    return { $alias: toAlias(v.ref), alpha: Math.round(v.opacity) / 100 }
  }
  return v
}

function dtcgType(type: string, scopes: string[]): string {
  if (type === "COLOR") return "color"
  if (type === "BOOLEAN") return "boolean"
  if (type === "FLOAT") return scopes.includes("FONT_WEIGHT") ? "fontWeight" : "number"
  if (scopes.includes("FONT_FAMILY")) return "fontFamily"
  return "string"
}

const files = process.argv.slice(2)
if (files.length === 0) {
  console.error("Thiếu file đầu vào.")
  process.exit(1)
}

// Effect style (tokens-plan mục 5): DTCG $type shadow, blur giữ bán kính Figma (tokens:build tự quy đổi).
function importStyles(raw: RawStyles, file: string) {
  const root: Record<string, unknown> = {
    $extensions: { "com.figma": { source: "effect styles", exportedAt: raw.exportedAt } },
  }
  let n = 0
  for (const s of raw.styles) {
    const code = /^Code:\s*(--[a-z0-9-]+)\s*$/.exec(s.code)?.[1]
    if (!code) continue // style ghép (backdrop blur + shadow) không có tên Code: bỏ qua
    const path = s.name.split("/")
    let node = root
    for (const part of path.slice(0, -1)) {
      node[part] ??= {}
      node = node[part] as Record<string, unknown>
    }
    const blur = s.effects.find((e) => e.type === "BACKGROUND_BLUR" || e.type === "LAYER_BLUR")
    const shadows = s.effects.filter((e) => e.type === "DROP_SHADOW" || e.type === "INNER_SHADOW")
    if (blur && shadows.length) throw new Error(`${s.name}: vừa blur vừa shadow, chưa có cách xuất`)
    node[path[path.length - 1]] = blur
      ? {
          $type: "dimension",
          $value: { value: blur.radius, unit: "px" },
          $extensions: { "com.figma": { code, effect: blur.type } },
        }
      : {
          $type: "shadow",
          $value: shadows.map((e) => ({
            color: e.color!.startsWith("{") ? toAlias(e.color!) : e.color,
            offsetX: { value: e.x, unit: "px" },
            offsetY: { value: e.y, unit: "px" },
            blur: { value: e.blur, unit: "px" },
            spread: { value: e.spread, unit: "px" },
            inset: e.type === "INNER_SHADOW",
          })),
          $extensions: { "com.figma": { code } },
        }
    n++
  }
  mkdirSync(join(OUT_DIR, "styles"), { recursive: true })
  const out = join(OUT_DIR, "styles", "effects.json")
  writeFileSync(out, JSON.stringify(root, null, 2) + "\n")
  console.log(`${out}: ${n} effect style (từ ${file})`)
}

// Paint style gradient (AI Guide spec 1 mục 8): DTCG $type gradient, góc CSS ở $extensions.
// Dòng Code có thể kèm ghi chú trong ngoặc sau tên biến: chỉ lấy tên.
function importPaints(raw: RawPaints, file: string) {
  const root: Record<string, unknown> = {
    $extensions: { "com.figma": { source: "paint styles", exportedAt: raw.exportedAt } },
  }
  let n = 0
  for (const s of raw.paints) {
    const code = /^Code:\s*(--gradient-[a-z0-9-]+)\b/.exec(s.code)?.[1]
    if (!code) throw new Error(`${s.name}: dòng Code phải bắt đầu bằng --gradient-…: ${s.code}`)
    if (s.paints.length !== 1 || s.paints[0].type !== "GRADIENT_LINEAR")
      throw new Error(`${s.name}: chỉ xuất được paint style có đúng một lớp linear gradient`)
    const p = s.paints[0]
    if ((p.opacity ?? 1) !== 1) throw new Error(`${s.name}: lớp gradient có opacity, chưa có cách xuất`)
    const path = s.name.split("/")
    let node = root
    for (const part of path.slice(0, -1)) {
      node[part] ??= {}
      node = node[part] as Record<string, unknown>
    }
    node[path[path.length - 1]] = {
      $type: "gradient",
      $value: p.stops!.map((g) => ({
        color: g.color.startsWith("{") ? toAlias(g.color) : g.color,
        position: g.position,
      })),
      $extensions: { "com.figma": { code, type: "linear", angle: p.angle } },
    }
    n++
  }
  mkdirSync(join(OUT_DIR, "styles"), { recursive: true })
  const out = join(OUT_DIR, "styles", "gradients.json")
  writeFileSync(out, JSON.stringify(root, null, 2) + "\n")
  console.log(`${out}: ${n} paint style (từ ${file})`)
}

const merged = new Map<string, { modes: string[]; rows: Row[]; total?: number; exportedAt: string }>()
for (const file of files) {
  const parsed = JSON.parse(readFileSync(file, "utf8"))
  if ("styles" in parsed) {
    importStyles(parsed as RawStyles, file)
    continue
  }
  if ("paints" in parsed) {
    importPaints(parsed as RawPaints, file)
    continue
  }
  const raw = parsed as RawExport
  for (const c of raw.collections) {
    const entry = merged.get(c.name) ?? { modes: c.modes, rows: [], total: c.total, exportedAt: raw.exportedAt }
    entry.rows.push(...c.variables)
    if (raw.exportedAt > entry.exportedAt) entry.exportedAt = raw.exportedAt
    merged.set(c.name, entry)
  }
}

mkdirSync(OUT_DIR, { recursive: true })
let count = 0
for (const [name, { modes, rows, total, exportedAt }] of merged) {
  if (total !== undefined && rows.length !== total) {
    throw new Error(`${name}: có ${rows.length}/${total} biến, thiếu một phần xuất`)
  }
  const seen = new Set<string>()
  const root: Record<string, unknown> = {
    $extensions: { "com.figma": { collection: name, modes, exportedAt } },
  }
  for (const [varName, type, codeSyntax, scopes, codeLines, values] of rows) {
    if (seen.has(varName)) throw new Error(`${name}: trùng biến ${varName}`)
    seen.add(varName)
    const path = varName.split("/")
    if (path.some((p) => p.includes("."))) throw new Error(`Tên có dấu chấm: ${varName}`)
    let node = root
    for (const part of path.slice(0, -1)) {
      node[part] ??= {}
      node = node[part] as Record<string, unknown>
    }
    const modeValues = Object.fromEntries(modes.map((m) => [m, convertValue(values[m])]))
    const figma: Record<string, unknown> = {
      codeSyntax: codeSyntax.replace(/^var\((--[^)]+)\)$/, "$1"),
      scopes,
    }
    if (modes.length > 1) figma.modes = modeValues
    if (codeLines) figma.code = codeLines
    node[path[path.length - 1]] = {
      $type: dtcgType(type, scopes),
      $value: modeValues[modes[0]],
      $extensions: { "com.figma": figma },
    }
    count++
  }
  const file = join(OUT_DIR, `${slugOf(name)}.json`)
  writeFileSync(file, JSON.stringify(root, null, 2) + "\n")
  console.log(`${file}: ${rows.length} biến, ${modes.length} mode`)
}
console.log(`Tổng: ${count} biến, ${merged.size} collection`)
