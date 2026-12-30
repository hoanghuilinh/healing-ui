// Sinh src/lib/generated/components.ts từ bảng mapping (docs/mapping/component-mapping.md).
// Bảng mapping quyết tên (CLAUDE.md A1): sidebar, trang Components và search đọc file sinh ra này.
// Chạy: pnpm mapping:build. CI chạy lại và dừng nếu file sinh ra lệch bảng. Thêm --check thì chỉ so, không ghi: in tên file cũ ra stdout
// (check:rules gọi cách này, nên quên chạy là biết ngay ở máy).
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs"
import { BLOCK_CATEGORIES, BLOCK_GROUPS } from "../src/lib/blocks.ts"
import { SHADCN_HABITS } from "../src/lib/shadcn-habits.ts"
import { TEMPLATE_SECTIONS } from "../src/lib/template-sections.ts"
import { PACKS, readDefaults, readPack } from "./lib/labels.ts"

const SECTIONS_OUT = "src/lib/generated/doc-sections.ts"
const LABELS_OUT = "src/lib/generated/labels.ts"
const FIGMA_OUT = "src/lib/generated/figma-sets.ts"

const CHECK_ONLY = process.argv.includes("--check")
/** Ghi file sinh ra; chế độ --check thì chỉ báo file nào khác. */
const save = (path: string, text: string, done: string) => {
  if (!CHECK_ONLY) {
    writeFileSync(path, text)
    console.log(`mapping-build: ${done} -> ${path}`)
  } else if (!existsSync(path) || readFileSync(path, "utf8") !== text) console.log(path)
}

const SRC = "docs/mapping/component-mapping.md"
const OUT = "src/lib/generated/components.ts"

// Dòng có trạng thái này không thành trang component.
const SKIP_STATUS = /\b(thừa|Blocks)\b/

// Tên đã gộp vào component khác (lý do ghi ở cột Lý do của bảng). Script dừng nếu tên không còn trong bảng.
const MERGED: Record<string, string> = {
  Typography: "trang Foundations Typography",
  "Tactile button": "Button",
  "Tactile icon button": "Icon button",
  "Color input": "Input group",
  "Input group addon select": "Input group",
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
  group: "components" | "charts" | "ai"
  /** Cột "Figma hiện tại" có node id: component đã có set trong Figma. */
  hasFigmaSet?: boolean
  /** Node id ở cột "Figma hiện tại" (dòng nhiều tên, số id bằng số tên: chia theo vị trí). */
  figmaIds: string[]
}

