// CSS mà Tailwind sinh ra cho một class, theo một file CSS gốc. Dùng để so website với dự án cài Healing UI:
// check:rules (module classes) và registry:smoke.
import { createRequire } from "node:module"
import { join } from "node:path"

type Design = {
  candidatesToCss: (classes: string[]) => (string | null)[]
  /** Mọi class có tên sẵn, như VS Code gợi ý. */
  getClassList: () => [name: string, meta: unknown][]
  /** Thứ tự trong file CSS sinh ra: số lớn hơn nằm sau, nên thắng khi hai class cùng đặt một thứ. */
  getClassOrder: (classes: string[]) => [name: string, order: bigint | null][]
}

/** `base`: thư mục của file CSS, để tìm các @import bên trong. */
export async function loadDesign(
  root: string,
  css: string,
  base: string
): Promise<Design> {
  // @tailwindcss/node là gói đi kèm @tailwindcss/postcss, cũng là cách prettier-plugin-tailwindcss đọc theme.
  const postcss = createRequire(
    createRequire(join(root, "package.json")).resolve("@tailwindcss/postcss")
  )
  const tailwind = await import(postcss.resolve("@tailwindcss/node"))
  return tailwind.__unstable__loadDesignSystem(css, { base })
}

/** Những gì một dự án cài Healing UI chắc chắn có: Tailwind và token. Component không được dựa vào thứ gì khác. */
export const loadInstalled = (root: string) =>
  loadDesign(
    root,
    '@import "tailwindcss";\n@import "./tokens.css";\n',
    join(root, "registry/healing/tokens")
  )

/** Class sinh CSS khác nhau ở hai nơi. */
export function differing(names: string[], a: Design, b: Design): string[] {
  // shadcn CLI ghi --radius-xl: var(--radius-xl) vào @theme: var(--x, var(--x)) và var(--x) là một giá trị.
  const css = (design: Design) =>
    design
      .candidatesToCss(names)
      .map((s) => s?.replace(/var\((--[\w-]+), var\(\1\)\)/g, "var($1)"))
  const [x, y] = [css(a), css(b)]
  return names.filter((_, i) => x[i] !== y[i])
}
