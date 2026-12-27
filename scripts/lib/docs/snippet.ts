// Mã chép được của một ví dụ trong trang docs: đoạn JSX nằm trong <Section>, cộng mọi thứ nó dùng (import, hằng, component demo),
// lấy từ chính tệp nguồn nên luôn khớp với ví dụ đang hiện. Đường dẫn đổi sang dự án của người dùng.
import { readFileSync } from "node:fs"
import { join, relative, resolve } from "node:path"
import * as prettier from "prettier"
import ts from "typescript"

import { sourceFile, type El, type Source } from "./load.ts"

const ROOT = resolve(import.meta.dirname, "../../..")

type Import = {
  /** Đường dẫn viết trong mã. */
  from: string
  /** Tên bên trong module; "default", "*" là import mặc định, import cả module. */
  name: string
  type: boolean
}
type Unit = {
  file: string
  source: ts.SourceFile
  client: boolean
  imports: Map<string, Import>
  declarations: Map<string, ts.Statement>
}

const units = new Map<string, Unit>()

function unit(file: string): Unit {
  const known = units.get(file)
  if (known) return known
  const source = ts.createSourceFile(
    file,
    readFileSync(file, "utf8"),
    ts.ScriptTarget.Latest,
    true,
    file.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS
  )
  const imports = new Map<string, Import>()
  const declarations = new Map<string, ts.Statement>()
  let client = false
  for (const s of source.statements) {
    if (
      ts.isExpressionStatement(s) &&
      ts.isStringLiteral(s.expression) &&
      s.expression.text === "use client"
    )
      client = true
    if (ts.isImportDeclaration(s) && ts.isStringLiteral(s.moduleSpecifier)) {
      const from = s.moduleSpecifier.text
      const clause = s.importClause
      const type = clause?.isTypeOnly ?? false
      if (clause?.name)
        imports.set(clause.name.text, { from, name: "default", type })
      const named = clause?.namedBindings
      if (named && ts.isNamespaceImport(named))
        imports.set(named.name.text, { from, name: "*", type })
      if (named && ts.isNamedImports(named))
        for (const e of named.elements)
          imports.set(e.name.text, {
            from,
            name: (e.propertyName ?? e.name).text,
            type: type || e.isTypeOnly,
          })
    }
    if (ts.isVariableStatement(s))
      for (const d of s.declarationList.declarations) {
        if (ts.isIdentifier(d.name)) declarations.set(d.name.text, s)
        else
          for (const e of d.name.elements)
            if (ts.isBindingElement(e) && ts.isIdentifier(e.name))
              declarations.set(e.name.text, s)
      }
    if (
      (ts.isFunctionDeclaration(s) ||
        ts.isClassDeclaration(s) ||
        ts.isInterfaceDeclaration(s) ||
        ts.isTypeAliasDeclaration(s) ||
        ts.isEnumDeclaration(s)) &&
      s.name
    )
      declarations.set(s.name.text, s)
  }
  const made = { file, source, client, imports, declarations }
  units.set(file, made)
  return made
}

/** Tên mà đoạn này lấy từ bên ngoài. Tên khai báo ngay trong đoạn (tham số, biến) không tính. */
function namesUsed(root: ts.Node): Set<string> {
  const used = new Set<string>()
  const own = new Set<string>()
  const visit = (node: ts.Node) => {
    if (ts.isIdentifier(node)) {
      const p = node.parent
      const label =
        (ts.isPropertyAccessExpression(p) && p.name === node) ||
        (ts.isQualifiedName(p) && p.right === node) ||
        ((ts.isPropertyAssignment(p) ||
          ts.isPropertySignature(p) ||
          ts.isMethodDeclaration(p) ||
          ts.isMethodSignature(p) ||
          ts.isJsxAttribute(p)) &&
          p.name === node) ||
        (ts.isBindingElement(p) && p.propertyName === node)
      const tag =
        (ts.isJsxOpeningElement(p) ||
          ts.isJsxSelfClosingElement(p) ||
          ts.isJsxClosingElement(p)) &&
        p.tagName === node &&
        /^[a-z]/.test(node.text)
      const declared =
        (ts.isParameter(p) ||
          ts.isBindingElement(p) ||
          ts.isVariableDeclaration(p) ||
          ts.isFunctionDeclaration(p) ||
          ts.isFunctionExpression(p)) &&
        p.name === node
      if (declared) own.add(node.text)
      else if (!label && !tag) used.add(node.text)
    }
    ts.forEachChild(node, visit)
  }
  visit(root)
  for (const name of own) used.delete(name)
  return used
}

