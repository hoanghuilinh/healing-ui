import { readFileSync } from "node:fs"
import { join } from "node:path"
import type { Metadata } from "next"

import { DOCS_NAV, TOP_NAV } from "./site"

/** Tên, câu giới thiệu và đường dẫn chuẩn của một trang: cho kết quả tìm kiếm và thẻ xem trước khi dán link vào tin nhắn. */
export const pageMetadata = (
  path: string,
  title: string,
  description: string
): Metadata => ({ title, description, alternates: { canonical: path } })

/** Trang docs: tên lấy ở mục lục, câu giới thiệu lấy từ đoạn mở đầu của chính trang đó (scripts/docs-build.ts rút ra). */
export function docMetadata(path: string): Metadata {
  const items = [...DOCS_NAV.flatMap((group) => group.items), ...TOP_NAV]
  const item = items.find(({ href }) => href === path)
  if (!item)
    throw new Error(`${path}: chưa có trong DOCS_NAV (src/lib/site.ts)`)
  const intros = JSON.parse(
    readFileSync(join(process.cwd(), "src/lib/generated/intros.json"), "utf8")
  ) as Record<string, string>
  return pageMetadata(path, item.label, intros[path])
}
