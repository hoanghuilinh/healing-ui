// Đọc biến CSS từ file token lúc build (trang Spacing, Radius), để trang docs luôn khớp tokens.css
// mà không khai báo tay. Chỉ dùng trong server component.
import { readFileSync } from "node:fs"
import { join } from "node:path"

const TOKENS_DIR = join(process.cwd(), "registry", "healing", "tokens")

export type CssToken = { name: string; value: string }

/** Biến trong khối có selector chứa `selector` (mặc định khối :root đầu tiên) của file token. */
export function readCssTokens(file: string, selector = ":root"): CssToken[] {
  const css = readFileSync(join(TOKENS_DIR, file), "utf8")
  const out: CssToken[] = []
  for (const block of css.matchAll(/([^{}]+)\{([^}]*)\}/g)) {
    if (!block[1].includes(selector)) continue
    for (const m of block[2].matchAll(/(--[\w-]+):\s*([^;]+);/g)) {
      out.push({ name: m[1], value: m[2].trim() })
    }
    break
  }
  return out
}

/** Giá trị cuối của biến: đi theo var(--x) trong các token đã đọc. */
export function resolveToken(value: string, all: Map<string, string>): string {
  let v = value
  for (let i = 0; i < 5; i++) {
    const m = v.match(/^var\((--[\w-]+)\)$/)
    if (!m || !all.has(m[1])) break
    v = all.get(m[1])!
  }
  return v
}