/** Đường dẫn trong dự án đã cài component; undefined: mã riêng của docs, phải chép kèm vào đoạn. */
function installedPath(from: string, file: string | undefined) {
  if (!file) return from
  const path = relative(ROOT, file)
  const kept = /^registry\/healing\/(ui|lib)\/(.+?)\.tsx?$/.exec(path)
  if (!kept) return undefined
  return kept[1] === "ui" ? `@/components/ui/${kept[2]}` : `@/lib/${kept[2]}`
}

const NOTES =
  /eslint-|@ts-|docs\/mapping|\b(FB|CS)-\d|ảnh so|trang duyệt|trang docs/
/** Ghi chú cho người giữ kho (tắt luật lint, ảnh so của test): người chép mã không cần. */
const withoutNotes = (text: string) =>
  text
    .replace(/^[ \t]*\{\/\*((?!\*\/)[^])*\*\/\}[ \t]*\n/gm, (c) =>
      NOTES.test(c) ? "" : c
    )
    .replace(/^[ \t]*\/\*\*?((?!\*\/)[^])*\*\/[ \t]*\n/gm, (c) =>
      NOTES.test(c) ? "" : c
    )
    .replace(/^(?:[ \t]*\/\/.*\n)+/gm, (c) => (NOTES.test(c) ? "" : c))

