// Sinh src/lib/generated/components.ts từ bảng mapping (docs/mapping/component-mapping.md).
// Bảng mapping quyết tên (CLAUDE.md A1): sidebar, trang Components và search đọc file sinh ra này.
// Chạy: pnpm mapping:build. CI chạy lại và dừng nếu file sinh ra lệch bảng.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs"

const SRC = "docs/mapping/component-mapping.md"
const OUT = "src/lib/generated/components.ts"

// Dòng có trạng thái này không thành trang component.
const SKIP_STATUS = /\b(thừa|Blocks)\b/

// Tên đã gộp vào component khác (lý do ghi ở cột Lý do của bảng). Script dừng nếu tên không còn trong bảng.
const MERGED: Record<string, string> = {
  Typography: "trang Foundations Typography",
  "Close button": "Icon button",
  "Button utility": "Icon button (chờ xem sâu)",
  "Tactile button": "Button",
  "Tactile icon button": "Icon button",
  "Password input": "Input",
  "Color input": "Input group",
  "Input group addon select": "Input group",
  "Avatar group": "Avatar",
  "Help icon": "Tooltip",
  Suggestion: "Chip",
  "Carousel indicators": "Carousel",
  "Combobox multiple": "Combobox",
}

type Entry = {
  name: string
  slug: string
  aliases: string[]
  keywords: string[]
  category: string
  group: "components" | "ai"
  /** Cột "Figma hiện tại" có node id: component đã có set trong Figma. */
  hasFigmaSet?: boolean
}

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")

const clean = (s: string) => s.replace(/[`*]/g, "").trim()

const md = readFileSync(SRC, "utf8")
const entries: Entry[] = []
const seenMerged = new Set<string>()
let category = ""
let index = 0
// Mục 16: từ khoá theo việc cho search (tên component -> từ khoá).
const keywordsOf = new Map<string, string[]>()

for (const line of md.split("\n")) {
  const h = line.match(/^## (\d+)\. (.+)$/)
  if (h) {
    index = Number(h[1])
    category = h[2].replace(/\s*\(.*\)$/, "").trim()
    continue
  }
  if (index === 16 && line.startsWith("| ")) {
    const [name, words] = line.split("|").slice(1, -1).map((c) => c.trim())
    if (name && name !== "Component" && !/^-+$/.test(name))
      keywordsOf.set(
        name,
        words.split(",").map((w) => w.trim()).filter(Boolean)
      )
    continue
  }
  // Mục 1 đến 10: component; 11 Mobile để giai đoạn 5; 12 trở đi là bảng tổng hợp.
  if (index < 1 || index > 10 || !line.startsWith("| ")) continue
  const cells = line.split("|").slice(1, -1).map((c) => c.trim())
  if (cells.length < 11 || cells[0] === "shadcn" || /^-+$/.test(cells[0]))
    continue
  const [sc, healing, alias, figma, , , status] = cells
  if (SKIP_STATUS.test(status)) continue
  const group = index === 10 ? "ai" : "components"

  let names: string[]
  if (/giữ tên sc/.test(healing)) {
    // Dòng gom các trang AI Elements còn lại: tên trong ngoặc ở cột shadcn, cộng tên sau ngoặc.
    const inner = sc.match(/\(([^)]+)\)/)?.[1] ?? ""
    const after = sc.replace(/^[^(]*\([^)]+\)\s*,?\s*/, "")
    names = [...inner.split(","), ...after.split(",")]
  } else {
    names = clean(healing).split(",")
  }
  for (const raw of names) {
    const name = raw.trim()
    if (!name || name.includes("(")) continue
    if (MERGED[name]) {
      seenMerged.add(name)
      continue
    }
    const aliases = clean(alias)
      .split(",")
      .map((a) => a.trim())
      .filter((a) => a && a !== name)
    if (sc && !/^\(|^AI Elements/.test(sc) && clean(sc) !== name)
      aliases.push(clean(sc))
    entries.push({
      name,
      slug: slugify(name),
      aliases: [...new Set(aliases)],
      keywords: [],
      category,
      group,
      hasFigmaSet: /\d+:\d+/.test(figma),
    })
  }
}

const missing = Object.keys(MERGED).filter((n) => !seenMerged.has(n))
if (missing.length) {
  console.error(
    `mapping-build: tên trong MERGED không còn trong bảng: ${missing.join(", ")}`
  )
  process.exit(1)
}
const dup = entries.filter(
  (e, i) => entries.findIndex((x) => x.slug === e.slug) !== i
)
if (dup.length) {
  console.error(
    `mapping-build: trùng tên: ${dup.map((d) => d.name).join(", ")}`
  )
  process.exit(1)
}

const unknown = [...keywordsOf.keys()].filter(
  (n) => !entries.some((e) => e.name === n)
)
if (unknown.length) {
  console.error(
    `mapping-build: mục 16 có tên không phải component: ${unknown.join(", ")}`
  )
  process.exit(1)
}
for (const e of entries) e.keywords = keywordsOf.get(e.name) ?? []
// Cảnh báo (không dừng): đã có set Figma mà mục 16 chưa có từ khoá, để bảng và dòng "Từ khoá:" trong Figma không lệch dần.
const noKeywords = entries.filter((e) => e.hasFigmaSet && !e.keywords.length)
if (noKeywords.length)
  console.warn(
    `mapping-build: cảnh báo, ${noKeywords.length} component có set Figma nhưng mục 16 chưa có từ khoá: ${noKeywords.map((e) => e.name).join(", ")}`
  )

entries.sort((a, b) => a.name.localeCompare(b.name, "en"))
const withPage = entries.map((e) => ({
  name: e.name,
  slug: e.slug,
  aliases: e.aliases,
  keywords: e.keywords,
  category: e.category,
  group: e.group,
  hasPage: existsSync(`src/app/docs/components/${e.slug}/page.tsx`),
}))

const body = `// File sinh ra bởi scripts/mapping-build.ts từ ${SRC}. Không sửa tay: sửa bảng rồi chạy pnpm mapping:build.

export type ComponentEntry = {
  name: string
  slug: string
  aliases: readonly string[]
  /** Từ khoá theo việc (mục 16 của bảng), chỉ cho search. */
  keywords: readonly string[]
  category: string
  group: "components" | "ai"
  /** Có trang docs (src/app/docs/components/<slug>). Không có thì sidebar ghi "Coming soon". */
  hasPage: boolean
}

export const COMPONENTS: readonly ComponentEntry[] = ${JSON.stringify(withPage, null, 2)}
`
mkdirSync("src/lib/generated", { recursive: true })
writeFileSync(OUT, body)
console.log(
  `mapping-build: ${withPage.length} mục (${withPage.filter((e) => e.hasPage).length} có trang) -> ${OUT}`
)
