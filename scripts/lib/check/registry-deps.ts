// Mỗi mục registry.json phải khai báo trong "dependencies" mọi gói npm mà file của nó import (ngoài react, next và alias @/),
// để `shadcn add` cài đủ gói, không trông vào việc component khác tình cờ đã kéo gói đó về.
import { readFileSync } from "node:fs"
import { join } from "node:path"
import type { Check } from "./common.ts"

type Item = { name: string; dependencies?: string[]; files?: { path: string }[] }

const BUILTIN = new Set(["react", "react-dom", "next"])

/** Tên gói từ đường import: "@scope/pkg/sub" thành "@scope/pkg", "pkg/sub" thành "pkg". */
function packageOf(spec: string): string | null {
  if (spec.startsWith("@/") || spec.startsWith(".") || spec.startsWith("node:")) return null
  const parts = spec.split("/")
  const name = spec.startsWith("@") ? parts.slice(0, 2).join("/") : parts[0]
  return BUILTIN.has(name) ? null : name
}

export const check: Check = {
  name: "registry-deps",
  run(root, report) {
    const registry = JSON.parse(readFileSync(join(root, "registry.json"), "utf8")) as { items: Item[] }
    for (const item of registry.items) {
      const declared = new Set(item.dependencies ?? [])
      const missing = new Set<string>()
      for (const f of item.files ?? []) {
        let src: string
        try {
          src = readFileSync(join(root, f.path), "utf8")
        } catch {
          continue
        }
        for (const m of src.matchAll(/(?:^|\n)\s*import\s[^"']*["']([^"']+)["']/g)) {
          const pkg = packageOf(m[1])
          if (pkg && !declared.has(pkg)) missing.add(pkg)
        }
      }
      if (missing.size > 0) {
        report(`registry.json ${item.name}  [registry-deps]  thiếu "dependencies": ${[...missing].sort().join(", ")}`)
      }
    }
  },
}
