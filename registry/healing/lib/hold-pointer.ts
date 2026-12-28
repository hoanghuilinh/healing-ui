import type { PointerEvent } from "react"

const prevent = (event: Event) => event.preventDefault()

/**
 * Nhấn để kéo, gọi trong onPointerDown: con trỏ thuộc về phần tử này tới lúc
 * nhả, nên kéo ra ngoài (kể cả ngang qua iframe) vẫn theo tay, và không bôi đen
 * chữ trên đường kéo.
 *
 * Slider của Base UI tự giữ con trỏ, trừ con trỏ mang số 0, mà chuột ở Firefox
 * mang đúng số 0. Safari bắt đầu bôi đen từ cả phần tử có user-select: none
 * (https://bugs.webkit.org/show_bug.cgi?id=208682).
 */
export function holdPointer(event: PointerEvent) {
  if (event.button !== 0) return
  const { currentTarget: el, pointerId } = event
  try {
    el.setPointerCapture(pointerId)
  } catch {
    // Sự kiện giả trong test (jsdom) không có con trỏ thật nào để giữ.
    return
  }

  const held = new AbortController()
  const on = { capture: true, signal: held.signal }
  const page = el.ownerDocument
  page.addEventListener("selectstart", prevent, on)
  page.addEventListener("dragstart", prevent, on)
  for (const type of [
    "pointerup",
    "pointercancel",
    "lostpointercapture",
  ] as const)
    page.addEventListener(
      type,
      (e) => {
        if (e.pointerId === pointerId) held.abort()
      },
      on
    )
}
