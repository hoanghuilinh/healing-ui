import { expect, type Locator, type Page } from "@playwright/test"

/**
 * Chữ bị khung `overflow-hidden` cắt mất, trong phần tử khớp `root` (mặc định cả trang). Chữ có dấu ba chấm, chữ trang trí, chữ
 * nằm trong vùng cuộn được thì không tính.
 */
export const cutText = (page: Page, root = "body") =>
  page.evaluate(async (root) => {
    // Hai khung hình: đủ để ResizeObserver, matchMedia chạy xong.
    await new Promise((r) =>
      requestAnimationFrame(() => requestAnimationFrame(r))
    )
    const cut: string[] = []
    const walker = document.createTreeWalker(
      document.querySelector(root)!,
      NodeFilter.SHOW_TEXT
    )
    while (walker.nextNode()) {
      const node = walker.currentNode as Text
      const el = node.parentElement
      if (
        !node.data.trim() ||
        !el ||
        el.closest(
          "script, style, svg, pre, [inert], [aria-hidden=true], [hidden]"
        )
      )
        continue
      const range = document.createRange()
      range.selectNodeContents(node)
      const text = range.getBoundingClientRect()
      if (
        text.width < 1 ||
        !el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })
      )
        continue
      for (
        let box: HTMLElement | null = el;
        box && box !== document.body;
        box = box.parentElement
      ) {
        const style = getComputedStyle(box)
        if (style.overflowX === "visible") continue
        const frame = box.getBoundingClientRect()
        // Cuộn được, có dấu ba chấm, hoặc sr-only (1 px): chữ vẫn đọc được hoặc cố ý.
        if (
          /auto|scroll/.test(style.overflowX) ||
          style.textOverflow === "ellipsis" ||
          frame.width <= 2 ||
          frame.height <= 2
        )
          break
        const out = Math.max(text.right - frame.right, frame.left - text.left)
        if (out > 2)
          cut.push(
            `"${node.data.trim().slice(0, 40)}" bị cắt ${Math.round(out)} px`
          )
        if (out > 2) break
      }
    }
    return cut
  }, root)

/** Người đọc tự giãn chữ bằng tiện ích của trình duyệt, đúng các số của WCAG 1.4.12 (Text spacing). */
export const TEXT_SPACING = `
  *, ::before, ::after {
    line-height: 1.5 !important;
    letter-spacing: 0.12em !important;
    word-spacing: 0.16em !important;
  }
  p { margin-bottom: 2em !important; }
`

/**
 * Mọi chữ trong trang dài gấp đôi, như khi thay chữ mẫu bằng chữ thật hay dịch sang tiếng khác. Trả về hàm đưa chữ về như cũ. Hình
 * minh hoạ, mã, phím tắt, chữ cái đầu của tên trong Avatar giữ nguyên.
 */
export async function doubleText(page: Page) {
  const nodes = await page.evaluateHandle(() => {
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT
    )
    const nodes = new Map<Text, string>()
    while (walker.nextNode()) {
      const node = walker.currentNode as Text
      const text = node.data.trim()
      if (
        /\p{L}{2}/u.test(text) &&
        !node.parentElement?.closest(
          "script, style, svg, pre, code, kbd, [aria-hidden=true], [data-slot=avatar]"
        )
      )
        nodes.set(node, node.data)
    }
    for (const [node, text] of nodes)
      node.data = text.replace(text.trim(), (word) => `${word} ${word}`)
    return nodes
  })
  return async () => {
    await nodes.evaluate((nodes) => {
      for (const [node, text] of nodes) node.data = text
    })
    await nodes.dispose()
  }
}

/**
 * Chữ bị khung cắt mất nét trên hoặc dưới (nút cao cố định, dòng chữ cao thêm), và chữ đè lên chữ khác. Thanh dính (sticky, fixed)
 * nằm trên nội dung cuộn bên dưới thì không tính. `except`: phần tử cố ý như vậy, kèm mọi thứ bên trong.
 */