function jsxAt(at: Source): ts.JsxElement {
  const { source } = unit(at.file)
  let found: ts.JsxElement | undefined
  const visit = (node: ts.Node) => {
    if (found) return
    if (ts.isJsxElement(node)) {
      const p = source.getLineAndCharacterOfPosition(node.pos)
      if (p.line + 1 === at.line && p.character + 1 === at.column) {
        found = node
        return
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(source)
  if (!found)
    throw new Error(`${at.file}:${at.line}: không thấy phần tử trong mã nguồn`)
  return found
}

const parts = (node: ts.JsxElement) =>
  node.children.filter(
    (c) =>
      !(ts.isJsxText(c) && c.containsOnlyTriviaWhiteSpaces) &&
      !(ts.isJsxExpression(c) && !c.expression)
  )

const style = await prettier.resolveConfig(
  join(ROOT, "src/app/(site)/page.tsx")
)

/** Mã của một ví dụ: phần tử <Section> đã nạp bằng load(). */
export async function exampleCode(section: El): Promise<string> {
  if (!section.source) throw new Error("Ví dụ không có vị trí trong mã nguồn")
  const page = unit(section.source.file)
  const inside = parts(jsxAt(section.source))

  /** Component demo đứng một mình, có thể nằm trong thẻ div chỉ để đặt bề rộng: chép chính component đó là đủ. */
  const demoOf = (nodes: readonly ts.JsxChild[]): string | undefined => {
    const [node] = nodes
    if (nodes.length !== 1) return undefined
    if (
      ts.isJsxElement(node) &&
      node.openingElement.tagName.getText() === "div"
    )
      return demoOf(parts(node))
    if (
      !ts.isJsxSelfClosingElement(node) ||
      node.attributes.properties.length > 0
    )
      return undefined
    const name = node.tagName.getText()
    const from = page.imports.get(name)?.from
    const file = from && sourceFile(page.file, from)
    return file && !installedPath(from, file) ? name : undefined
  }
  const demo = demoOf(inside)

  const imports = new Map<string, Import & { file?: string }>()
  const pieces: { unit: Unit; statement: ts.Statement; shown: boolean }[] = []
  const seen = new Set<ts.Statement>()
  const origin = new Map<string, string>()
  const claim = (name: string, where: string) => {
    const other = origin.get(name)
    if (other && other !== where)
      throw new Error(
        `${relative(ROOT, page.file)}: "${name}" vừa là ${other} vừa là ${where}`
      )
    origin.set(name, where)
  }

  const include = (from: Unit, name: string, shown = false) => {
    const statement = from.declarations.get(name)
    if (statement) {
      claim(name, `${from.file}#${name}`)
      if (seen.has(statement)) return
      seen.add(statement)
      for (const other of namesUsed(statement))
        if (other !== name) include(from, other)
      pieces.push({ unit: from, statement, shown })
      return
    }
    const found = from.imports.get(name)
    if (!found) return // Biến có sẵn của trình duyệt, JavaScript.
    const file = sourceFile(from.file, found.from)
    const path = installedPath(found.from, file)
    if (path) {
      claim(name, `${path}#${found.name}`)
      imports.set(name, { ...found, from: path })
    } else if (found.name !== name)
      throw new Error(`${from.file}: import đổi tên "${name}" từ ${found.from}`)
    else include(unit(file!), name, shown)
  }

  if (demo) include(page, demo, true)
  else
    for (const node of inside)
      for (const name of namesUsed(node)) include(page, name)

  const modules = new Map<string, string[]>()
  for (const [name, i] of imports) {
    const what =
      i.name === "default" ? name : i.name === "*" ? `* as ${name}` : undefined
    const named = `${i.type ? "type " : ""}${i.name === name ? name : `${i.name} as ${name}`}`
    const key = what ? `${i.from} ${what}` : i.from
    modules.set(key, [...(modules.get(key) ?? []), what ?? named])
  }
  const rank = (key: string) =>
    key.startsWith("react")
      ? 0
      : key.startsWith("next")
        ? 1
        : key.startsWith("@/")
          ? 3
          : 2
  const importLines = [...modules]
    .sort(([a], [b]) => rank(a) - rank(b) || a.localeCompare(b))
    .map(([key, names]) => {
      const [from, whole] = key.split(" ", 2)
      if (whole) return `import ${names[0]} from "${from}"`
      const bare = names.map((n) => n.replace("type ", ""))
      names.sort((a, b) =>
        a.replace("type ", "").localeCompare(b.replace("type ", ""))
      )
      return names.every((n) => n.startsWith("type "))
        ? `import type { ${bare.sort((a, b) => a.localeCompare(b)).join(", ")} } from "${from}"`
        : `import { ${names.join(", ")} } from "${from}"`
    })

  const statements = pieces.map(({ statement, shown }) => {
    const text = withoutNotes(`${statement.getFullText().trim()}\n`).trim()
    return shown
      ? text
      : text.replace(
          /^((?:(?:\/\/.*|\/\*[^]*?\*\/)\s*)*)export (?!default)/,
          "$1"
        )
  })
  const jsx = inside.map((node) => node.getText()).join("\n")
  const alone =
    inside.length === 1 &&
    (ts.isJsxElement(inside[0]) || ts.isJsxSelfClosingElement(inside[0]))
  const code = [
    pieces.some((p) => p.unit.client) && '"use client"',
    importLines.join("\n"),
    ...statements,
    !demo && `;${alone ? jsx : `<>${jsx}</>`}`,
  ]
    .filter(Boolean)
    .join("\n\n")
  const text = await prettier.format(withoutNotes(code), {
    ...style,
    filepath: "example.tsx",
  })
  return text.trim().replace(/^;(?=<)/gm, "")
}
