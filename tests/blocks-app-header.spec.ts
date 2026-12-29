import { expect, test, type Locator, type Page } from "@playwright/test"

import { hydrated } from "./hydrated"
import { clickItem, settled } from "./settled"

// Thanh đầu ứng dụng app-header-01 đến 04 (Figma Header navigation 18266:7342): số đo, bàn phím, ngăn kéo dưới 1024 px.

const NAMES = [
  "app-header-01",
  "app-header-02",
  "app-header-03",
  "app-header-04",
] as const

async function open(page: Page, name: string, width = 1440, height = 900) {
  await page.setViewportSize({ width, height })
  await page.goto(`/view/${name}`)
  await hydrated(page)
}

const header = (page: Page) => page.getByRole("banner")
const main = (page: Page) => page.getByRole("navigation", { name: "Main" })
const title = (page: Page) => page.getByRole("heading", { level: 1 })
/** Cụm nút ở cuối hàng đầu. */
const actions = (page: Page) =>
  header(page).locator(":scope > div > div > :last-child").first()

async function box(target: Locator) {
  const { x, y, width, height } = (await target.boundingBox())!
  return { x, y, width, height, right: x + width, bottom: y + height }
}

/** Số đường kẻ dưới của thanh, mỗi hàng một đường. */
const dividers = (page: Page) =>
  header(page)
    .locator(":scope > div")
    .evaluateAll(
      (rows) =>
        rows.filter((row) => getComputedStyle(row).boxShadow !== "none").length
    )

test("app-header: số đo theo Figma ở 1440, nội dung từ 100 đến 1340", async ({
  page,
}) => {
  // Chiều cao cả thanh, số đường kẻ dưới.
  const rows = { 1: [64, 1], 2: [128, 2], 3: [128, 2], 4: [112, 1] }
  for (const [i, [height, lines]] of Object.entries(rows)) {
    await open(page, `app-header-0${i}`)
    expect((await box(header(page))).height, i).toBe(height)
    expect(await dividers(page), i).toBe(lines)
    const logo = header(page).getByRole("link", { name: "Healing UI" })
    expect((await box(logo)).x, i).toBe(100)
    // Thân trang thẳng hàng với thanh đầu.
    expect((await box(title(page))).x, i).toBe(100)
    // Mục cao 32, nút icon 36, cách mép phải của thanh đúng bằng lề.
    const items = main(page).locator("button, a")
    for (const item of await items.all())
      expect((await box(item)).height, i).toBe(32)
    expect((await box(actions(page))).right, i).toBeCloseTo(1340, 1)
  }
})

test("app-header: các nút cuối thanh đúng cỡ và khoảng cách trong Figma", async ({
  page,
}) => {
  await open(page, "app-header-01")
  const account = header(page).getByRole("button", { name: "account menu" })
  const bell = header(page).getByRole("link", { name: "Notifications" })
  expect((await box(account)).height).toBe(36)
  expect((await box(account.locator("svg"))).width).toBe(16)
  expect(await box(bell)).toMatchObject({ width: 36, height: 36 })
  expect((await box(account)).x - (await box(bell)).right).toBe(12)
  // Số 10 thấy trọn, không bị cắt ở mép nút.
  const count = await bell.evaluate((el) => {
    const badge = el.querySelector("[data-slot=count-badge]")!
    const { right, top, height } = badge.getBoundingClientRect()
    const at = document.elementFromPoint(right - 2, top + height / 2)
    return [badge.textContent, el.contains(at)]
  })
  expect(count).toEqual(["10", true])

  await open(page, "app-header-02")
  const avatar = header(page).getByRole("button", { name: "Account menu" })
  expect(await box(avatar)).toMatchObject({ width: 32, height: 32 })
  const search = header(page).getByRole("button", { name: "Search" })
  expect(await box(search)).toMatchObject({
    width: 280,
    height: 36,
    right: 1340,
  })
  const pages = page.getByRole("navigation", { name: "Dashboard" })
  expect((await box(pages)).x).toBe(100)

  await open(page, "app-header-03")
  for (const nav of await header(page).getByRole("navigation").all()) {
    const { x, right } = await box(nav)
    expect(Math.abs((x + right) / 2 - 720)).toBeLessThanOrEqual(0.5)
  }

  await open(page, "app-header-04")
  const card = header(page)
    .getByRole("button", { name: "Account menu" })
    .locator("xpath=ancestor::div[contains(@class, 'w-42')]")
  expect(await box(card)).toMatchObject({
    width: 168,
    height: 44,
    right: 1340,
  })
  // Hàng tab: mỗi tab cao 36, cách nhau 12, gạch dưới nằm đúng đáy thanh.
  const tabs = page
    .getByRole("navigation", { name: "Dashboard" })
    .getByRole("link")
  const [first, second] = [await box(tabs.nth(0)), await box(tabs.nth(1))]
  expect(first).toMatchObject({ x: 100, height: 36, bottom: 112 })
  expect(second.x - first.right).toBe(12)
})

