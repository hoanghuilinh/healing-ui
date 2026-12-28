import { expect, type Locator, type Page } from "@playwright/test"

type Sides = [left: number, right: number]

/** Số đo của một phần tử. Trang viết từ phải sang trái phải là hình soi gương của trang viết từ trái sang phải. */
type Part = {
  name: string
  tag: string
  depth: number
  /** flex-direction của khung: khung đảo lại hàng ở trang rtl (rtl:flex-row-reverse) là khung giữ thứ tự trái sang phải. */
  row: string
  /** Khoảng cách tới mép trái, mép phải của khung cha. */
  at?: Sides
  top: number
  size: Sides
  /** Lề trong, viền, góc bo, phần vẽ bằng ::before và ::after: cặp trái, phải. */
  edges: Record<string, Sides>
  align: string
  /** Khoảng trống hai bên dòng chữ. */
  text?: Sides
  icon?: string
  /** Icon đang lật hay xoay ra sao: a, b, c, d của ma trận. */
  turn?: number[]
}

/** Phần giữ trái phải ở mọi trang: mã nguồn, trình phát, hình minh hoạ, biểu đồ, bản đồ, vùng màu, nhãn trên biểu đồ tròn. */
export const KEEP =
  "[dir=ltr], .recharts-responsive-container, [data-slot=color-picker-area], [data-slot=color-picker-hue], [data-slot=color-picker-alpha], " +
  "[data-slot=gradient-picker-area], [data-slot=gradient-picker-bar], [data-slot=fill-view], [data-slot=donut-chart] .relative, " +
  "[data-slot=file-type-icon]"

/**
 * Đo mọi phần tử đang hiện trong khung: mục Examples của một trang docs, một block, hay một khung nổi (đo từ nút mở nó). Khung có
 * dir="ltr" (mã nguồn, trình phát, hình điện thoại) chỉ đo chỗ đứng của khung.
 */
