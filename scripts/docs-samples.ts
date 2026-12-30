// Đoạn code mẫu trong docs phải chạy được khi người đọc chép vào dự án: mỗi đoạn thành một tệp ảo, TypeScript kiểm với đúng component
// trong registry. Bắt được: thiếu import, sai tên component hay icon, prop không còn, giá trị không có trong kiểu, hook nằm ngoài
// component, tệp có hook mà thiếu "use client", biến quên khai báo nhưng trùng tên biến chung của trình duyệt (open, name, status…).
// Đoạn gồm nhiều tệp: ghi "// handbook.tsx" ở đầu mỗi tệp. Kiểm cả mã của mẫu AI Elements, Charts, Forms và mã app/layout.tsx mà trang
// Create sinh ra.
// Đoạn nào cũng theo Prettier của dự án (80 cột), vừa khung code trên máy tính. Chạy: pnpm docs:samples [slug…]; thêm --write để
// định dạng lại.

import fs from "node:fs"
import path from "node:path"
import * as prettier from "prettier"
import ts from "typescript"

import { demoSource } from "../src/lib/demo-source.ts"
import { DEFAULTS, FONTS, layoutCode } from "../src/lib/theme-code.ts"
import { docsExamples } from "./lib/docs/examples.ts"

const ROOT = process.cwd()
const write = process.argv.includes("--write")
const only = process.argv.slice(2).filter((arg) => arg !== "--write")

const pages = (dir: string): string[] =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const file = path.join(dir, e.name)
    return e.isDirectory() ? pages(file) : e.name === "page.tsx" ? [file] : []
  })

/** page, line: chỗ của đoạn trong trang docs. node: chuỗi trong mã nguồn, để viết lại khi có --write. */
type Sample = { page: string; name: string; line: number; code: string; node?: ts.StringLiteralLike }

/** Chuỗi viết thẳng; template có phần ghép thì bỏ qua. */
const literal = (node: ts.Expression | undefined) => (node && ts.isStringLiteralLike(node) ? node : undefined)

