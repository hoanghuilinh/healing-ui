import * as React from "react"

/**
 * Trình duyệt giả của test đơn vị (jsdom) không tính bố cục nên không phần tử nào có hình, kể cả cả trang. Ở đó phần tử còn trên trang
 * và không nằm trong khung bị ẩn (hidden) thì tính là đang hiện.
 */
const shownWithoutLayout = (el: Element) =>
  document.documentElement.getClientRects().length === 0 &&
  el.isConnected &&
  !el.closest("[hidden]")

/** Không dùng checkVisibility: Safari trước 17.4 chưa có. */
const isShown = (el: Element) =>
  (el.getClientRects().length > 0 || shownWithoutLayout(el)) &&
  getComputedStyle(el).visibility === "visible"

/** Thẻ có thể là điểm dừng của phím Tab. audio, video không có controls thì Chrome vẫn báo tabIndex 0 dù không nhận focus được. */
const TABBABLE =
  "a[href], area[href], button, input, select, textarea, summary, iframe, object, audio[controls], video[controls], [tabindex]"

const tabbable = (box: Element, selector = TABBABLE) => [
  ...box.querySelectorAll<HTMLElement>(selector),
]

/**
 * Phím Tab dừng được ở phần tử này và đang nhìn thấy nó. Hỏi có đang hiện không sau cùng: phần tử nằm trong đoạn trình duyệt
 * đang bỏ qua (content-visibility) thì câu hỏi đó bắt trình duyệt tính bố cục cả đoạn.
 */
const isStop = (el: HTMLElement) =>
  el.tabIndex >= 0 &&
  // Thẻ a không có href vẫn báo tabIndex 0 dù không nhận focus được.
  !el.matches(":disabled, a:not([href], [tabindex])") &&
  // Phần tử canh ở hai đầu khung nổi: nhận focus là Base UI đưa focus ra ngoài và đóng khung. Safari thấy nó như một nút (không có
  // aria-hidden) để VoiceOver đi tới được.
  !el.matches("[data-base-ui-focus-guard]") &&
  !el.closest("[inert], [aria-hidden=true]") &&
  isShown(el)

/** Các phần tử trong khung mà phím Tab dừng được và đang nhìn thấy, theo thứ tự trên trang. */
export const tabStops = (box: Element, selector?: string) =>
  tabbable(box, selector).filter(isStop)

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

/**
 * Khung nổi chứa phần tử đang đóng, kể cả lúc còn mờ dần. Hỏi phần tử ngoài cùng có trạng thái đóng mở: trong một khung còn mở có thể
 * có khối thu gọn (Collapsible) đang đóng, ô nằm cạnh nút mở của khối đó vẫn là ô đang dùng.
 */
export function isClosing(el: Element) {
  const popup = popupOf(el)
  let frame: Element | null = null
  for (let at = popup && el; at && at !== popup; at = at.parentElement)
    if (at.matches("[data-open], [data-closed]")) frame = at
  return !!frame?.hasAttribute("data-closed")
}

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
  return !active || active === document.body || isClosing(active)
}

/**
 * Lúc nút được bấm: trang đang mở và các phần tử đứng trước nút, trong cùng khung nổi hay trên trang, gần nút nhất đứng đầu.
 * Lần bấm nào cũng chạy nên chỉ bỏ những phần tử đang ẩn nằm sát trước nút (sắp hiện ra khi bấm), không hỏi hết cả trang: khung
 * chat nghìn tin mà hỏi hết thì bấm nút nào cũng khựng.
 */
function pressOf(button: HTMLElement) {
  const all = tabbable(popupOf(button) ?? document.body)
  const before = all.slice(0, Math.max(0, all.indexOf(button))).reverse()
  const near = before.findIndex(isStop)
  return { path: location.pathname, before: near < 0 ? [] : before.slice(near) }
}

let typed = false

/**
 * Vừa gõ phím trên một nút, và từ đó chưa dùng chuột hay chạm. Firefox không hiện viền focus khi gõ phím trên nút vừa bấm bằng
 * chuột, nên chỉ hỏi :focus-visible thì không biết người dùng đã sang bàn phím.
 */
function noteKey() {
  if (typed) return
  typed = true
  const forget = () => {
    typed = false
  }
  addEventListener("pointerdown", forget, { capture: true, once: true })
}

/** Người dùng đang dùng bàn phím. */
const onKeyboard = () =>
  typed || !!document.activeElement?.matches(":focus-visible")

let byKey = false

/**
 * Nút bị gỡ trong lúc người dùng đang dùng bàn phím. Nhớ cho hết lần vẽ đó: hộp thoại xác nhận và dòng đã mở nó mất cùng lúc thì
 * React gỡ hộp thoại trước, tới lượt nút của dòng là focus đã rơi về trang.
 */
function goneByKey() {
  if (!byKey && onKeyboard()) {
    byKey = true
    queueMicrotask(() => {
      byKey = false
    })
  }
  return byKey
}

const DIALOG = "[role=dialog], [role=alertdialog]"

