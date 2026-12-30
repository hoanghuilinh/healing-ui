// Component và block viết theo hướng chữ: đầu dòng, cuối dòng (ps-, me-, start-, text-end…) thay cho trái, phải, để trang tiếng Ả
// Rập, tiếng Do Thái tự soi gương; icon chỉ hướng phải lật theo (rtl:-scale-x-100). Xem docs/ui-rules.md B16.
import { readFileSync } from "node:fs"
import { basename, join, relative } from "node:path"
import ts from "typescript"
import { type Check, splitVariants, walk } from "./common.ts"

const ROOTS = [
  "registry/healing/ui",
  "registry/healing/lib",
  "registry/healing/blocks",
  "src/app/(site)/docs/components",
  "src/components",
]
/** Trong src/components chỉ xét ví dụ của trang docs: phần còn lại là giao diện website, viết từ trái sang phải. */
const EXAMPLES = /Demos\.tsx$|\/(ai-elements|charts|forms)\//

const VALUE = String.raw`(?=[[(\d]|auto|full|px|none|xxs|xs|sm|md|lg|xl)`
const SIDES: [RegExp, string][] = [
  [new RegExp(`^(-?)(scroll-)?([mp])l-${VALUE}`), "$1$2$3s-"],
  [new RegExp(`^(-?)(scroll-)?([mp])r-${VALUE}`), "$1$2$3e-"],
  [new RegExp(`^(-?)left-${VALUE}`), "$1start-"],
  [new RegExp(`^(-?)right-${VALUE}`), "$1end-"],
  [/^(text|float|clear)-left(?=!?$)/, "$1-start"],
  [/^(text|float|clear)-right(?=!?$)/, "$1-end"],
  [/^rounded-tl(?=-|!?$)/, "rounded-ss"],
  [/^rounded-tr(?=-|!?$)/, "rounded-se"],
  [/^rounded-bl(?=-|!?$)/, "rounded-es"],
  [/^rounded-br(?=-|!?$)/, "rounded-ee"],
  [/^(rounded|border)-l(?=-|!?$)/, "$1-s"],
  [/^(rounded|border)-r(?=-|!?$)/, "$1-e"],
]
/**
 * Dự án bật "rtl": true trong components.json thì lệnh cài của shadcn viết lại class của mọi registry: left-0 thành start-0, thêm rtl:
 * vào translate-x. Mã ở đây viết sao cho cách chuyển đó không đổi gì; các loại class này thì hỏng, nên không dùng. Canh giữa bằng
 * left-1/2 -translate-1/2 cũng hỏng (left thành start mà translate không có bản rtl:), luật nằm ở chỗ đọc từng chuỗi class.
 */
const SPOILED: [RegExp, string][] = [
  [/^origin-(top|bottom)-(left|right)!?$/, "lệnh cài của shadcn đổi thành origin-top-start, Tailwind không có class đó: viết origin-[0_0], origin-[100%_0]…"],
  [/^origin-(left|right)!?$/, "lệnh cài của shadcn đổi thành origin-start, Tailwind không có class đó: viết origin-[0_50%], origin-[100%_50%]"],
  [/^-?(space|divide)-x-/, "lệnh cài của shadcn thêm bản đảo cho phải sang trái, Tailwind 4 đã tự theo hướng chữ nên thành sai: dùng gap, border-s"],
  [/^cursor-[ew]-resize!?$/, "lệnh cài của shadcn thêm bản đảo: dùng cursor-ew-resize, cursor-col-resize"],
]

/**
 * Class có dấu theo chiều ngang mà Tailwind không có bản theo hướng chữ: đường kẻ vẽ bằng bóng ở một bên (inset_2px_0_0; bóng đổ mờ là
 * ánh sáng, không lật), dịch ngang, xoay 90 độ, gốc phóng, nền chuyển màu, mép cắt chéo. Trả về class soi gương; cùng tệp phải có class
 * đó sau rtl:.
 */
