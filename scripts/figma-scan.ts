// pnpm figma:scan: in đoạn quét gộp (scripts/figma/scan-all.js) để dán vào MCP use_figma.
// Repo không gọi thẳng được Figma (không có token); Claude chạy qua MCP. A9 bước 1 và sau mỗi đợt sửa description.
// Đầu đoạn quét chèn DOC_PATHS: mọi đường dẫn trang có thật của docs site (lấy từ src/app),
// để bắt link docs cũ trong description (ví dụ /docs/button sau khi trang chuyển sang /docs/components/button).
import { readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"

function routes(dir: string, base = ""): string[] {
  const out: string[] = []
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (e.isFile() && e.name === "page.tsx") out.push(base || "/")
    if (!e.isDirectory() || e.name.startsWith("[") || e.name.startsWith("_")) continue
    const seg = e.name.startsWith("(") ? "" : `/${e.name}`
    out.push(...routes(join(dir, e.name), base + seg))
  }
  return out
}

const paths = routes("src/app").sort()
process.stdout.write(`const DOC_PATHS = ${JSON.stringify(paths)}\n`)
process.stdout.write(readFileSync("scripts/figma/scan-all.js", "utf8"))
