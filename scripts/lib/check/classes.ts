// Class viết ra phải sinh CSS. Tailwind bỏ qua trong im lặng tên nó không biết nên không ai thấy lỗi, chỉ thấy thiếu nét
// (23/12/2026: ô Prompt input không có viền focus, nền trình phát video trong suốt, tay nắm chọn màu mất viền trắng).
// Sáu loại lỗi:
//   1. Tên không có: bg-white (theme đã bỏ màu có sẵn của Tailwind), bg-primary_alt, text-2xl.
//   2. Tên ghép chuỗi: `${FOCUS}:shadow-sm`. Tailwind đọc chữ trong tệp, không chạy code: viết đủ tên.
//   3. Biến không khai báo: border-(--color-khong-co), var(--khong-co).
//   4. outline-2 thiếu outline-solid cùng tiền tố: outline-none ở cùng phần tử giữ kiểu nét "none" nên không vẽ gì.
//   5. Đường kẻ vẽ bằng bóng trong (shadow-[inset_0_-1px_0_…]) thiếu viền cho tương phản cao: Windows bỏ mọi bóng.
//   6. Class của component ra CSS khác nhau ở website và ở dự án cài về: website đã nạp thêm gì đó (biến thể, theme)
//      mà token không có, nên người cài nhận giao diện khác (26/12/2026: dark:, data-open: và bo góc).
import { readFileSync } from "node:fs"
import { join, relative } from "node:path"
import ts from "typescript"
import { differing, loadDesign, loadInstalled } from "../class-css.ts"
import { type Check, walk } from "./common.ts"

