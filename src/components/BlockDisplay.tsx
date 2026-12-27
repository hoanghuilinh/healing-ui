import { BlockViewer } from "@/components/BlockViewer"
import { PackageCommand } from "@/components/PackageCommand"
import type { Block } from "@/lib/blocks"
import heights from "@/lib/generated/block-heights.json"

/** Một block ở trang nhóm: khung xem cao theo số đo sẵn và lệnh cài. */
export function BlockDisplay({ block }: { block: Block }) {
  return (
    <BlockViewer
      block={block}
      height={(heights as Record<string, number>)[block.name]}
      install={<PackageCommand command={`shadcn@latest add @healing/${block.name}`} />}
    />
  )
}