export async function measure(
  root: Locator,
  opener?: Locator
): Promise<Part[]> {
  const given = { anchor: (await opener?.elementHandle()) ?? null, KEEP }
  return root.evaluate((root, { anchor, KEEP }) => {
    // Phần không có chỗ đứng để soi: phần ẩn, bẫy focus và ô ẩn của Base UI, khung tooltip của Recharts.
    const OUT =
      "option, optgroup, track, source, script, style, .sr-only, [data-base-ui-focus-guard], [data-example-code], " +
      "input[aria-hidden=true], span[role=presentation], span[aria-owns][style*=clip-path], .recharts-tooltip-wrapper"
    const parts: Part[] = []
    const px = (value: string) =>
      Math.round((parseFloat(value) || 0) * 100) / 100
    const nameOf = (el: Element) => {
      const slot = el.getAttribute("data-slot")
      const text = el.getAttribute("aria-label") ?? el.textContent ?? ""
      const classes = (el.getAttribute("class") ?? "").split(/\s+/).slice(0, 5)
      return `${el.tagName.toLowerCase()}${slot ? `[${slot}]` : ""} "${text.trim().slice(0, 24)}" ${classes.join(" ")}`
    }
    const edgesOf = (s: CSSStyleDeclaration): Record<string, Sides> => {
      const edges: Record<string, Sides> = {
        "lề trong": [px(s.paddingLeft), px(s.paddingRight)],
        viền: [px(s.borderLeftWidth), px(s.borderRightWidth)],
      }
      // Góc bo theo phần trăm là hình trang trí méo có chủ ý.
      if (!/%/.test(s.borderRadius)) {
        edges["góc trên"] = [
          px(s.borderTopLeftRadius),
          px(s.borderTopRightRadius),
        ]
        edges["góc dưới"] = [
          px(s.borderBottomLeftRadius),
          px(s.borderBottomRightRadius),
        ]
      }
      return edges
    }
    const turnOf = (icon: Element) => {
      let turn = new DOMMatrix()
      for (
        let el: Element | null = icon;
        el && el !== root;
        el = el.parentElement
      ) {
        const s = getComputedStyle(el)
        const own = new DOMMatrix()
        if (s.rotate !== "none")
          own.rotateSelf(0, 0, parseFloat(s.rotate.split(" ").pop()!))
        if (s.scale !== "none") {
          const [x = 1, y = x] = s.scale.split(" ").map(Number)
          own.scaleSelf(x, y)
        }
        if (s.transform !== "none") {
          const { a, b, c, d } = new DOMMatrix(s.transform)
          own.multiplySelf(new DOMMatrix([a, b, c, d, 0, 0]))
        }
        turn = own.multiply(turn)
      }
      return [turn.a, turn.b, turn.c, turn.d].map(
        (v) => Math.round(v * 100) / 100 || 0
      )
    }
    const walk = (
      el: Element,
      frame: { left: number; right: number; top: number },
      depth: number
    ) => {
      const s = getComputedStyle(el)
      if (s.display === "none" || el.matches(OUT)) return
      const contents = s.display === "contents"
      const box = contents ? frame : el.getBoundingClientRect()
      // Vòng quay báo đang chạy: mỗi lúc đo ra một cỡ, một chỗ.
      const spins = s.animationIterationCount === "infinite"
      const part: Part = {
        name: nameOf(el),
        tag: el.tagName,
        depth,
        row: s.flexDirection,
        top: spins ? 0 : Math.round(box.top - frame.top),
        size: contents ? [0, 0] : [el.clientWidth, el.clientHeight],
        edges: {},
        align: s.textAlign,
      }
      parts.push(part)
      if (spins) return
      if (!contents) {
        part.at = [box.left - frame.left, frame.right - box.right]
        const { width, height } = el.getBoundingClientRect()
        part.size = [width, height]
        part.edges = edgesOf(s)
        for (const which of ["::before", "::after"]) {
          const p = getComputedStyle(el, which)
          if (/^(none|normal)$/.test(p.content) || p.display === "none")
            continue
          for (const [edge, sides] of Object.entries(edgesOf(p)))
            part.edges[`${which} ${edge}`] = sides
          part.edges[`${which} lề ngoài`] = [
            px(p.marginLeft),
            px(p.marginRight),
          ]
          // Lớp phủ đặt giữa bằng translate thì left, right không nói lên chỗ đứng.
          if (p.position === "absolute" && p.translate === "none")
            part.edges[`${which} chỗ đứng`] = [px(p.left), px(p.right)]
        }
      }
      if (el.tagName.toLowerCase() === "svg") {
        const icon = el.getAttribute("data-icon")
        if (icon && s.animationName === "none") {
          part.icon = icon
          part.turn = turnOf(el)
        }
        return
      }
      if (el.matches(KEEP)) return

      const kids = [...el.children]
      const words = [...el.childNodes].some(
        (node) => node.nodeType === 3 && node.nodeValue!.trim()
      )
      const flow = !/flex|grid/.test(s.display)
      const inline =
        flow &&
        kids.length > 0 &&
        kids.every(
          (kid) =>
            kid.tagName === "BR" ||
            /^(inline|none)$/.test(getComputedStyle(kid).display)
        )
      // Chữ người dùng gõ (tin nhắn, tên riêng) canh theo ngôn ngữ của chính nó, không theo trang.
      const own = s.textAlign === "start" && el.closest("[dir=auto]")
      if (
        !contents &&
        !own &&
        (words || inline) &&
        !el.querySelector(".sr-only")
      ) {
        const range = document.createRange()
        range.selectNodeContents(el)
        const lines = [...range.getClientRects()].filter((r) => r.width > 0)
        const left = Math.min(...lines.map((r) => r.left)) - box.left
        const right = box.right - Math.max(...lines.map((r) => r.right))
        // Chữ dài hơn khung bị cắt ở cuối theo ngôn ngữ của chính nó.
        if (lines.length && left > -1 && right > -1) part.text = [left, right]
      }
      for (const kid of kids) {
        const k = getComputedStyle(kid)
        // Mảnh nằm giữa dòng chữ đứng theo thứ tự đọc của câu.
        const inText =
          inline ||
          (words &&
            flow &&
            !/^(absolute|fixed)$/.test(k.position) &&
            !/^(block|flex|grid|table)/.test(k.display))
        if (!inText) walk(kid, box, depth + 1)
      }
    }

    if (root.matches("section[aria-labelledby=examples]")) {
      for (const example of root.querySelectorAll("section[aria-labelledby]")) {
        // Mục ví dụ của trang docs, không phải section nằm trong component.
        if (example.parentElement!.closest("section") !== root) continue
        let bodies = [...example.children].slice(1)
        // Khung bọc chỉ có ở chiều phải sang trái.
        if (bodies[0]?.matches("div[dir=rtl]")) bodies = [...bodies[0].children]
        const frame = example.getBoundingClientRect()
        for (const body of bodies) walk(body, frame, 0)
      }
    } else {
      const { clientWidth: right, clientHeight: bottom } =
        document.documentElement
      // Khung bám theo nút mở (menu, tooltip) nằm trong Positioner của Base UI, đo từ nút; hộp thoại, ngăn kéo đo theo màn hình.
      const positioner = root.closest<HTMLElement>("[style*='--anchor-width']")
      const frame =
        anchor && positioner
          ? anchor.getBoundingClientRect()
          : new DOMRect(0, 0, right, bottom)
      while (positioner && root.parentElement !== positioner)
        root = root.parentElement!
      walk(root, frame, 0)
    }
    return parts
  }, given)
}

