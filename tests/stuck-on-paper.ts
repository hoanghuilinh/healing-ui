import type { Page } from "@playwright/test"

/**
 * Các khung mà Chrome không cho cao thêm khi mép tờ giấy đi qua (trang phải đang ở media print, đúng khổ giấy).
 *
 * Dòng chữ rơi trúng mép tờ được đẩy sang tờ sau, khung phải cao thêm một đoạn. Khung là mục của flex, grid mà chiều cao không tính theo
 * nội dung thì Chrome giữ nguyên: phần đứng sau nằm đè lên dòng cuối, hoặc dòng đó bị khung cắt. Điều kiện chép từ mã nguồn của Chrome
 * (MinBlockSizeShouldEncompassIntrinsicSize trong flex_layout_algorithm.cc, grid_layout_utils.cc).
 *
 * Cách chữa: khung nhỏ `print:break-inside-avoid`; khung dài `print:basis-auto` ở mục `flex-1`, `print:h-auto` ở mục `h-full`,
 * hoặc `print:block` ở khung bọc.
 */
export function stuckOnPaper(page: Page, sheetHeight: number) {
  return page.evaluate((sheetHeight) => {
    const styles = new Map<Element, CSSStyleDeclaration>()
    const style = (el: Element) => {
      if (!styles.has(el)) styles.set(el, getComputedStyle(el))
      return styles.get(el)!
    }
    const isFlex = (el: Element) => /flex/.test(style(el).display)
    const isColumn = (el: Element) =>
      isFlex(el) && /column/.test(style(el).flexDirection)
    const isGrid = (el: Element) => /grid/.test(style(el).display)
    const outOfFlow = (el: Element) => /absolute|fixed/.test(style(el).position)
    /** Chiều cao như đã viết: auto, 100%, 40px. getComputedStyle luôn trả về px. */
    const height = (el: Element) =>
      String(el.computedStyleMap().get("height") ?? "")
    const isPercent = (value: string) => value.includes("%")
    const isAuto = (el: Element) =>
      /^(auto|min-content|max-content|fit-content)$/.test(height(el))
    const alignment = (el: Element) =>
      style(el).alignSelf === "auto"
        ? style(el.parentElement!).alignItems
        : style(el).alignSelf
    const isStretched = (el: Element) => /normal|stretch/.test(alignment(el))

    /** Chiều cao biết được mà không cần đo nội dung: đặt sẵn, hoặc được giãn theo hàng, theo ô. */
    const seen = new Map<Element, boolean>()
    const isDefinite = (el: Element): boolean => {
      if (seen.has(el)) return seen.get(el)!
      seen.set(el, false)
      const parent = el.parentElement
      let known = !isAuto(el) && !isPercent(height(el))
      if (!known && parent && !outOfFlow(el)) {
        if (isPercent(height(el))) known = isDefinite(parent)
        else if (isGrid(parent) || (isFlex(parent) && !isColumn(parent)))
          known = isStretched(el)
        else if (isColumn(parent)) known = isDefinite(parent)
      }
      seen.set(el, known)
      return known
    }

    /** Không bị chia đôi: cả khung nằm trọn trong một tờ. */
    const staysWhole = (el: Element) => {
      for (let up: Element | null = el; up; up = up.parentElement) {
        const s = style(up)
        if (/size/.test(s.contain) || s.webkitLineClamp !== "none") return true
        if (
          /avoid/.test(s.breakInside) &&
          up.getBoundingClientRect().height < sheetHeight
        )
          return true
      }
      return false
    }

    const cannotGrow = (el: Element) => {
      const parent = el.parentElement!
      const s = style(el)
      if (!isGrid(el)) {
        const items = [...el.children].filter(
          (item) =>
            !outOfFlow(item) && !/none|contents/.test(style(item).display)
        )
        if (isColumn(el) && items.some((i) => isPercent(style(i).flexBasis)))
          return "mục flex-1 trong cột"
        if (
          items.some((item) =>
            [height(item), style(item).minHeight, style(item).maxHeight].some(
              isPercent
            )
          )
        )
          return "mục cao theo phần trăm"
      }
      if (isColumn(parent)) {
        const canShrink = s.flexShrink !== "0" && isDefinite(parent)
        const scrolls = /hidden|auto|scroll/.test(s.overflowY)
        if (canShrink)
          return !isAuto(el) || s.minHeight !== "auto" || scrolls
            ? "co được trong cột có chiều cao"
            : ""
        return isAuto(el) ? "" : "chiều cao đặt sẵn"
      }
      if (!isAuto(el)) return "chiều cao đặt sẵn"
      if (isGrid(parent)) {
        const [from, to] = [Number(s.gridRowStart), Number(s.gridRowEnd)]
        return to - from > 1 ||
          /span ([2-9]|\d\d)/.test(s.gridRowStart + s.gridRowEnd)
          ? "trải nhiều hàng của lưới"
          : ""
      }
      return isStretched(el) && !isAuto(parent)
        ? "hàng có chiều cao đặt sẵn"
        : ""
    }

    return [...document.querySelectorAll<HTMLElement>("body *")]
      .filter((el) => {
        const parent = el.parentElement
        if (!parent || parent === document.body || outOfFlow(el)) return false
        if (!isFlex(parent) && !isGrid(parent)) return false
        if (el.closest("svg") || !el.checkVisibility()) return false
        // Nút, ô nhập, ảnh, dòng ngắn: một khối liền, hoặc quá thấp để bị chia.
        if (
          /^(BUTTON|INPUT|TEXTAREA|SELECT|IMG|VIDEO|CANVAS)$/.test(el.tagName)
        )
          return false
        if (/^(avatar|social-button)/.test(el.dataset.slot ?? "")) return false
        const box = el.getBoundingClientRect()
        if (box.height < 60 || box.width < 4) return false
        return !!(
          el.innerText.trim() ||
          el.querySelector("img, svg, input, textarea, canvas, video")
        )
      })
      .map((el) => [el, cannotGrow(el)] as const)
      .filter(([el, reason]) => reason && !staysWhole(el))
      .map(
        ([el, reason]) =>
          `${reason}: ${el.dataset.slot ?? el.tagName.toLowerCase()} "${(el.getAttribute("class") ?? "").slice(0, 120)}"`
      )
  }, sheetHeight)
}

