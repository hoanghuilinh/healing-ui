// Chữ một dòng có dấu ba chấm (truncate, ONE_LINE, OWN_NAME) phải đọc được đủ khi bị cắt: khung hẹp, tên dài, hay người đọc tự giãn
// chữ (WCAG 1.4.12). Tệp có "use client" gắn onPointerEnter={titleWhenCut} của lib/inline-text, tệp chạy được trên máy chủ dùng <OneLine>
// của lib/one-line: gắn sự kiện ở đó là React dừng cả trang (28/12/2026, docs/ui-rules.md B25).
import { readFileSync } from "node:fs"
import { basename, join, relative } from "node:path"
import ts from "typescript"
import { type Check, walk } from "./common.ts"

const HANDLER = "titleWhenCut"
const ELEMENT = "OneLine"
/** Đứng một mình, không phải trong biến thể như [&>span]:truncate: chữ đó thuộc phần tử con. */
const CUT = /(?:^|[\s"'`(,{])(?:truncate|ONE_LINE|OWN_NAME)(?=$|[\s"'`),}])/

const SHORT = "nhãn vài chữ, một trang có thể có hàng trăm cái"
const CHART = "tên đủ nằm trong tooltip của biểu đồ"
/** [tệp, một đoạn trong className, vì sao không cần]. Để trống đoạn là cả tệp. */
const KEEP: [string, string, string][] = [
  ["badge.tsx", "", SHORT],
  ["badge-duo.tsx", "", SHORT],
  ["status-badge.tsx", "", SHORT],
  ["cartesian-frame.tsx", "", CHART],
  ["chart-base.tsx", "ONE_LINE", CHART],
  ["heatmap.tsx", "", CHART],
  ["radar-chart.tsx", "", CHART],
  ["treemap.tsx", "", CHART],
  ["app-bar.tsx", "", "chỉ dùng trên điện thoại, chạm thì không có title"],
  ["table-cell-editor.tsx", "invisible block", "bản chép vô hình giữ chỗ"],
  ["tree-view.tsx", '"truncate"', "hình đi theo con trỏ lúc kéo"],
  ["attachment.tsx", "after:absolute", "Opener tự gắn cho mọi nơi dùng nó"],
  ["app-search.tsx", "flex-1 truncate", "một chữ cố định"],
  ["account-card.tsx", "OWN_NAME", "nằm dưới vùng bấm của nút mở menu, menu có tên đủ"],
  ["history-bar.tsx", "flex-1 truncate", "chữ đổi trong lúc chuột đứng yên nên React viết title"],
]

export const check: Check = {
  name: "one-line",
  run(root, report) {
    const files: string[] = []
    for (const dir of ["ui", "blocks"]) walk(join(root, "registry/healing", dir), files)
    const used = new Set<number>()
    for (const file of files) {
      if (!file.endsWith(".tsx")) continue
      const text = readFileSync(file, "utf8")
      const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
      const say = (line: number, wrong: string) => report(`${relative(root, file)}:${line}  [one-line]  ${wrong}`)
      const client = /^\s*["']use client["']/.test(text)
      const at = text.indexOf(HANDLER)
      if (!client && at >= 0)
        say(text.slice(0, at).split("\n").length, `${HANDLER} ở tệp không có "use client": chạy trên máy chủ là hỏng cả trang, dùng <${ELEMENT}> (lib/one-line)`)
      // Hằng chuỗi class trong cùng tệp (LABEL của Button).
      const names = source.statements
        .filter(ts.isVariableStatement)
        .flatMap((s) => [...s.declarationList.declarations])
        .filter((d) => ts.isIdentifier(d.name) && d.initializer && !ts.isArrowFunction(d.initializer) && CUT.test(d.initializer.getText()))
        .map((d) => new RegExp(`\\b${d.name.getText()}\\b`))
      const visit = (node: ts.Node) => {
        if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
          const of = (name: string) => node.attributes.properties.find((a) => ts.isJsxAttribute(a) && a.name.getText() === name)?.getText()
          const own = of("className")
          const tag = node.tagName.getText()
          if (own && (CUT.test(own) || names.some((name) => name.test(own))) && tag !== ELEMENT && !of("onPointerEnter")?.includes(HANDLER)) {
            const kept = KEEP.findIndex(([name, part]) => name === basename(file) && own.includes(part))
            if (kept >= 0) used.add(kept)
            else
              say(
                source.getLineAndCharacterOfPosition(node.getStart()).line + 1,
                `<${tag}> một dòng mà bị cắt thì không đọc được ở đâu: ${client ? `thêm onPointerEnter={${HANDLER}} (lib/inline-text)` : `dùng <${ELEMENT}> (lib/one-line)`}`
              )
          }
        }
        ts.forEachChild(node, visit)
      }
      visit(source)
    }
    KEEP.forEach(([name, part, why], i) => {
      if (!used.has(i)) report(`scripts/lib/check/one-line.ts  [one-line]  chỗ được miễn không còn nữa, bỏ khỏi KEEP: ${name} "${part}" (${why})`)
    })
  },
}
