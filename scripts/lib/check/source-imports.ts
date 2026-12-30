// Tệp trong registry nhập một tên từ đúng tệp khai báo nó, không qua tệp chỉ xuất lại. Bar list lấy chartText qua chart-base thì ai cài
// Bar list cũng phải nhận thêm chú thích, tooltip và nút cuộn của biểu đồ: 20 mục kèm theo thay vì 10 (27/12/2026, docs/ui-rules.md B22).
// Tệp cũ vẫn xuất lại tên đã chuyển đi vì mã của người dùng đang nhập từ đó. Block nhập như người dùng nên không tính.
// Nhập bằng @/registry/healing/…, không bằng đường dẫn tương đối: lệnh cài của shadcn chỉ đổi được đường dẫn đó sang của dự án, còn
// "./cn-config" để nguyên thì gói ui trong khuôn monorepo (NodeNext) không biên dịch được (29/12/2026).
import { readFileSync } from "node:fs"
import { join, relative } from "node:path"
import { type Check, walk } from "./common.ts"

const FROM =
  /(import|export)\s+(?:type\s+)?\{([^}]*)\}\s*from\s*"@\/registry\/healing\/((?:ui|lib)\/[\w-]+)"/g
const RELATIVE = /\b(?:from|import)\s*\(?\s*"(\.\.?\/[^"]*)"/g
const OWN = /export\s+(?:type\s+)?\{([^}]*)\}(?!\s*from)/g

/** "type A, B as C" thành [["A", "A"], ["B", "C"]]. */
const names = (list: string) =>
  list
    .replace(/\/\/.*|\/\*[^]*?\*\//g, "")
    .split(",")
    .map((name) => name.trim().replace(/^type\s+/, ""))
    .filter(Boolean)
    .map((name) => {
      const [from, as = from] = name.split(/\s+as\s+/)
      return [from, as]
    })

type Module = {
  path: string
  text: string
  imports: Map<string, [file: string, name: string]>
  exports: Map<string, string>
}

export const check: Check = {
  name: "source-imports",
  run(root, report) {
    const paths: string[] = []
    for (const dir of ["ui", "lib"])
      walk(join(root, "registry/healing", dir), paths)
    const modules = new Map<string, Module>()
    for (const path of paths) {
      if (!/\.tsx?$/.test(path)) continue
      const text = readFileSync(path, "utf8")
      const own: Module = { path, text, imports: new Map(), exports: new Map() }
      for (const [, list] of text.matchAll(OWN))
        for (const [name, as] of names(list)) own.exports.set(as, name)
      for (const [, kind, list, file] of text.matchAll(FROM))
        for (const [name, as] of names(list)) {
          own.imports.set(kind === "import" ? as : name, [file, name])
          if (kind === "export") own.exports.set(as, name)
        }
      modules.set(
        relative(join(root, "registry/healing"), path).replace(/\.tsx?$/, ""),
        own
      )
    }
    /** Nơi khai báo một tên: đi theo các lần xuất lại tới tệp không còn nhập nó từ đâu nữa. */
    const home = (file: string, name: string): string => {
      // cn: dự án shadcn nào cũng nhập từ lib/utils. Hai tệp cùng một mục registry nên không kéo thêm gì.
      if (file === "lib/utils") return file
      const at = modules.get(file)
      const next = at?.imports.get(at.exports.get(name) ?? "")
      return next && next[0] !== file ? home(...next) : file
    }
    const line = (text: string, index: number) =>
      text.slice(0, index).split("\n").length
    for (const { path, text } of modules.values()) {
      for (const { 1: to, index } of text.matchAll(RELATIVE))
        report(
          `${relative(root, path)}:${line(text, index)}  [source-imports]  nhập "${to}" bằng đường dẫn tương đối: viết @/registry/healing/…`
        )
      for (const { 1: kind, 2: list, 3: file, index } of text.matchAll(FROM)) {
        if (kind === "export") continue
        for (const [name] of names(list)) {
          const from = home(file, name)
          if (from !== file)
            report(
              `${relative(root, path)}:${line(text, index)}  [source-imports]  ${name} khai báo ở ${from}, đang nhập qua ${file}`
            )
        }
      }
    }
  },
}