export const hiddenText = (page: Page, except = "") =>
  page.evaluate((except) => {
    type Line = { l: number; r: number; t: number; b: number }
    const real = (q: Line) => q.r - q.l > 2 && q.b - q.t > 2
    const cross = (a: Line, b: Line): Line => ({
      l: Math.max(a.l, b.l),
      r: Math.min(a.r, b.r),
      t: Math.max(a.t, b.t),
      b: Math.min(a.b, b.b),
    })
    const skip = `script, style, noscript, svg, [inert], [hidden]${except && `, ${except}`}`
    const bad: string[] = []
    const lines: (Line & { text: string; id: number; bar?: Element })[] = []
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT
    )
    for (let id = 0; walker.nextNode(); id++) {
      const node = walker.currentNode as Text
      const el = node.parentElement
      if (
        !node.data.trim() ||
        !el ||
        el.closest(skip) ||
        !el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })
      )
        continue
      const text = `"${node.data.trim().slice(0, 30)}"`
      const range = document.createRange()
      range.selectNodeContents(node)
      // Nét chữ cao khoảng 0,85 cỡ chữ quanh giữa dòng; phần còn lại của dòng là khoảng trống, bị cắt cũng không mất gì.
      const size = parseFloat(getComputedStyle(el).fontSize)
      let seen: Line[] = [...range.getClientRects()]
        .filter((q) => q.width > 0.5)
        .map((q) => {
          const middle = (q.top + q.bottom) / 2
          return {
            l: q.left,
            r: q.right,
            t: middle - size * 0.45,
            b: middle + size * 0.4,
          }
        })
      let scrolls = false
      let bar: Element | undefined
      for (
        let box: HTMLElement | null = el;
        box && box !== document.body;
        box = box.parentElement
      ) {
        const style = getComputedStyle(box)
        if (/sticky|fixed/.test(style.position)) bar ??= box
        if (style.overflowX === "visible" && style.overflowY === "visible")
          continue
        const { left, right, top, bottom, width, height } =
          box.getBoundingClientRect()
        // Chữ chỉ dành cho trình đọc màn hình (sr-only) nằm trong khung 1 px.
        if (width <= 2 || height <= 2) seen = []
        scrolls ||= /auto|scroll/.test(style.overflowX + style.overflowY)
        const past = Math.max(
          ...seen.map((q) => Math.max(q.b - bottom, top - q.t))
        )
        if (
          past > 1 &&
          !scrolls &&
          style.overflowY !== "visible" &&
          style.webkitLineClamp === "none"
        )
          bad.push(`${text} bị xén ${Math.round(past)} px`)
        const frame = { l: left, r: right, t: top, b: bottom }
        seen = seen.map((q) => cross(q, frame)).filter(real)
      }
      lines.push(...seen.map((q) => ({ ...q, text, id, bar })))
    }
    lines.sort((a, b) => a.t - b.t)
    lines.forEach((a, i) => {
      for (let j = i + 1; j < lines.length && lines[j].t < a.b; j++) {
        const b = lines[j]
        if (a.id !== b.id && a.bar === b.bar && real(cross(a, b)))
          bad.push(`${a.text} đè lên ${b.text}`)
      }
    })
    return [...new Set(bad)]
  }, except)

/**
 * Chữ, nút chìa ra ngoài ô chứa nó: hàng nút không chịu xuống dòng, nhãn dài hơn cột. Không bị cắt, chưa chắc đè lên chữ khác, nhưng
 * lấn sang phần bên cạnh hoặc chui xuống dưới nó. Ô kéo ra mép bằng lề âm, hàng cuộn ngang, chữ đặt tuyệt đối thì không tính, chìa
 * tới 4 px (khoảng cách nhỏ nhất giữa hai phần) cũng không.
 */