/**
 * Các khối không được chia đôi mà cao hơn một tờ, đứng sau một khoảng cách trong cột flex.
 *
 * Khoảng cách đó rơi đúng mép tờ thì Firefox bỏ mất phần sau tờ đầu của khối, không vẽ ở đâu cả. Cách chữa: khung bọc xếp khối trên giấy
 * (`print:block print:space-y-…`), hoặc cho khối được chia (`print:break-inside-auto`).
 */
export function lostInFirefox(page: Page, sheetHeight: number) {
  return page.evaluate((sheetHeight) => {
    const isGone = (el: Element) => {
      const s = getComputedStyle(el)
      return s.display === "none" || /absolute|fixed/.test(s.position)
    }
    return [...document.querySelectorAll<HTMLElement>("body *")]
      .filter((el) => {
        const s = getComputedStyle(el)
        const parent = getComputedStyle(el.parentElement!)
        if (!/avoid/.test(s.breakInside) || isGone(el)) return false
        if (
          !/flex/.test(parent.display) ||
          !/column/.test(parent.flexDirection)
        )
          return false
        const space =
          (parseFloat(parent.rowGap) || 0) + (parseFloat(s.marginTop) || 0)
        if (space <= 0) return false
        if (el.getBoundingClientRect().height + space <= sheetHeight)
          return false
        let before = el.previousElementSibling
        while (before && isGone(before)) before = before.previousElementSibling
        return !!before
      })
      .map(
        (el) =>
          `${el.dataset.slot ?? el.tagName.toLowerCase()} "${(el.getAttribute("class") ?? "").slice(0, 120)}"`
      )
  }, sheetHeight)
}

/**
 * Các phần vẽ đặt `absolute` thò xuống dưới khung cắt của nó: điện thoại chỉ thấy nửa trên, hoạ tiết nền cao hơn khối.
 *
 * Trên màn hình phần thò ra bị khung che. Khi in, Firefox vẫn chia phần đó sang tờ sau, thành tờ trắng ở cuối. Cách chữa: khung có chiều
 * cao đặt sẵn thì `print:contain-size`, hoạ tiết nền thì `print:max-h-full`. `overflow: clip`, `contain: paint` không có tác dụng.
 * Hình bị transform dời lên thì tính theo chỗ trước khi dời: căn giữa bằng `-translate-y-1/2` cũng thò xuống, căn bằng margin âm thì không.
 */
