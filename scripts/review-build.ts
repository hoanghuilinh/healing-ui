// Dựng trang duyệt review-out/<tên>/index.html: mỗi hàng ảnh Figma (f/<id>.png) trên ảnh code (c/<id>.png),
// nút Ổn / Cần sửa, ghi chú, Copy kết quả. Câu hỏi không có ảnh: thêm vào "questions" trong spec.
// Dùng: node --experimental-strip-types scripts/review-build.ts badge
import { existsSync, readFileSync, writeFileSync } from "node:fs"
import { join, resolve } from "node:path"

const name = process.argv[2]
if (!name) {
  console.error("Dùng: review-build.ts <tên spec, ví dụ badge>")
  process.exit(1)
}
const ROOT = resolve(import.meta.dirname, "..")
const spec = JSON.parse(
  readFileSync(join(ROOT, "scripts", "review", `${name}.json`), "utf8")
)
const dir = join(ROOT, "review-out", name)

// Kích thước PNG đọc từ header IHDR (không cần thư viện ảnh).
function png(path: string) {
  const buf = readFileSync(path)
  return {
    src: `data:image/png;base64,${buf.toString("base64")}`,
    w: buf.readUInt32BE(16),
    h: buf.readUInt32BE(20),
  }
}

const missing: string[] = []
const items = spec.rows.map(
  (r: { id: string; label: string; note?: string }) => {
    const f = join(dir, "f", `${r.id}.png`)
    const c = join(dir, "c", `${r.id}.png`)
    for (const p of [f, c]) if (!existsSync(p)) missing.push(p)
    return {
      id: r.id,
      label: r.label,
      n: r.note ?? "",
      f: existsSync(f) ? png(f) : null,
      c: existsSync(c) ? png(c) : null,
    }
  }
)
for (const q of spec.questions ?? [])
  items.push({ id: q.id, label: q.label, n: q.note, f: null, c: null })
if (missing.length) {
  console.error(`review-build: thiếu ảnh\n${missing.join("\n")}`)
  process.exit(1)
}

const tpl = readFileSync(
  join(ROOT, "scripts", "review", "template.html"),
  "utf8"
)
const html = tpl
  .replaceAll("{{COMPONENT}}", spec.component)
  .replace("{{KEY}}", `hui:review-${name}-v1`)
  .replace("/*ITEMS*/", JSON.stringify(items))
writeFileSync(join(dir, "index.html"), html)
console.log(`review-build: ${join(dir, "index.html")} (${items.length} mục)`)
