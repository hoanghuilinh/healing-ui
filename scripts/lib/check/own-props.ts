// Component rải {...props} lên phần tử mà vẫn tự gắn ref, sự kiện, style, id ở phần tử đó: nơi dùng truyền cùng tên thì một
// bên mất. React 19 để ref trong props nên truyền ref là component mất ref của mình (23/12/2026: Tabs, Tag input, Tree view,
// Prompt input… hỏng bàn phím, đo chỗ; Video player không đổi trạng thái khi nơi dùng nghe onPlay).
// Cách viết đúng: tách thuộc tính khỏi props rồi nối lại.
//   ref     React.useImperativeHandle(ref, () => own.current!, [])
//   on…     onKeyDown={(e) => { onKeyDown?.(e); if (e.defaultPrevented) return; … }}
//   style   style={{ …của component, ...style }}
//   id      Omit<…, "id"> khi phần khác trỏ tới id đó, không thì id={id ?? autoId}
import { readdirSync } from "node:fs"
import { join } from "node:path"
import ts from "typescript"
import { each, parse } from "../labels.ts"
import type { Check } from "./common.ts"

const DIRS = ["registry/healing/ui", "registry/healing/blocks"]
const OWN = /^(ref|style|id|on[A-Z].*)$/

type Types = Map<string, ts.Node>

const nameOf = (node: ts.Node) => node.getText().replace(/["']/g, "")

/** Các chữ trong kiểu "a" | "b" (tham số thứ hai của Omit, Pick). */
function keys(type: ts.TypeNode | undefined, types: Types): string[] {
  if (!type) return []
  if (ts.isLiteralTypeNode(type) && ts.isStringLiteral(type.literal)) return [type.literal.text]
  if (ts.isUnionTypeNode(type)) return type.types.flatMap((t) => keys(t, types))
  if (ts.isTypeReferenceNode(type)) return keys(types.get(type.typeName.getText()) as ts.TypeNode | undefined, types)
  return []
}

/** Kiểu của props có nhận thuộc tính này không. Chỉ đọc trong tệp; kiểu nhập từ tệp khác coi như có. */
function accepts(type: ts.Node | undefined, name: string, types: Types, seen = new Set<string>()): boolean {
  if (!type) return true
  const next = (t: ts.Node | undefined) => accepts(t, name, types, seen)
  if (ts.isParenthesizedTypeNode(type)) return next(type.type)
  if (ts.isTypeLiteralNode(type)) return type.members.some((m) => m.name && nameOf(m.name) === name)
  if (ts.isIntersectionTypeNode(type) || ts.isUnionTypeNode(type)) return type.types.some(next)
  if (!ts.isTypeReferenceNode(type)) return true
  const ref = type.typeName.getText()
  const [first, second] = type.typeArguments ?? []
  if (ref === "Omit") return !keys(second, types).includes(name) && next(first)
  if (ref === "Pick") return keys(second, types).includes(name)
  if (ref === "Partial" || ref === "Readonly" || ref === "Required") return next(first)
  if (ref === "VariantProps") return false
  // Thẻ HTML không có onValueChange, onOpenChange…: đó là prop riêng, đặt tên trùng cũng không đè được.
  if (ref === "React.ComponentProps" && first && ts.isLiteralTypeNode(first) && /^on.+Change$/.test(name))
    return /^on(Volume|Duration|Rate)Change$/.test(name)
  if (!types.has(ref) || seen.has(ref)) return true
  seen.add(ref)
  return next(types.get(ref))
}

/** Mọi tên mà một tham số khai ra, kể cả khi tách ngay trong ngoặc. */
function declared(name: ts.BindingName): string[] {
  if (ts.isIdentifier(name)) return [name.text]
  return name.elements.flatMap((e) => (ts.isOmittedExpression(e) ? [] : declared(e.name)))
}

/** Kết quả của một hàm không nhận gì từ tham số (vd tên đọc mà Field trả về) thì không phải props của nơi dùng. */
function ownResult(from: ts.Expression | undefined, params: readonly ts.ParameterDeclaration[]): boolean {
  if (!from || !ts.isCallExpression(from)) return false
  const given = new Set(params.flatMap((p) => declared(p.name)))
  let used = false
  for (const argument of from.arguments)
    each(argument, (n) => {
      if (ts.isIdentifier(n) && given.has(n.text)) used = true
    })
  return !used
}

/** Nơi biến rest được tách ra khỏi props: những tên đã lấy ra và kiểu của props. */
function origin(node: ts.Node, rest: string): { taken: Set<string>; type?: ts.TypeNode } | null {
  const split = (pattern: ts.ObjectBindingPattern) =>
    pattern.elements.some((e) => e.dotDotDotToken && e.name.getText() === rest)
      ? new Set(pattern.elements.filter((e) => !e.dotDotDotToken).map((e) => nameOf(e.propertyName ?? e.name)))
      : null
  for (let fn: ts.Node | undefined = node; fn; fn = fn.parent) {
    if (!ts.isFunctionLike(fn)) continue
    for (const p of fn.parameters) {
      const taken = ts.isObjectBindingPattern(p.name) ? split(p.name) : p.name.getText() === rest ? new Set<string>() : null
      if (taken) return { taken, type: p.type }
    }
    const body = "body" in fn ? (fn.body as ts.Node | undefined) : undefined
    if (!body || !ts.isBlock(body)) continue
    for (const statement of body.statements) {
      if (!ts.isVariableStatement(statement)) continue
      for (const d of statement.declarationList.declarations) {
        const taken = ts.isObjectBindingPattern(d.name) ? split(d.name) : null
        if (taken && ownResult(d.initializer, fn.parameters)) return null
        if (taken) return { taken, type: fn.parameters.find((p) => p.name.getText() === d.initializer?.getText())?.type }
      }
    }
  }
  return null
}

export const check: Check = {
  name: "own-props",
  run(root, report) {
    const files = DIRS.flatMap((dir) =>
      (readdirSync(join(root, dir), { recursive: true }) as string[]).filter((f) => f.endsWith(".tsx")).map((f) => `${dir}/${f}`)
    )
    for (const file of files) {
      const source = parse(root, file)
      const types: Types = new Map()
      source.forEachChild((n) => {
        if (ts.isTypeAliasDeclaration(n)) types.set(n.name.text, n.type)
      })
      each(source, (n) => {
        if (!ts.isJsxOpeningElement(n) && !ts.isJsxSelfClosingElement(n)) return
        const attributes = n.attributes.properties
        const own = attributes.filter((a): a is ts.JsxAttribute => ts.isJsxAttribute(a) && OWN.test(a.name.getText()))
        if (own.length === 0) return
        for (const spread of attributes) {
          if (!ts.isJsxSpreadAttribute(spread) || !ts.isIdentifier(spread.expression)) continue
          const from = origin(n, spread.expression.text)
          if (!from) continue
          for (const a of own) {
            const name = a.name.getText()
            if (from.taken.has(name) || !accepts(from.type, name, types)) continue
            const line = source.getLineAndCharacterOfPosition(a.getStart()).line + 1
            const lost = a.pos < spread.pos ? "của component" : "của nơi dùng"
            report(`${file}:${line}  [own-props]  ${name} trên <${n.tagName.getText()}>: nơi dùng truyền ${name} thì ${name} ${lost} bị mất, tách khỏi props rồi nối cả hai`)
          }
        }
      })
    }
  },
}
