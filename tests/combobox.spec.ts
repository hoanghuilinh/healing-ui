import { expect, test, type Locator } from "@playwright/test"

import { background, token } from "./colors"
import { fillIn } from "./fill-in"
import { hydrated, ready } from "./hydrated"
import { clickItem, settled } from "./settled"

// Combobox (docs/mapping/combobox.md): cỡ ô theo Figma, gõ để lọc, chọn bằng phím, menu cách 6 px rộng bằng ô,
// chọn nhiều có chip xoá bằng nút X và Backspace.

const PAGE = "/docs/components/combobox"
const section = (page: import("@playwright/test").Page, id: string) => page.locator(`section[aria-labelledby="${id}"]`)

test("combobox: cỡ ô, lọc, chọn bằng phím, menu dưới ô", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
  const heights = await section(page, "sizes")
    .locator("[data-slot=combobox-input-group]")
    .evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().height)))
  expect(heights).toEqual([32, 36, 40, 44])
  // Figma: icon đầu ô cách chữ 8 (pl-md), icon 16 ở xs, sm và 20 ở md, lg.
  const lead = await section(page, "sizes")
    .locator("[data-slot=combobox-input-group]")
    .evaluateAll((els) =>
      els.map((e) => [
        getComputedStyle(e.querySelector("[data-slot=input-group-control]")!).paddingLeft,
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
  await settled(content)
  const group = await section(page, "basic").locator("[data-slot=combobox-input-group]").boundingBox()
  const popup = await content.boundingBox()
  const above = (await content.getAttribute("data-side")) === "top"
  const gap = above ? group!.y - (popup!.y + popup!.height) : popup!.y - (group!.y + group!.height)
  expect(Math.round(gap)).toBe(6)
  expect(Math.round(popup!.width)).toBe(Math.round(group!.width))
  await input.press("ArrowDown")
  await input.press("Enter")
  await expect(input).toHaveValue("Đà Nẵng")

  await fillIn(input, "zzz")
  await expect(page.getByText("Không có thành phố khớp.").last()).toBeVisible()
  await input.press("Escape")
})

test("combobox: chọn nhiều, chip có tên nút X, Backspace", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
  const sec = section(page, "multiple")
  const chips = sec.locator("[data-slot=combobox-chip]")
  await expect(chips).toHaveCount(2)
  await expect(chips.first()).toHaveCSS("height", "24px")
  await sec.getByRole("button", { name: "Remove Trần Minh" }).click()
  await expect(chips).toHaveCount(1)

  const input = sec.getByRole("combobox", { name: "Người nhận" })
  await input.fill("Lê")
  await clickItem(page.getByRole("option", { name: "Lê An" }))
  // Avatar 2xs (16 px) chỉ hiện chữ đầu của "NL", "LA".
  await expect(chips).toHaveText(["NNguyễn Lan", "LLê An"])
  await expect(input).toHaveAttribute("aria-expanded", "false")
  await input.press("Backspace")
  await expect(chips).toHaveCount(1)
})

test("combobox: chọn nhiều, chip xuống dòng thì icon vẫn đứng giữa dòng đầu", async ({ page }) => {
  await page.goto(PAGE)
  await hydrated(page)
  const sec = section(page, "multiple")
  const chips = sec.locator("[data-slot=combobox-chip]")
  const input = sec.getByRole("combobox", { name: "Người nhận" })
  for (const name of ["Lê An", "Phạm Hoa"]) {
    await input.fill(name)
    await clickItem(page.getByRole("option", { name }))
  }
  const box = async (el: Locator) => (await el.boundingBox())!
  const first = await box(chips.first())
  expect((await box(chips.last())).y).toBeGreaterThan(first.y + first.height)
  const icon = await box(sec.locator("[data-align=inline-start] svg"))
  expect(Math.abs(icon.y + icon.height / 2 - (first.y + first.height / 2))).toBeLessThanOrEqual(0.5)
})

test("combobox: chọn nhiều, Escape giữ lựa chọn, xoá chữ khi đóng; ô trống thì trả Escape ra ngoài", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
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

  await fillIn(input, "Lê")
  await expect(input).toHaveAttribute("aria-expanded", "true")
  await input.press("Escape")
  await expect(input).toHaveAttribute("aria-expanded", "false")
  await expect(input).toHaveValue("")
  await expect(chips).toHaveCount(2)
})