/** Nút vừa bấm sắp bị gỡ hay vừa bị ẩn: đưa focus sang điểm dừng gần nhất. */
async function passFocusOn(
  button: HTMLElement,
  { path, before }: ReturnType<typeof pressOf>
) {
  const scope = popupOf(button) ?? document.body
  const frames: Element[] = []
  for (let el = button.parentElement; el; el = el.parentElement) frames.push(el)

  // Chờ React gỡ xong phần tử, rồi chờ Base UI trả focus của menu, hộp thoại vừa đóng (nếu có).
  await Promise.resolve()
  await Promise.resolve()
  // Nút vẫn đang hiện: chỉ là ref được gắn lại (ref viết thẳng là một hàm mới sau mỗi lần vẽ).
  if (isShown(button) || location.pathname !== path) return
  const active = document.activeElement
  // Nút nằm trong khung nổi thì Base UI đưa focus về chính khung.
  const onFrame = frames.some((el) => el === active && el.matches(DIALOG))
  // Focus đã có chỗ khác: nơi dùng tự đưa tới. Còn ở nút vừa bị ẩn là trình duyệt chưa kịp bỏ.
  if (active !== button && !onFrame && !focusIsFree()) return

  // Đọc lại từ trang lúc này: chỗ vừa trống có thể đã có nội dung mới (danh sách tải thêm, bước kế tiếp).
  const now = tabbable(scope)
  const prev = before.find(isStop)
  const next = now.slice(prev ? now.indexOf(prev) + 1 : 0).find(isStop)
  const near = [next, prev].filter((el) => el && inView(el))
  // Cùng danh sách, cùng khung với nút vừa mất thì được chọn trước; không có mới tìm ra khung ngoài.
  const target = frames
    .map((box) => near.find((el) => el && box.contains(el)))
    .find(Boolean)
  if (!target) {
    // Khung nổi hết nút để đứng: đứng ở chính khung. Chrome thì Base UI tự làm việc này; Firefox và Safari không báo blur khi phần
    // tử đang focus bị gỡ nên Base UI không biết.
    const popup = frames.find((el) => el.isConnected && el.matches(DIALOG))
    if (popup instanceof HTMLElement && !popup.matches("[data-closed]"))
      popup.focus({ preventScroll: true })
    return
  }

  // Enter còn đang giữ sẽ lặp lại ở phần tử vừa nhận focus (xoá luôn dòng kế tiếp): bỏ qua cho tới khi nhả phím.
  const guard = (event: KeyboardEvent) => {
    if (event.repeat) event.preventDefault()
    else removeEventListener("keydown", guard, true)
  }
  addEventListener("keydown", guard, true)
  target.focus({ focusVisible: true } as FocusOptions)
}

/** Gắn ref của nơi dùng (hàm hay đối tượng) vào phần tử, trả về hàm gỡ. */
export function attach<T>(ref: React.Ref<T> | undefined, node: T): () => void {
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
 * - Bấm mà nút biến mất hay bị ẩn, kể cả bấm trong menu, hộp thoại mở từ nút: focus sang điểm dừng gần nhất đang nhìn thấy.
 *
 * Chỉ làm khi người dùng đang dùng bàn phím: viền focus đang hiện (:focus-visible), hay vừa gõ phím trên một nút. Bấm chuột, chạm
 * thì để yên như trình duyệt. Nơi dùng tự chuyển focus thì giữ chỗ nơi dùng chọn.
 */
export function useKeepFocus<T extends HTMLElement>(
  ref: React.Ref<T> | undefined
) {
  const [here, setHere] = React.useState(false)
  /** Lần bấm gần nhất. Mới đi tới nút bằng Tab thì chưa có. */
  const pressed = React.useRef<ReturnType<typeof pressOf>>(undefined)

  // Ref dạng hàm: component có lúc vẽ thẻ a, có lúc vẽ thẻ button, đổi thẻ là một phần tử khác nên phải gắn lại.
  const own = React.useCallback(
    (button: T | null) => {
      if (!button) return
      const arrive = () => setHere(button.matches(":focus-visible"))
      const press = (event: Event) => {
        // Tab chỉ đi qua nút, không phải bấm nút.
        if ((event as KeyboardEvent).key === "Tab") return
        // Focus tới bằng chuột rồi mới gõ phím: tính là bàn phím từ phím đầu tiên.
        if (event.type === "keydown") noteKey()
        setHere(document.activeElement === button && onKeyboard())
        // Lần bấm nào cũng ghi lại, kể cả khi focus không ở nút (Enter trong ô nhập bấm nút gửi, form gửi xong thì biến mất) hay
        // bấm bằng chuột (mở hộp thoại bằng chuột rồi xác nhận bằng phím).
        pressed.current = pressOf(button)
      }
      const leave = (event: FocusEvent) => {
        const popup = popupOf(event.relatedTarget as Element | null)
        // Sang cửa sổ khác, hay vào menu, hộp thoại mở từ nút: vẫn tính là đang đứng ở nút.
        if (document.activeElement === button) return
        if (popup && popup !== popupOf(button)) return
        // Khung chứa nút chỉ bị ẩn (thuộc tính hidden, khung thu gọn): ref còn nguyên, trình duyệt tự bỏ focus.
        if (pressed.current && !isShown(button))
          void passFocusOn(button, pressed.current)
        setHere(false)
        pressed.current = undefined
      }
      button.addEventListener("focus", arrive)
      button.addEventListener("keydown", press)
      button.addEventListener("click", press)
      button.addEventListener("blur", leave)
      // Có focus từ trước khi gắn (autoFocus, Tab tới lúc trang chưa chạy xong), hay hiện lại sau khi bị ẩn.
      arrive()

      const detach = attach(ref, button)
      return () => {
        detach()
        button.removeEventListener("focus", arrive)
        button.removeEventListener("keydown", press)
        button.removeEventListener("click", press)
        button.removeEventListener("blur", leave)
        if (goneByKey() && pressed.current)
          void passFocusOn(button, pressed.current)
      }
    },
    [ref]
  )

  return [own, here] as const
}
