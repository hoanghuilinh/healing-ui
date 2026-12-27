// Mọi ví dụ của các trang component: id, tiêu đề, ghi chú và mã chép được.
import { readdirSync } from "node:fs"
import { join, resolve } from "node:path"

import { FRAGMENT, isEl, load, ORIGIN, type El } from "./load.ts"
import { exampleCode } from "./snippet.ts"

const PAGES = resolve(
  import.meta.dirname,
  "../../../src/app/(site)/docs/components"
)

/** Con của một phần tử, bỏ lớp Fragment và chỗ trống. */
export const children = (node: unknown): unknown[] =>
  Array.isArray(node)
    ? node.flatMap(children)
    : isEl(node) && node.type === FRAGMENT
      ? children(node.props.children)
      : node === null || node === undefined || typeof node === "boolean"
        ? []
        : [node]

/** Ví dụ có khung code viết riêng (bản rút gọn, giải thích thêm): khung đó là mã của ví dụ, không rút từ mã nguồn nữa. */
export const hasOwnCode = (node: unknown): boolean =>
  Array.isArray(node)
    ? node.some(hasOwnCode)
    : isEl(node) &&
      (/DocSection\.tsx$/.test(ORIGIN.get(node.type)?.file ?? "") &&
      ORIGIN.get(node.type)?.name === "CodeBlock"
        ? true
        : hasOwnCode(node.props.children))

export type Example = { slug: string; id: string; code: string }

/** slugs rỗng là mọi trang. */
export async function docsExamples(slugs: readonly string[] = []) {
  const found: Example[] = []
  for (const entry of readdirSync(PAGES, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue
    const slug = entry.name
    if (slugs.length > 0 && !slugs.includes(slug)) continue
    const page = load(join(PAGES, slug, "page.tsx"))
    const doc = await (page.default as () => unknown)()
    if (!isEl(doc)) throw new Error(`${slug}: trang không trả về phần tử`)
    for (const section of children(doc.props.examples) as El[]) {
      const id = section.props.id
      if (typeof id !== "string") throw new Error(`${slug}: ví dụ thiếu id`)
      if (hasOwnCode(section)) continue
      found.push({ slug, id, code: await exampleCode(section) })
    }
  }
  return found
}
