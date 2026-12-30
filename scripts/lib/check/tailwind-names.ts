// Class có sẵn của Tailwind phải giữ nghĩa của Tailwind. Token khoảng cách trùng tên (none, xs, md, 2xl…) từng chen vào: max-w-md rộng 8 px
// thay vì 448 px, leading-none thành dòng cao 0. Mã viết theo thói quen Tailwind, shadcn hỏng mà không có lỗi nào báo (30/12/2026).
// Có class bị chen thì khai báo tên đó đúng nhóm của nó trong theme.css (scripts/tokens-build.ts, cạnh widthNames).
import { join } from "node:path"
import { loadDesign, loadInstalled } from "../class-css.ts"
import type { Check } from "./common.ts"

const SPACING = "var(--spacing-"
/** Tailwind chỉ tra thang khoảng cách, không có nhóm riêng để khai báo. translate-none ra 0 thay vì none, nhìn như nhau. */
const STAYS = /^((min|max)-)?(inline|block)-|^translate-none$/

const declarations = (css: string) => css.replace(/@property[\s\S]*/, "").replace(/^[^{]*\{|\}\s*$/g, "").replace(/\s+/g, " ").trim()

export const check: Check = {
  name: "tailwind-names",
  async run(root, report) {
    const tailwind = await loadDesign(root, '@import "tailwindcss";', join(root, "registry/healing/tokens"))
    const healing = await loadInstalled(root)
    const names = tailwind.getClassList().map(([name]) => name)
    const expected = tailwind.candidatesToCss(names)
    const actual = healing.candidatesToCss(names)
    names.forEach((name, i) => {
      if (!actual[i]?.includes(SPACING) || expected[i]?.includes(SPACING) || STAYS.test(name)) return
      report(
        `registry/healing/tokens/theme.css  [tailwind-names]  ${name} lấy token khoảng cách cùng tên, Tailwind: ${declarations(expected[i] ?? "")}`
      )
    })
  },
}