/** Đoạn truyền vào usage={…} của ComponentDoc và <CodeBlock code={…}> của docs. Có language là component Code block đang trưng bày. */
function samples(page: string): Sample[] {
  const source = ts.createSourceFile(page, fs.readFileSync(page, "utf8"), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
  const constants = new Map<string, ts.StringLiteralLike>()
  const found: Sample[] = []
  const visit = (node: ts.Node) => {
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name)) {
      const text = literal(node.initializer)
      if (text) constants.set(node.name.text, text)
    }
    if (ts.isJsxAttribute(node) && ts.isIdentifier(node.name) && /^(usage|code)$/.test(node.name.text)) {
      const others = node.parent.properties.map((p) => (ts.isJsxAttribute(p) && ts.isIdentifier(p.name) ? p.name.text : ""))
      const value = node.initializer && ts.isJsxExpression(node.initializer) ? node.initializer.expression : undefined
      const text = value && ts.isIdentifier(value) ? constants.get(value.text) : literal(value)
      if (text && !others.includes("language")) {
        const line = source.getLineAndCharacterOfPosition(text.getStart()).line + 1
        found.push({ page, name: value && ts.isIdentifier(value) ? value.text : node.name.text, line, code: text.text, node: text })
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(source)
  return found
}

/** JSON, CSS và lệnh cài không phải đoạn code TypeScript. */
const isCode = (s: Sample) => /^\s*(import|<|"use client"|export|const|function)/m.test(s.code) && !/^\s*@import|^\s*\{\s*$/.test(s.code)

const shown = [...pages("src/app/(site)/docs"), "src/app/(site)/typeset/page.tsx"]
  .filter((p) => only.length === 0 || only.some((slug) => p.includes(`/${slug}/`)))
  .flatMap(samples)
  .filter(isCode)

/** Mã của mẫu AI Elements, Charts, Forms, sau khi đổi đường dẫn sang dự án của người dùng. */
const demos = (["ai-elements", "charts", "forms"] as const).flatMap((folder) =>
  fs.readdirSync(`src/components/${folder}`).map((file): Sample => {
    const page = `src/components/${folder}/${file}`
    return { page, name: "demo", line: 1, code: demoSource(file.replace(/\.tsx$/, ""), folder) }
  })
)

/** Mã trang Create sinh ra: mọi font, khi chỉ đổi font và khi đổi hết các trục (thẻ html dài). */
const FULL = { brand: "violet", neutral: "stone", radius: "ultra-rounded", theme: "dark" }
const created = Object.keys(FONTS).flatMap((font) =>
  [{}, FULL].map((axes): Sample => {
    const code = layoutCode({ ...DEFAULTS, ...axes, font })
    return { page: "src/lib/theme-code.ts", name: `font ${font}`, line: 1, code }
  })
)

/** Mã của từng ví dụ, rút từ trang docs và các tệp demo: phần người đọc mở ra bằng nút "Xem mã". */
const examples = (await docsExamples(only)).map(({ slug, id, code }): Sample => ({ page: `src/app/(site)/docs/components/${slug}/page.tsx`, name: `ví dụ ${id}`, line: 1, code }))

// Đoạn sai cố ý, lần nào cũng kiểm kèm: công cụ không báo đúng lỗi thì chính công cụ hỏng.
const BUTTON = 'import { Button } from "@/components/ui/button"\n\n'
const REACT = 'import * as React from "react"\n\n'
const WRONG: { name: string; code: string; says: RegExp }[] = [
  { name: "thiếu import", code: "<Button>Lưu</Button>", says: /TS2304 .*'Button'/ },
  { name: "prop không có", code: `${BUTTON}<Button variant="outline">Lưu</Button>`, says: /TS2322 .*variant/ },
  { name: "giá trị không có", code: `${BUTTON}<Button size="huge">Lưu</Button>`, says: /TS2322 .*huge/ },
  { name: "icon không có", code: 'import { HomeIcon } from "@healing-icons/react"', says: /TS2(305|724) .*HomeIcon/ },
  { name: "đường dẫn không có", code: 'import { Button } from "@/components/ui/buton"', says: /TS2307 .*buton/ },
  { name: "tệp bên cạnh không có trong đoạn", code: 'import { Handbook } from "./handbook"', says: /TS2307 .*handbook/ },
  { name: "biến chưa khai báo", code: `${BUTTON}<Button disabled={saving}>Lưu</Button>`, says: /TS2304 .*'saving'/ },
  { name: "biến trùng tên của trình duyệt", code: `${BUTTON}<Button disabled={closed}>Lưu</Button>`, says: /"closed" ở đây là biến của trình duyệt/ },
  { name: "hook ngoài component", code: `"use client"\n\n${REACT}const [on, setOn] = React.useState(false)`, says: /useState nằm ngoài component/ },
  { name: "thiếu use client", code: `${REACT}export function A() {\n  const [on] = React.useState(false)\n  return on\n}`, says: /thiếu "use client"/ },
  { name: "ghi chú HTML", code: "<!-- cả trang -->\n<html />", says: /TS\d+/ },
  { name: "phần tử mảng có thể không có", code: 'const names = ["An"]\nconsole.log(names[0].length)', says: /TS2532/ },
]
const wrong = WRONG.map((w): Sample => ({ page: "scripts/docs-samples.ts", name: w.name, line: 1, code: w.code }))
const all = [...shown, ...examples, ...(only.length ? [] : [...demos, ...created]), ...wrong]

/** Tách đoạn theo dòng "// handbook.tsx", "// app/layout.tsx: cả trang": mỗi tệp một phần, chỗ ngoài các tệp là "sample.tsx". */
function split(sample: Sample) {
  const parts: { file: string; line: number; lines: string[] }[] = [{ file: "sample.tsx", line: sample.line, lines: [] }]
  sample.code.split("\n").forEach((line, i) => {
    const header = /^\/\/ (?:\S*\/)?([\w.-]+\.tsx?)\b/.exec(line)
    if (header) parts.push({ file: header[1], line: sample.line + i, lines: [] })
    parts.at(-1)!.lines.push(line)
  })
  return parts.filter((part) => part.lines.some((line) => line.trim()))
}

/** Cùng cấu hình chặt với mã trong registry; riêng biến chưa dùng tới thì cho qua, đoạn mẫu có thể chỉ khai báo để xem. */
const REGISTRY = path.join(ROOT, "registry")
const strict = ts.readConfigFile(path.join(REGISTRY, "tsconfig.json"), ts.sys.readFile).config
const options: ts.CompilerOptions = {
  ...ts.parseJsonConfigFileContent(strict, { ...ts.sys, readDirectory: () => [] }, REGISTRY).options,
  noUnusedLocals: false,
  noUnusedParameters: false,
  incremental: false,
  paths: {
    "@/components/ui/*": ["./registry/healing/ui/*"],
    "@/lib/*": ["./registry/healing/lib/*"],
    "@/registry/*": ["./registry/*"],
    // Trang Monorepo: gói ui dùng chung, tên như khuôn của shadcn.
    "@workspace/ui/components/*": ["./registry/healing/ui/*"],
    "@workspace/ui/lib/*": ["./registry/healing/lib/*"],
    // Thư viện mẫu có dùng mà dự án không cài.
    "@tanstack/react-virtual": ["./scripts/lib/docs/react-virtual.d.ts"],
    "react-hook-form": ["./scripts/lib/docs/react-hook-form.d.ts"],
    "@hookform/resolvers/zod": ["./scripts/lib/docs/hookform-resolvers-zod.d.ts"],
    "@tanstack/react-form": ["./scripts/lib/docs/tanstack-react-form.d.ts"],
    "@formisch/react": ["./scripts/lib/docs/formisch-react.d.ts"],
    zod: ["./scripts/lib/docs/zod.d.ts"],
    valibot: ["./scripts/lib/docs/valibot.d.ts"],
  },
}

/** Phần tử JSX đứng ở đầu dòng là một câu riêng: thiếu dấu chấm phẩy thì JavaScript đọc dòng trên và "<" là phép so sánh. */
const asStatements = (lines: string[]) => lines.join("\n").replace(/^(?=<[A-Za-z>])/gm, ";")
/** export {}: đoạn không có import vẫn là một module, tên trong đoạn này không lẫn sang đoạn khác. */
const asModule = (lines: string[]) => `${asStatements(lines)}\nexport {}\n`

const style = await prettier.resolveConfig(path.join(ROOT, "src/app/(site)/page.tsx"))
/** Đoạn sau khi định dạng, từng tệp một; dấu chấm phẩy trước JSX chỉ để đọc được, không hiện cho người xem. */
async function formatted(sample: Sample) {
  const parts = await Promise.all(split(sample).map((part) => prettier.format(asStatements(part.lines), { ...style, filepath: part.file })))
  return parts.map((part) => part.trim().replace(/^;(?=<)/gm, "")).join("\n\n")
}

const files = new Map<string, { sample: Sample; line: number; text: string }>()
all.forEach((sample, i) => {
  for (const part of split(sample))
    files.set(path.join(ROOT, `src/app/(site)/docs/__sample-${i}`, part.file), { sample, line: part.line, text: asModule(part.lines) })
})

const host = ts.createCompilerHost(options)
const folders = new Set([...files.keys()].map((f) => path.dirname(f)))
const { directoryExists, fileExists, readFile, getSourceFile } = host
host.directoryExists = (dir) => folders.has(dir) || directoryExists!(dir)
host.fileExists = (f) => files.has(f) || fileExists(f)
host.readFile = (f) => files.get(f)?.text ?? readFile(f)
host.getSourceFile = (f, target, ...rest) => {
  const file = files.get(f)
  return file ? ts.createSourceFile(f, file.text, target, true, ts.ScriptKind.TSX) : getSourceFile(f, target, ...rest)
}

const program = ts.createProgram([...files.keys()], options, host)
const checker = program.getTypeChecker()

/** Biến chung của trình duyệt hay trùng với tên biến của mình: quên khai báo thì TypeScript không báo thiếu. */
const WINDOW_NAMES = new Set(
  "blur close closed event external find focus frames history length name open opener origin parent print screen scroll self status stop toolbar top".split(" ")
)

/** Lỗi TypeScript không thấy: hook ngoài component, tệp có hook thiếu "use client", biến trùng tên biến của window. */
function habits(source: ts.SourceFile) {
  const errors: { at: number; text: string }[] = []
  let hook: ts.Node | undefined
  const visit = (node: ts.Node, inside: boolean) => {
    if (ts.isCallExpression(node)) {
      const name = ts.isPropertyAccessExpression(node.expression) ? node.expression.name.text : node.expression.getText(source)
      if (/^use[A-Z]/.test(name)) {
        hook ??= node
        if (!inside) errors.push({ at: node.getStart(source), text: `${name} nằm ngoài component: đoạn này chép vào không chạy được` })
      }
    }
    if (ts.isIdentifier(node) && WINDOW_NAMES.has(node.text)) {
      const symbol = ts.isShorthandPropertyAssignment(node.parent)
        ? checker.getShorthandAssignmentValueSymbol(node.parent)
        : checker.getSymbolAtLocation(node)
      const owner = symbol?.declarations?.[0]
      if (owner && ts.isVariableDeclaration(owner) && /\/lib\.dom\.d\.ts$/.test(owner.getSourceFile().fileName))
        errors.push({ at: node.getStart(source), text: `"${node.text}" ở đây là biến của trình duyệt: đoạn mẫu chưa khai báo biến này` })
    }
    ts.forEachChild(node, (child) => visit(child, inside || ts.isFunctionLike(node)))
  }
  visit(source, false)
  const client = source.statements.some((s) => ts.isExpressionStatement(s) && ts.isStringLiteral(s.expression) && s.expression.text === "use client")
  if (hook && !client) errors.push({ at: hook.getStart(source), text: 'có hook mà thiếu "use client" ở đầu tệp' })
  return errors
}

const errorsOf = new Map<Sample, string[]>(all.map((sample) => [sample, []]))
for (const [name, file] of files) {
  const source = program.getSourceFile(name)
  if (!source) throw new Error(`Không dựng được ${name}`)
  const errors = [...program.getSyntacticDiagnostics(source), ...program.getSemanticDiagnostics(source)].map((d) => ({
    at: d.start ?? 0,
    text: `TS${d.code} ${ts.flattenDiagnosticMessageText(d.messageText, " ").replace(/\s+/g, " ").slice(0, 260)}`,
  }))
  // Đoạn chưa đọc được thì hai luật dưới chỉ báo lặp lại.
  for (const e of errors.length ? errors : habits(source)) {
    const { line } = source.getLineAndCharacterOfPosition(e.at)
    errorsOf.get(file.sample)!.push(`${file.sample.page}:${file.line + line} [${file.sample.name}] ${e.text}`)
  }
}

const real = all.filter((sample) => !wrong.includes(sample))
/** Chỗ cần viết lại trong từng trang, từ dưới lên để vị trí phía trên không đổi. */
const edits = new Map<string, { start: number; end: number; text: string }[]>()
for (const sample of real) {
  // Mẫu là tệp thật, đã định dạng theo đường dẫn trong kho; đổi sang đường dẫn ngắn hơn thì chỗ xuống dòng có thể khác.
  // Ví dụ thì vừa định dạng xong lúc rút ra.
  if (errorsOf.get(sample)!.length || demos.includes(sample) || examples.includes(sample)) continue
  const next = await formatted(sample)
  if (next === sample.code.trim()) continue
  const { node } = sample
  if (write && node) {
    const text = ts.isStringLiteral(node) ? JSON.stringify(next) : `\`${next.replace(/\\|`|\$(?=\{)/g, "\\$&")}\``
    edits.set(sample.page, [{ start: node.getStart(), end: node.getEnd(), text }, ...(edits.get(sample.page) ?? [])])
  } else errorsOf.get(sample)!.push(`${sample.page}:${sample.line} [${sample.name}] chưa định dạng${node ? ", chạy: pnpm docs:samples --write" : " theo Prettier: sửa layoutCode"}`)
}
for (const [page, list] of edits) {
  let text = fs.readFileSync(page, "utf8")
  for (const { start, end, text: next } of list.sort((a, b) => b.start - a.start)) text = text.slice(0, start) + next + text.slice(end)
  fs.writeFileSync(page, text)
}
if (edits.size) console.log(`docs-samples: đã định dạng lại đoạn code trong ${edits.size} trang`)

const report = real.flatMap((sample) => errorsOf.get(sample)!)
const missed = wrong.flatMap((sample, i) => {
  const errors = errorsOf.get(sample)!
  return errors.some((text) => WRONG[i].says.test(text)) ? [] : [`Công cụ không báo đoạn sai cố ý "${sample.name}": ${errors.join(" | ") || "không thấy lỗi nào"}`]
})
if (shown.length === 0) missed.push("Không tìm thấy đoạn code nào để kiểm")
for (const text of [...report, ...missed]) console.log(text)
const failed = report.length + missed.length
console.log(failed === 0 ? `docs-samples: đạt (${real.length} đoạn, bắt đủ ${wrong.length} đoạn sai cố ý)` : `docs-samples: ${report.length} lỗi trong ${real.length} đoạn`)
process.exit(failed === 0 ? 0 : 1)
