// Bài test bấm, rê chuột vào trong khung nổi vừa mở (hộp thoại, menu, danh sách) mà chưa chờ khung đứng yên (settled, clickItem của tests/):
// vài khung hình đầu khung còn thu nhỏ, mờ, hay nằm ở đầu trang, máy chậm thì cú bấm rơi ra ngoài và mất luôn (29/12/2026, B23).
import { readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"
import ts from "typescript"
import type { Check } from "./common.ts"

const POPUPS = new Set(["alertdialog", "dialog", "listbox", "menu"])
/** Mục chỉ có trong khung nổi. Tìm thẳng từ trang thì bài test không nhắc tới khung, nên càng dễ quên chờ. */
const ITEMS = new Set([
  "menuitem",
  "menuitemcheckbox",
  "menuitemradio",
  "option",
])
/** Khung nổi tìm theo data-slot. Các "content" nằm trong trang (tab, khung cuộn, mục mở ra) không tính. */
const SLOT =
  /\[data-slot=["']?(alert-dialog|color-picker|combobox|context-menu|date-picker|dialog|drawer|hover-card|menu|popover|select|tooltip)-(content|popup)["']?\]$/
/** Vẫn là chính khung đó, chỉ chọn bớt. */
const NARROW = new Set(["and", "filter", "first", "last", "nth", "or"])
const ACTS = new Set([
  "check",
  "click",
  "dblclick",
  "dragTo",
  "hover",
  "setChecked",
  "tap",
  "uncheck",
])
const WAITS = new Set(["settled", "steady", "still"])

type Call = { name: string; call: ts.CallExpression }
/** Một locator trỏ tới đâu: khung nổi (whole: chính nó, không thì một phần bên trong), hay một mục tìm thẳng từ trang. */
type Place = { popup: string; whole: boolean } | { item: string }
/** Tên đã khai báo: biến giữ locator, hàm trả về locator (args là chỗ của từng tham số, key là chữ của lời gọi). */
type Names = Map<
  string,
  (args: (Place | undefined)[], key: string) => Place | undefined
>

/** page.getByRole("dialog").first(): gốc là page, rồi từng lời gọi theo thứ tự viết. */
function chain(node: ts.Expression): { base: ts.Expression; calls: Call[] } {
  const calls: Call[] = []
  let at = node
  while (true) {
    if (ts.isParenthesizedExpression(at) || ts.isNonNullExpression(at))
      at = at.expression
    else if (
      ts.isCallExpression(at) &&
      ts.isPropertyAccessExpression(at.expression)
    ) {
      calls.unshift({ name: at.expression.name.text, call: at })
      at = at.expression.expression
    } else return { base: at, calls }
  }
}

function finds({ name, call }: Call, roles: Set<string>, slot?: RegExp) {
  const [target] = call.arguments
  if (!target || !ts.isStringLiteralLike(target)) return false
  return name === "getByRole"
    ? roles.has(target.text)
    : name === "locator" && !!slot?.test(target.text)
}

const plain = (node: ts.Node) => node.getText().replace(/\s+/g, "")

/** Chính nó, hoặc một phần nằm trong nó: menu(page).getByRole("listbox") nằm trong menu(page). */
const within = (part: string, whole: string) =>
  part === whole || part.startsWith(`${whole}.`)

function place(node: ts.Expression, names: Names): Place | undefined {
  const { base, calls } = chain(node)
  const at = calls.findLastIndex((call) => finds(call, POPUPS, SLOT))
  const rest = calls.slice(at + 1)
  const whole = rest.every(({ name }) => NARROW.has(name))
  if (at >= 0)
    return {
      popup: plain(whole ? node : calls[at]!.call),
      whole,
    }
  const named = ts.isIdentifier(base)
    ? names.get(base.text)?.([], base.text)
    : ts.isCallExpression(base) && ts.isIdentifier(base.expression)
      ? names.get(base.expression.text)?.(
          base.arguments.map((arg) => place(arg, names)),
          plain(base)
        )
      : undefined
  if (named && "popup" in named)
    return { popup: named.popup, whole: named.whole && whole }
  if (named || calls.some((call) => finds(call, ITEMS)))
    return { item: plain(node) }
}

/** Biểu thức mà hàm trả về, khi thân hàm chỉ có một câu. */
function returned(fn: ts.FunctionLikeDeclaration): ts.Expression | undefined {
  if (!fn.body) return
  if (!ts.isBlock(fn.body)) return fn.body
  const [only, more] = fn.body.statements
  if (only && !more && ts.isReturnStatement(only)) return only.expression
}

function declare(
  name: string,
  value: ts.Expression | ts.FunctionDeclaration,
  names: Names
) {
  const own = (found: Place | undefined, key: string) =>
    found && "popup" in found && !found.whole
      ? found
      : found &&
        ("popup" in found ? { popup: key, whole: true } : { item: key })
  if (
    ts.isArrowFunction(value) ||
    ts.isFunctionExpression(value) ||
    ts.isFunctionDeclaration(value)
  ) {
    const result = returned(value)
    if (!result) return names.delete(name)
    names.set(name, (args, key) => {
      const inner: Names = new Map(names)
      value.parameters.forEach((param, i) =>
        inner.set(param.name.getText(), () => args[i])
      )
      return own(place(result, inner), key)
    })
  } else {
    const found = place(value, names)
    names.set(name, () => own(found, name))
  }
}

export const check: Check = {
  name: "test-settled",
  run(root, report) {
    const dir = join(root, "tests")
    for (const file of readdirSync(dir)) {
      if (!file.endsWith(".ts")) continue
      const source = ts.createSourceFile(
        file,
        readFileSync(join(dir, file), "utf8"),
        ts.ScriptTarget.Latest,
        true
      )
      let names: Names = new Map()
      /** Khung, mục đã chờ yên. */
      let calm = new Set<string>()

      const visit = (node: ts.Node) => {
        const ownTest =
          ts.isCallExpression(node) &&
          /^test(\.\w+)*$/.test(node.expression.getText())
        const before = { names, calm }
        if (ownTest) [names, calm] = [new Map(names), new Set(calm)]
        if (
          ts.isVariableDeclaration(node) &&
          ts.isIdentifier(node.name) &&
          node.initializer
        ) {
          declare(node.name.text, node.initializer, names)
          calm.delete(node.name.text)
        } else if (ts.isFunctionDeclaration(node) && node.name)
          declare(node.name.text, node, names)
        ts.forEachChild(node, visit)
        if (ownTest) ({ names, calm } = before)
        else if (ts.isCallExpression(node)) step(node)
      }

      const step = (node: ts.CallExpression) => {
        const [target] = node.arguments
        if (
          ts.isIdentifier(node.expression) &&
          WAITS.has(node.expression.text)
        ) {
          if (target) calm.add(plain(target))
          return
        }
        const last = chain(node).calls.at(-1)
        if (!last || !ts.isPropertyAccessExpression(last.call.expression))
          return
        // Khung đã đóng thì lần mở sau phải chờ lại.
        const closed =
          last.name === "toBeHidden" ||
          (last.name === "toHaveCount" && target?.getText() === "0") ||
          (last.name === "toBeVisible" &&
            /\.not\s*\.toBeVisible/.test(node.getText()))
        if (closed) {
          const expected =
            /expect(?:\.\w+)?\(([\s\S]*)\)\s*(?:\.not)?\s*\.to\w+\(/.exec(
              node.getText()
            )
          const popup = expected?.[1]!.replace(/\s+/g, "")
          for (const key of calm)
            if (popup && within(key, popup)) calm.delete(key)
          return
        }
        if (!ACTS.has(last.name)) return
        const found = place(last.call.expression.expression, names)
        if (!found || ("popup" in found && found.whole)) return
        const key = "popup" in found ? found.popup : found.item
        if ([...calm].some((waited) => within(key, waited))) return
        const line =
          source.getLineAndCharacterOfPosition(node.getStart()).line + 1
        const at = `tests/${file}:${line}  [test-settled]`
        if ("item" in found)
          return report(
            `${at}  mục của menu, danh sách tìm thẳng từ trang: bấm bằng clickItem(${key}), hoặc gọi settled(${key}) trước`
          )
        calm.add(key)
        report(
          `${at}  bấm vào trong khung nổi vừa mở: gọi settled(${key}) trước`
        )
      }
      visit(source)
    }
  },
}
