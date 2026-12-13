// Đường dẫn trang có thật của docs site, đọc từ src/app (mọi thư mục có page.tsx).
// Bỏ route động [x], thư mục riêng _x; nhóm (x) không thành đoạn đường dẫn.
import { readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"

export function routes(dir = "src/app", base = ""): string[] {
  const out: string[] = []
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (e.isFile() && e.name === "page.tsx") out.push(base || "/")
    if (!e.isDirectory() || e.name.startsWith("[") || e.name.startsWith("_")) continue
    const seg = e.name.startsWith("(") ? "" : `/${e.name}`
    out.push(...routes(join(dir, e.name), base + seg))
  }
  return out.sort()
}

/** Đường dẫn cũ có redirect trong next.config.ts (mảng MOVED: /docs/<tên> → /docs/components/<tên>). */
export function redirectSources(): string[] {
  const src = readFileSync("next.config.ts", "utf8")
  const m = src.match(/const MOVED = \[([\s\S]*?)\]/)
  if (!m) throw new Error("next.config.ts: không tìm thấy mảng MOVED")
  return [...m[1].matchAll(/"([^"]+)"/g)].map((x) => `/docs/${x[1]}`)
}
