// Đọc chữ có sẵn của component (LABELS ở đầu mỗi file trong registry/healing/ui) và hai bộ chữ labels-vi.ts, labels-ja.ts
// bằng cây cú pháp TypeScript, không chạy code. Dùng ở check/labels.ts (đủ khoá, đúng kiểu) và mapping-build.ts (bảng chữ trên trang docs).
import { readFileSync, readdirSync } from "node:fs"
import { basename, join } from "node:path"
import ts from "typescript"

export const UI = "registry/healing/ui"
export const LIB = "registry/healing/lib"
export const LABELS_LIB = `${LIB}/labels.tsx`
export const PACKS = { vi: `${LIB}/labels-vi.ts`, ja: `${LIB}/labels-ja.ts` } as const
const CHART_PACK = `${UI}/chart-labels.ts`
/** Tệp dịch: được phép có tiếng Việt, không khai báo LABELS. */
export const TRANSLATIONS = new Set<string>([...Object.values(PACKS), CHART_PACK])

/** kind: string, function, array N. text: chữ để đọc, chỗ ghép giá trị viết {tên}. */
export type Label = { kind: string; text: string }
/** Khoá "date-picker.days" tới chữ. */
export type Labels = Map<string, Label>
type Constants = Map<string, ts.Expression>

export function parse(root: string, file: string) {
  return ts.createSourceFile(file, readFileSync(join(root, file), "utf8"), ts.ScriptTarget.Latest, true, file.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS)
}

export function each(node: ts.Node, visit: (n: ts.Node) => void) {
  visit(node)
  ts.forEachChild(node, (child) => each(child, visit))
}

/** Mọi file .ts, .tsx của component và lib, trừ tệp dịch. */
export function sources(root: string) {
  return [UI, LIB].flatMap((dir) => readdirSync(join(root, dir)).filter((f) => /\.tsx?$/.test(f)).map((f) => `${dir}/${f}`)).filter((f) => !TRANSLATIONS.has(f))
}

/** Bỏ as, satisfies, ngoặc quanh một biểu thức. */
function bare(node: ts.Expression): ts.Expression {
  return ts.isAsExpression(node) || ts.isSatisfiesExpression(node) || ts.isParenthesizedExpression(node) ? bare(node.expression) : node
}

function constants(source: ts.SourceFile): Constants {
  const found: Constants = new Map()
  for (const statement of source.statements) {
    if (!ts.isVariableStatement(statement)) continue
    for (const d of statement.declarationList.declarations)
      if (ts.isIdentifier(d.name) && d.initializer) found.set(d.name.text, bare(d.initializer))
  }
  return found
}

/** Chữ của một biểu thức: `Step ${current} of ${total}` thành "Step {current} of {total}"; có hai nhánh thì lấy nhánh đủ giá trị hơn, bằng nhau thì nhánh sau (số nhiều). */
function read(node: ts.Expression): string {
  const n = bare(node)
  if (ts.isStringLiteralLike(n)) return n.text
  if (ts.isTemplateExpression(n)) return n.head.text + n.templateSpans.map((s) => read(s.expression) + s.literal.text).join("")
  if (ts.isConditionalExpression(n)) {
    const [yes, no] = [read(n.whenTrue), read(n.whenFalse)]
    return yes.split("{").length > no.split("{").length ? yes : no
  }
  if (ts.isArrowFunction(n) && !ts.isBlock(n.body)) return read(n.body)
  if (ts.isArrayLiteralExpression(n)) return n.elements.map(read).join(", ")
  if (ts.isBinaryExpression(n)) return read(n.right)
  return `{${n.getText()}}`
}

/** Ghi khoá và chữ của một object vào out. known: hằng ở đầu tệp, để hiểu { remove } hoặc chart: CHART_LABELS_VI. */
function collect(node: ts.Expression | undefined, path: string, known: Constants, out: Labels) {
  if (node && ts.isIdentifier(node)) return collect(known.get(node.text), path, known, out)
  if (!node || !ts.isObjectLiteralExpression(node)) {
    const kind = !node ? "unknown" : ts.isArrowFunction(node) ? "function" : ts.isArrayLiteralExpression(node) ? `array ${node.elements.length}` : "string"
    out.set(path, { kind, text: node ? read(node) : "" })
    return
  }
  for (const p of node.properties) {
    const key = p.name && (ts.isIdentifier(p.name) || ts.isStringLiteral(p.name)) ? p.name.text : "?"
    const value = ts.isPropertyAssignment(p) ? bare(p.initializer) : ts.isShorthandPropertyAssignment(p) ? known.get(key) : undefined
    collect(value, path ? `${path}.${key}` : key, known, out)
  }
}

/** Hằng nhập từ tệp khác (chart-base dùng CHART_LABELS của chart-text): chữ được đọc ở nơi khai báo. */
function imports(source: ts.SourceFile, name: string) {
  return source.statements.some((s) => {
    const named = ts.isImportDeclaration(s) ? s.importClause?.namedBindings : undefined
    return !!named && ts.isNamedImports(named) && named.elements.some((e) => e.name.text === name)
  })
}

/** Đọc LABELS của một component qua các lời gọi useLabels("tên", LABELS) và <LabelText component="tên">. */
function readComponent(source: ts.SourceFile, file: string, out: Labels, report: (message: string) => void) {
  const known = constants(source)
  const name = basename(file).replace(/\.tsx?$/, "")
  const group = name === "chart-text" || name === "chart-base" ? "chart" : name
  const own = known.has("LABELS") ? "LABELS" : "CHART_LABELS"
  const add = (used: string, labels: string, at: ts.Node) => {
    const line = source.getLineAndCharacterOfPosition(at.getStart()).line + 1
    if (used !== group) report(`${file}:${line}  [labels]  nhóm chữ "${used}" phải trùng tên file: "${group}"`)
    if (known.has(labels)) collect(known.get(labels), group, known, out)
    else if (!imports(source, labels)) report(`${file}:${line}  [labels]  không tìm thấy hằng ${labels} trong file`)
  }
  each(source, (n) => {
    if (ts.isCallExpression(n) && n.expression.getText() === "useLabels") {
      const [component, labels] = n.arguments
      if (ts.isStringLiteral(component)) add(component.text, labels.getText(), n)
    }
    if (ts.isJsxOpeningLikeElement(n) && n.tagName.getText() === "LabelText") {
      for (const a of n.attributes.properties)
        if (ts.isJsxAttribute(a) && a.name.getText() === "component" && a.initializer && ts.isStringLiteral(a.initializer)) add(a.initializer.text, own, n)
    }
  })
}

/** Chữ tiếng Anh mặc định của mọi component. */
export function readDefaults(root: string, report: (message: string) => void = () => {}): Labels {
  const out: Labels = new Map()
  for (const file of sources(root)) if (file !== LABELS_LIB) readComponent(parse(root, file), file, out, report)
  return out
}

/** Chữ của một bộ dịch (LABELS_VI, LABELS_JA). */
export function readPack(root: string, file: string): Labels {
  const known = new Map([...constants(parse(root, CHART_PACK)), ...constants(parse(root, file))])
  const out: Labels = new Map()
  collect([...known].find(([name]) => /^LABELS_/.test(name))?.[1], "", known, out)
  return out
}
