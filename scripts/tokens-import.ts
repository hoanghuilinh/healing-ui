// Ghi tokens/*.json (chuẩn DTCG) từ các file kết quả của scripts/figma/export-variables.js.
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

const merged = new Map<string, { modes: string[]; rows: Row[]; total?: number; exportedAt: string }>()
for (const file of files) {
  const raw = JSON.parse(readFileSync(file, "utf8")) as RawExport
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
