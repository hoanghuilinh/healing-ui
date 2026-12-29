import { expect, test } from "@playwright/test"

import { ready } from "./hydrated"
import { clickItem } from "./settled"

// Trang Create: đổi lựa chọn thì bản xem trước, mã và đường link cùng đổi; link mở lại đúng; giá trị lạ bị bỏ qua.

test("create: chọn màu, bo góc, font rồi về mặc định", async ({ page }) => {
  await page.goto("/create")
  await ready(page)
  const preview = page.locator("[data-create-preview]")
  const code = page.locator("pre").last()
  await expect(code).not.toContainText("data-brand")

  await page
    .getByRole("radiogroup", { name: "Màu thương hiệu" })
    .getByRole("radio", { name: "Violet" })
    .click()
  await page.getByRole("radio", { name: "Ultra rounded" }).click()
  await page.getByRole("combobox", { name: "Font" }).click()
  await clickItem(page.getByRole("option", { name: "Fraunces" }))

  await expect(preview).toHaveAttribute("data-brand", "violet")
  await expect(preview).toHaveAttribute("data-radius", "ultra-rounded")
  await expect(code).toContainText(
    'data-brand="violet" data-radius="ultra-rounded" data-font="fraunces"'
  )
  await expect(code).toContainText('variable: "--font-fraunces"')
  await expect(page).toHaveURL(
    /\?brand=violet&radius=ultra-rounded&font=fraunces$/
  )

  await page.getByRole("button", { name: "Về mặc định" }).click()
  await expect(preview).toHaveAttribute("data-brand", "blue")
  await expect(page).toHaveURL(/\/create$/)
})

test("create: mở từ link giữ lựa chọn, bỏ giá trị lạ", async ({ page }) => {
  await page.goto("/create?brand=lime&theme=dark&neutral=toString")
  const preview = page.locator("[data-create-preview]")
  await expect(preview).toHaveAttribute("data-brand", "lime")
  await expect(preview).toHaveAttribute("data-theme", "dark")
  await expect(preview).toHaveAttribute("data-neutral", "neutral")
  await expect(page.getByRole("radio", { name: "Lime" })).toBeChecked()
})

test("create: màu nút xem trước đúng với ô màu đã chọn", async ({ page }) => {
  await page.goto("/create")
  await ready(page)
  const group = page.getByRole("radiogroup", { name: "Màu thương hiệu" })
  for (const radio of await group.getByRole("radio").all()) {
    await radio.click()
    const expected = await radio
      .locator("[data-slot]")
      .first()
      .evaluate((el) => {
        // Dưới màu của ô là nền ca rô trắng (để thấy được màu trong suốt): màu thật là lớp trên cùng.
        const colors = [el, ...el.querySelectorAll("*")].map(
          (n) => getComputedStyle(n).backgroundColor
        )
        return colors.findLast((c) => c !== "rgba(0, 0, 0, 0)")
      })
    await expect(
      page.locator("[data-create-preview] [data-slot=checkbox][data-checked]")
    ).toBeVisible()
    const solid = await page.locator("[data-create-preview]").evaluate((el) => {
      const probe = document.createElement("i")
      probe.style.backgroundColor = "var(--color-brand-solid)"
      el.append(probe)
      const color = getComputedStyle(probe).backgroundColor
      probe.remove()
      return color
    })
    expect(solid).toBe(expected)
  }
})
