// Sinh phần docs đọc được bằng máy, từ chính các trang docs (scripts/lib/docs). Chạy trong pnpm build, không commit:
//   public/docs/**/*.md                       bản Markdown của từng trang: thêm .md vào cuối đường dẫn trang
//   public/llms.txt                           mục lục cho trợ lý AI
//   public/blocks/<nhóm>.md, public/blocks.md block của từng nhóm, và mọi block trong một tệp, kèm lệnh cài
//   public/.well-known/agent-skills/          skills/healing-ui và mục lục, để cài skill thẳng từ website
//   public/rss.xml                            kênh RSS của trang Changelog, mỗi mục một tin
//   src/lib/generated/examples/<slug>.json    mã của từng ví dụ, cho nút "Xem mã" (ComponentDoc)
//   src/lib/generated/intros.json             câu giới thiệu từng trang, cho máy tìm kiếm và thẻ xem trước (src/lib/page-metadata.ts)
// --if-missing: chỉ chạy khi chưa có (pnpm dev sau khi vừa tải kho về). Sửa ví dụ thì chạy lại để thấy mã mới.
import { createHash } from "node:crypto"
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { dirname, join, resolve } from "node:path"

import registry from "../registry.json" with { type: "json" }
import { INIT_COMMAND } from "../src/lib/install.ts"
import { docsExamples } from "./lib/docs/examples.ts"
import { load } from "./lib/docs/load.ts"
import { absolute, pageMarkdown, type PageMarkdown } from "./lib/docs/markdown.ts"

const ROOT = resolve(import.meta.dirname, "..")
const EXAMPLES = join(ROOT, "src/lib/generated/examples")
const INTROS = join(ROOT, "src/lib/generated/intros.json")
const PUBLIC = join(ROOT, "public")

if (process.argv.includes("--if-missing") && [EXAMPLES, INTROS].every((path) => existsSync(path))) process.exit()

const { SITE_NAME, SITE_URL, SITE_DESCRIPTION, DOCS_NAV, DOCS_PAGES } = load(
  join(ROOT, "src/lib/site.ts")
) as typeof import("../src/lib/site.ts")
const { COMPONENTS } = load(
  join(ROOT, "src/lib/generated/components.ts")
) as typeof import("../src/lib/generated/components.ts")
const { BLOCK_GROUPS, BLOCKS } = load(join(ROOT, "src/lib/blocks.ts")) as typeof import("../src/lib/blocks.ts")

const write = (file: string, text: string) => {
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, text)
}

rmSync(EXAMPLES, { recursive: true, force: true })
rmSync(join(PUBLIC, "docs"), { recursive: true, force: true })
rmSync(join(PUBLIC, "blocks"), { recursive: true, force: true })

const codes = new Map<string, Map<string, string>>()
for (const { slug, id, code } of await docsExamples()) {
  const page = codes.get(slug) ?? new Map<string, string>()
  codes.set(slug, page.set(id, code))
}
for (const [slug, page] of codes)
  write(join(EXAMPLES, `${slug}.json`), `${JSON.stringify(Object.fromEntries(page), null, 2)}\n`)

const pages = new Map<string, PageMarkdown>()
for (const href of DOCS_PAGES) {
  const page = await pageMarkdown(join(ROOT, "src/app/(site)", href, "page.tsx"), href)
  for (const [id, code] of codes.get(href.replace("/docs/components/", "")) ?? [])
    if (!page.markdown.includes(code)) throw new Error(`${href}: ví dụ "${id}" không có nút "Xem mã" (ComponentDoc không thấy Section đó)`)
  pages.set(href, page)
  write(join(PUBLIC, `${href}.md`), page.markdown)
}

/** Phần đầu của đoạn chữ, tới dấu ngắt đầu tiên nằm ngoài ngoặc. "3. Color" không phải hết câu. */
function opening(text: string, marks: string) {
  let depth = 0
  for (let i = 0; i < text.length; i++) {
    if (text[i] === "(") depth++
    else if (text[i] === ")") depth--
    else if (depth === 0 && marks.includes(text[i]) && text[i + 1] === " " && !/\d/.test(text[i - 1]))
      return text.slice(0, i)
  }
  return text.replace(/\.$/, "")
}

