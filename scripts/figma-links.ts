// pnpm figma:links: kiểm link docs trong description Figma (bản chụp docs/figma-doc-links.json, cập nhật mỗi lần figma:scan).
// Lỗi (CI dừng): link trỏ trang không có và cũng không có redirect, tức người bấm link trong Figma gặp 404.
//   Thường do đổi tên hoặc xoá trang docs mà quên redirect (CLAUDE.md A8) hoặc quên sửa Figma.
// Cảnh báo: link cũ còn chạy nhờ redirect (sửa Figma ở đợt CS kế tiếp, FIGMA_FEEDBACK).
import { readFileSync } from "node:fs"

import { redirectSources, routes } from "./lib/routes.ts"

type Snapshot = {
  scannedAt: string
  links: { id: string; name: string; path: string }[]
}

const snap = JSON.parse(readFileSync("docs/figma-doc-links.json", "utf8")) as Snapshot
const live = new Set(routes())
const moved = new Set(redirectSources())
const dead = snap.links.filter((l) => !live.has(l.path) && !moved.has(l.path))
const old = snap.links.filter((l) => !live.has(l.path) && moved.has(l.path))

for (const l of old) console.warn(`cảnh báo: ${l.name} (${l.id}) trỏ ${l.path}, còn chạy nhờ redirect; sửa trong Figma.`)
for (const l of dead) console.error(`lỗi: ${l.name} (${l.id}) trỏ ${l.path}: trang không có, không có redirect.`)
console.log(`figma:links: ${snap.links.length} link (quét ${snap.scannedAt.slice(0, 10)}), ${old.length} cũ, ${dead.length} hỏng.`)
if (dead.length) process.exit(1)
