import type { Page } from "@playwright/test"

/**
 * Chuột ở Firefox mang số 0, ở Chrome và Safari là số 1: mã viết `if (event.pointerId)` chạy đúng ở Chrome mà hỏng ở Firefox. Chrome
 * không có con trỏ số 0, nên lúc component gửi số đó lại cho trình duyệt thì đổi về số thật. Gọi trước page.goto.
 */
export async function firefoxMouse(page: Pick<Page, "addInitScript">) {
  await page.addInitScript(() => {
    const read = Object.getOwnPropertyDescriptor(
      PointerEvent.prototype,
      "pointerId"
    )!.get!
    let mouse = 1
    Object.defineProperty(PointerEvent.prototype, "pointerId", {
      get(this: PointerEvent) {
        const id: number = read.call(this)
        if (this.pointerType !== "mouse") return id
        mouse = id
        return 0
      },
    })
    for (const name of [
      "setPointerCapture",
      "releasePointerCapture",
      "hasPointerCapture",
    ] as const) {
      const own: (this: Element, id: number) => unknown =
        Element.prototype[name]
      Object.assign(Element.prototype, {
        [name](this: Element, id: number) {
          return own.call(this, id || mouse)
        },
      })
    }
  })
}
