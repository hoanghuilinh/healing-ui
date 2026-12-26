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