test("app-header-01: khung của một mục mở bằng phím, Esc đóng và trả focus, bấm một trang thì khung đóng", async ({
  page,
}) => {
  await open(page, "app-header-01")
  const dashboard = main(page).getByRole("button", { name: "Dashboard" })
  const projects = main(page).getByRole("button", { name: "Projects" })
  await expect(dashboard).toHaveAttribute("aria-current", "true")
  await expect(projects).not.toHaveAttribute("aria-current")

  await dashboard.focus()
  await page.keyboard.press("Enter")
  await expect(dashboard).toHaveAttribute("aria-expanded", "true")
  await expect(page.getByRole("link", { name: "Overview" })).toHaveAttribute(
    "aria-current",
    "page"
  )
  await expect(
    page.getByRole("link", { name: "Notifications 10 unread" })
  ).toBeVisible()
  await page.keyboard.press("Tab")
  await expect(page.getByRole("link", { name: "Overview" })).toBeFocused()
  await page.keyboard.press("Escape")
  await expect(dashboard).toHaveAttribute("aria-expanded", "false")
  await expect(dashboard).toBeFocused()

  await projects.focus()
  await page.keyboard.press("Enter")
  await page.getByRole("link", { name: "Website" }).press("Enter")
  await expect(title(page)).toHaveText("Website")
  await expect(projects).toHaveAttribute("aria-expanded", "false")
  await expect(projects).toHaveAttribute("aria-current", "true")
  await expect(dashboard).not.toHaveAttribute("aria-current")
  await expect(page.locator("body")).not.toBeFocused()
})

test("app-header-02, 04: hàng dưới là các trang của mục đang mở", async ({
  page,
}) => {
  for (const name of ["app-header-02", "app-header-04"]) {
    await open(page, name)
    const projects = main(page).getByRole("link", { name: "Projects" })
    await projects.click()
    await expect(title(page)).toHaveText("Healing UI")
    await expect(projects).toHaveAttribute("aria-current", "page")
    await expect(projects).toBeFocused()
    const pages = page.getByRole("navigation", { name: "Projects" })
    await expect(pages.getByRole("link")).toHaveText([
      "Healing UI",
      "Website",
      "Mobile app",
      "Archived",
    ])
    await pages.getByRole("link", { name: "Website" }).click()
    await expect(title(page)).toHaveText("Website")
    // Trang đang mở thuộc mục Projects nhưng không phải trang mà mục đó dẫn tới.
    await expect(projects).toHaveAttribute("aria-current", "true")
    await expect(page.locator("header [aria-current=page]")).toHaveText(
      "Website"
    )
    await page.goBack()
    await expect(title(page)).toHaveText("Healing UI")
    await expect(projects).toHaveAttribute("aria-current", "page")
  }
})

test("app-header: trang không thuộc mục nào thì không có hàng trang con", async ({
  page,
}) => {
  // 02 giữ hàng dưới vì ô tìm nằm ở đó.
  await open(page, "app-header-02")
  const settings = header(page).getByRole("link", { name: "Settings" })
  await settings.click()
  await expect(title(page)).toHaveText("Settings")
  await expect(settings).toHaveAttribute("aria-current", "page")
  await expect(header(page).getByRole("navigation")).toHaveCount(1)
  await expect(main(page).locator("[aria-current]")).toHaveCount(0)
  expect((await box(header(page))).height).toBe(128)

  await open(page, "app-header-03")
  await main(page).getByRole("link", { name: "Pricing" }).click()
  await expect(title(page)).toHaveText("Pricing")
  await expect(header(page).getByRole("navigation")).toHaveCount(1)
  expect((await box(header(page))).height).toBe(64)
  expect(await dividers(page)).toBe(1)

  await open(page, "app-header-04")
  await header(page).getByRole("button", { name: "Account menu" }).click()
  await clickItem(page.getByRole("menuitem", { name: "Account settings" }))
  await expect(title(page)).toHaveText("Settings")
  await expect(header(page).getByRole("navigation")).toHaveCount(1)
  expect((await box(header(page))).height).toBe(64)
  expect(await dividers(page)).toBe(1)
})

test("app-header: tìm trang bằng nút, bằng Ctrl K", async ({ page }) => {
  // Mở nhiều trang: máy bận thì 30 giây không đủ.
  test.slow()
  for (const name of NAMES) {
    await open(page, name)
    const search = header(page).getByRole("button", { name: "Search" })
    await search.click()
    const input = page.getByRole("combobox", { name: "Search pages" })
    await expect(input).toBeFocused()
    await page.keyboard.press("Escape")
    await expect(input).toHaveCount(0)
    await expect(search).toBeFocused()
    await page.keyboard.press("Control+k")
    const [query, found] =
      name === "app-header-03" ? ["mobile", "Mobile apps"] : ["team", "Teams"]
    await input.fill(query)
    await expect(page.getByRole("option")).toHaveText([found])
    await page.keyboard.press("Enter")
    await expect(title(page)).toHaveText(found)
  }
})