test("combobox trong Dialog: chọn được, Escape đi từng bước rồi mới đóng hộp thoại", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
  await page.getByRole("button", { name: "Chia sẻ dự án" }).click()
  const dialog = page.getByRole("dialog", { name: "Chia sẻ dự án" })
  const chips = dialog.locator("[data-slot=combobox-chip]")
  const input = dialog.getByRole("combobox", { name: "Chia sẻ với" })
  await expect(chips).toHaveCount(2)
  await input.fill("Lê")
  await clickItem(page.getByRole("option", { name: "Lê An" }))
  await expect(chips).toHaveCount(3)
  await expect(input).toHaveAttribute("aria-expanded", "false")

  await fillIn(input, "Ph")
  await expect(input).toHaveAttribute("aria-expanded", "true")
  await input.press("Escape")
  await expect(input).toHaveAttribute("aria-expanded", "false")
  await expect(dialog).toBeVisible()
  await expect(chips).toHaveCount(3)
  await expect(input).toHaveValue("")
  await input.press("Escape")
  await expect(dialog).toBeHidden()
})

test("combobox trigger: cỡ như Select, bảng có ô tìm cách ô 4 px, tên hộp thoại theo nhãn", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
  const heights = await section(page, "sizes")
    .locator("[data-slot=combobox-trigger]")
    .evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().height)))
  expect(heights).toEqual([32, 36, 40, 44])

  const trigger = section(page, "trigger").getByRole("combobox", { name: "Quốc gia" })
  // max=1: mắt thấy "+2", trình đọc nghe đủ tên.
  await expect(trigger).toHaveText("Việt Nam+2, Nhật Bản, Hàn Quốc")
  await trigger.click()
  const dialog = page.getByRole("dialog", { name: "Quốc gia" })
  await expect(dialog).toBeVisible()
  // Trong Field, ô tìm cũng lấy tên theo nhãn của Field; không có Field thì tên là placeholder.
  await expect(dialog.getByRole("combobox", { name: "Quốc gia" })).toBeFocused()
  await settled(dialog)
  const [box, popup] = [await trigger.boundingBox(), await dialog.boundingBox()]
  const above = (await dialog.getAttribute("data-side")) === "top"
  expect(Math.round(above ? box!.y - (popup!.y + popup!.height) : popup!.y - (box!.y + box!.height))).toBe(4)
  expect(Math.round(popup!.width)).toBe(Math.round(box!.width))
  expect(Math.round((await dialog.locator("[data-slot=combobox-search]").boundingBox())!.height)).toBe(44)
})

test("combobox trigger trong Field: ô tìm có aria-label thì đọc theo tên đó, bảng vẫn mang nhãn của Field", async ({ page }) => {
  await page.goto("/review/form-library")
  await ready(page)
  const box = page.locator('[data-case="combobox-trigger"]')
  const label = await box.locator("[data-slot=field-label]").innerText()
  await box.getByRole("combobox", { name: label }).click()
  const dialog = page.getByRole("dialog", { name: label })
  await expect(dialog.getByRole("combobox", { name: "Search cities", exact: true })).toBeFocused()
})

test("combobox trigger: Áp dụng mới đổi, Huỷ và Esc bỏ nháp, chọn nhiều không đóng bảng", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
  const trigger = section(page, "trigger").getByRole("combobox", { name: "Quốc gia" })
  const dialog = page.getByRole("dialog", { name: "Quốc gia" })
  await trigger.press("Enter")
  await expect(dialog.getByRole("option", { name: "Việt Nam" })).toHaveAttribute("aria-selected", "true")
  await settled(dialog)
  await dialog.getByRole("option", { name: "Singapore" }).click()
  await dialog.getByRole("option", { name: "Việt Nam" }).click()
  await expect(dialog).toBeVisible()
  await expect(dialog.getByRole("option", { name: "Singapore" })).toHaveAttribute("aria-selected", "true")
  await dialog.getByRole("button", { name: "Huỷ" }).click()
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
  await expect(trigger).toHaveText("Việt Nam+2, Nhật Bản, Hàn Quốc")

  await trigger.press("ArrowDown")
  await settled(dialog)
  await dialog.getByRole("option", { name: "Việt Nam" }).click()
  await page.keyboard.press("Escape")
  await expect(dialog).toBeHidden()
  await expect(trigger).toHaveText("Việt Nam+2, Nhật Bản, Hàn Quốc")

  await trigger.click()
  await settled(dialog)
  await dialog.getByRole("option", { name: "Việt Nam" }).click()
  await dialog.getByRole("option", { name: "Hàn Quốc" }).click()
  await dialog.getByRole("button", { name: "Áp dụng" }).click()
  await expect(trigger).toHaveText("Nhật Bản")
  await expect(trigger).toBeFocused()
})

