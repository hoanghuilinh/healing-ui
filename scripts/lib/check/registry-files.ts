// registry.json phải liệt kê đủ file trong registry/healing (tokens, lib, ui), để dev cài không thiếu file.
import { readFileSync } from "node:fs"
import { join, relative } from "node:path"
import { type Check, walk } from "./common.ts"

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
    }
  },
}
