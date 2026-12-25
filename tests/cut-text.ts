import type { Locator, Page } from "@playwright/test"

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