test("combobox trigger: phím mũi tên có viền focus, chuột thì không; không có kết quả thì xoá chữ tìm được", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
  await section(page, "trigger").getByRole("combobox", { name: "Quốc gia" }).click()
  const dialog = page.getByRole("dialog", { name: "Quốc gia" })
  const search = dialog.getByPlaceholder("Tìm quốc gia")
  const list = dialog.getByRole("listbox")
  await settled(dialog)
  await dialog.getByRole("option", { name: "Singapore" }).hover()
  await expect(list).not.toHaveAttribute("data-keyboard")
  await search.press("ArrowDown")
  await expect(list).toHaveAttribute("data-keyboard", "true")
  await expect(dialog.locator("[data-slot=combobox-item][data-highlighted]")).toHaveCSS("box-shadow", /2px inset/)

  await search.fill("zzz")
  await expect(dialog.getByText("Không có quốc gia khớp")).toBeVisible()
  await dialog.getByRole("button", { name: "Xoá chữ tìm" }).click()
  await expect(search).toHaveValue("")
  await expect(dialog.getByRole("option")).toHaveCount(9)
})

test("combobox trigger: chọn một thì đóng ngay; render Button giữ hình nút", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
  const owner = section(page, "trigger").getByRole("combobox", { name: "Người phụ trách" })
  await expect(owner).toHaveText("Chọn một người")
  await owner.click()
  const dialog = page.getByRole("dialog", { name: "Người phụ trách" })
  await dialog.getByRole("combobox").fill("Hoa")
  await page.keyboard.press("ArrowDown")
  await page.keyboard.press("Enter")
  await expect(dialog).toBeHidden()
  await expect(owner).toHaveText("Phạm Hoa")

  const add = section(page, "trigger-render").getByRole("combobox", { name: "Thêm điểm dừng" })
  await expect(add).toHaveCSS("height", "36px")
  await expect(add.locator("[data-slot=combobox-trigger-value]")).toHaveCount(0)
  await add.click()
  const stops = page.getByRole("dialog", { name: "Thêm điểm dừng" })
  await expect(stops.getByRole("combobox", { name: "Tìm thành phố" })).toBeFocused()
  await settled(stops)
  await stops.getByRole("option", { name: "Huế" }).click()
  await expect(add).toHaveText("Huế")
})

test("combobox chọn một: Escape giữ giá trị và đóng được Dialog; xoá hết chữ mới bỏ chọn", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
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
  await fillIn(input, "Trang")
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
  await clickItem(page.getByRole("option", { name: "Huế" }))
  await expect(city).toHaveAttribute("aria-expanded", "false")
  await city.press("Escape")
  await city.press("Escape")
  await expect(city).toHaveValue("Huế")
  await city.fill("")
  await city.press("Escape")
  await city.blur()
  await expect(city).toHaveValue("")
})

test("combobox: gợi ý đang chọn giữ nền khi phím mũi tên đã sang gợi ý khác", async ({ page }) => {
  await page.goto(PAGE)
  await hydrated(page)
  const input = section(page, "basic").getByRole("combobox", { name: "Thành phố" })
  await input.fill("Đà")
  await input.press("ArrowDown")
  await input.press("Enter")
  await expect(input).toHaveValue("Đà Nẵng")
  await expect(page.getByRole("listbox")).toHaveCount(0)
  await input.press("ArrowDown")
  const list = page.getByRole("listbox")
  const chosen = list.getByRole("option", { name: "Đà Nẵng" })
  await expect(chosen).toHaveAttribute("aria-selected", "true")
  await expect(chosen).toHaveAttribute("data-highlighted", "")
  await input.press("ArrowDown")
  await expect(chosen).not.toHaveAttribute("data-highlighted", "")
  const fill = await token(page, "--color-bg-primary-hover")
  expect(await background(list.locator("[data-highlighted]"))).toBe(fill)
  expect(await background(chosen)).toBe(fill)
  const rest = list.locator("[role=option][aria-selected=false]:not([data-highlighted])").first()
  expect(await background(rest)).toBe("rgba(0, 0, 0, 0)")
})

test("combobox: danh sách đang mở mà bấm Tab, Shift Tab thì đóng, focus không rơi vào phần trang đang bị ẩn", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
  const input = section(page, "basic").getByRole("combobox", { name: "Thành phố" })
  for (const key of ["Tab", "Shift+Tab"]) {
    await input.focus()
    await page.keyboard.press("ArrowDown")
    await expect(page.getByRole("listbox")).toBeVisible()
    await expect(page.locator("[aria-hidden=true][data-base-ui-inert]").first()).toBeAttached()
    await page.keyboard.press(key)
    expect(await page.evaluate(() => document.activeElement!.closest("[aria-hidden=true]") === null)).toBe(true)
    await expect(page.getByRole("listbox")).toHaveCount(0)
  }
})
