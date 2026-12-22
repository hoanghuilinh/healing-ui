import { readFileSync } from "node:fs"
import { join } from "node:path"

/** Mã của mẫu AI Elements, đọc từ chính tệp demo để mã trên trang luôn khớp với demo; đường dẫn đổi sang dự án của người dùng. */
export function demoSource(slug: string): string {
  return readFileSync(
    join(process.cwd(), "src/components/ai-elements", `${slug}.tsx`),
    "utf8"
  )
    .replaceAll("@/registry/healing/", "@/components/")
    .trim()
}