/** So tên sau khi bỏ dấu, viết thường (giống normalize của src/lib/search.ts). */
const norm = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/gi, "d").toLowerCase().replace(/[\s_-]+/g, " ").trim()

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
  // Mục 1 đến 10 và 17: component; 11 Mobile để giai đoạn 5; 12 đến 16 là bảng tổng hợp.
  if (!((index >= 1 && index <= 10) || index === 17) || !line.startsWith("| ")) continue
  const cells = line.split("|").slice(1, -1).map((c) => c.trim())
  if (cells.length < 11 || cells[0] === "shadcn" || /^-+$/.test(cells[0]))
    continue
  const [sc, healing, alias, figma, , , status] = cells
  if (SKIP_STATUS.test(status)) continue
  const group = index === 10 ? "ai" : index === 17 ? "charts" : "components"

  let names: string[]
  if (/giữ tên sc/.test(healing)) {
    // Dòng gom các trang AI Elements còn lại: tên trong ngoặc ở cột shadcn, cộng tên sau ngoặc.
    const inner = sc.match(/\(([^)]+)\)/)?.[1] ?? ""
    const after = sc.replace(/^[^(]*\([^)]+\)\s*,?\s*/, "")
    names = [...inner.split(","), ...after.split(",")]
  } else {
    names = clean(healing).split(",")
  }
  const ids = [...figma.matchAll(/\d+:\d+/g)].map((m) => m[0])
  for (const [i, raw] of names.entries()) {
    const name = raw.trim()
    if (!name || name.includes("(")) continue
    if (MERGED[name]) {
      seenMerged.add(name)
      continue
    }
    // Tên của shadcn cũng là tên khác. Chỉ khác chữ hoa (Button Group) hoặc đã ghi rồi thì bỏ.
    const others = [
      ...clean(alias).split(","),
      ...(sc && !/^\(|^AI Elements/.test(sc) ? clean(sc).split(",") : []),
    ].map((a) => a.trim())
    const aliases = others.filter(
      (a, i) =>
        a &&
        norm(a) !== norm(name) &&
        others.findIndex((b) => norm(b) === norm(a)) === i
    )
    entries.push({
      name,
      slug: slugify(name),
      aliases,
      keywords: [],
      category,
      group,
      hasFigmaSet: /\d+:\d+/.test(figma),
      figmaIds: names.length === ids.length ? [ids[i]] : ids,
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

// Mục 16 so với dòng "Từ khoá:" trong Figma (bản chụp docs/figma-keywords.json, cập nhật mỗi lần figma:scan).
// Set của component: id ở cột Figma, hoặc set cùng tên. Đạt khi một set, hoặc gộp mọi set, có đúng bộ từ khoá
// (bỏ qua chữ hoa thường và từ trùng tên, tên khác của chính component, vì Figma hay ghi kèm tên).
// Lệch: dừng; component trong pending (chờ đợt CS) chỉ cảnh báo.
const KW_SNAP = "docs/figma-keywords.json"
type KwSnap = {
  scannedAt: string
  pending: Record<string, string>
  skip: Record<string, string>
  sets: { id: string; name: string; keywords: string[] }[]
}
const snap = JSON.parse(readFileSync(KW_SNAP, "utf8")) as KwSnap
for (const n of [...Object.keys(snap.pending), ...Object.keys(snap.skip)])
  if (!entries.some((e) => e.name === n)) {
    console.error(`mapping-build: ${KW_SNAP} có tên không phải component: ${n}`)
    process.exit(1)
  }
const kwDiff: string[] = []
const kwWarn: string[] = []
for (const e of entries) {
  if (!e.keywords.length || !e.hasFigmaSet || snap.skip[e.name]) continue
  const own = new Set([e.name, ...e.aliases].map(norm))
  // Khoá đã chuẩn hoá -> chữ gốc (để báo lỗi đúng chữ trong bảng và Figma).
  const bag = (ws: string[]) => new Map(ws.filter((w) => !own.has(norm(w))).map((w) => [norm(w), w]))
  const want = bag(e.keywords)
  const sets = snap.sets.filter((s) => e.figmaIds.includes(s.id) || s.name === e.name)
  const same = (got: Map<string, string>) => got.size === want.size && [...want.keys()].every((w) => got.has(w))
  const union = bag(sets.flatMap((s) => s.keywords))
  if (sets.some((s) => same(bag(s.keywords))) || same(union)) {
    if (snap.pending[e.name]) kwWarn.push(`${e.name}: đã khớp, xoá khỏi pending trong ${KW_SNAP}`)
    continue
  }
  const close = sets.length ? sets.reduce((a, b) => (bag(b.keywords).size > bag(a.keywords).size ? b : a)) : undefined
  const got = close ? bag(close.keywords) : new Map<string, string>()
  const lack = [...want].filter(([k]) => !got.has(k)).map(([, w]) => w)
  const extra = [...got].filter(([k]) => !want.has(k)).map(([, w]) => w)
  const msg = close
    ? `${e.name} (${close.name} ${close.id}): Figma thiếu [${lack.join(", ")}], thừa [${extra.join(", ")}]`
    : `${e.name}: chưa set Figma nào có dòng "Từ khoá:"`
  if (snap.pending[e.name]) kwWarn.push(`${msg} (chờ ${snap.pending[e.name]})`)
  else kwDiff.push(msg)
}
for (const w of kwWarn) console.warn(`cảnh báo: ${w}`)
if (kwDiff.length) {
  console.error(
    `mapping-build: mục 16 lệch dòng "Từ khoá:" trong Figma (bản chụp ${snap.scannedAt.slice(0, 10)}); sửa bên sai, hoặc ghi vào pending nếu chờ đợt CS:\n  ${kwDiff.join("\n  ")}`
  )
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
  hasPage: existsSync(`src/app/(site)/docs/components/${e.slug}/page.tsx`),
}))

const body = `// File sinh ra bởi scripts/mapping-build.ts từ ${SRC}. Không sửa tay: sửa bảng rồi chạy pnpm mapping:build.

export type ComponentEntry = {
  name: string
  slug: string
  aliases: readonly string[]
  /** Từ khoá theo việc (mục 16 của bảng), chỉ cho search. */
  keywords: readonly string[]
  category: string
  group: "components" | "charts" | "ai"
  /** Có trang docs (src/app/(site)/docs/components/<slug>). Không có thì sidebar ghi "Coming soon". */
  hasPage: boolean
}

export const COMPONENTS: readonly ComponentEntry[] = ${JSON.stringify(withPage, null, 2)}
`
mkdirSync("src/lib/generated", { recursive: true })
save(OUT, body, `${withPage.length} mục (${withPage.filter((e) => e.hasPage).length} có trang)`)

// Tiêu đề mục trong trang docs, cho search (gõ "accessibility" ra mục Accessibility của từng trang component).
// Mục cố định lấy từ TEMPLATE_SECTIONS; mục demo lấy từ <Section id="…" title="…"> và <Group id="…" title="…"> (nhóm token ở
// trang Colors, Gradients, Shadows, Typography).
const TEMPLATE = Object.entries(TEMPLATE_SECTIONS).map(([id, title]) => ({ id, title }))
const OPTIONAL: Record<string, string> = {
  composition: "composition",
  comparison: "comparison",
  "shadcn-diff": "shadcnDiff",
  "figma-diff": "figmaDiff",
}
type DocSection = { page: string; href: string; id: string; title: string; nested?: true }
const sections: DocSection[] = []
/** Thêm các mục viết bằng <Section id="…" title="…">, <Group id="…" title="…"> của một trang. */
const addSections = (src: string, page: string, href: string) => {
  for (const m of src.matchAll(/<(?:Section|Group)\b([^>]*?)>/gs)) {
    const id = m[1].match(/\bid="([^"]+)"/)?.[1]
    const title = m[1].match(/\btitle="([^"]+)"/)?.[1]
    const nested = !href.startsWith("/docs/components/") && /\blevel=\{3\}/.test(m[1])
    if (id && title) sections.push({ page, href, id, title, ...(nested && { nested }) })
  }
}
// Trang mở đầu và Foundations (Theming, Language, Accessibility…), tên trang lấy ở mục lục.
const nav = readFileSync("src/lib/site.ts", "utf8")
const docsSlugs = readdirSync("src/app/(site)/docs", { recursive: true })
  .map((file) => String(file).replaceAll("\\", "/"))
  .flatMap((file) => (file.endsWith("/page.tsx") ? [file.slice(0, -"/page.tsx".length)] : []))
  .filter((slug) => !/^components(\/|$)/.test(slug))
