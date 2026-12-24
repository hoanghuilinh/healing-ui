// pnpm figma:links: kiểm link docs, block trong description Figma (bản chụp docs/figma-doc-links.json, cập nhật mỗi lần figma:scan).
// Lỗi (CI dừng): link trỏ trang không có và cũng không có redirect, hoặc trỏ mục không có trong trang (sau dấu #),
//   tức người bấm link trong Figma gặp 404 hoặc rơi về đầu trang.
//   Thường do đổi tên hoặc xoá trang docs, mục, block mà quên redirect (CLAUDE.md A8) hoặc quên sửa Figma.
// Cảnh báo: link cũ còn chạy nhờ redirect (sửa Figma ở đợt CS kế tiếp, FIGMA_FEEDBACK).
import { readFileSync } from "node:fs"

import { BLOCK_GROUPS } from "../src/lib/blocks.ts"
import { DOC_SECTIONS } from "../src/lib/generated/doc-sections.ts"
import { redirectSources, routes } from "./lib/routes.ts"

type Snapshot = {
  scannedAt: string
  links: { id: string; name: string; path: string }[]
}

const snap = JSON.parse(
  readFileSync("docs/figma-doc-links.json", "utf8")
) as Snapshot
const moved = new Set(redirectSources())
/** Trang có thật; trang nhóm block là route động nên lấy từ BLOCK_GROUPS. */
const pages = new Set([
  ...routes(),
  ...BLOCK_GROUPS.map((group) => `/blocks/${group.slug}`),
])
/** Mục có thật trong trang: từng block trong trang nhóm, từng Section trong trang docs. */
const places = new Set([
  ...BLOCK_GROUPS.flatMap((group) =>
    group.blocks.map((block) => `/blocks/${group.slug}#${block.name}`)
  ),
  ...DOC_SECTIONS.map((section) => `${section.href}#${section.id}`),
])

const links = snap.links.map((link) => {
  const [page] = link.path.split("#")
  if (!pages.has(page))
    return { ...link, state: moved.has(page) ? "old" : "page" }
  return {
    ...link,
    state: link.path === page || places.has(link.path) ? "ok" : "place",
  }
})
const old = links.filter((l) => l.state === "old")
const dead = links.filter((l) => l.state === "page" || l.state === "place")

for (const l of old)
  console.warn(
    `cảnh báo: ${l.name} (${l.id}) trỏ ${l.path}, còn chạy nhờ redirect; sửa trong Figma.`
  )
for (const l of dead)
  console.error(
    `lỗi: ${l.name} (${l.id}) trỏ ${l.path}: ${l.state === "page" ? "trang không có, không có redirect" : "trang có nhưng không có mục này"}.`
  )
console.log(
  `figma:links: ${links.length} link (quét ${snap.scannedAt.slice(0, 10)}), ${old.length} cũ, ${dead.length} hỏng.`
)
if (dead.length) process.exit(1)