function mirrored(utility: string): string | undefined {
  const important = utility.endsWith("!") ? "!" : ""
  const name = important ? utility.slice(0, -1) : utility
  const shadow = /^shadow-\[(.*)\]$/.exec(name)
  if (shadow) {
    const flipped = shadow[1]!.replace(/(^|,)((?:inset_)?)(-?)([\d.]+)(?=(?:px|rem)?_0(?:px)?_0(?:px)?_)/g, (all, start, inset, minus, x) =>
      Number(x) ? `${start}${inset}${minus ? "" : "-"}${x}` : all
    )
    return flipped === shadow[1] ? undefined : `shadow-[${flipped}]${important}`
  }
  const signed = /^(-?)(translate-x-(?!0$)\S+|rotate-90)$/.exec(name)
  if (signed) return `${signed[1] ? "" : "-"}${signed[2]}${important}`
  const origin = /^origin-\[(0|100%)_(0|50%|100%)\]$/.exec(name)
  if (origin) return `origin-${{ "0": "top-", "50%": "", "100%": "bottom-" }[origin[2]!]}${origin[1] === "0" ? "right" : "left"}${important}`
  const aimed = /^(bg-linear-to-[tb]?)(l|r)$/.exec(name)
  if (aimed) return `${aimed[1]}${aimed[2] === "l" ? "r" : "l"}${important}`
  if (name === "-scale-x-100") return `scale-x-100${important}`
  const polygon = /^\[clip-path:polygon\((.*)\)\]$/.exec(name)
  if (polygon) return `[clip-path:polygon(${polygon[1]!.replace(/(^|,)(calc\([^)]*\)|[^_]+)/g, (_, start, x) => start + otherSide(x))})]${important}`
  const inset = /^\[clip-path:inset\(([^_)]+)_([^_)]+)_([^_)]+)_([^_)]+)\)\]$/.exec(name)
  if (inset && inset[2] !== inset[4]) return `[clip-path:inset(${inset[1]}_${inset[4]}_${inset[3]}_${inset[2]})]${important}`
  // Bốn góc của khối nền méo: trên trái, trên phải, dưới phải, dưới trái, chiều ngang rồi chiều dọc sau dấu /.
  const corners = /^rounded-\[((?:[^_\]/]+_){3}[^_\]/]+(?:\/(?:[^_\]/]+_){3}[^_\]/]+)?)\]$/.exec(name)
  if (corners) {
    const flipped = corners[1]!.split("/").map((side) => side.replace(/^(.+)_(.+)_(.+)_(.+)$/, "$2_$1_$4_$3")).join("/")
    return flipped === corners[1] ? undefined : `rounded-[${flipped}]${important}`
  }
}

/** Hoành độ của điểm soi gương: 0 thành 100%, 30% thành 70%, 80px thành calc(100%-80px). */
function otherSide(x: string): string {
  if (x === "0") return "100%"
  const percent = /^([\d.]+)%$/.exec(x)
  if (percent) return Number(percent[1]) === 100 ? "0" : `${100 - Number(percent[1])}%`
  return /^calc\(100%-(.+)\)$/.exec(x)?.[1] ?? `calc(100%-${x})`
}

/** Class chọn theo cạnh vật lý của khung nổi, hay theo chiều trượt của Navigation menu: Base UI báo trái phải thật. */
const BY_SIDE = /side=(left|right)|activation-direction/

/** Icon chỉ hướng: mũi tên ngang và chéo, chia sẻ, gửi, đăng xuất, hoàn tác, thụt lề, thanh bên, dòng chữ canh đầu dòng (danh sách). */
const TURNS =
  /^(Double)?(Arrow|Chevron)(Up|Down|Turn)?(Left|Right)Icon$|^Share(Up)?(Left|Right)Icon$|^PaperPlane\d?Icon$|^ExitDoorIcon$|^RectLog(in|out)Icon$|^(Undo|Redo|MenuLeft)Icon$|^Indent(In|De)creaseIcon$|^Sidebar(Left|Right)(Show|Hide)Icon$|^(LayoutSidebar|ExternalLink|UnorderedList|BulletList|SortVertical)Icon$/

/** Hình vẽ có hướng của block: mũi tên vẽ tay, hoa văn vạch nghiêng (vạch ngắn quá, test so ảnh không thấy nó nghiêng ngược). */
const DRAWN = /^(\w+Arrow|LinePattern)$/

