import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

import { settled } from "./settled"

// a11y.spec.ts quét trang lúc chưa mở gì, nên không thấy lỗi nằm trong hộp thoại, ngăn kéo, menu. Ở đây mở từng khung nổi
// trong phần Examples rồi quét axe riêng khung đó, sáng và tối. Trang mới có khung nổi thì thêm tên vào đây.
// Chỉ quét trong khung: danh sách của Combobox đang mở thì Base UI đặt aria-hidden cho phần còn lại của trang, axe báo
// aria-hidden-focus nhưng không ai Tab tới đó được (phím Tab đóng danh sách trước, xem tests/combobox.spec.ts).
const PAGES = [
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

const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]
const OPENER =
  "section[aria-labelledby=examples] :is([aria-haspopup], [data-slot=context-menu-trigger])"
const POPUP =
  ":is([role=dialog], [role=alertdialog], [role=menu], [role=listbox])"

for (const name of PAGES) {
  test(`axe khi mở khung nổi: ${name}`, async ({ page }) => {
    test.slow()
    await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" })
    await page.goto(`/docs/components/${name}`)
    await page.waitForLoadState("networkidle")

    const popups = page.locator(POPUP).filter({ visible: true })
    const already = await popups.count()
    const openers = page.locator(OPENER)
    let opened = 0
    for (let i = 0; i < (await openers.count()); i++) {
      const opener = openers.nth(i)
      if (!(await opener.isVisible()) || (await opener.isDisabled())) continue
      // Danh sách luôn mở (Command menu đặt thẳng trong trang) đã có ở a11y.spec.ts; ô chỉ đọc thì không mở.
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

      const scan = () => new AxeBuilder({ page }).include("[data-scan]")
      const light = await scan().withTags(TAGS).analyze()
      expect(light.violations, label).toEqual([])
      await page.emulateMedia({ colorScheme: "dark" })
      await settled(popup)
      const dark = await scan().withRules(["color-contrast"]).analyze()
      expect(dark.violations, `${label}, tối`).toEqual([])
      await page.emulateMedia({ colorScheme: "light" })

      opened++
      await expect(async () => {
        await page.keyboard.press("Escape")
        await expect(popups).toHaveCount(already, { timeout: 1000 })
      }).toPass()
    }
    expect(opened).toBeGreaterThan(0)
  })
}
