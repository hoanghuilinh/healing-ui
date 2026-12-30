// Đổi một trang docs đã nạp (load.ts) sang Markdown: đi đúng cây mà trang web hiện, nên hai bản không lệch nhau.
// Component của docs thì chạy ra thẻ HTML rồi đọc chữ; component đang được giới thiệu thì thay bằng mã của ví dụ.
import { join, relative, resolve } from "node:path"

import { element, FRAGMENT, isEl, load, ORIGIN, type El } from "./load.ts"

const ROOT = resolve(import.meta.dirname, "../../..")

export const { SITE_URL } = load(
  join(ROOT, "src/lib/site.ts")
) as typeof import("../../../src/lib/site.ts")

const INLINE = new Set(
  "a abbr b br code em i kbd mark small span strong sub sup time".split(" ")
)
/** Mục lục, hình và phần chỉ có nghĩa khi nhìn thấy. */
const SKIPPED = new Set("button img input nav picture svg video".split(" "))

/** Hình minh hoạ của trang nền tảng: chữ bên trong là chữ mẫu. */
const PICTURES = new Set(["NestedDemo", "PhotoCard", "FocusDemo"])

type Html = El & { type: string }
type Node = string | Html

const html = (node: Node): node is Html => typeof node !== "string"
const className = (el: El) => String(el.props.className ?? "")

/** Component của docs chạy được ngoài trình duyệt; còn lại (client, registry) là hình đang trưng bày. */
function runnable(type: unknown): type is (props: object) => unknown {
  if (typeof type !== "function") return false
  const at = ORIGIN.get(type)
  return !at || (!at.client && !relative(ROOT, at.file).startsWith("registry"))
}

const nameOf = (el: El) => ORIGIN.get(el.type)?.name

const docsPart = (el: El) => {
  const at = ORIGIN.get(el.type)
  return at && relative(ROOT, at.file).startsWith("src/components/")
    ? at.name
    : undefined
}

