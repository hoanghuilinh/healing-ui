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
  "src/app/docs/components",
  "src/components",
]
/** Trong src/components chỉ xét ví dụ của trang docs: phần còn lại là giao diện website, viết từ trái sang phải. */
const EXAMPLES = /Demos\.tsx$|\/ai-elements\//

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
/** Class chọn theo cạnh vật lý của khung nổi, hay theo chiều trượt của Navigation menu: Base UI báo trái phải thật. */
const BY_SIDE = /side=(left|right)|activation-direction/

/** Icon chỉ hướng: mũi tên ngang và chéo, chia sẻ, gửi, đăng xuất, hoàn tác, thụt lề, thanh bên. */
const TURNS =
  /^(Double)?(Arrow|Chevron)(Up|Down|Turn)?(Left|Right)Icon$|^Share(Up)?(Left|Right)Icon$|^PaperPlane\d?Icon$|^ExitDoorIcon$|^RectLog(in|out)Icon$|^(Undo|Redo|MenuLeft)Icon$|^Indent(In|De)creaseIcon$|^Sidebar(Left|Right)(Show|Hide)Icon$/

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
  // Toạ độ do JavaScript tính từ mép trái màn hình hay mép trái khung.
  "tree-view.tsx": ["left-0"],
  "fill-view.tsx": ["left-1/2"],
  // Biểu đồ, trình phát, hình tệp nằm trong khung dir="ltr" hoặc là hình vẽ.
  "scatter-chart.tsx": ["right-full", "right-0", "pr-md"],
  "sankey-chart.tsx": ["left-full", "right-full", "pl-md", "pl-sm", "pr-md", "text-left", "text-right"],
  "video-player.tsx": ["left-0", "left-1/2", "pr-0", "pr-md"],
  "file-type-icon.tsx": ["left-px"],
  "contact-world-map.tsx": ["-ml-5"],
  // Mũi tên của khung nổi là hình vuông xoay 45 độ, hai cạnh có viền không đổi theo hướng chữ.
  "popover.tsx": ["border-l", "border-r"],
  "tour.tsx": ["border-l", "border-r"],
  // side là trái, phải thật do nơi dùng chọn.
  "drawer.tsx": ["border-l", "border-r"],
  // Cả cụm hình lật một lần ở khung ngoài (rtl:-scale-x-100).
  "angled-edge.tsx": ["left-[calc(50%-601.5px)]"],
  "blog-post-featured.tsx": ["left-[-42px]"],
}
/** Icon giữ hướng: phím mũi tên trên bàn phím, chiều tăng giảm của số liệu, cạnh trái phải thật của bảng chia cột. */
const KEEP_ICONS = new Set(["kbd.tsx", "metric.tsx", "resizable.tsx"])

const classText = (element: ts.JsxOpeningLikeElement) =>
  element.attributes.properties
    .filter((p) => ts.isJsxAttribute(p) && p.name.getText() === "className")
    .map((p) => p.getText())
    .join(" ")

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
    const unused = new Set(Object.entries(KEEP).flatMap(([name, list]) => list.map((utility) => `${name} ${utility}`)))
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

      const visit = (node: ts.Node) => {
        if (ts.isStringLiteralLike(node) || ts.isTemplateHead(node) || ts.isTemplateMiddle(node) || ts.isTemplateTail(node)) {
          // Canh giữa bằng left-1/2 và dịch lại nửa bề rộng: hai chiều như nhau.
          const centred = /translate(-x)?-1\/2/.test(node.text)
          for (const token of node.text.split(/\s+/)) {
            const [variants, utility] = splitVariants(token)
            if (variants.some((v) => BY_SIDE.test(v))) continue
            if (centred && /^-?(left|right)-1\/2$/.test(utility)) continue
            const side = SIDES.find(([from]) => from.test(utility))
            if (!side) continue
            if (KEEP[name]?.includes(utility)) unused.delete(`${name} ${utility}`)
            else say(node, `class cứng trái phải: ${token} (dùng ${utility.replace(side[0], side[1])})`)
          }
        }
        if (ts.isJsxOpeningLikeElement(node) && TURNS.test(node.tagName.getText())) {
          const outside = holder(node)
          if (!/\brtl:/.test(classText(node)) && !(outside && /\brtl:/.test(classText(outside))))
            say(node, `icon chỉ hướng chưa lật: ${node.tagName.getText()} (thêm className="rtl:-scale-x-100")`)
        } else if (
          ts.isIdentifier(node) &&
          TURNS.test(node.text) &&
          !KEEP_ICONS.has(name) &&
          !ts.isImportSpecifier(node.parent) &&
          !ts.isJsxOpeningLikeElement(node.parent) &&
          !ts.isJsxClosingElement(node.parent)
        ) {
          say(node, `icon chỉ hướng truyền như component: ${node.text} (truyền phần tử có className="rtl:-scale-x-100")`)
        }
        ts.forEachChild(node, visit)
      }
      visit(source)
    }
    for (const entry of unused) report(`scripts/lib/check/direction.ts  [direction]  KEEP thừa, mã không còn dùng: ${entry}`)
  },
}
