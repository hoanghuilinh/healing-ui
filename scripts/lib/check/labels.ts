// Chữ có sẵn trong component (registry/healing/lib/labels.tsx): mặc định tiếng Anh, khai báo trong LABELS ở đầu file, đọc bằng useLabels
// hoặc LabelText với tên nhóm trùng tên file. Module này chặn ba lỗi: viết thẳng tiếng Việt trong component; gọi sai tên nhóm;
// bộ chữ labels-vi.ts, labels-ja.ts thiếu, thừa hoặc sai kiểu (chữ hay hàm) so với LABELS.
import { readFileSync, readdirSync } from "node:fs"
import { basename, join } from "node:path"
import ts from "typescript"
import type { Check, Report } from "./common.ts"

const UI = "registry/healing/ui"
const LIB = "registry/healing/lib"
const PACKS = [`${LIB}/labels-vi.ts`, `${LIB}/labels-ja.ts`]
/** Tệp dịch: được phép có tiếng Việt. */
const TRANSLATIONS = new Set([...PACKS, `${UI}/chart-labels.ts`])
/** Tên riêng giữ tiếng Việt ở mọi ngôn ngữ. */
const PROPER_NAMES = /Quần đảo (Hoàng|Trường) Sa/
const VIETNAMESE = /[ăâđêôơưĂÂĐÊÔƠƯ\u0300\u0301\u0303\u0309\u0323]/

/** Khoá "date-picker.days" → kiểu: string, function, array, object. */
type Shape = Map<string, string>

function parse(root: string, file: string) {
  return ts.createSourceFile(file, readFileSync(join(root, file), "utf8"), ts.ScriptTarget.Latest, true, file.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS)
}

function each(node: ts.Node, visit: (n: ts.Node) => void) {
  visit(node)
  ts.forEachChild(node, (child) => each(child, visit))
}

/** Bỏ as, satisfies quanh một biểu thức. */
function bare(node: ts.Expression): ts.Expression {
  return ts.isAsExpression(node) || ts.isSatisfiesExpression(node) ? bare(node.expression) : node
}

function constants(source: ts.SourceFile) {
  const found = new Map<string, ts.Expression>()
  for (const statement of source.statements) {
    if (!ts.isVariableStatement(statement)) continue
    for (const d of statement.declarationList.declarations)
      if (ts.isIdentifier(d.name) && d.initializer) found.set(d.name.text, bare(d.initializer))
  }
  return found
}

/** Ghi khoá và kiểu của một object chữ vào shape. known: hằng ở đầu tệp, để hiểu { remove } hoặc chart: CHART_LABELS_VI. */
function shapeOf(node: ts.Expression | undefined, path: string, known: Map<string, ts.Expression>, shape: Shape) {
  if (node && ts.isIdentifier(node)) return shapeOf(known.get(node.text), path, known, shape)
  if (!node || !ts.isObjectLiteralExpression(node)) {
    const kind = !node ? "unknown" : ts.isArrowFunction(node) ? "function" : ts.isArrayLiteralExpression(node) ? `array ${node.elements.length}` : "string"
    shape.set(path, kind)
    return
  }
  for (const p of node.properties) {
    const key = p.name && (ts.isIdentifier(p.name) || ts.isStringLiteral(p.name)) ? p.name.text : "?"
    const value = ts.isPropertyAssignment(p) ? bare(p.initializer) : ts.isShorthandPropertyAssignment(p) ? known.get(key) : undefined
    shapeOf(value, path ? `${path}.${key}` : key, known, shape)
  }
}

function checkVietnamese(source: ts.SourceFile, file: string, report: Report) {
  each(source, (n) => {
    if (!ts.isStringLiteralLike(n) && !ts.isTemplateHead(n) && !ts.isTemplateMiddleOrTemplateTail(n) && !ts.isJsxText(n)) return
    if (!VIETNAMESE.test(n.text.normalize("NFD") + n.text) || PROPER_NAMES.test(n.text)) return
    const line = source.getLineAndCharacterOfPosition(n.getStart()).line + 1
    report(`${file}:${line}  [labels]  chữ tiếng Việt trong component: "${n.text.trim()}" (viết tiếng Anh trong LABELS, bản dịch ở labels-vi.ts)`)
  })
}

/** Đọc LABELS của một component qua các lời gọi useLabels("tên", LABELS) và <LabelText component="tên">. */
function readDefaults(source: ts.SourceFile, file: string, defaults: Shape, report: Report) {
  const known = constants(source)
  const name = basename(file).replace(/\.tsx?$/, "")
  const group = name === "chart-base" ? "chart" : name
  const add = (used: string, labels: string, at: ts.Node) => {
    const line = source.getLineAndCharacterOfPosition(at.getStart()).line + 1
    if (used !== group) report(`${file}:${line}  [labels]  nhóm chữ "${used}" phải trùng tên file: "${group}"`)
    if (!known.has(labels)) report(`${file}:${line}  [labels]  không tìm thấy hằng ${labels} trong file`)
    else shapeOf(known.get(labels), group, known, defaults)
  }
  each(source, (n) => {
    if (ts.isCallExpression(n) && n.expression.getText() === "useLabels") {
      const [component, labels] = n.arguments
      if (ts.isStringLiteral(component)) add(component.text, labels.getText(), n)
    }
    if (ts.isJsxOpeningLikeElement(n) && n.tagName.getText() === "LabelText") {
      for (const a of n.attributes.properties)
        if (ts.isJsxAttribute(a) && a.name.getText() === "component" && a.initializer && ts.isStringLiteral(a.initializer)) add(a.initializer.text, "LABELS", n)
    }
  })
}

export const check: Check = {
  name: "labels",
  run(root, report) {
    const defaults: Shape = new Map()
    for (const dir of [UI, LIB]) {
      for (const name of readdirSync(join(root, dir)).filter((f) => /\.tsx?$/.test(f))) {
        const file = `${dir}/${name}`
        if (TRANSLATIONS.has(file)) continue
        const source = parse(root, file)
        checkVietnamese(source, file, report)
        if (file !== `${LIB}/labels.tsx`) readDefaults(source, file, defaults, report)
      }
    }
    const charts = constants(parse(root, `${UI}/chart-labels.ts`))
    for (const file of PACKS) {
      const known = new Map([...charts, ...constants(parse(root, file))])
      const pack: Shape = new Map()
      shapeOf([...known].find(([name]) => /^LABELS_/.test(name))?.[1], "", known, pack)
      for (const [key, kind] of defaults) {
        if (!pack.has(key)) report(`${file}  [labels]  thiếu ${key}`)
        else if (pack.get(key) !== kind) report(`${file}  [labels]  ${key} phải là ${kind}, đang là ${pack.get(key)}`)
      }
      for (const key of pack.keys()) if (!defaults.has(key)) report(`${file}  [labels]  thừa ${key}`)
    }
  },
}