/** Hình minh hoạ của block (điện thoại, màn hình, thẻ ngân hàng): phần hình nằm trong khung dir="ltr". */
const PICTURES = new Set([
  "iphone-mockup.tsx",
  "screen-mockup.tsx",
  "laptop-mockup.tsx",
  "desktop-dashboard.tsx",
  "mockup-dashboard.tsx",
  "credit-card.tsx",
  "credit-card-hero-23.tsx",
  "credit-card-stage.tsx",
  "hero-card-mockup.tsx",
])
/** Chỗ giữ trái phải có chủ ý, đã xem từng chỗ: tệp, phần được giữ, vì sao. */
const KEEP: Record<string, string[]> = {
  // Biểu đồ, trình phát, hình tệp nằm trong khung dir="ltr" hoặc là hình vẽ.
  "scatter-chart.tsx": ["right-full", "right-0", "pr-md", "-translate-x-full", "-translate-x-1/2"],
  "sankey-chart.tsx": ["left-full", "right-full", "pl-md", "pl-sm", "pr-md", "text-left", "text-right"],
  "video-player.tsx": ["left-0", "left-1/2", "pr-0", "pr-md", "origin-[0_0]", "-translate-x-1/2"],
  "code-block.tsx": ["bg-linear-to-l"],
  "file-type-icon.tsx": ["left-px"],
  "contact-world-map.tsx": ["-ml-5"],
  // Vòng tròn bắt đầu từ 12 giờ, đi theo chiều kim đồng hồ ở mọi ngôn ngữ.
  "activity-gauge.tsx": ["-rotate-90"],
  "chart-card.tsx": ["-rotate-90"],
  "chart-mockup.tsx": ["-rotate-90"],
  "reports-carousel.tsx": ["-rotate-90"],
  // Mũi tên của khung nổi là hình vuông xoay 45 độ, hai cạnh có viền không đổi theo hướng chữ.
  "popover.tsx": ["border-l", "border-r"],
  "tour.tsx": ["border-l", "border-r"],
  // side là trái, phải thật do nơi dùng chọn.
  "drawer.tsx": [
    "left-0",
    "right-0",
    "border-l",
    "border-r",
    "shadow-[32px_0_0_var(--color-bg-primary),var(--shadow-xl)]",
    "shadow-[-32px_0_0_var(--color-bg-primary),var(--shadow-xl)]",
  ],
  // Cả cụm hình lật một lần ở khung ngoài (rtl:-scale-x-100).
  "blog-post-featured.tsx": ["origin-[0_0]"],
}
/** Icon giữ hướng: phím mũi tên trên bàn phím, chiều tăng giảm của số liệu, cạnh trái phải thật của bảng chia cột. */
const KEEP_ICONS = new Set(["kbd.tsx", "metric.tsx", "resizable.tsx"])

const attribute = (element: ts.JsxOpeningLikeElement, name: string) =>
  element.attributes.properties.find((p) => ts.isJsxAttribute(p) && p.name.getText() === name)
const classText = (element: ts.JsxOpeningLikeElement) => attribute(element, "className")?.getText() ?? ""

/** Chữ ngắn nơi dùng đưa vào: prop, trường của dữ liệu có tên này, children của thẻ span và của phần có data-slot kết thúc như thế. */
const TEXT =
  /^(title|subtitle|label|labelStart|labelEnd|name|description|message|heading|caption|comparison|note|hint|placeholder|unit|subtext|value|valueText|statusText|low|high|footer)$/
const TEXT_SLOT = /-(title|subtitle|label|name|description|message|caption|value|legend)"?$/
/** In thẳng ra thẻ của trình duyệt, của Base UI (Title), của ButtonRoot thì phải tự giữ thứ tự; component khác đã tự lo. */
const PLAIN_TAG = /^[a-z]|\.|^(Tag|Title|Heading|ButtonRoot|LinkRoot)$/
const OTHER_TAG = /^(bdi|code|option|pre|style|text|textarea|title|tspan)$/
/** Chữ do component tự viết theo ngôn ngữ (ngày, giờ), hay hình vẽ (nhãn đuôi tệp). */
const KEEP_TEXT: Record<string, string[]> = {
  // Icon, logo, cảm xúc.
  "avatar.tsx": ["children"],
  "bubble.tsx": ["children"],
  "featured-icon.tsx": ["children"],
  "payment-method-icon.tsx": ["children"],
  "event-calendar.tsx": ["label", "title"],
  "file-type-icon.tsx": ["label"],
  "time-picker.tsx": ["o.label"],
}

/**
 * Chữ in thẳng ({title}, {item.label}) mà không qua asWritten, InlineText, dir hay bdi: ở trang viết từ phải sang trái "+5" thành
 * "5+", "@olivia" thành "olivia@".
 */