export const stickingOut = (page: Page, except = "") =>
  page.evaluate((except) => {
    // Chữ gõ trong textarea do trình duyệt tự vẽ: Range chỉ trả về một điểm ở góc trang.
    const skip = `script, style, noscript, svg, textarea, [inert], [hidden]${except && `, ${except}`}`
    // Chữ đang gấp đôi thì gọi tên bằng một nửa, để so được với lúc chưa đổi.
    const named = (text: string) => {
      const half = text.slice(0, (text.length - 1) / 2)
      return (text === `${half} ${half}` ? half : text).slice(0, 40)
    }
    const bad: string[] = []
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT
    )
    while (walker.nextNode()) {
      const node = walker.currentNode as Text
      const el = node.parentElement
      if (
        !node.data.trim() ||
        !el ||
        el.closest(skip) ||
        !el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })
      )
        continue
      const range = document.createRange()
      range.selectNodeContents(node)
      let { left, right } = range.getBoundingClientRect()
      let out = 0
      let inside = true
      for (
        let box: HTMLElement | null = el;
        box && box !== document.body;
        box = box.parentElement
      ) {
        const style = getComputedStyle(box)
        if (/^(inline|contents)$/.test(style.display)) continue
        const frame = box.getBoundingClientRect()
        // Chữ chỉ dành cho trình đọc màn hình (1 px), hoặc cuộn ngang tới đọc được.
        if (
          frame.width <= 2 ||
          frame.height <= 2 ||
          (/auto|scroll/.test(style.overflowX) &&
            box.scrollWidth > box.clientWidth + 1)
        ) {
          out = 0
          break
        }
        if (out || !inside) continue
        if (style.overflowX === "visible") {
          const past = Math.max(right - frame.right, frame.left - left)
          if (past > 4) out = past
          left = frame.left - Math.min(0, parseFloat(style.marginLeft))
          right = frame.right + Math.min(0, parseFloat(style.marginRight))
        } else {
          // Khung cắt: chỉ phần còn thấy mới chìa ra được.
          left = Math.max(left, frame.left)
          right = Math.min(right, frame.right)
        }
        if (/absolute|fixed/.test(style.position)) inside = false
      }
      if (out)
        bad.push(
          `"${named(node.data.trim())}" chìa ra ngoài ô chứa nó ${Math.round(out)} px`
        )
    }
    return bad
  }, except)

/**
 * Chữ có dấu ba chấm mà rê chuột vào cũng không đọc được đủ. `except`: phần tử có cách đọc khác. Đoạn trích nhiều dòng (line-clamp) nằm
 * trong mục có link thì trang đích có đủ chữ, WCAG tính là đọc được. Rê bằng sự kiện `pointerover`, React hiểu là con trỏ vừa vào từ
 * ngoài trang.
 */
export const unreadable = (page: Page, root = "body", except = "") =>
  page.evaluate(
    ([root, except]) => {
      const flat = (text: string) => text.replace(/\s+/g, " ").trim()
      const bad: string[] = []
      for (const el of document.querySelectorAll<HTMLElement>(`${root} *`)) {
        const style = getComputedStyle(el)
        const linked =
          el.closest("a[href]") ??
          el.closest("article, li")?.querySelector("a[href]")
        const cut =
          (style.textOverflow === "ellipsis" &&
            style.overflowX !== "visible" &&
            el.scrollWidth > el.clientWidth) ||
          (style.webkitLineClamp !== "none" &&
            el.scrollHeight - el.clientHeight > 8 &&
            !linked)
        if (
          !cut ||
          !flat(el.innerText) ||
          !el.checkVisibility({
            checkOpacity: true,
            checkVisibilityCSS: true,
          }) ||
          (except && el.closest(except))
        )
          continue
        el.dispatchEvent(new PointerEvent("pointerover", { bubbles: true }))
        const told = el.closest<HTMLElement>("[title]")
        if (!flat(told?.title ?? "").includes(flat(el.innerText)))
          bad.push(`"${flat(el.innerText).slice(0, 40)}"`)
        told?.dispatchEvent(new PointerEvent("pointerleave"))
      }
      return bad
    },
    [root, except] as const
  )

