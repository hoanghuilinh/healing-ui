import * as React from "react"

const shownStops = (box: Element, selector = "*") =>
  [...box.querySelectorAll<HTMLElement>(selector)].filter(
    (el) =>
      el.tabIndex >= 0 &&
      // Thẻ a không có href vẫn báo tabIndex 0 dù không nhận focus được.
      !el.matches(":disabled, a:not([href], [tabindex])") &&
      // Không dùng checkVisibility: Safari trước 17.4 chưa có.
      el.getClientRects().length > 0 &&
      getComputedStyle(el).visibility === "visible"
  )

/** Các phần tử trong khung mà phím Tab dừng được và đang nhìn thấy, theo thứ tự trên trang. */
export const tabStops = (box: Element, selector?: string) =>
  shownStops(box, selector).filter(
    (el) => !el.closest("[inert], [aria-hidden=true]")
  )

/** Phần tử tự dùng phím mũi tên: ô nhập, thanh trượt, nhóm chọn (Toggle group, Segmented control). */
const OWN_ARROWS =
  "input:not([type=checkbox], [type=radio], [type=button]), textarea, select, [contenteditable=true], [role=slider], [data-base-ui-composite-root] *"

/**
 * Phím của một hàng nút role="toolbar" mà nội dung do nơi dùng đặt vào (nút, Toggle, nút mở menu, link), theo mẫu Toolbar của
 * WAI-ARIA: mũi tên đi giữa các nút, Home và End tới hai đầu, Tab rời cả hàng trong một lần bấm. Đặt vào onKeyDown của phần tử có
 * role="toolbar". Làm thẳng trên DOM nên phần tử nào cũng được tính, không phải bọc từng nút; thanh công cụ dựng từ nút của
 * mình thì dùng component Toolbar.
 */
export function toolbarKeys(event: React.KeyboardEvent<HTMLElement>) {
  const bar = event.currentTarget
  const target = event.target as HTMLElement
  if (event.defaultPrevented) return
  if (event.altKey || event.ctrlKey || event.metaKey) return
  // Mũi tên là của phần tử đó, còn Tab đi từng bước như thường: nút đứng sau nó không có đường nào khác để tới.
  if (target.matches(OWN_ARROWS)) return
  const stops = tabStops(bar)
  const at = stops.indexOf(target)
  // Phím bấm trong menu, khung nổi mở từ một nút cũng tới đây theo cây React: không phải của hàng nút.
  if (at < 0) return

  if (event.key === "Tab") {
    // Các nút còn lại rời thứ tự Tab trong lúc trình duyệt tìm chỗ dừng kế. Focus đi rồi là trả lại như cũ ngay: chờ hẹn giờ thì
    // Shift+Tab bấm liền sau đó vào sai nút. Hẹn giờ lo phần focus không đi đâu cả.
    const skipped = (
      event.shiftKey ? stops.slice(0, at) : stops.slice(at + 1)
    ).map((el) => [el, el.getAttribute("tabindex")] as const)
    for (const [el] of skipped) el.setAttribute("tabindex", "-1")
    const restore = () => {
      for (const [el, before] of skipped.splice(0))
        if (before === null) el.removeAttribute("tabindex")
        else el.setAttribute("tabindex", before)
    }
    target.addEventListener("blur", restore, { once: true })
    setTimeout(restore)
    return
  }

  if (event.shiftKey) return
  const rtl = getComputedStyle(bar).direction === "rtl"
  const next = {
    [rtl ? "ArrowLeft" : "ArrowRight"]: stops[(at + 1) % stops.length],
    [rtl ? "ArrowRight" : "ArrowLeft"]: stops.at(at - 1),
    Home: stops[0],
    End: stops.at(-1),
  }[event.key]
  if (!next) return
  event.preventDefault()
  next.focus()
}

/** Khung nổi của Base UI (menu, popover, hộp thoại) đang chứa phần tử. null: phần tử nằm ngay trên trang. */
const popupOf = (el: Element | null) =>
  el?.closest("[data-base-ui-portal]") ?? null

function inView(el: Element) {
  const { top, right, bottom, left } = el.getBoundingClientRect()
  return bottom > 0 && right > 0 && top < innerHeight && left < innerWidth
}

/**
 * Focus đang không có chỗ: ở trang, hay trong khung nổi đang mờ dần để đóng. Dùng cho prop finalFocus, vì khung đóng xong là Base UI
 * đưa focus tới phần tử finalFocus chỉ, kể cả khi người dùng đã bấm sang ô khác trong lúc khung mờ dần:
 * `finalFocus={() => focusIsFree() && ref.current}`.
 */
export function focusIsFree() {
  const active = document.activeElement
  return (
    !active ||
    active === document.body ||
    !!active.closest("[data-base-ui-portal] [data-closed]")
  )
}

