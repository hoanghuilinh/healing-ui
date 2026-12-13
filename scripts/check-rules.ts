// Kiểm tra quy tắc CLAUDE.md A7. Mọi mục phải không có kết quả.
import { readdirSync, readFileSync, statSync } from "node:fs"
import { join, relative } from "node:path"

type Rule = {
  name: string
  roots: string[]
  ext: RegExp
  pattern: RegExp
}

const ROOT = process.cwd()
const SKIP = new Set(["node_modules", ".next", ".git", "archive"])

const RULES: Rule[] = [
  {
    name: "Mã màu hex trong tsx (dùng token)",
    roots: ["registry/healing/ui", "src/components", "src/app"],
    ext: /\.tsx$/,
    pattern: /#[0-9a-fA-F]{3,8}\b/,
  },
  {
    name: "oklch() trong tsx (dùng token)",
    roots: ["registry/healing/ui", "src/components", "src/app"],
    ext: /\.tsx$/,
    pattern: /oklch\(/,
  },
  {
    name: "Class màu Tailwind có sẵn (dùng token)",
    roots: ["registry", "src"],
    ext: /\.(tsx?|css|mdx?)$/,
    pattern:
      /(text|bg|border|ring|fill|stroke)-(red|green|blue|emerald|slate|gray|zinc|neutral|stone|amber|orange|yellow|lime|teal|cyan|sky|indigo|violet|purple|fuchsia|pink|rose)-[0-9]/,
  },
  {
    // Tên spacing token (--spacing-xs … --spacing-12xl) chiếm class max-w-xs, max-w-6xl… (40px chứ không phải 1152px).
    name: "max-w-/min-w- cỡ áo (dùng max-w-(--width-…) hoặc --container-…)",
    roots: ["registry/healing/ui", "src"],
    ext: /\.tsx?$/,
    pattern: /\b(max|min)-w-(xxs|xs|sm|md|lg|xl|[0-9]+xl)\b/,
  },
  {
    // Token spacing --spacing-none (= 0) chiếm class max-h-none, max-w-none…: sidebar cao 0 (13/12/2026).
    name: "max-/min- -none (dùng max-h-[none], max-w-[none])",
    roots: ["registry/healing/ui", "src"],
    ext: /\.tsx?$/,
    pattern: /\b(max|min)-(h|w)-none\b/,
  },
  {
    name: "Class màu dạng dài (viết text-primary, bg-primary, border-primary; tokens-plan mục 4)",
    roots: ["registry/healing/ui", "src"],
    ext: /\.tsx?$/,
    pattern: /\b(text-text|bg-bg|border-border)-[a-z0-9]/,
  },
  {
    name: "lucide-react (chỉ dùng @healing-icons/react)",
    roots: ["registry", "src", "package.json"],
    ext: /./,
    pattern: /lucide-react/,
  },
  {
    name: "Dấu gạch ngang dài",
    roots: [
      "registry",
      "src",
      "docs",
      "scripts",
      "tests",
      "README.md",
      "CLAUDE.md",
    ],
    // Chỉ file chữ: byte ngẫu nhiên trong ảnh PNG có thể trùng mã ký tự này.
    ext: /\.(tsx?|jsx?|mjs|css|mdx?|json|ya?ml|html|txt)$|(^|\/)[A-Z]+\.md$/,
    pattern: /—/,
  },
]

function walk(path: string, out: string[]) {
  let st
  try {
    st = statSync(path)
  } catch {
    return
  }
  if (st.isDirectory()) {
    for (const name of readdirSync(path)) {
      if (!SKIP.has(name)) walk(join(path, name), out)
    }
  } else {
    out.push(path)
  }
}

let failures = 0
for (const rule of RULES) {
  const files: string[] = []
  for (const r of rule.roots) walk(join(ROOT, r), files)
  for (const file of files) {
    if (!rule.ext.test(file) || file.endsWith("check-rules.ts")) continue
    const lines = readFileSync(file, "utf8").split("\n")
    lines.forEach((line, i) => {
      if (rule.pattern.test(line)) {
        failures++
        console.error(
          `${relative(ROOT, file)}:${i + 1}  [${rule.name}]  ${line.trim()}`
        )
      }
    })
  }
}

// registry.json phải liệt kê đủ file trong registry/healing (tokens, lib, ui), để dev cài không thiếu file.
const registry = readFileSync(join(ROOT, "registry.json"), "utf8")
const shipped: string[] = []
walk(join(ROOT, "registry/healing"), shipped)
for (const file of shipped) {
  const rel = relative(ROOT, file)
  if (!registry.includes(`"${rel}"`)) {
    failures++
    console.error(`${rel}  [registry.json]  chưa có trong registry.json`)
  }
}

// File mô tả trang duyệt (scripts/review/*.json) đúng định dạng: sai chỉ lộ ra khi dựng trang
// (câu hỏi thiếu label từng hiện "undefined"). Khoá lạ cũng báo, để bắt gõ nhầm tên.
const REVIEW_TOP = ["component", "figmaSet", "hoverSelector", "hoverChild", "swap", "rows", "questions", "effects"]
const REVIEW_ROW = ["id", "label", "note", "variants", "hover", "focus", "props"]
const reviewDir = join(ROOT, "scripts/review")
for (const f of readdirSync(reviewDir).filter((f) => f.endsWith(".json"))) {
  const bad = (msg: string) => {
    failures++
    console.error(`scripts/review/${f}  [trang duyệt]  ${msg}`)
  }
  let spec: Record<string, unknown>
  try {
    spec = JSON.parse(readFileSync(join(reviewDir, f), "utf8"))
  } catch (e) {
    bad(`JSON lỗi: ${(e as Error).message}`)
    continue
  }
  const isStr = (v: unknown) => typeof v === "string" && v.trim() !== ""
  for (const k of Object.keys(spec)) if (!REVIEW_TOP.includes(k)) bad(`khoá lạ "${k}"`)
  if (!isStr(spec.component)) bad(`thiếu "component"`)
  if (typeof spec.figmaSet !== "string" || !/^\d+:\d+$/.test(spec.figmaSet)) bad(`"figmaSet" phải là node id dạng 123:456`)
  const ids = new Set<string>()
  const addId = (id: unknown, where: string) => {
    if (!isStr(id)) return bad(`${where}: thiếu "id"`)
    if (ids.has(id as string)) bad(`${where}: trùng id "${id}"`)
    ids.add(id as string)
  }
  const rows = spec.rows
  if (!Array.isArray(rows) || !rows.length) bad(`"rows" phải là mảng có ít nhất một hàng`)
  else
    rows.forEach((r: Record<string, unknown>, i: number) => {
      const w = `rows[${i}]`
      for (const k of Object.keys(r)) if (!REVIEW_ROW.includes(k)) bad(`${w}: khoá lạ "${k}"`)
      addId(r.id, w)
      if (!isStr(r.label)) bad(`${w}: thiếu "label"`)
      if (!Array.isArray(r.variants) || !r.variants.length) bad(`${w}: "variants" phải là mảng có phần tử`)
      for (const b of ["hover", "focus"] as const)
        if (b in r && typeof r[b] !== "boolean") bad(`${w}: "${b}" phải là true/false`)
    })
  const qs = spec.questions ?? []
  if (!Array.isArray(qs)) bad(`"questions" phải là mảng`)
  else
    qs.forEach((q: unknown, i: number) => {
      if (typeof q === "string") return isStr(q) || bad(`questions[${i}]: chuỗi rỗng`)
      const o = (q ?? {}) as Record<string, unknown>
      addId(o.id, `questions[${i}]`)
      if (!isStr(o.label)) bad(`questions[${i}]: thiếu "label" (hoặc ghi cả câu hỏi thành chuỗi)`)
    })
  const effects = spec.effects ?? []
  if (!Array.isArray(effects)) bad(`"effects" phải là mảng`)
  else
    effects.forEach((e: Record<string, unknown>, i: number) => {
      addId(e?.id, `effects[${i}]`)
      if (!isStr(e?.label) || !isStr(e?.note)) bad(`effects[${i}]: cần "label" và "note"`)
    })
}

if (failures > 0) {
  console.error(`\ncheck-rules: ${failures} lỗi`)
  process.exit(1)
}
console.log("check-rules: đạt")
