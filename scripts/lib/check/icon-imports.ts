// Icon nhập theo đường dẫn riêng của từng icon: import CheckIcon from "@healing-icons/react/outline/check". Nhập từ gốc của gói hay từ
// cả một kiểu ("…/fill") thì dự án Next chạy webpack không build được, hoặc gửi cả bộ 3.377 icon về trình duyệt; máy chủ dev cũng phải
// nạp cả bộ (27/12/2026, docs/ui-rules.md B18). Gói khai báo chung một kiểu cho mọi đường dẫn nên TypeScript không báo khi viết sai tên
// icon: luật này đối chiếu với gói đang cài.
import { readFileSync } from "node:fs"
import { join, relative } from "node:path"
import { type Check, walk } from "./common.ts"

const STYLES: Record<string, string> = { outline: "Outline", fill: "Fill", "outline-duo": "OutlineDuo", "fill-duo": "FillDuo" }
/** Cả trong chuỗi: mã mẫu của trang docs cũng phải theo. `import type` bị xoá khi biên dịch nên không tính. */
const USED = /(?:import\s+(?!type\s)([^"'`;]*?)\s*from\s*|import\s*\(\s*|export\s+[^"'`;]*?\s*from\s*)["']@healing-icons\/react(?:\/([^"'/]+))?(?:\/([^"']+))?["']/g

export const check: Check = {
  name: "icon-imports",
  run(root, report) {
    const names = new Map<string, string>()
    for (const style of Object.keys(STYLES)) {
      const index = readFileSync(join(root, "node_modules/@healing-icons/react/dist", style, "index.js"), "utf8")
      for (const [, name, file] of index.matchAll(/export \{ (\w+) \} from "\.\/([\w-]+)\.js"/g)) names.set(`${style}/${file}`, name!)
    }
    const files: string[] = []
    for (const dir of ["registry/healing", "src"]) walk(join(root, dir), files)
    for (const file of files) {
      if (!/\.tsx?$/.test(file) || file.includes("/src/lib/generated/")) continue
      const text = readFileSync(file, "utf8")
      if (!text.includes("@healing-icons/react")) continue
      for (const { 0: all, 1: what, 2: style, 3: icon, index } of text.matchAll(USED)) {
        const say = (wrong: string) => report(`${relative(root, file)}:${text.slice(0, index).split("\n").length}  [icon-imports]  ${wrong}`)
        if (!style || !icon) {
          say(`nhập cả bộ icon: ${all.replace(/\s+/g, " ")} (mỗi icon một dòng: import CheckIcon from "@healing-icons/react/outline/check")`)
          continue
        }
        const name = names.get(`${style}/${icon}`)
        if (!name) say(`không có icon này trong gói đang cài: ${style}/${icon}`)
        else if (what && what !== name && what !== name.replace(/Icon$/, `${STYLES[style]}Icon`)) say(`${style}/${icon} là ${name}, không phải ${what}`)
      }
    }
  },
}
