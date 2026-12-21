import { readFileSync } from "node:fs"
import { join } from "node:path"

import { BlockViewer } from "@/components/BlockViewer"
import { PackageCommand } from "@/components/PackageCommand"
import type { Block } from "@/lib/blocks"

// Đọc mã các file của block lúc build (trang tĩnh) rồi đưa cho BlockViewer. Đường dẫn import giữ như registry
// (@/registry/healing/...); shadcn CLI đổi theo components.json của dự án khi cài.
export function BlockDisplay({ block }: { block: Block }) {
  // Hiện đường dẫn trong block (page.tsx, components/…), kể cả file dùng chung từ block khác.
  const files = block.files.map((path) => ({
    path: path.replace(/^registry\/healing\/blocks\/[^/]+\//, ""),
    code: readFileSync(join(process.cwd(), path), "utf8"),
  }))
  return <BlockViewer block={block} files={files} install={<PackageCommand command={`shadcn@latest add @healing/${block.name}`} />} />
}
