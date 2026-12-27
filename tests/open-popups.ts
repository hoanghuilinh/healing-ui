import { expect, type Locator, type Page } from "@playwright/test"

import { ready } from "./hydrated"
import { settled } from "./settled"

/** Các trang component có khung nổi trong phần Examples. Trang mới có khung nổi thì thêm tên vào đây. */
export const POPUP_PAGES = [
  "alert-dialog",
  "app-bar",
  "breadcrumb",
  "button-group",
  "calendar",
  "card",
  "chip",
  "color-picker",
  "combobox",
  "command-menu",
  "context",
  "context-menu",
  "date-picker",
  "dialog",
  "drawer",
  "event-calendar",
  "inline-field",
  "input-group",
  "menu",
  "menubar",
  "message-scroller",
  "model-selector",
  "page-header",
  "pagination",
  "popover",
  "property-field",
  "rich-text-editor",
  "select",
  "table-cell-editor",
  "time-picker",
  "tooltip",
  "tree-view",
]

const OPENER =
  "section[aria-labelledby=examples] :is([aria-haspopup], [data-slot=context-menu-trigger])"
const POPUP =
  ":is([role=dialog], [role=alertdialog], [role=menu], [role=listbox])"

/**
 * Mở lần lượt từng khung nổi của một trang component, gọi `check` khi khung đã đứng yên (khung mang `data-scan`), rồi đóng. `prepare`
 * chạy một lần khi trang đã tải, trước khi mở khung đầu tiên.
 */
export async function eachPopup(
  page: Page,
  name: string,
  check: (popup: Locator, label: string, opener: Locator) => Promise<void>,
  prepare?: () => Promise<void>
) {
  await page.goto(`/docs/components/${name}`)
  await ready(page)
  await prepare?.()

  const popups = page.locator(POPUP).filter({ visible: true })
  const already = await popups.count()
  const openers = page.locator(OPENER)
  let opened = 0
  for (let i = 0; i < (await openers.count()); i++) {
    const opener = openers.nth(i)
    if (!(await opener.isVisible()) || (await opener.isDisabled())) continue
    // Danh sách luôn mở (Command menu đặt thẳng trong trang) đã được quét cùng trang; ô chỉ đọc thì không mở.
    if (
      await opener.evaluate((el) =>
        el.matches("[aria-expanded=true], [readonly]")
      )
    )
      continue
    const isArea =
      (await opener.getAttribute("data-slot")) === "context-menu-trigger"
    const label = `${name}, mục ${i}`
    // Nút ở giữa màn hình: khung mở lên hay xuống không phụ thuộc trang đang cuộn tới đâu.
    await opener.evaluate((el) =>
      el.scrollIntoView({ block: "center", behavior: "instant" })
    )
    await opener.click({ button: isArea ? "right" : "left" })
    await expect
      .poll(() => popups.count(), { message: label })
      .toBeGreaterThan(already)
    const popup = popups.last()
    await settled(popup)
    await popup.evaluate((el) => el.setAttribute("data-scan", ""))
    await check(popup, label, opener)
    await popup.evaluate((el) => el.removeAttribute("data-scan"))

    opened++
    await expect(async () => {
      await page.keyboard.press("Escape")
      await expect(popups).toHaveCount(already, { timeout: 1000 })
    }).toPass()
  }
  expect(opened).toBeGreaterThan(0)
}
