// Sinh trang xem riêng của từng block, src/app/view/<tên>/page.tsx, theo danh sách ở src/lib/blocks.ts. Chạy trong pnpm dev và
// pnpm build, không commit. Thêm hay bỏ block lúc pnpm dev đang chạy: gọi pnpm blocks:views.
// Mỗi block một route, không gộp thành /view/[name]: Next gom mã phía trình duyệt theo route, một route nhập mọi block thì mở block
// nào cũng tải mã của tất cả (gần 1 MB nén). import() và next/dynamic trong Server Component không tách được phần này.
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs"
import { join } from "node:path"

import { BLOCKS } from "../src/lib/blocks.ts"

const VIEWS = "src/app/view"

const page = (
  name: string
) => `import { BlockPage, blockMetadata } from "@/components/BlockPage"
import Block from "@/registry/healing/blocks/${name}/page"

export const metadata = blockMetadata("${name}")

export default function Page() {
  return (
    <BlockPage name="${name}">
      <Block />
    </BlockPage>
  )
}
`

const names = new Set(BLOCKS.map((block) => block.name))
mkdirSync(VIEWS, { recursive: true })
for (const entry of readdirSync(VIEWS)) {
  if (!names.has(entry)) rmSync(join(VIEWS, entry), { recursive: true })
}
let written = 0
for (const name of names) {
  const file = join(VIEWS, name, "page.tsx")
  // Không đổi thì không ghi: máy chủ dev đang chạy khỏi biên dịch lại cả 460 trang.
  if (existsSync(file) && readFileSync(file, "utf8") === page(name)) continue
  mkdirSync(join(VIEWS, name), { recursive: true })
  writeFileSync(file, page(name))
  written++
}
console.log(`blocks:views: ${names.size} trang xem block, ghi ${written} tệp`)
