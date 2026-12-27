// Bảng API của trang docs phải nhắc đủ prop riêng của component (prop khai báo kèm JSDoc trong một kiểu *Props được export)
// và đủ giá trị của prop dạng chọn (size sm · md · cell…). Thêm prop, thêm giá trị mà quên trang docs thì người dùng không biết
// là có (23/12/2026: Code block thiếu 5 prop, Icon button thiếu tooltip, List thiếu size cell).
// Không tính: className; prop có JSDoc ghi "tự truyền" (thư viện nền truyền vào).
import { existsSync, readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"
import ts from "typescript"
import { each, parse, UI } from "../labels.ts"
import type { Check } from "./common.ts"

const DOCS = "src/app/(site)/docs/components"
const CHART_TABLES = "src/lib/chart-docs.ts"
const IGNORED = new Set(["className"])

type Prop = { owner: string; values: string[] }

/** Các chữ trong một kiểu "a" | "b", kể cả qua tên kiểu khai báo ở cùng tệp. */
function literals(type: ts.TypeNode | undefined, aliases: Map<string, string[]>): string[] {
  if (!type) return []
  if (ts.isUnionTypeNode(type)) return type.types.flatMap((t) => literals(t, aliases))
  if (ts.isParenthesizedTypeNode(type)) return literals(type.type, aliases)
  if (ts.isLiteralTypeNode(type) && ts.isStringLiteral(type.literal)) return type.literal.text ? [type.literal.text] : []
  if (ts.isTypeReferenceNode(type) && ts.isIdentifier(type.typeName)) return aliases.get(type.typeName.text) ?? []
  return []
}

function documentedProps(source: ts.SourceFile): Map<string, Prop> {
  const exported = new Set<string>()
  const aliases = new Map<string, string[]>()
  source.forEachChild((n) => {
    if (ts.isTypeAliasDeclaration(n)) aliases.set(n.name.text, literals(n.type, aliases))
    if (ts.isExportDeclaration(n) && n.exportClause && ts.isNamedExports(n.exportClause))
      for (const e of n.exportClause.elements) exported.add((e.propertyName ?? e.name).text)
  })
  const props = new Map<string, Prop>()
  const collect = (node: ts.Node, owner: string) => {
    if (ts.isPropertySignature(node)) {
      const doc = ts
        .getJSDocCommentsAndTags(node)
        .map((d) => d.getText(source))
        .join(" ")
      const name = node.name.getText(source).replace(/["']/g, "")
      if (!doc || doc.includes("tự truyền") || IGNORED.has(name)) return
      const prop = props.get(name) ?? { owner, values: [] }
      prop.values.push(...literals(node.type, aliases))
      props.set(name, prop)
      return
    }
    // Chỉ đi vào thân kiểu: bỏ qua kiểu lồng trong prop và tham số của Omit, Pick.
    if (ts.isTypeLiteralNode(node) || ts.isIntersectionTypeNode(node) || ts.isUnionTypeNode(node) || ts.isParenthesizedTypeNode(node))
      ts.forEachChild(node, (child) => collect(child, owner))
  }
  source.forEachChild((n) => {
    if (ts.isTypeAliasDeclaration(n) && /Props$/.test(n.name.text) && exported.has(n.name.text)) collect(n.type, n.name.text)
  })
  return props
}

/** Mọi chữ nằm trong bảng (mảng chữ) của một tệp docs. */
function tableText(source: ts.SourceFile): string {
  const cells: string[] = []
  each(source, (n) => {
    if (!ts.isArrayLiteralExpression(n)) return
    for (const e of n.elements) if (ts.isStringLiteralLike(e)) cells.push(e.text)
  })
  return cells.join("\n")
}

export const check: Check = {
  name: "docs-props",
  run(root, report) {
    for (const slug of readdirSync(join(root, DOCS))) {
      const file = `${UI}/${slug}.tsx`
      const page = `${DOCS}/${slug}/page.tsx`
      if (!existsSync(join(root, file)) || !existsSync(join(root, page))) continue
      const tables = [page]
      if (readFileSync(join(root, page), "utf8").includes("chart-docs")) tables.push(CHART_TABLES)
      const text = tables.map((f) => tableText(parse(root, f))).join("\n")
      const has = (word: string) => new RegExp(`(?<![\\w-])${word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\w-])`).test(text)
      for (const [name, { owner, values }] of documentedProps(parse(root, file))) {
        if (!has(name)) report(`${page}  [docs-props]  bảng API thiếu prop "${name}" (${owner}, ${file})`)
        const missing = [...new Set(values)].filter((v) => !has(v))
        if (missing.length) report(`${page}  [docs-props]  bảng API thiếu giá trị của ${name}: ${missing.join(", ")} (${owner}, ${file})`)
      }
    }
  },
}