/**
 * Hai đoạn văn (hay đoạn văn và danh sách) liền nhau, cùng kiểu chữ, mà gần như không có khoảng cách: Tailwind bỏ khoảng cách mặc
 * định của thẻ p nên quên đặt thì cả bài thành một khối chữ.
 */
export const stuckParagraphs = (page: Page) =>
  page.evaluate(() => {
    const look = (el: Element) => {
      const { fontSize, color, fontWeight } = getComputedStyle(el)
      return [fontSize, color, fontWeight].join()
    }
    const stuck: string[] = []
    for (const next of document.querySelectorAll(
      ":is(p, ul, ol) + p, p + :is(ul, ol)"
    )) {
      const previous = next.previousElementSibling!
      const [a, b] = [previous, next].map((el) => el.getBoundingClientRect())
      const style = getComputedStyle(next)
      const line = parseFloat(style.lineHeight)
      if (
        !a.height ||
        !b.height ||
        // Đứng cạnh nhau, hoặc chữ chỉ dành cho trình đọc màn hình.
        b.top < a.bottom - 1 ||
        [previous, next].some(
          (el) => getComputedStyle(el).position === "absolute"
        ) ||
        // Tên và chức danh, địa chỉ hai dòng: đứng sát là đúng.
        look(previous) !== look(next) ||
        Math.max(a.height, b.height) < line * 1.5
      )
        continue
      const gap = b.top - a.bottom
      if (gap < parseFloat(style.fontSize) * 0.7)
        stuck.push(
          `"${next.textContent.trim().slice(0, 40)}" chỉ cách đoạn trên ${Math.round(gap)} px`
        )
    }
    return stuck
  })

/**
 * Từ bị bẻ đôi vì ô hẹp hơn chính từ đó ("100 / %", "Warpspee / d"): tắt việc bẻ từ thì số dòng của chữ đổi. Bộ token cho
 * bẻ từ dài để chữ không tràn, nên ô cố định hơi hẹp thành lỗi nhìn thấy được.
 */
export const brokenWords = (page: Page) =>
  page.evaluate(() => {
    const texts: Text[] = []
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT
    )
    while (walker.nextNode()) {
      const node = walker.currentNode as Text
      if (node.data.trim() && node.parentElement?.checkVisibility())
        texts.push(node)
    }
    const lines = () =>
      texts.map((node) => {
        const range = document.createRange()
        range.selectNodeContents(node)
        const rows = [...range.getClientRects()].filter((r) => r.width > 0.5)
        return new Set(rows.map((r) => Math.round(r.top))).size
      })
    const before = lines()
    const style = document.createElement("style")
    style.textContent = "body, body * { overflow-wrap: normal !important }"
    document.head.append(style)
    const after = lines()
    style.remove()
    return texts
      .filter((_, i) => before[i] !== after[i])
      .map((node) => `"${node.data.trim().slice(0, 40)}" bị bẻ giữa từ`)
  })

/** Nút, ô nhập, link trong `root` bị khung `overflow-hidden` cắt mép trái hoặc phải (nằm trong vùng cuộn ngang thì không tính). */
export const cutControls = (root: Locator) =>
  root.evaluate((root) => {
    const cut = (el: HTMLElement) => {
      const { left, right, width } = el.getBoundingClientRect()
      if (width <= 2 || !el.checkVisibility()) return false
      for (let box = el.parentElement; box; box = box.parentElement) {
        const { overflowX } = getComputedStyle(box)
        if (/auto|scroll/.test(overflowX) && box.scrollWidth > box.clientWidth)
          return false
        if (overflowX === "visible") continue
        const frame = box.getBoundingClientRect()
        if (left < frame.left - 1 || right > frame.right + 1) return true
      }
      return false
    }
    return [...root.querySelectorAll<HTMLElement>("a, button, input, textarea")]
      .filter(cut)
      .map(
        (el) =>
          `${el.getAttribute("aria-label") || el.innerText || el.tagName} bị khung cắt`
      )
  })

