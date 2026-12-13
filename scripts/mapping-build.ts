// Sinh src/lib/generated/components.ts từ bảng mapping (docs/mapping/component-mapping.md).
// Bảng mapping quyết tên (CLAUDE.md A1): sidebar, trang Components và search đọc file sinh ra này.
// Chạy: pnpm mapping:build. CI chạy lại và dừng nếu file sinh ra lệch bảng.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs"

const SECTIONS_OUT = "src/lib/generated/doc-sections.ts"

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
// Đã có set Figma thì mục 16 phải có từ khoá (từ 13/12/2026 mọi component đủ; trước là cảnh báo), để bảng và dòng "Từ khoá:" trong Figma không lệch dần.
const noKeywords = entries.filter((e) => e.hasFigmaSet && !e.keywords.length)
if (noKeywords.length) {
  console.error(
    `mapping-build: ${noKeywords.length} component có set Figma nhưng mục 16 chưa có từ khoá (thêm vào bảng và dòng "Từ khoá:" trong Figma): ${noKeywords.map((e) => e.name).join(", ")}`
  )
  process.exit(1)
}
// Từ khoá của một component không được trùng tên hoặc tên khác của component khác: search sẽ dẫn sai.
// So sau khi bỏ dấu, viết thường (giống normalize của src/lib/search.ts).
const norm = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/gi, "d").toLowerCase().replace(/[\s_-]+/g, " ").trim()
// Một tên khác có thể thuộc nhiều component (Stepper: Number input và Steps), nên giữ tập chủ sở hữu.
const owners = new Map<string, Set<string>>()
for (const e of entries)
  for (const n of [e.name, ...e.aliases]) {
    const k = norm(n)
    owners.set(k, (owners.get(k) ?? new Set()).add(e.name))
  }
const clash: string[] = []
for (const e of entries)
  for (const k of e.keywords) {
    const o = owners.get(norm(k))
    if (o && !o.has(e.name)) clash.push(`${e.name}: "${k}" là tên của ${[...o].join(", ")}`)
  }
if (clash.length) {
  console.error(`mapping-build: từ khoá trùng tên component khác (mục 16):\n  ${clash.join("\n  ")}`)
  process.exit(1)
}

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

// Tiêu đề mục trong trang component, cho search (gõ "accessibility" ra mục Accessibility của từng trang).
// Mục cố định lấy từ TEMPLATE_SECTIONS trong ComponentDoc.tsx; mục demo lấy từ <Section id="…" title="…">.
const tpl = readFileSync("src/components/ComponentDoc.tsx", "utf8")
const tplBlock = tpl.slice(tpl.indexOf("TEMPLATE_SECTIONS = {"), tpl.indexOf("} as const", tpl.indexOf("TEMPLATE_SECTIONS = {")))
const TEMPLATE = [...tplBlock.matchAll(/^\s+"?([a-z-]+)"?: "([^"]+)",/gm)].map((m) => ({ id: m[1], title: m[2] }))
const OPTIONAL: Record<string, string> = {
  composition: "composition",
  comparison: "comparison",
  "shadcn-diff": "shadcnDiff",
  "figma-diff": "figmaDiff",
}
type DocSection = { page: string; href: string; id: string; title: string }
const sections: DocSection[] = []
for (const e of withPage.filter((x) => x.hasPage)) {
  const src = readFileSync(`src/app/docs/components/${e.slug}/page.tsx`, "utf8")
  const href = `/docs/components/${e.slug}`
  for (const t of TEMPLATE) {
    const prop = OPTIONAL[t.id]
    if (prop && !new RegExp(`^\\s+${prop}=`, "m").test(src)) continue
    sections.push({ page: e.name, href, id: t.id, title: t.title })
  }
  for (const m of src.matchAll(/<Section\b([^>]*?)>/gs)) {
    const id = m[1].match(/\bid="([^"]+)"/)?.[1]
    const title = m[1].match(/\btitle="([^"]+)"/)?.[1]
    if (id && title) sections.push({ page: e.name, href, id, title })
  }
}
writeFileSync(
  SECTIONS_OUT,
  `// File sinh ra bởi scripts/mapping-build.ts từ các trang src/app/docs/components/*/page.tsx. Không sửa tay.

export type DocSection = { page: string; href: string; id: string; title: string }

export const DOC_SECTIONS: readonly DocSection[] = ${JSON.stringify(sections, null, 2)}
`
)
console.log(`mapping-build: ${sections.length} mục trong trang -> ${SECTIONS_OUT}`)
