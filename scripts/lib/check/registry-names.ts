// Hai block có file cùng tên nhưng khác nội dung: shadcn add chép vào chung một thư mục, cài sau ghi đè cài trước. Bắt đổi tên.
import { existsSync, readFileSync } from "node:fs"
import { basename, join } from "node:path"
import type { Check } from "./common.ts"

type RegistryFile = { path: string; type: string; target?: string }

export const check: Check = {
  name: "registry-names",
  run(root, report) {
    const { items } = JSON.parse(readFileSync(join(root, "registry.json"), "utf8")) as {
      items: { name: string; files?: RegistryFile[] }[]
    }
    const byTarget = new Map<string, Map<string, string>>()
    for (const file of items.flatMap((item) => item.files ?? [])) {
      const full = join(root, file.path)
      // Trang (registry:page, registry:file) có đích riêng do người cài chọn; file thiếu đã có registry-files và build báo.
      if (!["registry:component", "registry:lib", "registry:hook"].includes(file.type) || !existsSync(full)) continue
      const target = `${file.type} ${file.target ?? basename(file.path)}`
      const contents = byTarget.get(target) ?? new Map<string, string>()
      const content = readFileSync(full, "utf8")
      if (!contents.has(content)) contents.set(content, file.path)
      byTarget.set(target, contents)
    }
    for (const contents of byTarget.values()) {
      if (contents.size < 2) continue
      report(`${[...contents.values()].join(", ")}  [registry-names]  trùng tên khác nội dung, cài chung sẽ ghi đè nhau`)
    }
  },
}
