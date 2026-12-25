// Nội dung giấu chờ rê chuột phải có cách hiện trên màn cảm ứng. Tailwind đặt hover:, group-hover:, peer-hover: trong
// @media (hover: hover) nên điện thoại không bao giờ chạy tới (25/12/2026: trích dẫn của testimonial-14, 15, cụm thao tác của Message,
// mũi tên của Property field không hiện được trên điện thoại). Phần tử vừa có class giấu (opacity-0, hidden, grid-rows-[0fr]…) vừa có
// class hiện khi rê chuột thì cùng danh sách class phải có một trong ba:
//   [@media(hover:none)]:…   hiện sẵn khi máy không có chuột
//   pointer-coarse:…         như trên, theo loại con trỏ
//   …data-tapped…            chạm vào thì hiện (component tự đặt data-tapped)
import { readFileSync } from "node:fs"
import { join, relative } from "node:path"
import ts from "typescript"
import { type Check, walk } from "./common.ts"

const DIRS = ["registry/healing", "src"]
const CLASS_CALL = /^(cn|cva|cx|clsx|twMerge)$/
/** Class giấu và class hiện đi thành cặp: opacity-0 với opacity-100, hidden với flex… */
const PAIRS: { hide: RegExp; show: RegExp }[] = [
  { hide: /^opacity-0$/, show: /^opacity-(?!0$)/ },
  { hide: /^(invisible|collapse)$/, show: /^visible$/ },
  { hide: /^hidden$/, show: /^(block|inline|inline-block|flex|inline-flex|grid|inline-grid|contents|flow-root|table(-[\w-]+)?|list-item)$/ },
  { hide: /^sr-only$/, show: /^not-sr-only$/ },
  { hide: /^(max-h|h|size)-0$/, show: /^(max-h|h|size)-(?!0$)/ },
  { hide: /^(max-w|w|size)-0$/, show: /^(max-w|w|size)-(?!0$)/ },
  { hide: /^scale-0$/, show: /^scale-(?!0$)/ },
  { hide: /^grid-rows-\[0fr\]$/, show: /^grid-rows-(?!\[0fr\]$)/ },
  { hide: /^grid-cols-\[0fr\]$/, show: /^grid-cols-(?!\[0fr\]$)/ },
]
const HOVER = /^(group-|peer-|in-|has-)?hover(\/[\w-]+)?$/
/** Lớp phủ vẽ bằng ::before, ::after chỉ là hiệu ứng, không phải nội dung. */
const EFFECT = /^(before|after)$/
const TOUCH = /^\[@media\(hover:none\)\]$|^pointer-coarse$|data-tapped/

/** "group-hover/row:opacity-100" thành [["group-hover/row"], "opacity-100"]; dấu hai chấm trong ngoặc không tách. */
function split(name: string): [string[], string] {
  const parts: string[] = []
  let depth = 0
  let from = 0
  for (let i = 0; i < name.length; i++) {
    if ("[(".includes(name[i])) depth++
    else if ("])".includes(name[i])) depth--
    else if (name[i] === ":" && depth === 0) {
      parts.push(name.slice(from, i))
      from = i + 1
    }
  }
  return [parts, name.slice(from)]
}

/** Biểu thức class lớn nhất chứa chữ này: cn("a", x && "b"), ["a", "b"], x ? "a" : "b" là một danh sách. */
function classList(node: ts.Node): ts.Node {
  let list = node
  for (let p = node.parent; p; p = p.parent) {
    const joins =
      ts.isArrayLiteralExpression(p) ||
      ts.isConditionalExpression(p) ||
      ts.isBinaryExpression(p) ||
      ts.isParenthesizedExpression(p) ||
      ts.isTemplateExpression(p) ||
      ts.isTemplateSpan(p) ||
      ts.isAsExpression(p) ||
      (ts.isCallExpression(p) && CLASS_CALL.test(p.expression.getText()))
    if (!joins) break
    list = p
  }
  return list
}

export const check: Check = {
  name: "hover-only",
  run(root, report) {
    const files: string[] = []
    for (const dir of DIRS) walk(join(root, dir), files)
    for (const file of files) {
      if (!/\.tsx?$/.test(file) || file.includes("/generated/")) continue
      const text = readFileSync(file, "utf8")
      if (!text.includes("hover")) continue
      const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, file.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS)
      const lists = new Map<ts.Node, { name: string; node: ts.Node }[]>()
      const visit = (node: ts.Node) => {
        if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node) || ts.isTemplateHead(node) || ts.isTemplateMiddle(node) || ts.isTemplateTail(node)) {
          const list = classList(node)
          const names = node.text.split(/\s+/).filter(Boolean)
          lists.set(list, [...(lists.get(list) ?? []), ...names.map((name) => ({ name, node }))])
        }
        ts.forEachChild(node, visit)
      }
      visit(source)

      for (const names of lists.values()) {
        const all = names.map(({ name, node }) => {
          const [variants, utility] = split(name)
          return { name, node, variants, utility }
        })
        for (const { name, node, variants, utility } of all) {
          if (!variants.some((v) => HOVER.test(v)) || variants.some((v) => EFFECT.test(v))) continue
          const pair = PAIRS.find((p) => p.show.test(utility) && all.some((c) => p.hide.test(c.utility) && !c.variants.some((v) => HOVER.test(v))))
          // Class cảm ứng phải làm chính phần đó hiện ra: pointer-coarse:size-10 bên cạnh không tính.
          if (!pair || all.some((c) => c.variants.some((v) => TOUCH.test(v)) && pair.show.test(c.utility))) continue
          const { line } = source.getLineAndCharacterOfPosition(node.getStart())
          report(`${relative(root, file)}:${line + 1}  [hover-only]  chỉ hiện khi rê chuột, điện thoại không thấy: ${name} (thêm [@media(hover:none)]:${utility})`)
        }
      }
    }
  },
}
