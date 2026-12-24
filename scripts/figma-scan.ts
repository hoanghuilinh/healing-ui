// pnpm figma:scan: in đoạn quét gộp (scripts/figma/scan-all.js) để dán vào MCP use_figma.
// Repo không gọi thẳng được Figma (không có token); Claude chạy qua MCP. A9 bước 1 và sau mỗi đợt sửa description.
// pnpm figma:scan <tệp kết quả>: ghi `links` vào docs/figma-doc-links.json (CI kiểm bằng pnpm figma:links),
// `keywords` vào docs/figma-keywords.json (pnpm mapping:build so với mục 16 bảng mapping). Không chép tay:
// chép tay từng bỏ sót 17 link và mọi link tới từng block (24/12/2026).
import { readFileSync, writeFileSync } from "node:fs"

const LINKS = "docs/figma-doc-links.json"
const KEYWORDS = "docs/figma-keywords.json"

/** Kết quả của scan-all.js; links, keywords là các dòng "id|tên|giá trị". */
type Scan = {
  scannedAt: string
  ok: boolean
  fix: string
  descriptions: { count: number; hits: { id: string; name: string }[] }
  codeSyntax: { missing: string[]; dup: string[] }
  links: string
  keywords: string
}

const rows = (text: string) =>
  text.split("\n").map((line) => {
    const [id, name, ...rest] = line.split("|")
    return { id, name, value: rest.join("|") }
  })

/** Giữ thứ tự của bản cũ để git diff chỉ hiện phần đổi; set mới nằm cuối. */
function keepOrder<T extends { id: string }>(
  next: T[],
  old: { id: string }[]
): T[] {
  const seat = new Map<string, number>()
  old.forEach(({ id }, i) => seat.has(id) || seat.set(id, i))
  return next
    .map((row, i) => ({ row, i, at: seat.get(row.id) ?? Infinity }))
    .sort((a, b) => (a.at === b.at ? a.i - b.i : a.at - b.at))
    .map(({ row }) => row)
}

function save(file: string) {
  const scan = JSON.parse(readFileSync(file, "utf8")) as Scan
  if (!scan.ok) {
    console.error(`figma:scan: chưa đạt, chưa lưu. ${scan.fix}`)
    for (const h of scan.descriptions.hits)
      console.error(`  mô tả mã hoá lặp: ${h.name} (${h.id})`)
    for (const name of scan.codeSyntax.missing)
      console.error(`  biến thiếu Code syntax: ${name}`)
    for (const pair of scan.codeSyntax.dup)
      console.error(`  Code syntax trùng: ${pair}`)
    process.exit(1)
  }

  const oldLinks = JSON.parse(readFileSync(LINKS, "utf8")) as {
    note: string
    links: { id: string }[]
  }
  const links = keepOrder(
    rows(scan.links).map(({ id, name, value }) => ({ id, name, path: value })),
    oldLinks.links
  )
  const q = (s: string) => JSON.stringify(s)
  const body = links
    .map(
      (l) =>
        `    { "id": ${q(l.id)}, "name": ${q(l.name)}, "path": ${q(l.path)} }`
    )
    .join(",\n")
  writeFileSync(
    LINKS,
    `{\n  "scannedAt": ${q(scan.scannedAt)},\n  "note": ${q(oldLinks.note)},\n  "links": [\n${body}\n  ]\n}\n`
  )

  const oldKeywords = JSON.parse(readFileSync(KEYWORDS, "utf8")) as {
    sets: { id: string }[]
  }
  const sets = keepOrder(
    rows(scan.keywords).map(({ id, name, value }) => ({
      id,
      name,
      keywords: value.split(","),
    })),
    oldKeywords.sets
  )
  writeFileSync(
    KEYWORDS,
    `${JSON.stringify({ ...oldKeywords, scannedAt: scan.scannedAt, sets }, null, 2)}\n`
  )

  console.log(
    `figma:scan: đã lưu ${links.length} link, ${sets.length} set có từ khoá. Chạy tiếp pnpm figma:links, pnpm mapping:build.`
  )
}

const file = process.argv[2]
if (file) save(file)
else process.stdout.write(readFileSync("scripts/figma/scan-all.js", "utf8"))
