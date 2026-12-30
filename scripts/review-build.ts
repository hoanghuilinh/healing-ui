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
// Câu hỏi: object {id, label, note} hoặc chuỗi (icon-button.json dùng chuỗi; trước đây hiện "undefined").
type Question = string | { id: string; label: string; note?: string }
for (const [i, q] of ((spec.questions ?? []) as Question[]).entries())
  items.push(
    typeof q === "string"
      ? { id: `q${i + 1}`, label: q, n: "", f: null, c: null }
      : { id: q.id, label: q.label, n: q.note ?? "", f: null, c: null }
  )

// Hiệu ứng ảnh so tự động không kiểm (tests/visual.spec.ts tắt khi chụp vì vẽ không ổn định, ví dụ
// backdrop-filter): mỗi hiệu ứng thành một mục "nhìn bằng mắt" trên trang duyệt.
// Code của component có backdrop-blur mà spec thiếu "effects" thì dừng, để không sót.
const kebab = spec.component.toLowerCase().replace(/[^a-z0-9]+/g, "-")
const src = [`${kebab}.tsx`, `${kebab}-variants.tsx`, "button-variants.tsx"]
  .map((f) => join(ROOT, "registry", "healing", "ui", f))
  .filter((p) => existsSync(p))
const own = join(ROOT, "registry", "healing", "ui", `${kebab}.tsx`)
// File dùng chung (button-variants.tsx) chỉ tính khi component import nó.
const uses = (p: string) =>
  p === own ||
  (existsSync(own) &&
    readFileSync(own, "utf8").includes(
      `/${p.split("/").pop()!.replace(/\.tsx?$/, "")}"`
    ))
// Blur trong button-variants.tsx chỉ ở hierarchy glass, overlay*: component cố định hierarchy khác (Toggle: tertiary) thì không tính.
const BLUR_HIERARCHY = /^(glass|overlay(-light|-ghost)?)$/
const fixedHierarchies = existsSync(own)
  ? [...readFileSync(own, "utf8").matchAll(/hierarchy: "([a-z-]+)"/g)].map((m) => m[1])
  : []
// Chỉ lấy hằng viền (RIM, RIM_GRADIENT) mà không dùng buttonVariants (Rating scale) thì cũng không tính.
const importsButtonVariants = existsSync(own) && /\bbuttonVariants\b/.test(readFileSync(own, "utf8"))
const skipShared = (p: string) =>
  p.endsWith("button-variants.tsx") &&
  (!importsButtonVariants ||
    (fixedHierarchies.length > 0 &&
      !fixedHierarchies.some((h) => BLUR_HIERARCHY.test(h))))
const blur = src.some(
  (p) => uses(p) && !skipShared(p) && /backdrop-blur-(sm|md|lg|xl)/.test(readFileSync(p, "utf8"))
)
type Effect = { id: string; label: string; note: string }
const effects: Effect[] = spec.effects ?? []
if (blur && !effects.length) {
  console.error(
    `review-build: ${spec.component} có backdrop-blur nhưng spec thiếu "effects" (mục nhìn bằng mắt, xem scripts/review/README.md)`
  )
  process.exit(1)
}
for (const e of effects)
  items.push({
    id: `effect-${e.id}`,
    label: `Hiệu ứng cần nhìn bằng mắt: ${e.label}`,
    n: `${e.note} Ảnh so tự động không kiểm hiệu ứng này; so bằng mắt ở hàng ảnh tương ứng phía trên.`,
    f: null,
    c: null,
  })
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
