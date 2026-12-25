import { readFileSync } from "node:fs"
import { join } from "node:path"

import { BlockViewer } from "@/components/BlockViewer"
import { PackageCommand } from "@/components/PackageCommand"
import type { Block } from "@/lib/blocks"
import heights from "@/lib/generated/block-heights.json"

const FOLDER = "registry/healing/blocks"

// Đọc mã các file của block lúc build (trang tĩnh) rồi đưa cho BlockViewer. Đường dẫn import giữ như registry
// (@/registry/healing/...); shadcn CLI đổi theo components.json của dự án khi cài.
export function BlockDisplay({ block }: { block: Block }) {
  const files = block.files.map((file) => {
    const path = file.slice(FOLDER.length + 1)
    return {
      // Hiện đường dẫn trong block (page.tsx, components/…), kể cả file dùng chung từ block khác.
      path: path.replace(/^[^/]+\//, ""),
      // Ghi rõ thư mục: đường dẫn ghép hoàn toàn từ biến làm Next gói cả repo vào máy chủ.
      code: readFileSync(join(process.cwd(), FOLDER, path), "utf8"),
    }
  })
  return (
    <BlockViewer
      block={block}
      files={files}
      height={(heights as Record<string, number>)[block.name]}
      install={<PackageCommand command={`shadcn@latest add @healing/${block.name}`} />}
    />
  )
}
