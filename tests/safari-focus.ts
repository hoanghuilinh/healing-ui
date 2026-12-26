import type { Page } from "@playwright/test"

/**
 * Safari chỉ đưa focus vào nút, link, checkbox khi phần tử có tabindex (WebKit: HTMLFormControlElement::isMouseFocusable).
 * Không có thì bấm chuột hay chạm vào nút, ô đang gõ mất focus, và relatedTarget là phần tử cha có tabindex hoặc null.
 * Chrome, Firefox đưa focus vào nút, nên lỗi loại này chỉ thấy trên iPhone, Mac. Gọi trước page.goto.
 */
export async function safariFocus(page: Page) {
  await page.addInitScript(() => {
    const CONTROL =
      "button, a[href], input:is([type=checkbox], [type=radio], [type=button], [type=submit], [type=reset], [type=file])"
    addEventListener("mousedown", (event) => {
      const near = (event.target as Element).closest(
        `${CONTROL}, input, select, textarea, summary, [tabindex], [contenteditable]`
      )
      if (event.defaultPrevented || !near?.matches(CONTROL)) return
      if (near.hasAttribute("tabindex")) return
      event.preventDefault()
      const frame = near.parentElement?.closest<HTMLElement>("[tabindex]")
      if (frame) frame.focus({ preventScroll: true })
      else (document.activeElement as HTMLElement | null)?.blur()
    })
  })
}
