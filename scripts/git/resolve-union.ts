// Gộp xung đột kiểu "hai bên cùng thêm dòng" (docs/lessons.md, CHANGELOG.md, FIGMA_FEEDBACK.md): giữ cả hai bên, bỏ dòng trùng.
// Dừng nếu hai bên có cùng một hàng bảng (ô đầu giống nhau, ví dụ "| 53 |") mà nội dung khác:
// 13/12/2026 cách gộp cũ giữ cả bản "Mở" lẫn "Đã sửa" của FB-50, FB-53.
// Dùng: pnpm git:resolve-union FIGMA_FEEDBACK.md
import { readFileSync, writeFileSync } from "node:fs"
import { parse } from "./conflicts.ts"

const file = process.argv[2]
if (!file) throw new Error("thiếu đường dẫn file")
const rowKey = (l: string) => l.match(/^\|\s*([^|]+?)\s*\|/)?.[1]
const out: string[] = []
const clashes: string[] = []
for (const p of parse(readFileSync(file, "utf8"))) {
  if (typeof p === "string") {
    out.push(p)
    continue
  }
  const oursRows = new Map(p.ours.flatMap((l) => (rowKey(l) ? [[rowKey(l)!, l] as const] : [])))
  for (const l of p.theirs) {
    const k = rowKey(l)
    if (k && oursRows.has(k) && oursRows.get(k) !== l) clashes.push(k)
  }
  const seen = new Set<string>()
  for (const l of [...p.ours, ...p.theirs]) {
    if (!seen.has(l)) out.push(l)
    seen.add(l)
  }
}
if (clashes.length) {
  console.error(`DỪNG: hàng bảng khác nhau ở hai bên: ${clashes.join(", ")}; gộp tay`)
  process.exit(1)
}
writeFileSync(file, out.join("\n"))
console.log(`resolve-union: ${file} xong`)