const addPage = (slug: string) => {
  const file = `src/app/(site)/docs/${slug}/page.tsx`
  const page = nav.match(new RegExp(`href: "/docs/${slug}",\\s*label: "([^"]+)"`))?.[1]
  if (page) addSections(readFileSync(file, "utf8"), page, `/docs/${slug}`)
}
for (const slug of docsSlugs.sort()) if (slug !== "changelog") addPage(slug)
for (const e of withPage.filter((x) => x.hasPage)) {
  const src = readFileSync(`src/app/(site)/docs/components/${e.slug}/page.tsx`, "utf8")
  const href = `/docs/components/${e.slug}`
  for (const t of TEMPLATE) {
    const prop = OPTIONAL[t.id]
    if (prop && !new RegExp(`^\\s+${prop}=`, "m").test(src)) continue
    sections.push({ page: e.name, href, id: t.id, title: t.title })
  }
  addSections(src, e.name, href)
}
// Tin đã ra đứng cuối: cùng khớp chữ gõ thì hướng dẫn hiện trước.
addPage("changelog")
save(
  SECTIONS_OUT,
  `// File sinh ra bởi scripts/mapping-build.ts từ các trang src/app/(site)/docs/**/page.tsx. Không sửa tay.

/** nested: mục con. Ví dụ của trang component cũng là mục con mà không ghi: ComponentDoc tự biết. */
export type DocSection = { page: string; href: string; id: string; title: string; nested?: true }

export const DOC_SECTIONS: readonly DocSection[] = ${JSON.stringify(sections, null, 2)}
`,
  `${sections.length} mục trong trang`
)