/** Chữ trơn, không còn dấu Markdown của link, mã, chữ đậm. */
const plain = (markdown: string) => markdown.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/`|\*\*|\\(?=<)/g, "")

/** Các câu đầu của đoạn mở đầu, trọn câu và không quá 160 chữ cái (câu đầu dài hơn thì vẫn giữ trọn). */
function intro(summary: string) {
  let rest = plain(summary)
  let text = ""
  while (rest) {
    const sentence = opening(rest, ".")
    const longer = `${text} ${sentence}.`.trim()
    if (text && longer.length > 160) break
    text = longer
    rest = rest.slice(sentence.length + 1).trim()
  }
  return text
}
write(INTROS, `${JSON.stringify(Object.fromEntries([...pages].map(([href, page]) => [href, intro(page.summary)])), null, 2)}\n`)

/** Một câu nói trang này để làm gì, kèm tên khác để tìm cho ra. Mô tả trong registry có danh sách prop sau dấu hai chấm: bỏ, vì trang đã có. */
const about = (href: string) => {
  const slug = href.replace("/docs/components/", "")
  const described = registry.items.find((item) => item.name === slug)?.description
  const first = described ? opening(described, ".:;") : opening(pages.get(href)!.summary, ".")
  const aliases = COMPONENTS.find((c) => c.slug === slug)?.aliases ?? []
  return `${first}.${aliases.length ? ` Tên khác: ${aliases.join(", ")}.` : ""}`
}
const install = (name: string) => `npx shadcn@latest add @healing/${name}`

const blockLines = (blocks: typeof BLOCKS, note: (name: string) => string = () => "") =>
  blocks.map((block) => `- \`@healing/${block.name}\`: ${block.description}${note(block.name)}`).join("\n")
