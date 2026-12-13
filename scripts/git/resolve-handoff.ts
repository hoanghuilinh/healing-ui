// Gộp xung đột docs/HANDOFF.md khi rebase chuỗi PR: lấy bản của commit đang nối (theirs),
// riêng dòng "5. **" (tiến độ chuỗi PR) giữ bản HEAD. Dừng nếu số đầu mục ít hơn bản theirs (13/12/2026 từng mất mục 2, 3, 4).
// Dùng: pnpm git:resolve-handoff docs/HANDOFF.md && git add docs/HANDOFF.md && GIT_EDITOR=true git rebase --continue
import { readFileSync, writeFileSync } from "node:fs"
import { countItems, parse } from "./conflicts.ts"

const file = process.argv[2]
if (!file) throw new Error("thiếu đường dẫn file")
const out: string[] = []
const theirsFull: string[] = []
for (const p of parse(readFileSync(file, "utf8"))) {
  if (typeof p === "string") {
    out.push(p)
    theirsFull.push(p)
    continue
  }
  theirsFull.push(...p.theirs)
  const head5 = p.ours.find((l) => l.startsWith("5. **"))
  const res = p.theirs.map((l) => (head5 && l.startsWith("5. **") ? head5 : l))
  if (head5 && !p.theirs.some((l) => l.startsWith("5. **"))) res.push(head5)
  out.push(...res)
}
if (countItems(out) < countItems(theirsFull)) {
  console.error(`DỪNG: số đầu mục giảm (${countItems(theirsFull)} xuống ${countItems(out)}), gộp tay`)
  process.exit(1)
}
writeFileSync(file, out.join("\n"))
console.log(`resolve-handoff: ${file} xong, ${countItems(out)} đầu mục`)
