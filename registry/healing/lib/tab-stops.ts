import type * as React from "react"

/** Các phần tử trong khung mà phím Tab dừng được và đang nhìn thấy, theo thứ tự trên trang. */
export function tabStops(box: Element, selector = "*") {
  return [...box.querySelectorAll<HTMLElement>(selector)].filter(
    (el) =>
      el.tabIndex >= 0 &&
      !el.matches(":disabled") &&
      // Không dùng checkVisibility: Safari trước 17.4 chưa có.
      el.getClientRects().length > 0 &&
      getComputedStyle(el).visibility === "visible"
  )
}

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
  // Phím bấm trong menu, khung nổi mở từ một nút cũng tới đây theo cây React: không phải của hàng nút.
  if (event.defaultPrevented || !bar.contains(target)) return
  if (event.altKey || event.ctrlKey || event.metaKey) return
  // Mũi tên là của phần tử đó, còn Tab đi từng bước như thường: nút đứng sau nó không có đường nào khác để tới.
  if (target.matches(OWN_ARROWS)) return
  const stops = tabStops(bar)
  const at = stops.indexOf(target)
  if (at < 0) return

  if (event.key === "Tab") {
    // Các nút còn lại rời thứ tự Tab trong lúc trình duyệt tìm chỗ dừng kế, xong thì trả lại như cũ.
    const skipped = (
      event.shiftKey ? stops.slice(0, at) : stops.slice(at + 1)
    ).map((el) => [el, el.getAttribute("tabindex")] as const)
    for (const [el] of skipped) el.setAttribute("tabindex", "-1")
    setTimeout(() => {
      for (const [el, before] of skipped)
        if (before === null) el.removeAttribute("tabindex")
        else el.setAttribute("tabindex", before)
    })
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