/** Đổi trang đang mở sang máy cảm ứng: `(pointer: coarse)`, `(hover: none)`. */
export async function touchScreen(page: Page) {
  const cdp = await page.context().newCDPSession(page)
  await cdp.send("Emulation.setTouchEmulationEnabled", { enabled: true })
  // Trình duyệt bỏ qua lệnh trên thì mọi phép đo sau đó vẫn là của chuột.
  expect(
    await page.evaluate(
      () => matchMedia("(pointer: coarse) and (hover: none)").matches
    )
  ).toBe(true)
}

/**
 * Ô gõ được mà chữ dưới 16 px (Safari trên iPhone phóng to cả trang khi chạm vào), hoặc chữ dài hơn chỗ trống trong ô. Dùng sau
 * `touchScreen`.
 */
export const typedText = (page: Page) =>
  page.evaluate(() => {
    const untyped =
      "[type=checkbox], [type=radio], [type=range], [type=file], [type=color], [type=hidden], [type=button], [type=submit], [type=reset], [type=image]"
    // Đo bằng phần tử thật: canvas không biết tabular-nums, chữ số ở đó hẹp hơn trong ô.
    const ruler = document.body.appendChild(document.createElement("span"))
    ruler.style.cssText =
      "position: fixed; visibility: hidden; white-space: pre"
    const errors: string[] = []
    for (const el of document.querySelectorAll<HTMLElement>(
      "input, textarea, select, [contenteditable]:not([contenteditable=false])"
    )) {
      const box = el.getBoundingClientRect()
      if (
        el.matches(untyped) ||
        el.tabIndex < 0 ||
        box.width <= 2 ||
        !el.checkVisibility()
      )
        continue
      const style = getComputedStyle(el)
      const px = (value: string) => parseFloat(value)
      const name = `ô "${el.getAttribute("aria-label") || (el as HTMLInputElement).placeholder || el.id || el.tagName}"`
      if (px(style.fontSize) < 16)
        errors.push(`${name} có chữ ${style.fontSize}`)
      // Ô chỉ để đọc và chép (liên kết mời): dài thì có dấu ba chấm, người dùng không gõ gì vào đó.
      if (
        el instanceof HTMLInputElement &&
        el.readOnly &&
        style.textOverflow === "ellipsis"
      )
        continue
      // Ô nhiều dòng tự xuống dòng. Không đo bằng scrollWidth: ô có padding thì Chrome báo thiếu.
      const text =
        el instanceof HTMLSelectElement
          ? (el.selectedOptions[0]?.text ?? "")
          : el instanceof HTMLInputElement
            ? el.value || el.placeholder
            : ""
      Object.assign(ruler.style, {
        font: `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`,
        fontVariantNumeric: style.fontVariantNumeric,
        letterSpacing: style.letterSpacing,
        textTransform: style.textTransform,
      })
      ruler.textContent = text
      const { width } = ruler.getBoundingClientRect()
      const room =
        box.width -
        px(style.paddingLeft) -
        px(style.paddingRight) -
        px(style.borderLeftWidth) -
        px(style.borderRightWidth)
      if (width > room + 0.5)
        errors.push(
          `${name}: chữ "${text.slice(0, 30)}" dài hơn ô ${Math.ceil(width - room)} px`
        )
      // Ô thấp hơn dòng chữ thì trình duyệt cắt dấu của Ẩ, Ỗ.
      const height =
        box.height -
        px(style.paddingTop) -
        px(style.paddingBottom) -
        px(style.borderTopWidth) -
        px(style.borderBottomWidth)
      if (el instanceof HTMLInputElement && height < px(style.lineHeight) - 0.5)
        errors.push(
          `${name}: dòng chữ cao ${style.lineHeight} trong ô cao ${height} px`
        )
    }
    ruler.remove()
    return errors
  })