const DIRS = ["registry/healing", "src"]
const THEME = "src/app/globals.css"
/** Tên dùng để đánh dấu, không cần CSS. */
const MARKER = /^((group|peer)(\/[\w-]+)?|dark|recharts-[\w-]+|ProseMirror[\w-]*)$/
const CLASS_CALL = /^(cn|cva|cx|clsx|twMerge)$/
/** Bóng trong không nhoè, màu viền hoặc màu icon: đường kẻ. rtl: đi kèm đường kẻ chính, viền logic đã lo cả hai chiều. */
const HAIRLINE = /^(?!rtl:).*shadow-\[inset_-?[\d.]+(px)?_-?[\d.]+(px)?_0_var\(--color-(border|fg)/
/** Biến do Base UI và sonner đặt lúc chạy. */
const RUNTIME_VAR =
  /^--(accordion-panel|collapsible-panel|popup|positioner)-(width|height)$|^--(anchor|available)-(width|height)$|^--transform-origin$|^--drawer-(swipe|keyboard|snap)-[\w-]+$|^--(scroll-area|toast|tabs|active-tab|slider|nested)[\w-]*$|^--mobile-offset-(left|right|top|bottom)$/

/** Chữ này chỉ là giá trị (so sánh, khoá tra bảng, biến thể mặc định), không phải class. */
function isValue(node: ts.Node): boolean {
  const p = node.parent
  if (ts.isBinaryExpression(p) && /^[=!]==?$/.test(p.operatorToken.getText())) return true
  if (ts.isCaseClause(p) || ts.isLiteralTypeNode(p) || ts.isImportDeclaration(p)) return true
  if (ts.isPropertyAssignment(p) && p.name === node) return true
  for (let up: ts.Node | undefined = p, from: ts.Node = node; up; from = up, up = up.parent) {
    // COLOR[type ?? "gray"]
    if (ts.isElementAccessExpression(up) && up.argumentExpression === from) return true
    if (ts.isPropertyAssignment(up)) {
      const name = up.name.getText()
      if (name === "defaultVariants") return true
      // cva: { size: "sm", className: "…" } chỉ có className là class.
      if (name === "compoundVariants") return !(ts.isPropertyAssignment(p) && /^class(Name)?$/.test(p.name.getText()))
    }
    if (ts.isFunctionLike(up) || ts.isStatement(up)) break
  }
  return false
}

/** Nằm trong className hoặc cn(…): mọi chữ đều là class. */
function inClassName(node: ts.Node): boolean {
  for (let p: ts.Node | undefined = node.parent; p; p = p.parent) {
    if (ts.isJsxAttribute(p) || ts.isPropertyAssignment(p)) {
      if (/^class$|[cC]lassNames?$/.test(p.name.getText())) return true
      if (ts.isJsxAttribute(p)) return false
    }
    if (ts.isCallExpression(p)) return CLASS_CALL.test(p.expression.getText())
    if (ts.isFunctionLike(p) || ts.isStatement(p)) return false
  }
  return false
}

export const check: Check = {
  name: "classes",
  async run(root, report) {
    const design = await loadDesign(root, readFileSync(join(root, THEME), "utf8"), join(root, "src/app"))
    const cache = new Map<string, boolean>()
    const valid = (name: string) => {
      if (!cache.has(name)) cache.set(name, MARKER.test(name) || design.candidatesToCss([name])[0] !== null)
      return cache.get(name)!
    }

    /** Class của component và nơi dùng đầu tiên. */
    const used = new Map<string, string>()

    const files: string[] = []
    for (const dir of DIRS) walk(join(root, dir), files)
    const code = files.filter((f) => /\.tsx?$/.test(f) && !f.includes("/generated/"))

    // Biến khai báo trong CSS của hệ thống và biến component tự đặt ("--x": …, [--x:…], setProperty("--x", …)).
    const vars = new Set<string>()
    for (const f of files.filter((f) => f.endsWith(".css")))
      for (const m of readFileSync(f, "utf8").matchAll(/(--[\w-]+)\s*:/g)) vars.add(m[1])
    for (const f of code) for (const m of readFileSync(f, "utf8").matchAll(/["'`[](--[\w-]+)["'`]?\]?\s*:|\bset(?:Property)?\(\s*["'`](--[\w-]+)/g)) vars.add(m[1] ?? m[2])

    for (const file of code) {
      const text = readFileSync(file, "utf8")
      const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, file.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS)
      const at = (node: ts.Node) => `${relative(root, file)}:${source.getLineAndCharacterOfPosition(node.getStart()).line + 1}`

      const inspect = (names: string[], node: ts.Node, sure: boolean) => {
        if (names.length === 0) return
        const wrong = names.filter((n) => !valid(n))
        // Hằng số ngoài className: coi là class khi ít nhất nửa số chữ là class thật và có một class dạng a-b, a:b.
        if (!sure && (wrong.length > names.length / 2 || !names.some((n) => /[-:]/.test(n) && valid(n)))) return
        for (const n of wrong) report(`${at(node)}  [classes]  class không sinh CSS: ${n}`)
        if (file.includes("registry/healing/")) for (const n of names) if (!used.has(n)) used.set(n, at(node))
        const line = names.find((n) => HAIRLINE.test(n))
        if (line && !names.some((n) => /forced-(colors:.*border|edge|highlight)/.test(n)))
          report(`${at(node)}  [classes]  thêm forced-colors:border-… cạnh ${line}, thiếu thì đường kẻ mất trong tương phản cao`)
        // Nét đứt, nét chấm đã đặt kiểu riêng (outline-dashed…): không cần outline-solid.
        if (/outline-(dashed|dotted|double)/.test(text)) return
        for (const n of names) {
          const width = n.match(/^(.*?)outline-(\d+|\[\d[^\]]*\])$/)
          if (width && !names.includes(`${width[1]}outline-solid`)) report(`${at(node)}  [classes]  thêm ${width[1]}outline-solid cạnh ${n}, thiếu thì nét không vẽ`)
        }
      }

      const visit = (node: ts.Node) => {
        if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
          if (!isValue(node)) inspect(node.text.split(/\s+/).filter(Boolean), node, inClassName(node))
        } else if (ts.isTemplateExpression(node) && !isValue(node)) {
          // Chỗ chèn ${…} thay bằng ký tự \0 để biết tên nào bị ghép.
          const names = [node.head.text, ...node.templateSpans.map((s) => s.literal.text)].join("\0").split(/\s+/).filter(Boolean)
          const whole = names.filter((n) => !n.includes("\0"))
          const glued = names.filter((n) => n.includes("\0") && /[a-z]/.test(n))
          const sure = inClassName(node)
          if (sure || (whole.length > 0 && whole.every(valid)) || glued.some((n) => /^\0:[a-z-]/.test(n))) {
            inspect(whole, node, sure)
            for (const n of glued) report(`${at(node)}  [classes]  tên class ghép chuỗi, viết đủ tên: ${n.replaceAll("\0", "${…}")}`)
          }
        }
        ts.forEachChild(node, visit)
      }
      visit(source)

      if (!file.includes("registry/healing/")) continue
      text.split("\n").forEach((line, i) => {
        for (const m of line.matchAll(/(?:var\(|[\w\]]-\()(--[\w-]+)(?=[),])/g))
          if (!vars.has(m[1]) && !RUNTIME_VAR.test(m[1])) report(`${relative(root, file)}:${i + 1}  [classes]  biến không khai báo: ${m[1]}`)
      })
    }

    for (const n of differing([...used.keys()], design, await loadInstalled(root)))
      report(`${used.get(n)}  [classes]  ${n} ra CSS khác ở dự án cài về: ${THEME} có phần mà token không có, chuyển vào scripts/tokens-build.ts`)
  },
}
