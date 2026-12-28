import { expect, test } from "@playwright/test"

import { ready } from "./hydrated"

test("Requirement list: số đo Figma, đổi trạng thái khi gõ, failed sau khi rời ô", async ({ page }) => {
  await page.goto("/docs/components/requirement-list")
  await ready(page)
  const sm = page.getByRole("list", { name: "Ví dụ size sm" })
  const md = page.getByRole("list", { name: "Ví dụ size md" })
  const geo = async (list: typeof sm) =>
    list.evaluate((el) => {
      const items = [...el.querySelectorAll("li")]
      const icon = items[0].querySelector("span")!.getBoundingClientRect()
      const text = items[0].querySelector("span + span")!.getBoundingClientRect()
      return { h: items[0].getBoundingClientRect().height, gap: Math.round(items[1].getBoundingClientRect().top - items[0].getBoundingClientRect().bottom), icon: icon.width, iconGap: Math.round(text.left - icon.right) }
    })
  expect(await geo(sm)).toEqual({ h: 16, gap: 4, icon: 16, iconGap: 4 })
  expect(await geo(md)).toEqual({ h: 20, gap: 6, icon: 16, iconGap: 6 })
  await expect(sm.locator("li").first()).toContainText("met")

  const input = page.locator("input[autocomplete=new-password]")
  const rules = page.locator("#" + (await input.getAttribute("aria-describedby")))
  await input.fill("abcdefgh")
  await expect(rules.locator("li").first()).toHaveAttribute("data-status", "met")
  await expect(rules.locator("li").nth(2)).toHaveAttribute("data-status", "pending")
  await input.blur()
  await expect(rules.locator("li").nth(2)).toHaveAttribute("data-status", "failed")
})
