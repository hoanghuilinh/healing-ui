import { expect, type Locator, type Page } from "@playwright/test"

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

/** Mở lần lượt từng khung nổi của một trang component, gọi `check` khi khung đã đứng yên (khung mang `data-scan`), rồi đóng. */
export async function eachPopup(
  page: Page,
  name: string,
  check: (popup: Locator, label: string) => Promise<void>
) {
  await page.goto(`/docs/components/${name}`)
  await page.waitForLoadState("networkidle")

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
    await opener.scrollIntoViewIfNeeded()
    await opener.click({ button: isArea ? "right" : "left" })
    await expect
      .poll(() => popups.count(), { message: label })
      .toBeGreaterThan(already)
    const popup = popups.last()
    await settled(popup)
    await popup.evaluate((el) => el.setAttribute("data-scan", ""))
    await check(popup, label)
    await popup.evaluate((el) => el.removeAttribute("data-scan"))

    opened++
    await expect(async () => {
      await page.keyboard.press("Escape")
      await expect(popups).toHaveCount(already, { timeout: 1000 })
    }).toPass()
  }
  expect(opened).toBeGreaterThan(0)
}
