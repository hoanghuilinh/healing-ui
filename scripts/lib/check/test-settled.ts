// Bài test bấm, rê chuột vào trong khung nổi vừa mở (hộp thoại, menu, danh sách) mà chưa chờ khung đứng yên (settled của tests/): vài
// khung hình đầu khung còn thu nhỏ, mờ, hay nằm ở đầu trang, máy chậm thì cú bấm rơi ra ngoài và mất luôn (29/12/2026, docs/ui-rules.md B23).
import { readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"
import ts from "typescript"
import type { Check } from "./common.ts"

const ROLES = new Set(["alertdialog", "dialog", "listbox", "menu"])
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

function opensPopup({ name, call }: Call) {
  const [target] = call.arguments
  if (!target || !ts.isStringLiteralLike(target)) return false
  return name === "getByRole"
    ? ROLES.has(target.text)
    : name === "locator" && SLOT.test(target.text)
}

/** Vị trí của lời gọi cuối cùng còn trỏ vào chính khung nổi, -1 khi chuỗi không đi qua khung nổi nào. */
function popupAt(calls: Call[]) {
  let at = calls.findIndex(opensPopup)
  while (at >= 0 && calls[at + 1] && NARROW.has(calls[at + 1]!.name)) at++
  return at
}

const plain = (node: ts.Node) => node.getText().replace(/\s+/g, "")

/** Chính khung đó, hoặc một phần nằm trong nó: menu(page).getByRole("listbox") nằm trong menu(page). */
const within = (part: string, popup: string) =>
  part === popup || part.startsWith(`${popup}.`)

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
      /** Biến đang giữ một khung nổi, và những khung đã chờ yên. */
      let held = new Set<string>()
      let calm = new Set<string>()

      const visit = (node: ts.Node) => {
        const ownTest =
          ts.isCallExpression(node) &&
          /^test(\.\w+)*$/.test(node.expression.getText())
        const before = [held, calm]
        if (ownTest) [held, calm] = [new Set(held), new Set(calm)]
        if (
          ts.isVariableDeclaration(node) &&
          ts.isIdentifier(node.name) &&
          node.initializer
        ) {
          const { calls } = chain(node.initializer)
          const at = popupAt(calls)
          calm.delete(node.name.text)
          if (at >= 0 && at === calls.length - 1) held.add(node.name.text)
          else held.delete(node.name.text)
        }
        ts.forEachChild(node, visit)
        if (ownTest) [held, calm] = before as [Set<string>, Set<string>]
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
        const { base, calls } = chain(node)
        const last = calls.at(-1)
        if (!last) return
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
        const at = popupAt(calls)
        const popup =
          ts.isIdentifier(base) && held.has(base.text)
            ? base.text
            : at >= 0 && at < calls.length - 1
              ? plain(calls[at]!.call)
              : undefined
        if (!popup || [...calm].some((key) => within(popup, key))) return
        calm.add(popup)
        const line =
          source.getLineAndCharacterOfPosition(node.getStart()).line + 1
        report(
          `tests/${file}:${line}  [test-settled]  bấm vào trong khung nổi vừa mở: gọi settled(${popup}) trước`
        )
      }
      visit(source)
    }
  },
}