/** Trang mẫu của block vào chỗ nào trong dự án; `<tên>` là tên block. */
const pageOf = (name: string) => {
  const files: { type: string; target?: string }[] = registry.items.find((item) => item.name === name)?.files ?? []
  const target = files.find((file) => file.type === "registry:page")?.target
  if (!target) throw new Error(`${name}: registry.json không có tệp registry:page`)
  return target.replace(name, "<tên>")
}
for (const group of BLOCK_GROUPS) {
  const [first] = group.blocks
  const targets = new Set(group.blocks.map((block) => pageOf(block.name)))
  const target = targets.size === 1 ? [...targets][0] : undefined
  write(
    join(PUBLIC, `blocks/${group.slug}.md`),
    `${[
      `# ${group.title}`,
      `Trang gốc: ${SITE_URL}/blocks/${group.slug}`,
      `${group.blocks.length} block. Cài một block là cài luôn các component nó dùng: \`${install(first.name)}\`.`,
      `Trang mẫu vào ${target ? `\`${target}\`` : "đường dẫn ghi ở cuối mỗi dòng"}, các phần của nó vào \`components/\`. Xem trước: ${SITE_URL}/view/${first.name}, đổi tên block ở cuối.`,
      blockLines(group.blocks, (name) => (target ? "" : ` Trang mẫu: \`${pageOf(name)}\`.`)),
    ].join("\n\n")}\n`
  )
}
write(
  join(PUBLIC, "blocks.md"),
  `${[
    "# Blocks",
    `Trang gốc: ${SITE_URL}/blocks`,
    `${BLOCKS.length} block ghép sẵn từ component Healing UI. Cài một block là cài luôn các component nó dùng: \`${install("log-in-01")}\`. Mỗi nhóm có tệp riêng, nhẹ hơn: ${SITE_URL}/blocks/log-in.md.`,
    ...BLOCK_GROUPS.flatMap((group) => [`## [${group.title}](${SITE_URL}/blocks/${group.slug})`, blockLines(group.blocks)]),
  ].join("\n\n")}\n`
)

const section = (href: string, id: string) => {
  const found = pages.get(href)?.sections.get(id)
  if (!found) throw new Error(`${href}: không có mục "${id}" cho llms.txt`)
  return found
}
write(
  join(PUBLIC, "llms.txt"),
  `${[
    `# ${SITE_NAME}`,
    `> ${SITE_DESCRIPTION}`,
    `Component React (Base UI, Tailwind CSS v4), cài mã nguồn vào dự án qua shadcn CLI. Dự án chưa có Healing UI: \`npx ${INIT_COMMAND}\`, chi tiết ở ${absolute("/docs/installation")}. Rồi thêm từng component: \`${install("button")}\`.`,
    "Mọi trang docs có bản Markdown: thêm `.md` vào cuối đường dẫn. Trang component có mã chép được của từng ví dụ và bảng props; đọc trang đó trước khi dùng component.",
    // Trước danh sách link chỉ được có chữ và bảng, không có tiêu đề (llmstxt.org).
    section("/docs/ai-assistants", "habits").replace(/^## (.*)\n/, "**$1**\n"),
    ...DOCS_NAV.map((group) =>
      [
        `## ${group.title}`,
        group.items
          .filter((item) => item.href)
          .map((item) => `- [${item.label}](${absolute(item.href!)}): ${about(item.href!)}`)
          .join("\n"),
      ].join("\n\n")
    ),
    "## Blocks",
    `${BLOCKS.length} khối giao diện ghép sẵn, chia ${BLOCK_GROUPS.length} nhóm. Tất cả trong một tệp: [blocks.md](${SITE_URL}/blocks.md).`,
    BLOCK_GROUPS.map((group) => `- [${group.title}](${SITE_URL}/blocks/${group.slug}.md): ${group.blocks.length} block.`).join("\n"),
    "## Registry",
    `- [registry.json](${SITE_URL}/r/registry.json): danh sách mọi item, định dạng của shadcn.\n- Một item: \`${SITE_URL}/r/<tên>.json\`, ví dụ ${SITE_URL}/r/button.json.`,
  ].join("\n\n")}\n`
)

// Địa chỉ và định dạng theo Agent Skills Discovery 0.2.0: `npx skills add healing-ui.vercel.app` đọc index.json rồi so mã băm của tệp tải về.
const SKILL = "healing-ui"
const skill = readFileSync(join(ROOT, `skills/${SKILL}/SKILL.md`), "utf8")
const described = /^description: (".+")$/m.exec(skill)?.[1]
if (!described) throw new Error(`skills/${SKILL}/SKILL.md: thiếu description trên một dòng, trong ngoặc kép`)
const SKILLS = ".well-known/agent-skills"
write(join(PUBLIC, SKILLS, SKILL, "SKILL.md"), skill)
write(
  join(PUBLIC, SKILLS, "index.json"),
  `${JSON.stringify(
    {
      $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
      skills: [
        {
          name: SKILL,
          type: "skill-md",
          description: JSON.parse(described),
          url: `/${SKILLS}/${SKILL}/SKILL.md`,
          digest: `sha256:${createHash("sha256").update(skill).digest("hex")}`,
        },
      ],
    },
    null,
    2
  )}\n`
)

const CHANGELOG = "/docs/changelog"
const escaped = (text: string) => text.replace(/[&<>]/g, (char) => `&#${char.charCodeAt(0)};`)
const news = [...pages.get(CHANGELOG)!.sections].map(([id, markdown]) => {
  const [, title, day, month, year, body] = /^## (.+)\n\n(\d\d)\/(\d\d)\/(\d{4})\n\n([^]+)$/.exec(markdown) ?? []
  if (!body) throw new Error(`${CHANGELOG}: mục "${id}" thiếu ngày hoặc nội dung`)
  const url = `${SITE_URL}${CHANGELOG}#${id}`
  // Kênh tin chỉ cần chữ: bỏ khung lệnh, dấu đầu dòng.
  const text = plain(body.replace(/```[^]*?```/g, "").replace(/^- /gm, "")).replace(/\s+/g, " ").trim()
  return { title, url, date: new Date(`${year}-${month}-${day}`).toUTCString(), text }
})
write(
  join(PUBLIC, "rss.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${SITE_NAME} Changelog</title>
<link>${SITE_URL}${CHANGELOG}</link>
<atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml"/>
<description>${escaped(intro(pages.get(CHANGELOG)!.summary))}</description>
<language>vi</language>
<lastBuildDate>${news[0].date}</lastBuildDate>
${news
  .map(
    (item) => `<item>
<title>${escaped(item.title)}</title>
<link>${item.url}</link>
<guid>${item.url}</guid>
<pubDate>${item.date}</pubDate>
<description>${escaped(item.text)}</description>
</item>`
  )
  .join("\n")}
</channel>
</rss>
`
)

console.log(`docs-build: ${pages.size} trang Markdown, mã của ${[...codes.values()].reduce((n, page) => n + page.size, 0)} ví dụ, ${BLOCKS.length} block`)