function rawText(element: ts.JsxOpeningLikeElement): string[] {
  const tag = element.tagName.getText()
  if (!PLAIN_TAG.test(tag) || OTHER_TAG.test(tag)) return []
  const open = ts.isJsxOpeningElement(element) ? element.parent : element
  // Lên tới hết component: hàm nằm trong lời gọi (items.map((item) => …)) thì đi tiếp ra ngoài.
  for (let p: ts.Node = open; p && !(ts.isFunctionLike(p) && !ts.isCallExpression(p.parent)); p = p.parent) {
    const around = ts.isJsxElement(p) ? p.openingElement : ts.isJsxSelfClosingElement(p) ? p : undefined
    if (around && (attribute(around, "dir") || /sr-only|unicode-bidi:plaintext/.test(classText(around)))) return []
  }
  const slot = TEXT_SLOT.test(attribute(element, "data-slot")?.getText() ?? "")
  if (!ts.isJsxElement(open)) return slot && element.attributes.properties.some(ts.isJsxSpreadAttribute) ? ["{...props}"] : []
  return open.children.flatMap((child) => {
    if (!ts.isJsxExpression(child) || !child.expression) return []
    const value = child.expression
    const parts = ts.isBinaryExpression(value) && value.operatorToken.kind === ts.SyntaxKind.QuestionQuestionToken ? [value.left, value.right] : [value]
    return parts
      .filter((part) => {
        const name = ts.isIdentifier(part) ? part.text : ts.isPropertyAccessExpression(part) ? part.name.text : ""
        return TEXT.test(name) || ((slot || tag === "span") && name === "children")
      })
      .map((part) => part.getText())
  })
}

/** Thẻ JSX gần nhất bọc icon: thẻ cha, hoặc thẻ nhận icon qua prop (icon={<ArrowLeftIcon />}). */
function holder(node: ts.Node): ts.JsxOpeningLikeElement | undefined {
  for (let p = node.parent; p; p = p.parent) {
    if (ts.isJsxSelfClosingElement(p)) return p
    if (ts.isJsxElement(p) && p.openingElement !== node) return p.openingElement
    if (ts.isJsxOpeningElement(p)) return p
    if (ts.isFunctionLike(p)) return undefined
  }
}

