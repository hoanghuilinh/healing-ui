// Bài test bấm, gõ, rê chuột ngay sau page.goto mà chưa chờ React nối xong (ready của tests/hydrated): máy chậm thì cú bấm rơi vào trang
// chưa chạy và mất luôn, bài đỏ mà không ai làm sai gì (28/12/2026, docs/ui-rules.md B23). Tự sửa chữ, phần tử của trang (evaluate) cũng
// vậy: lúc nối vào, React trả chúng về như cũ (30/12/2026). Bài chỉ đọc cỡ, màu, chữ thì không cần chờ.
// Hàm trong tests/ tính theo việc nó làm: hàm mở trang mà không chờ là một lần mở trang, hàm bấm là một lần bấm.
import { readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"
import ts from "typescript"
import type { Check } from "./common.ts"

type Step = "open" | "wait" | "act"
/** Việc một hàm để lại cho chỗ gọi: bấm trước khi tự mở hay tự chờ, và lúc xong thì trang vừa mở hay đã chờ. */
type Work = { acts?: boolean; ends?: "open" | "wait" }

const STEPS: Record<string, Step> = {
  goto: "open",
  reload: "open",
  goBack: "open",
  goForward: "open",
  ...Object.fromEntries(
    [
      "check",
      "click",
      "dblclick",
      "dispatchEvent",
      "down",
      "dragTo",
      "fill",
      "focus",
      "hover",
      "insertText",
      "move",
      "press",
      "pressSequentially",
      "selectOption",
      "setChecked",
      "setInputFiles",
      "tap",
      "type",
      "uncheck",
      "wheel",
    ].map((name) => [name, "act"])
  ),
}

/** Hàm chạy trong trang. */
const IN_PAGE = new Set(["evaluate", "evaluateAll", "evaluateHandle"])
const WRITES = new Set([
  "after",
  "append",
  "appendChild",
  "before",
  "innerHTML",
  "innerText",
  "insertAdjacentElement",
  "insertAdjacentHTML",
  "insertAdjacentText",
  "insertBefore",
  "outerHTML",
  "prepend",
  "remove",
  "removeChild",
  "replaceChild",
  "replaceChildren",
  "replaceWith",
  "textContent",
])

/** Phần tử tạo ra để đo rồi bỏ đi ngay, hoặc bản chép của một phần trang: trang vẫn như cũ. */
const SPARE = /\bcloneNode\(|\bcreateElement\([\s\S]*\.remove\(\)/

/** Đoạn mã có đổi chữ, thêm hay bỏ phần tử của trang không. */
function edits(node: ts.Node): boolean {
  const target =
    ts.isBinaryExpression(node) &&
    node.operatorToken.kind >= ts.SyntaxKind.FirstAssignment &&
    node.operatorToken.kind <= ts.SyntaxKind.LastAssignment
      ? node.left
      : ts.isCallExpression(node)
        ? node.expression
        : undefined
  return (
    (!!target &&
      ts.isPropertyAccessExpression(target) &&
      WRITES.has(target.name.text)) ||
    !!ts.forEachChild(node, (child) => edits(child) || undefined)
  )
}

const OWN_PAGE = /^test(\.(only|skip|fixme|fail|describe(\.\w+)?))?$/

/** "test", "test.describe.configure": tên đầy đủ của hàm đang gọi, rỗng khi gọi qua một biểu thức khác. */
const callee = (call: ts.CallExpression) =>
  /^[\w.]+$/.test(call.expression.getText()) ? call.expression.getText() : ""

/** Hàm có tên: hàm thường, hoặc hằng giữ một hàm. */
function named(node: ts.Node): [string, ts.Node] | undefined {
  if (ts.isFunctionDeclaration(node) && node.name && node.body)
    return [node.name.text, node.body]
  if (
    ts.isVariableDeclaration(node) &&
    ts.isIdentifier(node.name) &&
    node.initializer &&
    (ts.isArrowFunction(node.initializer) ||
      ts.isFunctionExpression(node.initializer))
  )
    return [node.name.text, node.initializer.body]
}

export const check: Check = {
  name: "test-ready",
  run(root, report) {
    const dir = join(root, "tests")
    const files = new Map(
      readdirSync(dir)
        .filter((name) => name.endsWith(".ts"))
        .map((name) => [
          name.replace(/\.ts$/, ""),
          ts.createSourceFile(
            name,
            readFileSync(join(dir, name), "utf8"),
            ts.ScriptTarget.Latest,
            true
          ),
        ])
    )
    /** Hàm có tên trong từng tệp, và tên nhập từ tệp khác trong tests/. */
    const known = new Map<string, Map<string, ts.Node | string>>()
    for (const [file, source] of files) {
      const names = new Map<string, ts.Node | string>()
      const visit = (node: ts.Node) => {
        const own = named(node)
        if (own) names.set(...own)
        if (
          ts.isImportDeclaration(node) &&
          ts.isStringLiteral(node.moduleSpecifier) &&
          node.moduleSpecifier.text.startsWith("./") &&
          node.importClause?.namedBindings &&
          ts.isNamedImports(node.importClause.namedBindings)
        )
          for (const { name } of node.importClause.namedBindings.elements)
            names.set(name.text, node.moduleSpecifier.text.slice(2))
        ts.forEachChild(node, visit)
      }
      visit(source)
      known.set(file, names)
    }

    const works = new Map<ts.Node, Work>()
    const workOf = (file: string, name: string): Work => {
      if (name === "ready" || name === "hydrated") return { ends: "wait" }
      const at = known.get(file)?.get(name)
      if (!at) return {}
      if (typeof at === "string") return workOf(at, name)
      const done = works.get(at)
      if (done) return done
      works.set(at, {})
      const work: Work = {}
      walk(file, at, (step) => {
        if (step !== "act") work.ends = step
        else if (!work.ends) work.acts = true
      })
      works.set(at, work)
      return work
    }

    /**
     * Đi qua các bước của một đoạn mã theo thứ tự viết; hàm có tên nằm trong đó thì chỉ tính ở chỗ gọi. Mỗi test, mỗi describe đi trong
     * scope: xong thì trở về như lúc vào, việc mở trang của bài này không tính cho bài sau (beforeEach thì có).
     */
    function walk(
      file: string,
      node: ts.Node,
      visit: (step: Step, at: ts.Node) => void,
      scope: (inside: () => void) => void = (inside) => inside()
    ) {
      const go = (child: ts.Node) => {
        if (named(child)) return
        if (ts.isCallExpression(child) && OWN_PAGE.test(callee(child)))
          return scope(() => ts.forEachChild(child, go))
        ts.forEachChild(child, go)
        if (!ts.isCallExpression(child)) return
        const { expression } = child
        if (ts.isPropertyAccessExpression(expression)) {
          const step = STEPS[expression.name.text]
          if (step && Object.hasOwn(STEPS, expression.name.text))
            visit(step, expression.name)
          else if (IN_PAGE.has(expression.name.text)) {
            const [run] = child.arguments
            const at =
              run && ts.isIdentifier(run) ? known.get(file)?.get(run.text) : run
            if (
              at &&
              typeof at !== "string" &&
              !SPARE.test(at.getText()) &&
              edits(at)
            )
              visit("act", expression.name)
          }
        } else if (ts.isIdentifier(expression)) {
          const { acts, ends } = workOf(file, expression.text)
          if (acts) visit("act", expression)
          if (ends) visit(ends, expression)
        }
      }
      go(node)
    }

    for (const [file, source] of files) {
      const line = (node: ts.Node) =>
        source.getLineAndCharacterOfPosition(node.getStart()).line + 1
      let opened: ts.Node | undefined
      walk(
        file,
        source,
        (step, at) => {
          if (step === "act" && opened)
            report(
              `tests/${file}.ts:${line(at)}  [test-ready]  thao tác khi trang mở ở dòng ${line(opened)} chưa chắc đã chạy: gọi ready(page) trước`
            )
          opened = step === "open" ? at : undefined
        },
        (inside) => {
          const before = opened
          inside()
          opened = before
        }
      )
    }
  },
}
