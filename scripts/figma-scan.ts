// pnpm figma:scan: in đoạn quét gộp (scripts/figma/scan-all.js) để dán vào MCP use_figma.
// Repo không gọi thẳng được Figma (không có token); Claude chạy qua MCP. A9 bước 1 và sau mỗi đợt sửa description.
import { readFileSync } from "node:fs"

process.stdout.write(readFileSync("scripts/figma/scan-all.js", "utf8"))