export function spillsInFirefox(page: Page) {
  return page.evaluate(() => {
    const whole = (el: Element) => /size/.test(getComputedStyle(el).contain)
    const beforeMoving = (el: HTMLElement) => {
      const { transform, translate } = el.style
      Object.assign(el.style, { transform: "none", translate: "none" })
      const box = el.getBoundingClientRect()
      Object.assign(el.style, { transform, translate })
      return box
    }
    return [...document.querySelectorAll<HTMLElement>("body *")]
      .filter((el) => {
        if (getComputedStyle(el).position !== "absolute") return false
        if (!el.checkVisibility() || whole(el)) return false
        const box = beforeMoving(el)
        if (box.height < 40) return false
        for (let up = el.parentElement; up; up = up.parentElement) {
          if (whole(up) || up === document.body) return false
          if (getComputedStyle(up).overflowY !== "visible")
            return box.bottom - up.getBoundingClientRect().bottom > 8
        }
        return false
      })
      .map(
        (el) =>
          `${el.dataset.slot ?? el.tagName.toLowerCase()} "${(el.getAttribute("class") ?? "").slice(0, 120)}"`
      )
  })
}

/**
 * Các hộp nhìn thấy được (có nền, viền hay bóng) thấp hơn `tallest` mà mép tờ giấy xé làm đôi (trang phải đang ở media print, đúng khổ giấy).
 *
 * Khung nhiều cột chia nội dung bằng đúng bộ máy chia tờ của trình duyệt: mỗi cột là một tờ, hộp bị xé có hai khung hình chữ nhật. Nội dung
 * được đẩy xuống dần từng `step` px để mép tờ đi qua mọi chỗ. `within`: chỉ xét hộp nằm trong phần tử khớp bộ chọn này.
 * Cách chữa: `print:break-inside-avoid`.
 */
export function tornOnPaper(
  page: Page,
  { width, height }: { width: number; height: number },
  { tallest = 400, step = 17, within = "*" } = {}
) {
  return page.evaluate(
    ({ width, height, tallest, step, within }) => {
      const root =
        document.getElementById("block") ?? document.querySelector("main")!
      const count = Math.ceil(root.scrollHeight / height) + 5
      const sheets = document.createElement("div")
      const above = document.createElement("div")
      sheets.style.cssText = `position: absolute; inset: 0 auto auto 0; width: ${count * width}px; height: ${height}px; columns: ${count}; column-gap: 0; column-fill: auto`
      document.body.append(sheets)
      sheets.append(above, root)
      const isClear = (color: string) => /, 0\)$|\/ 0\)$/.test(color)
      const isBox = (el: Element) => {
        const s = getComputedStyle(el)
        if (/^(inline|contents)$/.test(s.display)) return false
        if (/absolute|fixed/.test(s.position)) return false
        const sides = [
          [s.borderTopWidth, s.borderTopColor],
          [s.borderBottomWidth, s.borderBottomColor],
        ]
        return (
          s.backgroundImage !== "none" ||
          !isClear(s.backgroundColor) ||
          sides.every(([w, color]) => parseFloat(w) > 0 && !isClear(color)) ||
          // Lớp bóng để trống của Tailwind cũng nằm trong giá trị này.
          s.boxShadow
            .split(/,(?![^(]*\))/)
            .some(
              (layer) =>
                !/(none|rgba\(0, 0, 0, 0\) 0px 0px 0px 0px)/.test(layer)
            )
        )
      }
      const isHidden = (el: Element) => {
        for (let up: Element | null = el; up; up = up.parentElement)
          if (getComputedStyle(up).opacity === "0") return true
        return !el.checkVisibility()
      }
      const boxes = [...root.querySelectorAll<HTMLElement>("*")].filter(
        // Đầu bảng lặp lại ở mỗi tờ nên cũng có nhiều khung chữ nhật.
        (el) =>
          !el.closest("svg, thead") &&
          el.closest(within) &&
          isBox(el) &&
          !isHidden(el)
      )
      const torn = new Set<HTMLElement>()
      for (let top = 0; top < height; top += step) {
        above.style.height = `${top}px`
        for (const el of boxes) {
          const parts = [...el.getClientRects()].filter((r) => r.height > 1)
          if (parts.length < 2) continue
          if (parts.reduce((sum, r) => sum + r.height, 0) <= tallest)
            torn.add(el)
        }
      }
      return {
        boxes: boxes.length,
        torn: [...torn].map(
          (el) =>
            `${el.dataset.slot ?? el.tagName.toLowerCase()} "${(el.getAttribute("class") ?? "").slice(0, 100)}"`
        ),
      }
    },
    { width, height, tallest, step, within }
  )
}
