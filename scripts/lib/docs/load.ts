// Nạp một trang docs (page.tsx) trong Node mà không cần Next: dịch TSX bằng TypeScript rồi chạy, JSX thành cây đối tượng thường.
// Component không được vẽ; ai cần chữ thì tự đi cây (scripts/lib/docs/markdown.ts). Mỗi phần tử nhớ vị trí của nó trong mã
// nguồn, để lấy lại đúng đoạn mã đã viết (scripts/lib/docs/snippet.ts).
import { existsSync, readFileSync } from "node:fs"
import { createRequire } from "node:module"
import { dirname, join, resolve } from "node:path"
import ts from "typescript"

const ROOT = resolve(import.meta.dirname, "../../..")
const nodeRequire = createRequire(join(ROOT, "package.json"))

const react = nodeRequire("react") as typeof import("react")

export type Source = { file: string; line: number; column: number }
export type El = {
  type: unknown
  props: Record<string, unknown>
  source?: Source
}

export const isEl = (value: unknown): value is El => react.isValidElement(value)

export const FRAGMENT: unknown = react.Fragment

/** Phần tử React thật (Children, cloneElement của trang docs vẫn chạy), thêm vị trí trong mã nguồn. */
export const element = (
  type: unknown,
  props: Record<string, unknown>,
  _key?: unknown,
  _static?: unknown,
  source?: { fileName: string; lineNumber: number; columnNumber: number }
): El => ({
  ...react.createElement("i"),
  type,
  props: props ?? {},
  source: source && {
    file: source.fileName,
    line: source.lineNumber,
    column: source.columnNumber,
  },
})

/** Tệp nguồn của một import `@/…` hoặc tương đối; undefined là gói npm. */
export function sourceFile(from: string, id: string): string | undefined {
  const base = id.startsWith("@/components/ui/")
    ? join(ROOT, "registry/healing/ui", id.slice(16))
    : id.startsWith("@/registry/")
      ? join(ROOT, id.slice(2))
      : id.startsWith("@/")
        ? join(ROOT, "src", id.slice(2))
        : id.startsWith(".")
          ? resolve(dirname(from), id)
          : undefined
  if (!base) return undefined
  return [base, `${base}.ts`, `${base}.tsx`, join(base, "index.ts")].find(
    (file) => /\.(tsx?|json)$/.test(file) && existsSync(file)
  )
}

/** Component và hàm được xuất từ tệp nào, tên gì: để biết một phần tử là phần của docs hay là component đang được giới thiệu. */
export const ORIGIN = new Map<
  unknown,
  { file: string; name: string; client: boolean }
>()

const cache = new Map<string, Record<string, unknown>>()

const JSX_RUNTIME = {
  Fragment: FRAGMENT,
  jsx: element,
  jsxs: element,
  jsxDEV: element,
}

/** Font của Next chỉ có thật lúc build (trang Right to left nạp hai font): ở đây chỉ cần trang chạy qua được. */
const FONTS = new Proxy(
  {},
  { get: () => () => ({ className: "", variable: "", style: {} }) }
)

/** Gói npm thay bằng bản khác cho tệp đang nạp. tests/variant-classes.spec.ts ghi lại cấu hình cva của từng tệp bằng cách này. */
export const replaced = new Map<string, (file: string) => unknown>()

export function load(file: string): Record<string, unknown> {
  const known = cache.get(file)
  if (known) return known
  const exports: Record<string, unknown> = {}
  cache.set(file, exports)
  const code = readFileSync(file, "utf8")
  const { outputText, diagnostics } = ts.transpileModule(code, {
    fileName: file,
    reportDiagnostics: true,
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2023,
      jsx: ts.JsxEmit.ReactJSXDev,
      esModuleInterop: true,
    },
  })
  for (const d of diagnostics ?? []) {
    const at = d.file?.getLineAndCharacterOfPosition(d.start ?? 0)
    throw new Error(
      `${file}:${(at?.line ?? 0) + 1}: ${ts.flattenDiagnosticMessageText(d.messageText, " ")}`
    )
  }
  const require = (id: string): unknown => {
    if (/^react\/jsx-(dev-)?runtime$/.test(id)) return JSX_RUNTIME
    if (id === "next/link") return { __esModule: true, default: "a" }
    if (id === "next/image") return { __esModule: true, default: "img" }
    if (id === "next/font/google") return FONTS
    // Câu giới thiệu của trang do chính bước này sinh ra (docs-build.ts), lúc này chưa có.
    if (id === "@/lib/page-metadata")
      return { docMetadata: () => ({}), pageMetadata: () => ({}) }
    const other = replaced.get(id)
    if (other) return other(file)
    const source = sourceFile(file, id)
    if (source?.endsWith(".json"))
      return JSON.parse(readFileSync(source, "utf8"))
    if (source) return load(source)
    if (id.startsWith("@/") || id.startsWith("."))
      throw new Error(`${file}: không thấy ${id}`)
    return nodeRequire(id)
  }
  const commonjs = { exports }
  new Function(
    "exports",
    "require",
    "module",
    "__filename",
    "__dirname",
    outputText
  )(exports, require, commonjs, file, dirname(file))
  const client = /^\s*(\/\/.*\n\s*)*["']use client["']/.test(code)
  for (const [name, value] of Object.entries(exports))
    if (typeof value === "function" && !ORIGIN.has(value))
      ORIGIN.set(value, { file, name, client })
  return exports
}