test("app-header: đổi tài khoản ở menu thì nút trên thanh đổi theo", async ({
  page,
}) => {
  for (const [name, before, after] of [
    ["app-header-01", "Olivia Rhye", "Sienna Hewitt"],
    ["app-header-02", "OR", "SH"],
    ["app-header-04", "Olivia Rhye", "Sienna Hewitt"],
  ] as const) {
    await open(page, name)
    await expect(actions(page)).toContainText(before)
    const account = header(page).getByRole("button", { name: /account menu/i })
    await account.click()
    await clickItem(page.getByRole("menuitemradio", { name: "Sienna Hewitt" }))
    await expect(page.getByRole("menu")).toHaveCount(0)
    await expect(actions(page)).toContainText(after)
    await expect(actions(page)).not.toContainText(before)
    await expect(account).toBeFocused()
  }
})

/** Mọi địa chỉ mà thanh đầu dẫn tới trên máy tính, kể cả trong khung và hàng dưới của từng mục. */
async function desktopLinks(page: Page) {
  const found = new Set<string>()
  for (const item of await main(page).locator("button, a").all()) {
    await item.press("Enter")
    if ((await item.getAttribute("aria-expanded")) !== null)
      await expect(item).toHaveAttribute("aria-expanded", "true")
    const links = header(page)
      .locator("a[href]")
      .or(page.locator("[data-slot=navigation-menu-content] a[href]"))
    for (const href of await links.evaluateAll((all) =>
      all.map((link) => link.getAttribute("href")!)
    ))
      found.add(href)
  }
  return [...found]
}

test("app-header: điện thoại có đủ các trang và nút của máy tính trong ngăn kéo", async ({
  page,
}) => {
  test.slow()
  for (const name of NAMES) {
    await open(page, name)
    const wanted = await desktopLinks(page)
    expect(wanted.length, name).toBeGreaterThan(12)

    await open(page, name, 393, 852)
    expect((await box(header(page))).height, name).toBe(56)
    await page.getByRole("button", { name: "Open menu" }).click()
    const drawer = page.getByRole("dialog")
    await expect(drawer).toBeVisible()
    const closed = drawer.locator(
      "button[aria-expanded=false]:not([aria-haspopup])"
    )
    while ((await closed.count()) > 0) await closed.first().press("Enter")
    const inDrawer = await drawer
      .locator("a[href]")
      .evaluateAll((links) => links.map((link) => link.getAttribute("href")))
    expect(
      wanted.filter((href) => !inDrawer.includes(href)),
      name
    ).toEqual([])
  }
})

test("app-header: chọn một trang trong ngăn kéo thì ngăn kéo đóng", async ({
  page,
}) => {
  await open(page, "app-header-04", 393, 852)
  await page.getByRole("button", { name: "Open menu" }).click()
  const drawer = page.getByRole("dialog")
  // Mỗi mục lớn là một nhóm có tên.
  await settled(drawer)
  await drawer
    .getByRole("list", { name: "Projects" })
    .getByRole("link", { name: "Website" })
    .click()
  await expect(drawer).toHaveCount(0)
  await expect(title(page)).toHaveText("Website")
  await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused()
})

test("app-header: màn hình rộng ra khi ngăn kéo đang mở thì ngăn kéo nhường chỗ cho thanh đầu", async ({
  page,
}) => {
  await open(page, "app-header-02", 393, 852)
  await page.getByRole("button", { name: "Open menu" }).click()
  await expect(page.getByRole("dialog")).toBeVisible()
  await page.setViewportSize({ width: 1280, height: 800 })
  await expect(page.getByRole("dialog")).toHaveCount(0)
  // Trang không còn bị khoá: bấm và cuộn được.
  await main(page).getByRole("link", { name: "Projects" }).click()
  await expect(title(page)).toHaveText("Healing UI")
  await page.setViewportSize({ width: 1280, height: 400 })
  await page.mouse.move(640, 300)
  await page.mouse.wheel(0, 200)
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(0)
})

test("app-header: không tràn ngang; ở 1024 các mục không đè lên nút cuối thanh", async ({
  page,
}) => {
  for (const name of NAMES) {
    await open(page, name, 320, 700)
    for (const width of [320, 393, 768, 1023, 1024, 1280]) {
      await page.setViewportSize({ width, height: 700 })
      if (width < 1024) await expect(main(page)).toHaveCount(0)
      else await expect(main(page)).toBeVisible()
      const over = await page.evaluate(
        () => document.documentElement.scrollWidth - innerWidth
      )
      expect(over, `${name} ở ${width}`).toBe(0)
      if (width < 1024) continue
      // Trong mỗi hàng, phần tử sau bắt đầu ở bên phải phần tử trước.
      const gaps = await header(page)
        .locator(":scope > div > div")
        .evaluateAll((rows) =>
          rows.flatMap((row) => {
            const boxes = [...row.children].map((el) =>
              el.getBoundingClientRect()
            )
            return boxes.slice(1).map((next, i) => next.left - boxes[i]!.right)
          })
        )
      expect(Math.min(...gaps), `${name} ở ${width}`).toBeGreaterThanOrEqual(16)
    }
  }
})
