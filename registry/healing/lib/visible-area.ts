import * as React from "react"

// Bàn phím ảo của điện thoại đè lên nửa dưới màn hình mà `100dvh` và `position: fixed` không hề đổi: hộp thoại đứng giữa màn
// hình mất phần chân, có khi mất cả ô đang gõ. `useVisibleArea` đo khoảng còn thấy rồi báo cho khung bên trong.

// Trình duyệt tự che vài chục px (thanh địa chỉ, thanh gợi ý): mất nhiều hơn chừng này mới là bàn phím.
const KEYBOARD_MIN = 60
// iPhone tự phóng nhẹ khi bấm vào ô có chữ 14 px. Phóng to hơn nữa là người dùng đang tự xem một chỗ: khung đứng yên.
const ZOOM_MAX = 1.2
// Thấp hơn chừng này (rem) thì đầu và chân đứng yên sẽ lấy hết chỗ của phần giữa. Màn dọc hẹp nên chữ ở đầu khung xuống nhiều
// dòng hơn, cần nhiều chỗ hơn màn ngang.
const SHORT = { portrait: 24, landscape: 20 }
// Ô đang gõ cách mép vùng cuộn ít nhất chừng này.
const MARGIN = 16

/** Khung `fixed` đứng giữa khoảng còn thấy (dùng kèm `-translate-y-1/2`). */
export const VISIBLE_CENTER =
  "top-[calc(var(--visible-top,0px)+var(--visible-height,100%)/2)]"

/** Khung cao tối đa bằng khoảng còn thấy, cách mép trên và mép dưới 16. */
export const VISIBLE_MAX_HEIGHT =
  "max-h-[calc(var(--visible-height,100dvh)-2rem)]"

const overflowY = (element: Element) => getComputedStyle(element).overflowY

/** Số đo của CSS, "auto" là 0. */
const px = (value: string) => parseFloat(value) || 0

const scrolls = (element: Element) =>
  element.scrollHeight > element.clientHeight + 1 &&
  !/visible|clip/.test(overflowY(element))

/**
 * Cuộn các vùng chứa phần tử vừa đủ để thấy nó, trừ phần vùng cuộn đã khai là bị che (`scroll-padding`, ví dụ chân đứng yên).
 * Phần tử cao hơn vùng cuộn (Textarea dài) thì giữ mép trên.
 */
function reveal(root: HTMLElement, element: Element) {
  let area = element.parentElement
  for (; area && area !== root; area = area.parentElement) {
    if (!scrolls(area)) continue
    const box = element.getBoundingClientRect()
    const frame = area.getBoundingClientRect()
    const covered = getComputedStyle(area)
    const above = box.top - frame.top - MARGIN - px(covered.scrollPaddingTop)
    const below =
      box.bottom - frame.bottom + MARGIN + px(covered.scrollPaddingBottom)
    area.scrollTop += above < 0 ? above : Math.max(0, Math.min(above, below))
  }
}

/**
 * Phần tử nhận ref báo cho khung bên trong biết khoảng màn hình còn thấy, trừ phần bàn phím ảo đang che:
 *
 * - `--visible-top`, `--visible-height` (px): có khi bàn phím mở, nên nơi dùng viết kèm giá trị mặc định
 *   `var(--visible-height, 100dvh)`. Hộp thoại dùng sẵn hai class `VISIBLE_CENTER`, `VISIBLE_MAX_HEIGHT`.
 * - `data-keyboard-open`: bàn phím ảo đang mở.
 * - `data-short`: khoảng còn thấy thấp hơn 24rem, màn ngang thì 20rem (máy nhỏ mở bàn phím, phóng to 400%). Lúc này nên cuộn cả
 *   khối thay vì để đầu và chân đứng yên.
 *
 * Bàn phím mở, đổi cỡ hoặc đóng thì ô vừa gõ được cuộn vào chỗ thấy.
 */
export function useVisibleArea(ref: React.RefObject<HTMLElement | null>) {
  React.useEffect(() => {
    const root = ref.current
    const view = window.visualViewport
    if (!root || !view) return
    let field: Element | null = null
    let pageTop: number | null = null
    let keyboard = false
    let before = ""
    let frame = 0

    const set = (name: string, value: number) =>
      value > 0
        ? root.style.setProperty(name, `${value}px`)
        : root.style.removeProperty(name)

    const follow = () => {
      if (!field?.isConnected) return
      // Thấy cả nhãn thì tốt, nhưng chỗ quá thấp thì ô nhập được ưu tiên.
      const group = field.closest("[data-slot=field]")
      if (group && root.contains(group)) reveal(root, group)
      reveal(root, field)
    }

    const read = () => {
      if (view.scale > ZOOM_MAX) return
      const wasOpen = keyboard
      keyboard = window.innerHeight - view.height * view.scale > KEYBOARD_MIN
      const height = keyboard ? view.height : window.innerHeight
      const rem = parseFloat(
        getComputedStyle(document.documentElement).fontSize
      )
      const { portrait, landscape } = SHORT
      const upright = window.innerHeight > window.innerWidth
      const short = height < (upright ? portrait : landscape) * rem
      // iPhone đẩy cả màn hình lên để lộ ô đang gõ: khoảng còn thấy không bắt đầu từ mép trên của trang. Có bản còn để lệch
      // sau khi bàn phím đã đóng.
      set("--visible-top", keyboard || view.scale === 1 ? view.offsetTop : 0)
      set("--visible-height", keyboard ? height : 0)
      root.toggleAttribute("data-keyboard-open", keyboard)
      root.toggleAttribute("data-short", short)

      // Chỉ cuộn hộ khi khoảng thấy đổi cỡ, không phải khi trang trôi: người dùng có thể đang xem chỗ khác.
      const now = `${keyboard && height} ${short}`
      if (before && now !== before) follow()
      before = now

      if (wasOpen && !keyboard) {
        // iPhone đẩy luôn trang phía sau dù trang đang khoá cuộn: trả về chỗ cũ.
        const locked = [document.documentElement, document.body].some(
          (element) => overflowY(element) === "hidden"
        )
        if (locked && pageTop !== null) {
          window.scrollTo({ top: pageTop, behavior: "instant" })
        }
        pageTop = null
      }
    }

    const onFocus = (event: FocusEvent) => {
      field = event.target as Element
      if (!keyboard) {
        pageTop = window.scrollY
        return
      }
      // Bàn phím đang mở, chuyển sang ô khác: đợi trình duyệt tự cuộn xong rồi mới đo.
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(follow)
    }

    // Hộp thoại đặt focus vào ô đầu trước khi hook này chạy.
    if (root.contains(document.activeElement)) {
      field = document.activeElement
      pageTop = window.scrollY
    }
    read()
    root.addEventListener("focusin", onFocus)
    view.addEventListener("resize", read)
    view.addEventListener("scroll", read)
    window.addEventListener("resize", read)
    return () => {
      cancelAnimationFrame(frame)
      root.removeEventListener("focusin", onFocus)
      view.removeEventListener("resize", read)
      view.removeEventListener("scroll", read)
      window.removeEventListener("resize", read)
    }
  }, [ref])
}
