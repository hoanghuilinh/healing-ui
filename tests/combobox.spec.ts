import { expect, test } from "@playwright/test"

// Combobox (docs/mapping/combobox.md): cỡ ô theo Figma, gõ để lọc, chọn bằng phím, menu cách 6 px rộng bằng ô,
// chọn nhiều có chip xoá bằng nút X và Backspace.

const PAGE = "/docs/components/combobox"
const section = (page: import("@playwright/test").Page, id: string) => page.locator(`section[aria-labelledby="${id}"]`)

test("combobox: cỡ ô, lọc, chọn bằng phím, menu dưới ô", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const heights = await section(page, "sizes")
    .locator("[data-slot=combobox-input-group]")
    .evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().height)))
  expect(heights).toEqual([32, 36, 40, 44])
  // Figma: icon đầu ô cách chữ 8 (pl-md), icon 16 ở xs, sm và 20 ở md, lg.
  const lead = await section(page, "sizes")
    .locator("[data-slot=combobox-input-group]")
    .evaluateAll((els) =>
      els.map((e) => [
        getComputedStyle(e.querySelector("[data-slot=combobox-input]")!).paddingLeft,
        Math.round(e.querySelector("svg")!.getBoundingClientRect().width),
      ])
    )
  expect(lead).toEqual([["8px", 16], ["8px", 16], ["8px", 20], ["8px", 20]])

  const input = section(page, "basic").getByRole("combobox", { name: "Thành phố" })
  await input.fill("Đà")
  const listbox = page.getByRole("listbox")
  await expect(listbox.getByRole("option")).toHaveText(["Đà Nẵng", "Đà Lạt"])
  // Chờ hết hiệu ứng mở (scale 95 lên 100) rồi đo; danh sách có thể lật lên trên khi thiếu chỗ.
  const content = page.locator("[data-slot=combobox-content]")
  await expect(content).not.toHaveAttribute("data-starting-style")
  await page.waitForTimeout(200)
  const group = await section(page, "basic").locator("[data-slot=combobox-input-group]").boundingBox()
  const popup = await content.boundingBox()
  const above = (await content.getAttribute("data-side")) === "top"
  const gap = above ? group!.y - (popup!.y + popup!.height) : popup!.y - (group!.y + group!.height)
  expect(Math.round(gap)).toBe(6)
  expect(Math.round(popup!.width)).toBe(Math.round(group!.width))
  await input.press("ArrowDown")
  await input.press("Enter")
  await expect(input).toHaveValue("Đà Nẵng")

  await input.fill("zzz")
  await expect(page.getByText("Không có thành phố khớp.").last()).toBeVisible()
  await input.press("Escape")
})

test("combobox: chọn nhiều, chip có tên nút X, Backspace", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const sec = section(page, "multiple")
  const chips = sec.locator("[data-slot=combobox-chip]")
  await expect(chips).toHaveCount(2)
  await expect(chips.first()).toHaveCSS("height", "24px")
  await sec.getByRole("button", { name: "Remove Trần Minh" }).click()
  await expect(chips).toHaveCount(1)

  const input = sec.getByRole("combobox", { name: "Người nhận" })
  await input.fill("Lê")
  await page.getByRole("option", { name: "Lê An" }).click()
  await expect(chips).toHaveText(["NLNguyễn Lan", "LALê An"])
  await expect(input).toHaveAttribute("aria-expanded", "false")
  await input.press("Backspace")
  await expect(chips).toHaveCount(1)
})

test("combobox: chọn nhiều, Escape giữ lựa chọn, xoá chữ khi đóng; ô trống thì trả Escape ra ngoài", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const sec = section(page, "multiple")
  const chips = sec.locator("[data-slot=combobox-chip]")
  const input = sec.getByRole("combobox", { name: "Người nhận" })
  // Đếm Escape lọt ra ngoài ô (Dialog, Drawer nghe ở document).
  await page.evaluate(() => {
    document.body.dataset.esc = "0"
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") document.body.dataset.esc = String(Number(document.body.dataset.esc) + 1)
    })
  })
  await input.click()
  await expect(input).toHaveAttribute("aria-expanded", "true")
  await input.press("Escape")
  await expect(input).toHaveAttribute("aria-expanded", "false")
  await expect(chips).toHaveCount(2)
  const before = Number(await page.locator("body").getAttribute("data-esc"))
  await input.press("Escape")
  await expect(page.locator("body")).toHaveAttribute("data-esc", String(before + 1))
  await expect(chips).toHaveCount(2)

  await input.fill("Lê")
  await expect(input).toHaveAttribute("aria-expanded", "true")
  await input.press("Escape")
  await expect(input).toHaveAttribute("aria-expanded", "false")
  await expect(input).toHaveValue("")
  await expect(chips).toHaveCount(2)
})

test("combobox trong Dialog: chọn được, Escape đi từng bước rồi mới đóng hộp thoại", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  await page.getByRole("button", { name: "Chia sẻ dự án" }).click()
  const dialog = page.getByRole("dialog", { name: "Chia sẻ dự án" })
  const chips = dialog.locator("[data-slot=combobox-chip]")
  const input = dialog.getByRole("combobox", { name: "Chia sẻ với" })
  await expect(chips).toHaveCount(2)
  await input.fill("Lê")
  await page.getByRole("option", { name: "Lê An" }).click()
  await expect(chips).toHaveCount(3)
  await expect(input).toHaveAttribute("aria-expanded", "false")

  await input.fill("Ph")
  await expect(input).toHaveAttribute("aria-expanded", "true")
  await input.press("Escape")
  await expect(input).toHaveAttribute("aria-expanded", "false")
  await expect(dialog).toBeVisible()
  await expect(chips).toHaveCount(3)
  await expect(input).toHaveValue("")
  await input.press("Escape")
  await expect(dialog).toBeHidden()
})

test("combobox chọn một: Escape giữ giá trị và đóng được Dialog; xoá hết chữ mới bỏ chọn", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const open = page.getByRole("button", { name: "Chia sẻ dự án" })
  const dialog = page.getByRole("dialog", { name: "Chia sẻ dự án" })
  const input = dialog.getByRole("combobox", { name: "Dự án", exact: true })

  // Chưa mở danh sách: một lần Escape đóng hộp thoại.
  await open.click()
  await input.focus()
  await expect(input).toHaveAttribute("aria-expanded", "false")
  await input.press("Escape")
  await expect(dialog).toBeHidden()

  // Đang gõ dở: Escape đóng danh sách, trả lại giá trị cũ; lần sau mới đóng hộp thoại.
  await open.click()
  await input.fill("Fan")
  await expect(input).toHaveAttribute("aria-expanded", "true")
  await input.press("Escape")
  await expect(input).toHaveAttribute("aria-expanded", "false")
  await expect(input).toHaveValue("Healing UI")
  await expect(dialog).toBeVisible()
  await input.press("Escape")
  await expect(dialog).toBeHidden()

  // Ngoài hộp thoại: giá trị còn sau nhiều lần Escape, xoá hết chữ thì bỏ chọn.
  const city = section(page, "basic").getByRole("combobox", { name: "Thành phố" })
  await city.fill("Hu")
  await page.getByRole("option", { name: "Huế" }).click()
  await expect(city).toHaveAttribute("aria-expanded", "false")
  await city.press("Escape")
  await city.press("Escape")
  await expect(city).toHaveValue("Huế")
  await city.fill("")
  await city.press("Escape")
  await city.blur()
  await expect(city).toHaveValue("")
})