export function fence(code: string, language = languageOf(code)) {
  const mark = "`".repeat(
    Math.max(3, ...[...code.matchAll(/`{3,}/g)].map((m) => m[0].length + 1))
  )
  return `${mark}${language}\n${code}\n${mark}`
}

function languageOf(code: string) {
  if (/[├└]/.test(code)) return "text"
  if (/^\s*[{[]/.test(code)) return "json"
  if (/^\s*(\/\*|@import|@theme|:root|\.[a-z])/.test(code)) return "css"
  if (/^(pnpm|npm|npx|yarn|bun|mv|find) /.test(code)) return "bash"
  return /^\s*(import|<|"use client"|export|const|function|\/\/)/m.test(code)
    ? "tsx"
    : "text"
}

/** Mã trong dòng chữ. Chữ có dấu ` thì bọc bằng hai dấu. */
const codeSpan = (text: string) =>
  text.includes("`") ? `\`\` ${text} \`\`` : `\`${text}\``

export const absolute = (href: string) =>
  href.replace(
    /^\/([^#]*)/,
    (path) => `${SITE_URL}${path}${/^\/docs(\/|$)/.test(path) ? ".md" : ""}`
  )

const { readCssTokens } = load(
  join(ROOT, "src/lib/css-tokens.ts")
) as typeof import("../../../src/lib/css-tokens.ts")

/** Cỡ chữ và cao dòng của một class, theo từng mốc màn hình; trên trang thì đọc từ trình duyệt. */
function typeSize(label: string) {
  const size = /\btext-([a-z0-9-]+)$/.exec(label)?.[1]
  const name = size?.startsWith("display-") ? size : `text-${size}`
  const at = ([":root", "width >= 768px", "width >= 1024px"] as const).map(
    (where) => {
      const tokens = new Map(
        readCssTokens("breakpoint.css", where).map((t) => [t.name, t.value])
      )
      const px = (kind: string) =>
        Number.parseFloat(tokens.get(`--${kind}-${name}`) ?? "") * 16
      return `${px("font-size")}/${px("line-height")}`
    }
  )
  const known = at.filter((s) => !s.includes("NaN"))
  const text = !known.length
    ? ""
    : known.length === 1
      ? `: ${known[0]}`
      : `: ${at[0]}, từ 768 px ${at[1]}, từ 1024 px ${at[2].includes("NaN") ? at[1] : at[2]}`
  return [element("code", { children: label }), text] as unknown[]
}

class Page {
  /** Markdown của từng Section, để llms.txt lấy lại. */
  sections = new Map<string, string>()

  /** Chạy component của docs, mở Fragment: còn lại chữ và thẻ HTML. Khối riêng (khung code, lệnh cài) thành thẻ "md" đã có sẵn chữ. */
  async open(node: unknown): Promise<Node[]> {
    if (node === null || node === undefined || typeof node === "boolean")
      return []
    if (typeof node === "string" || typeof node === "number")
      return [String(node)]
    if (Array.isArray(node))
      return (await Promise.all(node.map((n) => this.open(n)))).flat()
    if (!isEl(node) || node.props["aria-hidden"]) return []
    if (typeof node.type === "function" && PICTURES.has(node.type.name))
      return []
    if (typeof node.type === "string")
      return SKIPPED.has(node.type) ? [] : [node as Html]
    if (node.type === FRAGMENT || typeof node.type === "symbol")
      return this.open(node.props.children)
    const made = (text: string): Html[] => [
      { ...node, type: "md", props: { text } },
    ]
    const part = docsPart(node)
    // Hàng nút của trang web.
    if (part === "PageActions") return []
    if (part === "CodeBlock") return made(fence(String(node.props.code)))
    if (part === "PackageCommand") {
      const { command, packages } = node.props
      return made(
        fence(packages ? `npm install ${packages}` : `npx ${command}`, "bash")
      )
    }
    if (part === "Section") {
      const { id, title, count, note, level = 2, code, children } = node.props
      const inside = code ? [fence(String(code))] : await this.blocks(children)
      // Phần chỉ để nhìn, để thử: người đọc Markdown không cần.
      if (inside.length === 0) return []
      const head = `${"#".repeat(Number(level))} ${title}${count === undefined ? "" : ` (${count})`}`
      const text = [head, (await this.inline(note)).trim(), ...inside]
        .filter(Boolean)
        .join("\n\n")
      this.sections.set(String(id), text)
      return made(text)
    }
    // Chạy ở trình duyệt vì có nút đổi chiều, nhưng tiêu đề là chữ của trang.
    if (part === "ExamplesSection")
      return [
        { ...node, type: "h2", props: { children: node.props.title } },
        ...(await this.open(node.props.children)),
      ]
    // Trạng thái chỉ đáng nói khi component chưa xong.
    if (nameOf(node) === "Badge" && node.props.children === "Stable") return []
    if (part === "TypeSample")
      return [
        {
          ...node,
          type: "li",
          props: { children: typeSize(String(node.props.label)) },
        },
      ]
    if (runnable(node.type)) return this.open(await node.type(node.props))
    // Component chạy ở trình duyệt, hình đang trưng bày: chỉ lấy phần nội dung bọc bên trong.
    return this.open(node.props.children)
  }

  async inline(node: unknown): Promise<string> {
    let text = ""
    let afterTag = false
    for (const n of await this.open(node)) {
      if (!html(n)) {
        text += n.replace(/<(?=[\p{L}/])/gu, "\\<")
        afterTag = false
        continue
      }
      // Hai thẻ đứng sát nhau (tên token và giá trị của nó) trên trang cách nhau bằng CSS.
      if (afterTag) text += " "
      afterTag = true
      const { type, props } = n
      if (type === "br") text += " "
      else if (type === "code" || type === "kbd")
        text += codeSpan(await this.plain(props.children))
      else if (type === "strong" || type === "b")
        text += `**${await this.inline(props.children)}**`
      else if (type === "a") {
        const label = await this.inline(props.children)
        const href = String(props.href ?? "")
        text +=
          !href || href.startsWith("#")
            ? label
            : `[${label}](${absolute(href)})`
      } else if (type === "md") text += String(props.text)
      else text += await this.inline(props.children)
    }
    return text.replace(/\s+/g, " ")
  }

  /** Chữ trơn, cho phần nằm trong dấu `. */
  async plain(node: unknown): Promise<string> {
    const parts = (await this.open(node)).map((n) =>
      html(n) ? this.plain(n.props.children) : n
    )
    return (await Promise.all(parts)).join("")
  }

  async blocks(node: unknown): Promise<string[]> {
    const out: string[] = []
    let line: unknown[] = []
    const flush = async () => {
      const text = (await this.inline(line)).trim()
      if (text) out.push(text)
      line = []
    }
    for (const n of await this.open(node)) {
      if (!html(n) || INLINE.has(n.type)) {
        line.push(n)
        continue
      }
      await flush()
      const { type, props } = n
      const heading = /^h([1-6])$/.exec(type)
      if (type === "md") out.push(String(props.text))
      else if (heading)
        out.push(
          `${"#".repeat(Number(heading[1]))} ${(await this.inline(props.children)).trim()}`
        )
      else if (type === "p") {
        const text = (await this.inline(props.children)).trim()
        if (text) out.push(text)
      } else if (type === "ul" || type === "ol")
        out.push(await this.list(n, type === "ol"))
      else if (type === "dl") out.push(await this.terms(n))
      else if (type === "table") out.push(await this.table(n))
      else if (type === "pre")
        out.push(fence((await this.plain(props.children)).trimEnd()))
      else out.push(...(await this.blocks(props.children)))
    }
    await flush()
    return out.filter(Boolean)
  }

  async list(node: Html, ordered: boolean): Promise<string> {
    const items: string[] = []
    for (const li of await this.open(node.props.children)) {
      if (!html(li)) continue
      const inside = await this.blocks(li.props.children)
      const mark = ordered ? `${items.length + 1}.` : "-"
      const pad = " ".repeat(mark.length + 1)
      if (inside.length)
        items.push(
          `${mark} ${inside.join("\n\n").replace(/\n(?=.)/g, `\n${pad}`)}`
        )
    }
    return items.join(items.some((i) => i.includes("\n\n")) ? "\n\n" : "\n")
  }

  /** dt, dd có thể nằm trong thẻ div bọc từng cặp. */
  async terms(node: Html): Promise<string> {
    const lines: string[] = []
    const visit = async (children: unknown) => {
      for (const n of await this.open(children)) {
        if (!html(n)) continue
        if (n.type === "dt")
          lines.push(`- **${(await this.inline(n.props.children)).trim()}**`)
        else if (n.type === "dd")
          lines[lines.length - 1] +=
            `: ${(await this.blocks(n.props.children)).join(" ")}`
        else await visit(n.props.children)
      }
    }
    await visit(node.props.children)
    return lines.join("\n")
  }

  async table(node: Html): Promise<string> {
    const rows: { head: boolean; cells: string[] }[] = []
    const visit = async (children: unknown, head: boolean) => {
      for (const n of await this.open(children)) {
        if (!html(n) || n.type === "caption") continue
        if (n.type !== "tr") {
          await visit(n.props.children, n.type === "thead")
          continue
        }
        const cells: string[] = []
        for (const cell of await this.open(n.props.children)) {
          if (!html(cell)) continue
          const mono = /\bfont-mono\b/.test(className(cell))
          const text = mono
            ? (await this.plain(cell.props.children))
                .replace(/\s+/g, " ")
                .trim()
            : (await this.blocks(cell.props.children)).join(" ")
          cells.push(
            (mono && text ? codeSpan(text) : text).replace(/\|/g, "\\|")
          )
        }
        rows.push({ head, cells })
      }
    }
    await visit(node.props.children, false)
    if (rows.length === 0) return ""
    // Cột chỉ có hình (mẫu khoảng cách, bo góc) thì bỏ.
    const columns = Array.from(
      { length: Math.max(...rows.map((r) => r.cells.length)) },
      (_, i) => i
    ).filter((i) => rows.some((r) => !r.head && r.cells[i]))
    const row = (cells: string[]) =>
      `| ${columns.map((i) => cells[i] ?? "").join(" | ")} |`
    const [first, ...rest] = rows[0].head
      ? rows
      : [{ head: true, cells: [] as string[] }, ...rows]
    return [
      row(first.cells),
      `| ${columns.map(() => "---").join(" | ")} |`,
      ...rest.map((r) => row(r.cells)),
    ].join("\n")
  }
}

export type PageMarkdown = {
  markdown: string
  /** Đoạn mở đầu, nói trang này để làm gì. */
  summary: string
  /** Markdown của từng Section theo id, đúng thứ tự trên trang. */
  sections: ReadonlyMap<string, string>
}

/** Markdown của trang ở `file`; `path` là đường dẫn trên website. Trang component đọc mã ví dụ đã rút (src/lib/generated/examples). */
export async function pageMarkdown(
  file: string,
  path: string
): Promise<PageMarkdown> {
  const tree = await (load(file).default as () => unknown)()
  const page = new Page()
  const [title, ...rest] = await page.blocks(tree)
  if (!title?.startsWith("# "))
    throw new Error(`${relative(ROOT, file)}: khối đầu trang không phải h1`)
  const [summary] = rest
  if (!summary || /^[#`|-]/.test(summary))
    throw new Error(`${relative(ROOT, file)}: thiếu đoạn mở đầu`)
  const markdown = `${[title, `Trang gốc: ${SITE_URL}${path}`, ...rest].join("\n\n")}\n`
  // Các mục được đọc song song, xong trước ghi trước: xếp lại theo trang.
  const sections = [...page.sections].sort(
    ([, a], [, b]) => markdown.indexOf(a) - markdown.indexOf(b)
  )
  return { markdown, summary, sections: new Map(sections) }
}
