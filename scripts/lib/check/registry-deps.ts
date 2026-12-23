// Mỗi mục registry.json phải khai báo đủ thứ mà file của nó import, để `shadcn add` cài đủ, không trông vào việc component khác
// tình cờ đã kéo về: "dependencies" cho gói npm (ngoài react, next và alias @/), "registryDependencies" cho file của mục khác.
import { readFileSync } from "node:fs"
import { join } from "node:path"
import type { Check } from "./common.ts"

type Item = { name: string; dependencies?: string[]; registryDependencies?: string[]; files?: { path: string }[] }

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
    /** File phát hành (không có đuôi) → các mục có file đó. */
    const owners = new Map<string, string[]>()
    for (const item of registry.items)
      for (const f of item.files ?? []) {
        const key = f.path.replace(/\.tsx?$/, "")
        owners.set(key, [...(owners.get(key) ?? []), item.name])
      }
    for (const item of registry.items) {
      const declared = new Set(item.dependencies ?? [])
      const declaredItems = new Set((item.registryDependencies ?? []).map((name) => name.replace("@healing/", "")))
      const missing = new Set<string>()
      const missingItems = new Set<string>()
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
          const from = m[1].startsWith("@/registry/") ? owners.get(m[1].slice(2)) : undefined
          if (from && !from.includes(item.name) && !from.some((name) => declaredItems.has(name))) missingItems.add(from[0])
        }
      }
      if (missing.size > 0) {
        report(`registry.json ${item.name}  [registry-deps]  thiếu "dependencies": ${[...missing].sort().join(", ")}`)
      }
      if (missingItems.size > 0) {
        report(`registry.json ${item.name}  [registry-deps]  thiếu "registryDependencies": ${[...missingItems].sort().join(", ")}`)
      }
    }
  },
}
