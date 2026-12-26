import type { Page } from "@playwright/test"

/**
 * Safari chỉ đưa focus vào nút, link, checkbox khi phần tử có tabindex (WebKit: HTMLFormControlElement::isMouseFocusable). Không có thì
 * bấm chuột hay chạm vào nút, focus sang phần tử bọc ngoài gần nhất nhận được focus, không có phần tử nào thì mất hẳn. Chrome, Firefox
 * đưa focus vào nút nên lỗi loại này chỉ thấy trên iPhone, Mac. Gọi trước page.goto.
 */
export async function safariFocus(page: Pick<Page, "addInitScript">) {
  await page.addInitScript(() => {
    const CONTROL =
      "button, a[href], input:is([type=checkbox], [type=radio], [type=button], [type=submit], [type=reset], [type=file])"
    const FRAME = "[tabindex], [contenteditable=true]"
    addEventListener("mousedown", (event) => {
      const near = (event.target as Element).closest(
        `${CONTROL}, input, select, textarea, summary, ${FRAME}`
      )
      if (event.defaultPrevented || !near?.matches(CONTROL)) return
      if (near.hasAttribute("tabindex")) return
      event.preventDefault()
      const frame = near.parentElement?.closest<HTMLElement>(FRAME)
      // Như focus bằng chuột: không hiện viền.
      if (frame)
        frame.focus({
          preventScroll: true,
          focusVisible: false,
        } as FocusOptions)
      else (document.activeElement as HTMLElement | null)?.blur()
    })
  })
}