/** Nút vừa bấm sắp bị gỡ: khi gỡ xong thì đưa focus sang điểm dừng gần nhất. */
async function passFocusOn(button: HTMLElement, page: string) {
  const scope = popupOf(button) ?? document.body
  // Tính cả phần đang bị che: hộp thoại xác nhận mở ra thì Base UI đặt aria-hidden lên trang phía sau, đóng xong mới gỡ.
  const before = shownStops(scope).filter(
    (el) =>
      button.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_PRECEDING
  )
  const frames: Element[] = []
  for (let el = button.parentElement; el; el = el.parentElement) frames.push(el)

  // Chờ React gỡ xong phần tử, rồi chờ Base UI trả focus của menu, hộp thoại vừa đóng (nếu có).
  await null
  await null
  // Nút nằm trong khung nổi thì Base UI đưa focus về chính khung.
  const onFrame = frames.some(
    (el) =>
      el === document.activeElement &&
      el.matches("[role=dialog], [role=alertdialog]")
  )
  // Focus đã có chỗ khác: nơi dùng tự đưa tới.
  if (!focusIsFree() && !onFrame) return
  if (button.isConnected || location.pathname !== page) return

  // Đọc lại từ trang lúc này: chỗ vừa trống có thể đã có nội dung mới (danh sách tải thêm, bước kế tiếp).
  const stops = tabStops(scope)
  const prev = before.reverse().find((el) => stops.includes(el))
  const next = stops[prev ? stops.indexOf(prev) + 1 : 0]
  const near = [next, prev].filter((el) => el && inView(el))
  // Cùng danh sách, cùng khung với nút vừa mất thì được chọn trước; không có mới tìm ra khung ngoài.
  const target = frames
    .map((box) => near.find((el) => el && box.contains(el)))
    .find(Boolean)
  if (!target) return

  // Enter còn đang giữ sẽ lặp lại ở phần tử vừa nhận focus (xoá luôn dòng kế tiếp): bỏ qua cho tới khi nhả phím.
  const guard = (event: KeyboardEvent) => {
    if (event.repeat) event.preventDefault()
    else removeEventListener("keydown", guard, true)
  }
  addEventListener("keydown", guard, true)
  target.focus({ focusVisible: true } as FocusOptions)
}

/** Gắn ref của nơi dùng (hàm hay đối tượng) vào phần tử, trả về hàm gỡ. */
function attach<T>(ref: React.Ref<T> | undefined, node: T) {
  if (typeof ref === "function") {
    const undo = ref(node)
    return typeof undo === "function" ? undo : () => void ref(null)
  }
  if (ref) ref.current = node
  return () => {
    if (ref) ref.current = null
  }
}

/**
 * Nút đang có focus mà bị khoá (sang trang cuối, gửi tin xong), hay biến mất vì chính nó vừa được bấm (xoá tệp, đóng thông báo),
 * thì trình duyệt bỏ focus: người dùng bàn phím không thấy mình đang ở đâu, trình đọc màn hình về đầu trang. Button, Icon button,
 * Link dùng hook này nên nơi dùng không phải làm gì thêm.
 *
 * - `here`: đang đứng ở nút. Bị khoá lúc này thì nút dùng aria-disabled, focus đi chỗ khác mới khoá hẳn.
 * - Bấm mà nút biến mất, kể cả bấm trong menu, hộp thoại mở từ nút: focus sang điểm dừng gần nhất đang nhìn thấy.
 *
 * Chỉ làm khi viền focus đang hiện (:focus-visible), tức là người dùng đang dùng bàn phím. Bấm chuột, chạm thì để yên như
 * trình duyệt. Nơi dùng tự chuyển focus thì giữ chỗ nơi dùng chọn.
 */
export function useKeepFocus<T extends HTMLElement>(
  ref: React.Ref<T> | undefined
) {
  const [here, setHere] = React.useState(false)
  /** Trang đang mở lúc nút được bấm. Mới đi tới nút bằng Tab thì chưa có. */
  const page = React.useRef<string>(undefined)

  // Ref dạng hàm: component có lúc vẽ thẻ a, có lúc vẽ thẻ button, đổi thẻ là một phần tử khác nên phải gắn lại.
  const own = React.useCallback(
    (button: T | null) => {
      if (!button) return
      const arrive = () => setHere(button.matches(":focus-visible"))
      const press = () => {
        // Enter trong ô nhập cũng bấm nút gửi của form, lúc đó focus không ở nút.
        if (document.activeElement !== button) return
        // Focus tới bằng chuột rồi mới gõ phím: viền hiện từ phím đầu tiên.
        arrive()
        page.current = location.pathname
      }
      const leave = (event: FocusEvent) => {
        const popup = popupOf(event.relatedTarget as Element | null)
        // Sang cửa sổ khác, hay vào menu, hộp thoại mở từ nút: vẫn tính là đang đứng ở nút.
        if (document.activeElement === button) return
        if (popup && popup !== popupOf(button)) return
        setHere(false)
        page.current = undefined
      }
      button.addEventListener("focus", arrive)
      button.addEventListener("keydown", press)
      button.addEventListener("click", press)
      button.addEventListener("blur", leave)

      const detach = attach(ref, button)
      return () => {
        detach()
        button.removeEventListener("focus", arrive)
        button.removeEventListener("keydown", press)
        button.removeEventListener("click", press)
        button.removeEventListener("blur", leave)
        if (page.current && document.activeElement?.matches(":focus-visible"))
          void passFocusOn(button, page.current)
      }
    },
    [ref]
  )

  return [own, here] as const
}
