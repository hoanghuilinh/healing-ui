// pnpm figma:scan: in đoạn quét gộp (scripts/figma/scan-all.js) để dán vào MCP use_figma.
// Repo không gọi thẳng được Figma (không có token); Claude chạy qua MCP. A9 bước 1 và sau mỗi đợt sửa description.
// Đầu đoạn quét chèn DOC_PATHS: mọi đường dẫn trang có thật của docs site (lấy từ src/app),
// để bắt link docs cũ trong description (ví dụ /docs/button sau khi trang chuyển sang /docs/components/button).
// Kết quả `links` của lần quét: lưu vào docs/figma-doc-links.json để CI kiểm (pnpm figma:links);
// `keywords` lưu vào docs/figma-keywords.json (pnpm mapping:build so với mục 16 bảng mapping).
import { readFileSync } from "node:fs"

import { routes } from "./lib/routes.ts"

process.stdout.write(`const DOC_PATHS = ${JSON.stringify(routes())}\n`)
process.stdout.write(readFileSync("scripts/figma/scan-all.js", "utf8"))
