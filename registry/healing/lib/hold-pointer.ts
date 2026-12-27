import type { PointerEvent } from "react"

/**
 * Nhấn vào thanh trượt thì giữ con trỏ, để kéo ra ngoài thanh (kể cả ngang qua
 * iframe) vẫn theo tay. Base UI tự giữ, trừ con trỏ mang số 0, mà chuột ở
 * Firefox mang đúng số 0.
 */
export function holdPointer(event: PointerEvent) {
  if (event.pointerId === 0 && event.button === 0)
    event.currentTarget.setPointerCapture(0)
}
