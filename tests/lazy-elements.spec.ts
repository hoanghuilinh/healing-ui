import { expect, test, type Locator } from "@playwright/test"

import { ready } from "./hydrated"

// Phần tử do Server Component tạo ra có lúc tới component client trong vỏ "lazy" (React tự quyết theo cỡ gói dữ liệu, nên cùng một
// mã có lần build đúng, lần build sai). Trang /review/lazy-elements vẽ mỗi ca hai lần: phần tử thường và phần tử trong vỏ. Hai
// lần phải ra cùng thẻ, cùng thuộc tính, cùng chữ.

/** Thẻ, thuộc tính, chữ của mọi phần tử bên trong. Id do React sinh đổi theo từng lần vẽ nên thay bằng "id". */
const drawn = (box: Locator) =>
  box.evaluate((root) =>
    [...root.querySelectorAll("*")].map((el) => {
      const attributes = [...el.attributes]
        .map(({ name, value }) => `${name}="${value}"`)
        .sort()
        .join(" ")
        .replace(/_[rR]_\w*?_(?=\W|$)/g, "id")
      const text = [...el.childNodes]
        .filter((node) => node.nodeType === Node.TEXT_NODE)
        .map((node) => node.textContent)
        .join("")
      return `<${el.localName} ${attributes}>${text}`
    })
  )

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto("/review/lazy-elements")
  await ready(page)
})

test("phần tử trong vỏ lazy: component vẽ y như phần tử thường", async ({
  page,
}) => {
  const cases = page.locator("main section")
  const count = await cases.count()
  expect(count).toBeGreaterThan(15)
  for (let i = 0; i < count; i++) {
    const section = cases.nth(i)
    const name = await section.getAttribute("aria-label")
    const plain = section.locator('[data-kind="plain"]')
    const lazy = section.locator('[data-kind="lazy"]')
    await expect(async () => {
      const expected = await drawn(plain)
      expect(expected.length, name!).toBeGreaterThan(1)
      expect(await drawn(lazy), name!).toEqual(expected)
    }).toPass({ timeout: 10_000 })
  }
})

test("nút dạng link: là link thật, không mang vai trò của nút", async ({
  page,
}) => {
  for (const name of [
    "button link",
    "icon button link",
    "social button link",
    "fab link",
  ]) {
    const section = page.getByRole("region", { name, exact: true })
    await expect(section.getByRole("link")).toHaveCount(2)
    await expect(section.getByRole("button")).toHaveCount(0)
    await expect(section.locator("a[type]")).toHaveCount(0)
  }
})

test("mục đang mở ở Sidebar: báo trang hiện tại; thu gọn thì tooltip có đủ chữ", async ({
  page,
}) => {
  const menu = page.getByRole("region", { name: "sidebar menu", exact: true })
  await expect(menu.locator('a[aria-current="page"]')).toHaveCount(4)

  const rail = page.getByRole("region", {
    name: "sidebar collapsed",
    exact: true,
  })
  const links = rail.locator("[data-slot=sidebar-menu-button]")
  await expect(links).toHaveCount(2)
  for (const i of [0, 1]) {
    await links.nth(i).hover()
    await expect(page.locator("[data-slot=tooltip-content]")).toHaveText("Home")
    await page.mouse.move(0, 0)
    await expect(page.locator("[data-slot=tooltip-content]")).toHaveCount(0)
  }
})