// Tên set trong file Figma khác tên trang của nó ("Nav item" nằm ở trang Sidebar): người đang xem bản thiết kế gõ đúng tên đó vào ô tìm.
// Nguồn là link docs trong description của từng set (bản chụp của pnpm figma:scan, CI kiểm link bằng pnpm figma:links).
const places = [
  ...withPage
    .filter((e) => e.hasPage)
    .map((e) => ({ href: `/docs/components/${e.slug}`, page: e.name }))
    .sort((a, b) => a.page.localeCompare(b.page, "en")),
  ...BLOCK_GROUPS.map((g) => ({ href: `/blocks/${g.slug}`, page: g.title, block: true })),
]
const { links } = JSON.parse(readFileSync("docs/figma-doc-links.json", "utf8")) as {
  links: { name: string; path: string }[]
}
const figmaSets = places.flatMap(({ href, page, ...rest }) => {
  const paths = new Map<string, Set<string>>()
  for (const { name, path } of links)
    // Set đã cất vào Archive (tên bắt đầu bằng dấu cảnh báo) không còn ai dùng cho thiết kế mới.
    if (path.split("#")[0] === href && !name.startsWith("⚠️") && norm(name) !== norm(page))
      paths.set(name, (paths.get(name) ?? new Set()).add(path))
  return [...paths]
    .sort(([a], [b]) => a.replace(/^\./, "").localeCompare(b.replace(/^\./, ""), "en"))
    // Một set vẽ nhiều block của cùng nhóm thì dẫn tới cả nhóm.
    .map(([name, to]) => ({ name, href: to.size === 1 ? [...to][0] : href, page, ...rest }))
})
save(
  FIGMA_OUT,
  `// File sinh ra bởi scripts/mapping-build.ts từ docs/figma-doc-links.json. Không sửa tay.

export type FigmaSet = {
  /** Tên set đúng như trong file Figma. Dấu chấm ở đầu: phần dựng sẵn bên trong, không có trong Assets. */
  name: string
  href: string
  /** Tên trang component, hoặc tên nhóm block. */
  page: string
  block?: true
}

/** Các set có tên khác tên trang của nó. */
export const FIGMA_SETS: readonly FigmaSet[] = ${JSON.stringify(figmaSets, null, 2)}
`,
  `${figmaSets.length} tên set Figma`
)

// Bảng chữ có sẵn của từng component (mục "Chữ có sẵn" ở trang component, trang Language): đọc thẳng từ code nên không lệch.
const vi = readPack(".", PACKS.vi)
const ja = readPack(".", PACKS.ja)
const labels: Record<string, string[][]> = {}
for (const [key, { text }] of [...readDefaults(".")].sort(([a], [b]) => a.split(".")[0].localeCompare(b.split(".")[0], "en"))) {
  const [component, ...name] = key.split(".")
  ;(labels[component] ??= []).push([name.join("."), text, vi.get(key)?.text ?? "", ja.get(key)?.text ?? ""])
}
save(
  LABELS_OUT,
  `// File sinh ra bởi scripts/mapping-build.ts từ LABELS trong registry/healing/ui và labels-vi.ts, labels-ja.ts. Không sửa tay.

/** Khoá, tiếng Anh (mặc định), tiếng Việt, tiếng Nhật. {tên}: giá trị ghép vào lúc chạy. */
export type LabelRow = readonly [key: string, en: string, vi: string, ja: string]

export const COMPONENT_LABELS: Readonly<Record<string, readonly LabelRow[]>> = {
${Object.entries(labels)
  .map(([component, rows]) => `  ${JSON.stringify(component)}: [\n${rows.map((r) => `    ${JSON.stringify(r)},\n`).join("")}  ],\n`)
  .join("")}}
`,
  `${Object.values(labels).flat().length} chữ của ${Object.keys(labels).length} component`
)

// Skill cho trợ lý AI (npx skills add) viết tay, riêng phần nằm giữa hai dấu <!-- tên:start --> và <!-- tên:end --> là sinh ra: cùng dữ
// liệu với trang docs nên không lệch.
const SKILL = "skills/healing-ui/SKILL.md"
const cell = (text: string) => text.replaceAll("|", "\\|")
const skillParts: Record<string, string[]> = {
  habits: [
    "| shadcn | Healing UI | Ghi chú |",
    "| --- | --- | --- |",
    ...SHADCN_HABITS.map(([from, to, note = ""]) => `| \`${cell(from)}\` | \`${cell(to)}\` | ${cell(note)} |`),
  ],
  blocks: BLOCK_CATEGORIES.map(({ slug, title }) => {
    const groups = BLOCK_GROUPS.filter((group) => group.category === slug)
    return `- ${title}: ${groups.map((group) => `\`${group.slug}\` ${group.blocks.length}`).join(", ")}`
  }),
}
let skill = readFileSync(SKILL, "utf8")
for (const [name, lines] of Object.entries(skillParts)) {
  const [start, end] = [`<!-- ${name}:start -->`, `<!-- ${name}:end -->`]
  const [from, to] = [skill.indexOf(start), skill.indexOf(end)]
  if (from < 0 || to < from) throw new Error(`${SKILL}: thiếu cặp dấu ${start}, ${end}`)
  skill = `${skill.slice(0, from)}${start}\n\n${lines.join("\n")}\n\n${skill.slice(to)}`
}
save(SKILL, skill, `${SHADCN_HABITS.length} quy ước, ${BLOCK_GROUPS.length} nhóm block`)
