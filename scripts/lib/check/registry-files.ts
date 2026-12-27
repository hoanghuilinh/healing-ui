// registry.json phải liệt kê đủ file trong registry/healing (tokens, lib, ui), để dev cài không thiếu file.
// Lệnh cài của shadcn chỉ chép từ câu lệnh đầu tiên: chú thích đứng trước nó mất ở máy người dùng, kể cả phần ghi nguồn mà giấy
// phép buộc giữ (27/12/2026: bản đồ Việt Nam, CC BY 3.0 IGO). JSDoc của chính câu lệnh đầu thì được, trừ khi nó ghi nguồn.
import { readFileSync } from "node:fs"
import { join, relative } from "node:path"
import { type Check, walk } from "./common.ts"

const LOST = /^\s*(\/\/|\/\*(?!\*)|\/\*\*(?:(?!\*\/)[^])*?(nguồn:|giấy phép|licen[cs]e|copyright|©))/i

export const check: Check = {
  name: "registry-files",
  run(root, report) {
    const registry = readFileSync(join(root, "registry.json"), "utf8")
    const shipped: string[] = []
    walk(join(root, "registry/healing"), shipped)
    for (const file of shipped) {
      const rel = relative(root, file)
      if (!registry.includes(`"${rel}"`)) {
        report(`${rel}  [registry.json]  chưa có trong registry.json`)
      }
      if (/\.tsx?$/.test(file) && LOST.test(readFileSync(file, "utf8"))) {
        report(`${rel}:1  [ghi chú đầu tệp]  mất khi cài bằng shadcn: đặt sau nhóm import hay sau câu lệnh đầu tiên`)
      }
    }
  },
}