/** Chuyển động tắt hẳn, dòng ngoài màn hình cũng được dựng: số đo chỉ còn phụ thuộc bố cục. Đặt trước khi trang tải. */
export const still = (page: Page) =>
  page.addInitScript(() => {
    const sheet = new CSSStyleSheet()
    sheet.replaceSync(
      "*,*::before,*::after{transition:none!important;animation-duration:1ms!important;animation-delay:0s!important}" +
        "*{content-visibility:visible!important}"
    )
    document.adoptedStyleSheets = [sheet]
  })

/** Đo tới khi hai lần liền nhau như nhau: biểu đồ, hàng cuộn dựng lại sau khi đổi chiều hay đổi cỡ màn hình. */
export async function steady(page: Page, root: Locator) {
  let last = await measure(root)
  await expect(async () => {
    await page.waitForTimeout(100)
    const now = await measure(root)
    const same = JSON.stringify(now) === JSON.stringify(last)
    last = now
    expect(same, "trang còn đang dựng").toBe(true)
  }).toPass({ intervals: [0], timeout: 15_000 })
  return last
}

/** Icon chỉ hướng: phải lật. Icon khác đứng nguyên. */
const TURNS =
  /^(double-)?(arrow|chevron)-((up|down|turn)-)?(left|right)(-|$)|^share-(up-)?(left|right)|^(paper-plane|exit-door|rect-logout|rect-login|undo|redo|menu-left|indent-|sidebar-(left|right)|layout-sidebar|external-link|unordered-list|bullet-list|sort-vertical)/