export const check: Check = {
  name: "direction",
  run(root, report) {
    const files: string[] = []
    for (const dir of ROOTS) walk(join(root, dir), files)
    const unused = new Set([...Object.entries(KEEP), ...Object.entries(KEEP_TEXT)].flatMap(([name, list]) => list.map((kept) => `${name} ${kept}`)))
    for (const file of files) {
      const name = basename(file)
      if (!/\.tsx?$/.test(name) || file.includes("/generated/")) continue
      if (file.includes("/src/components/") && !EXAMPLES.test(file)) continue
      if (PICTURES.has(name)) continue
      const source = ts.createSourceFile(
        file,
        readFileSync(file, "utf8"),
        ts.ScriptTarget.Latest,
        true,
        name.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS
      )
      const say = (node: ts.Node, what: string) => {
        const { line } = source.getLineAndCharacterOfPosition(node.getStart())
        report(`${relative(root, file)}:${line + 1}  [direction]  ${what}`)
      }

      /** Class có dấu theo chiều ngang, và mọi class rtl: của tệp, để ghép cặp sau khi đọc hết tệp. */
      const signed: { node: ts.Node; token: string; variants: string[]; utility: string; want: string }[] = []
      const flips = new Set<string>()
      const key = (variants: string[], utility: string) => [...variants].sort().join(":") + " " + utility

      const visit = (node: ts.Node) => {
        if (ts.isStringLiteralLike(node) || ts.isTemplateHead(node) || ts.isTemplateMiddle(node) || ts.isTemplateTail(node)) {
          // Canh giữa bằng left-1/2 và dịch lại nửa bề rộng: hai chiều như nhau.
          const centred = /translate(-x)?-1\/2/.test(node.text)
          const middle = /(^|[\s:])(left|right|start|end)-1\/2(\s|$)/.test(node.text)
          // Phần tử có dir="auto" canh theo chữ của nó, nên phải ghi cả hai cạnh thật của trang.
          const pinned = /(^|\s)text-left\s(.*\s)?rtl:text-right(\s|$)/.test(node.text)
          // Cả hình lật một lần thì mép cắt, góc bo lật theo.
          const turned = /(^|[\s:])rtl:-scale-x-100(\s|$)/.test(node.text)
          for (const token of node.text.split(/\s+/)) {
            const [variants, utility] = splitVariants(token)
            if (variants.some((v) => BY_SIDE.test(v))) continue
            if (centred && /^-?(left|right)-1\/2$/.test(utility)) continue
            if (pinned && token === "text-left") continue
            if (variants.includes("rtl")) {
              flips.add(key(variants.filter((v) => v !== "rtl"), utility))
              // Ô có unicode-bidi: plaintext canh theo chữ gõ vào, text-start không còn là đầu dòng của trang.
              if (/^text-(left|right)!?$/.test(utility)) continue
            }
            const want = (middle && /^-?translate-x-1\/2$/.test(utility)) || (turned && /^(\[clip-path:|rounded-\[)/.test(utility)) ? undefined : mirrored(utility)
            if (want && !variants.includes("rtl")) signed.push({ node, token, variants, utility, want })
            const spoiled = SPOILED.find(([from]) => from.test(utility))
            if (spoiled && !variants.includes("rtl")) say(node, `${token}: ${spoiled[1]}`)
            if (middle && /^-?translate-1\/2$/.test(utility))
              say(node, `${token} đi với left-1/2: lệnh cài của shadcn không thêm bản rtl: cho class này, viết ${token.replace("translate-", "translate-x-")} ${token.replace("translate-", "translate-y-")}`)
            const side = SIDES.find(([from]) => from.test(utility))
            if (!side) continue
            if (KEEP[name]?.includes(utility)) unused.delete(`${name} ${utility}`)
            else say(node, `class cứng trái phải: ${token} (dùng ${utility.replace(side[0], side[1])})`)
          }
        }
        if (file.includes("/registry/healing/ui/") && ts.isJsxOpeningLikeElement(node))
          for (const text of rawText(node))
            if (KEEP_TEXT[name]?.includes(text)) unused.delete(`${name} ${text}`)
            else say(node, `chữ in thẳng, trang phải sang trái đảo "+5" thành "5+": ${text} (viết asWritten(…) của lib/inline-text; tên người dùng nhập thì dir="auto")`)
        if (file.includes("/registry/healing/blocks/") && ts.isJsxOpeningLikeElement(node) && DRAWN.test(node.tagName.getText())) {
          if (!/\brtl:/.test(classText(node))) say(node, `hình vẽ có hướng chưa lật: ${node.tagName.getText()} (thêm className="rtl:-scale-x-100")`)
        }
        if (ts.isJsxOpeningLikeElement(node) && TURNS.test(node.tagName.getText())) {
          const outside = holder(node)
          // Tổ hợp phím xếp từ trái sang phải ở mọi ngôn ngữ, nên mũi tên giữa hai phím không lật.
          if (outside?.tagName.getText() === "KbdGroup") {
            if (/\brtl:/.test(classText(node))) say(node, `mũi tên trong KbdGroup không lật: ${node.tagName.getText()} (bỏ rtl:)`)
          } else if (!/\brtl:/.test(classText(node)) && !(outside && /\brtl:/.test(classText(outside))))
            say(node, `icon chỉ hướng chưa lật: ${node.tagName.getText()} (thêm className="rtl:-scale-x-100")`)
        } else if (
          ts.isIdentifier(node) &&
          TURNS.test(node.text) &&
          !KEEP_ICONS.has(name) &&
          !ts.isImportClause(node.parent) &&
          !ts.isJsxOpeningLikeElement(node.parent) &&
          !ts.isJsxClosingElement(node.parent)
        ) {
          say(node, `icon chỉ hướng truyền như component: ${node.text} (truyền phần tử có className="rtl:-scale-x-100")`)
        }
        ts.forEachChild(node, visit)
      }
      visit(source)
      for (const { node, token, variants, utility, want } of signed) {
        if (KEEP[name]?.includes(utility)) unused.delete(`${name} ${utility}`)
        else if (!flips.has(key(variants, want))) say(node, `class theo chiều ngang chưa có bản soi gương: ${token} (thêm rtl:${want})`)
      }
    }
    for (const entry of unused) report(`scripts/lib/check/direction.ts  [direction]  KEEP thừa, mã không còn dùng: ${entry}`)
  },
}