/** Mũi tên tăng, giảm, đứng yên của số liệu theo chiều của biểu đồ: từ trái sang phải. Phím mũi tên là phím thật trên bàn phím. */
const FIXED_ICON = /\[(metric|kbd)/

const near = (a: number, b: number, room: number) => Math.abs(a - b) <= room

/** So số đo hai chiều, trả về từng chỗ lệch. Rỗng: trang rtl đúng là hình soi gương của trang ltr. */
export function mirrored(ltr: Part[], rtl: Part[]): string[] {
  const bad: string[] = []
  if (!ltr.length) return ["không đo được phần tử nào"]
  if (ltr.length !== rtl.length)
    bad.push(`số phần tử: ${ltr.length} và ${rtl.length}`)
  /** Các khung đang đi qua, từ ngoài vào: tên và khung nào giữ thứ tự trái sang phải. */
  const path: { name: string; keeps: boolean; shift?: number }[] = []
  for (const [i, a] of ltr.entries()) {
    const b = rtl[i]
    if (!b) break
    const say = (what: string, l: unknown, r: unknown) =>
      bad.push(
        `${a.name}: ${what} ${JSON.stringify(l)} thành ${JSON.stringify(r)}`
      )
    if (a.depth !== b.depth || a.tag !== b.tag) {
      say("cấu trúc", a.name, b.name)
      break
    }
    path.length = a.depth
    const parent = path[a.depth - 1]
    const kept = path.some((frame) => frame.keeps)
    path[a.depth] = { name: a.name, keeps: a.row !== b.row }

    // Chữ lẫn dấu câu rộng hẹp chênh khoảng 1 px giữa hai chiều.
    const room = a.text ? 2.5 : 1.01
    const same = (l: Sides, r: Sides, room = 1.01) => {
      const [left, right] = kept ? l : [l[1], l[0]]
      return near(left, r[0], room) && near(right, r[1], room)
    }
    if (a.at && b.at) {
      if (parent?.keeps) {
        // Con của hàng giữ thứ tự: cả hàng có thể dời sang mép kia, thứ tự và khoảng cách giữ nguyên.
        parent.shift ??= b.at[0] - a.at[0]
        if (!near(b.at[0] - a.at[0], parent.shift, room))
          say("thứ tự trong hàng", a.at, b.at)
      } else if (!same(a.at, b.at, 2.5)) say("chỗ đứng", a.at, b.at)
      if (!near(a.top, b.top, 1.01)) say("cao thấp", a.top, b.top)
      if (!near(a.size[0], b.size[0], 2.5) || !near(a.size[1], b.size[1], 1.01))
        say("cỡ", a.size, b.size)
    }
    for (const [edge, sides] of Object.entries(a.edges)) {
      const other = b.edges[edge]
      if (!other || !same(sides, other)) say(edge, sides, other)
    }
    // Dòng chữ đứng sai bên thì cả hai khoảng trống cùng lệch. Lệch một bên: dấu câu sang dòng khác làm dòng rộng hẹp hơn.
    if (a.text && b.text) {
      const [left, right] = kept ? a.text : [a.text[1], a.text[0]]
      if (!near(left, b.text[0], 2.5) && !near(right, b.text[1], 2.5))
        say("chữ", a.text, b.text)
    }
    if (a.icon && a.turn && b.turn && !kept) {
      const [m11 = 1, m12 = 0, m21 = 0, m22 = 1] = a.turn
      const fixed = path.some((frame) => FIXED_ICON.test(frame.name))
      // Hình đối xứng hai bên (mũi tên xuống) xoay thì xoay ngược chiều.
      const want = fixed
        ? a.turn
        : TURNS.test(a.icon)
          ? [-m11, m12, -m21, m22]
          : [m11, -m12, -m21, m22]
      if (!want.every((v, k) => near(v, b.turn![k]!, 0.02)))
        say(`icon ${a.icon}`, a.turn, b.turn)
    }
  }
  return bad
}

/**
 * Số và mã phải hiện đúng thứ tự đã viết ở trang rtl: "+12%", "99+", số điện thoại, "@olivia", "⌘K". Trình duyệt đưa ký hiệu ở đầu, cuối
 * sang đầu kia và đảo các cụm số nếu component không giữ lại. Trả về những chữ đang hiện sai thứ tự.
 */
export function shuffled(root: Locator): Promise<string[]> {
  return root.evaluate((root) => {
    const bad = new Set<string>()
    // Từ có ký hiệu ở đầu ("+3", "@olivia"); chữ chỉ có một từ thì cả ký hiệu ở cuối ("99+"), còn trong câu "200+ integrations" theo
    // chiều của câu. Dấu câu và ngoặc, dấu tiền, đơn vị theo sau giá (/mth) theo thứ tự tự nhiên.
    const token = (text: string, alone: boolean) => {
      const word = text
        .replace(/[.,:;!?…"'“”‘’()[\]]+$/u, "")
        .replace(/^["'“”‘’()[\]]+/u, "")
      return (/^[^\p{L}\p{M}\p{N}\p{Sc}]/u.test(word) ||
        (alone && /[^\p{L}\p{M}\p{N}\p{Sc}%]$/u.test(word))) &&
        /[\p{L}\p{N}]/u.test(word)
        ? word
        : ""
    }
    const digits = /^[^\p{L}\p{Sc}–]*\d\s[^\p{L}\p{Sc}–]*$/u
    const seen = (el: Element) => {
      const { width, height } = el.getBoundingClientRect()
      return (
        width > 1 &&
        height > 1 &&
        getComputedStyle(el).visibility !== "hidden" &&
        !el.closest(".sr-only, svg, code, pre")
      )
    }
    const nodes = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
    for (let node = nodes.nextNode(); node; node = nodes.nextNode()) {
      const text = node.nodeValue!
      if (text.trim().length < 2 || !seen(node.parentElement!)) continue
      const left = (at: number) => {
        const range = document.createRange()
        range.setStart(node!, at)
        range.setEnd(node!, at + 1)
        return range.getBoundingClientRect()
      }
      const inOrder = (from: number, length: number) => {
        let last: DOMRect | undefined
        for (let i = from; i < from + length; i++) {
          if (!text[i]!.trim()) continue
          const now = left(i)
          if (last && Math.abs(now.top - last.top) < 4 && now.left < last.left)
            return false
          last = now
        }
        return true
      }
      if (digits.test(text.trim())) {
        if (!inOrder(0, text.length)) bad.add(text.trim())
        continue
      }
      for (const { 0: word, index } of text.matchAll(/\S+/g)) {
        const inner = token(word, word === text.trim())
        if (!inner || /^\/\p{L}/u.test(inner) || /\p{Sc}/u.test(inner)) continue
        if (!inOrder(index + word.indexOf(inner), inner.length)) bad.add(inner)
      }
    }
    for (const field of root.querySelectorAll<HTMLInputElement>(
      "input:not([type=checkbox], [type=radio], [type=range], [type=file], [type=password]), textarea"
    )) {
      const text = field.value || field.placeholder
      if (!seen(field) || !text) continue
      const word = text.trim()
      if (/\p{L}.*\s|\s.*\p{L}/u.test(word)) continue
      if (!digits.test(word) && !token(word, true)) continue
      const own = getComputedStyle(field)
      const shown = field.value ? own : getComputedStyle(field, "::placeholder")
      if (own.direction === "rtl" && shown.unicodeBidi !== "plaintext")
        bad.add(`ô nhập: ${word}`)
    }
    return [...bad]
  })
}
