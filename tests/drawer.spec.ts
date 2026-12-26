import { expect, test } from "@playwright/test"

import { background, token } from "./colors"
import { settled } from "./settled"

// Drawer (docs/mapping/drawer.md): rộng theo size, dính cạnh phải, header cao 92; dialog có tên; Esc đóng, focus về nút mở.

const PAGE = "/docs/components/drawer"
const section = (page: import("@playwright/test").Page, id: string) => page.locator(`section[aria-labelledby="${id}"]`)

test("drawer: đo theo Figma", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  for (const [label, width] of [
    ["Mở sm", 384],
    ["Mở md", 448],
    ["Mở lg", 576],
  ] as const) {
    await section(page, "size").getByRole("button", { name: label }).click()
    const dlg = page.getByRole("dialog", { name: "Sửa hồ sơ" })
    await expect(dlg).toBeVisible()
    await page.waitForTimeout(400)
    const box = (await dlg.boundingBox())!
    expect(Math.round(box.width)).toBe(width)
    expect(Math.round(box.x + box.width)).toBe(1280)
    await page.keyboard.press("Escape")
    await expect(dlg).toHaveCount(0)
  }
  await section(page, "basic").getByRole("button", { name: "Sửa hồ sơ" }).click()
  const header = page.getByRole("dialog").locator("[data-slot=drawer-header]")
  await expect(header).toBeVisible()
  // Figma 92: kẻ dưới vẽ phía trong (box-shadow inset) nên không cộng thêm.
  expect(Math.round((await header.boundingBox())!.height)).toBe(92)
  await expect(page.getByRole("dialog").locator("[data-slot=drawer-title]")).toHaveCSS("font-size", "18px")
  // Lớp phủ: bg-overlay mờ 70% như Figma (lớp con opacity 70), blur 8.
  const overlay = page.locator("[data-slot=drawer-overlay]")
  await expect(overlay).toHaveCSS("background-color", /0\.7\)$/)
  await expect(overlay).toHaveCSS("backdrop-filter", "blur(8px)")
})

test("drawer: tên, focus, đóng", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const trigger = section(page, "basic").getByRole("button", { name: "Sửa hồ sơ" })
  await trigger.click()
  const dlg = page.getByRole("dialog", { name: "Sửa hồ sơ" })
  await expect(dlg).toHaveAttribute("aria-describedby", /.+/)
  await expect(dlg.getByRole("heading", { level: 2, name: "Sửa hồ sơ" })).toBeVisible()
  // Base UI: mở bằng chuột thì focus vào khung; Tab tới ô đầu tiên, focus không ra ngoài.
  await expect(dlg).toBeFocused()
  await page.keyboard.press("Tab")
  await expect(dlg.getByRole("textbox", { name: "Tên hiển thị" })).toBeFocused()
  await dlg.getByRole("button", { name: "Close" }).click()
  await expect(dlg).toHaveCount(0)
  await expect(trigger).toBeFocused()

  await section(page, "side").getByRole("button", { name: "Từ dưới" }).click()
  const bottom = page.getByRole("dialog", { name: "Sửa hồ sơ" })
  await page.waitForTimeout(400)
  const vh = page.viewportSize()!.height
  const b = (await bottom.boundingBox())!
  expect(Math.round(b.y + b.height)).toBe(vh)
  await bottom.getByRole("button", { name: "Huỷ" }).click()
  await expect(bottom).toHaveCount(0)
})

test("drawer: nhiều bước, header có icon và số đếm, panel inline", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  await section(page, "steps").getByRole("button", { name: "Tạo dự án" }).click()
  const dlg = page.getByRole("dialog", { name: "Thông tin dự án" })
  await expect(dlg.getByRole("button", { name: "Bước trước" })).toHaveCount(0)
  await dlg.getByRole("button", { name: "Tiếp" }).click()
  const back = page.getByRole("dialog", { name: "Thành viên" }).getByRole("button", { name: "Bước trước" })
  await expect(back).toBeVisible()
  await back.click()
  await expect(page.getByRole("dialog", { name: "Thông tin dự án" })).toBeVisible()
  // Chân cao 80 như Figma (kẻ trên vẽ phía trong).
  expect(Math.round((await dlg.locator("[data-slot=drawer-footer]").boundingBox())!.height)).toBe(80)
  await page.keyboard.press("Escape")

  await section(page, "header-extras").getByRole("button", { name: "Thông báo" }).click()
  const n = page.getByRole("dialog", { name: "Thông báo" })
  const frame = n.locator("[data-slot=drawer-header-icon-frame]")
  expect(Math.round((await frame.boundingBox())!.width)).toBe(48)
  // Có mô tả: các phần cách 16.
  await expect(n.locator("[data-slot=drawer-header]")).toHaveCSS("column-gap", "16px")
  await page.keyboard.press("Escape")

  const panel = page.getByRole("complementary", { name: "Chi tiết" })
  await expect(panel).toBeVisible()
  await panel.getByRole("button", { name: "Đóng chi tiết" }).click()
  await expect(panel).toHaveCount(0)
  await section(page, "inline").getByRole("button", { name: "Mở chi tiết" }).click()
  await expect(page.getByRole("complementary", { name: "Chi tiết" })).toBeVisible()
})

test("bottom sheet: tay nắm 36x5, bo trên 20, header lề 16, chân 77; action sheet: thẻ bo 16, mục 44, focus mục đầu, mũi tên, chọn là đóng", async ({ page }) => {
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/docs/components/drawer")
  await page.waitForLoadState("networkidle")
  await page.getByRole("button", { name: "Sheet fit" }).click()
  const sheet = page.getByRole("dialog", { name: "Chia sẻ album" })
  await expect(sheet).toBeVisible()
  await expect(sheet).toHaveCSS("border-top-left-radius", "20px")
  const g = await sheet.locator("[data-slot=drawer-grabber] span").evaluate((e) => [e.getBoundingClientRect().width, e.getBoundingClientRect().height])
  expect(g).toEqual([36, 5])
  await expect(sheet.locator("[data-slot=drawer-header]")).toHaveCSS("padding-left", "16px")
  await expect(sheet.locator("[data-slot=drawer-title]")).toHaveCSS("font-size", "16px")
  expect(Math.round(await sheet.locator("[data-slot=drawer-footer]").evaluate((e) => e.getBoundingClientRect().height))).toBe(77)
  // Chờ trượt xong rồi đo: đáy sheet chạm đáy màn hình.
  await expect.poll(async () => { const b = await sheet.boundingBox(); return Math.round(b!.y + b!.height) }).toBe(852)
  await page.keyboard.press("Escape")
  await expect(sheet).toHaveCount(0)

  await page.getByRole("button", { name: "Tuỳ chọn dự án" }).click()
  const as = page.getByRole("dialog", { name: "Project options" })
  const menu = as.getByRole("menu")
  await expect(menu.getByRole("menuitem").first()).toBeFocused()
  await expect(as.locator("[data-slot=drawer-action-group]")).toHaveCSS("border-top-left-radius", "16px")
  expect(Math.round(await menu.getByRole("menuitem").first().evaluate((e) => e.getBoundingClientRect().height))).toBe(44)
  await page.keyboard.press("ArrowUp")
  await expect(menu.getByRole("menuitem", { name: "Delete project" })).toBeFocused()
  const cancel = as.getByRole("button", { name: "Cancel" })
  expect(Math.round(await cancel.evaluate((e) => e.getBoundingClientRect().height))).toBe(48)
  await page.keyboard.press("Enter")
  await expect(as).toHaveCount(0)
  await expect(page.getByText("Đã chọn: Delete project")).toBeVisible()
})

test("sheet: các kiểu phần đầu đo theo Figma, nút X theo từng kiểu", async ({ page }) => {
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const open = async (button: string, title: string) => {
    await section(page, "sheet-header").getByRole("button", { name: button }).click()
    const dlg = page.getByRole("dialog", { name: title })
    await settled(dlg)
    const box = async (slot: string) => {
      const b = (await dlg.locator(`[data-slot=${slot}]`).first().boundingBox())!
      return { x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height) }
    }
    return { dlg, box, header: await box("drawer-header"), close: dlg.getByRole("button", { name: "Close" }) }
  }

  // centered: Huỷ và Xong hai bên thay cho nút X, tiêu đề đúng giữa sheet dù hai nút rộng khác nhau.
  const centered = await open("Tiêu đề giữa", "Đổi tên album")
  expect(centered.header.h).toBe(80)
  await expect(centered.close).toHaveCount(0)
  const title = (await centered.dlg.getByRole("heading").boundingBox())!
  expect(Math.abs(title.x + title.width / 2 - 393 / 2)).toBeLessThan(1)
  const cancel = (await centered.dlg.getByRole("button", { name: "Huỷ" }).boundingBox())!
  expect([Math.round(cancel.x), Math.round(cancel.height)]).toEqual([16, 36])
  await centered.dlg.getByRole("button", { name: "Xong" }).click()
  await expect(centered.dlg).toHaveCount(0)

  // featured: icon 40 rồi chữ, căn giữa.
  const featured = await open("Icon ở giữa", "Đã gửi lời mời")
  expect(featured.header.h).toBe(132)
  const icon = await featured.box("drawer-header-icon")
  expect([icon.w, icon.h, icon.y - featured.header.y]).toEqual([40, 40, 16])
  expect(Math.abs(icon.x + 20 - 393 / 2)).toBeLessThan(1)
  await expect(featured.close).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(featured.dlg).toHaveCount(0)

  // large-title: hàng nút X cao 24, tiêu đề Display xs nằm dưới (điện thoại 20/30, từ 768 px là 24/32).
  const large = await open("Tiêu đề lớn", "Chuyển tới thư mục")
  const big = large.dlg.getByRole("heading")
  await expect(big).toHaveCSS("font-size", "20px")
  await expect(big).toHaveCSS("font-weight", "600")
  expect(Math.round((await big.boundingBox())!.y) - large.header.y).toBe(16 + 24 + 8)
  expect(Math.round((await large.close.boundingBox())!.y) - large.header.y).toBe(16)
  await large.close.click()
  await expect(large.dlg).toHaveCount(0)

  // media: ảnh rộng hết, cao 160, phủ tới đỉnh sheet; tay nắm trắng và nút X 28 nằm trên ảnh, nút X cách mép 12.
  const media = await open("Có ảnh", "Đà Lạt tháng 12")
  expect(media.header.h).toBe(240)
  const picture = await media.box("drawer-header-media")
  expect(picture).toEqual({ x: 0, y: Math.round((await media.dlg.boundingBox())!.y), w: 393, h: 160 })
  const grabber = media.dlg.locator("[data-slot=drawer-grabber] span")
  expect(Math.round((await grabber.boundingBox())!.y) - picture.y).toBe(8)
  expect(await background(grabber)).toBe(await token(page, "--color-fg-white"))
  const x = (await media.close.boundingBox())!
  expect([Math.round(x.x), Math.round(x.y) - picture.y, Math.round(x.width)]).toEqual([393 - 12 - 28, 12, 28])
  await media.close.click()
  await expect(media.dlg).toHaveCount(0)
})

test("sheet danh sách: mở là focus mục đang chọn, chọn là đóng, đổi bước không mất focus", async ({ page }) => {
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const list = section(page, "sheet-list")
  const item = (name: string | RegExp) => page.getByRole("dialog").getByRole("menuitemradio", { name })

  await list.getByRole("button", { name: "Sắp xếp" }).click()
  const sort = page.getByRole("dialog", { name: "Sắp xếp ảnh" })
  await expect(sort.getByRole("menu", { name: "Sắp xếp ảnh" }).getByRole("menuitemradio")).toHaveCount(3)
  await expect(item(/^Mới nhất/)).toBeFocused()
  await expect(item(/^Mới nhất/)).toHaveAttribute("aria-checked", "true")
  await expect(item(/^Cũ nhất/)).toHaveAttribute("aria-checked", "false")
  expect(Math.round((await item(/^Mới nhất/).boundingBox())!.height)).toBe(62)
  await page.keyboard.press("ArrowDown")
  await page.keyboard.press("Enter")
  await expect(sort).toHaveCount(0)
  await expect(list.getByText("Cũ nhất, ảnh cỡ vừa")).toBeVisible()

  // Sheet hai bước, chỉ dùng bàn phím: mục có mũi tên không đóng sheet; focus đi theo sang danh sách mới rồi về đúng mục cũ.
  await list.getByRole("button", { name: "Cách hiển thị" }).focus()
  await page.keyboard.press("Enter")
  const step = (name: string) => page.getByRole("dialog", { name })
  await settled(step("Cách hiển thị"))
  // Tấm trượt mở là giữ focus ở chính nó; bấm Tab trước lúc đó thì focus đi trong trang.
  await expect(step("Cách hiển thị")).toBeFocused()
  await page.keyboard.press("Tab")
  await expect(step("Cách hiển thị").getByRole("menuitem", { name: /^Sắp xếp/ })).toBeFocused()
  expect(Math.round((await step("Cách hiển thị").getByRole("menuitem").first().boundingBox())!.height)).toBe(44)
  await page.keyboard.press("ArrowDown")
  await page.keyboard.press("Enter")
  // Chờ qua thời gian trượt đóng (300 ms) rồi mới kết luận sheet còn mở.
  await page.waitForTimeout(450)
  await expect(step("Cỡ ảnh")).toBeVisible()
  await expect(item("Vừa")).toBeFocused()
  await step("Cỡ ảnh").getByRole("button", { name: "Quay lại" }).focus()
  await page.keyboard.press("Enter")
  await expect(step("Cách hiển thị").getByRole("menuitem", { name: /^Cỡ ảnh/ })).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(item("Vừa")).toBeFocused()
  await page.keyboard.press("End")
  await page.keyboard.press("Enter")
  await expect(page.getByRole("dialog")).toHaveCount(0)
  await expect(list.getByText("Cũ nhất, ảnh cỡ lớn")).toBeVisible()
  await expect(list.getByRole("button", { name: "Cách hiển thị" })).toBeFocused()
})

test.describe("drawer: kéo bằng ngón tay", () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 393, height: 852 } })

  // Base UI ghi transform thẳng lên ngăn khi kéo: dời ngăn bằng thuộc tính khác (translate) là hai lần cộng dồn, ngăn chạy
  // nhanh gấp đôi ngón tay.
  for (const [label, dx, dy] of [
    ["Từ trái", -1, 0],
    ["Từ dưới", 0, 1],
    ["Từ trên", 0, -1],
  ] as const) {
    test(`${label}: ngăn đi đúng bằng ngón tay; kéo ít thì về chỗ, kéo xa thì đóng`, async ({ page }) => {
      await page.goto(PAGE)
      await page.waitForLoadState("networkidle")
      await section(page, "side").getByRole("button", { name: label }).tap()
      const dlg = page.getByRole("dialog", { name: "Sửa hồ sơ" })
      await settled(dlg)
      const rest = (await dlg.boundingBox())!
      const header = (await dlg.locator("[data-slot=drawer-header]").boundingBox())!
      const from = { x: header.x + header.width / 2, y: header.y + header.height / 2 }
      const cdp = await page.context().newCDPSession(page)
      const touch = (type: string, by?: number) =>
        cdp.send("Input.dispatchTouchEvent", {
          type: type as "touchStart",
          touchPoints: by === undefined ? [] : [{ x: from.x + dx * by, y: from.y + dy * by }],
        })
      const moved = async () => {
        const box = (await dlg.boundingBox())!
        return Math.round((box.x - rest.x) * dx + (box.y - rest.y) * dy)
      }
      // Kéo chậm từng 10 px. Bỏ đoạn đầu: Base UI chờ vài px để biết là kéo hay chạm.
      const drag = async (to: number) => {
        await touch("touchStart", 0)
        for (let by = 10; by <= 40; by += 10) await touch("touchMove", by)
        await page.waitForTimeout(50)
        const start = await moved()
        expect(start).toBeGreaterThan(0)
        for (let by = 50; by <= to; by += 10) await touch("touchMove", by)
        await expect.poll(moved).toBe(start + to - 40)
        // Dừng tay trước khi buông: không có đà.
        await page.waitForTimeout(200)
        await touch("touchMove", to)
        await touch("touchEnd")
      }
      await drag(60)
      await expect.poll(moved).toBe(0)
      await expect(dlg).toBeVisible()
      await drag(300)
      await expect(dlg).toHaveCount(0)
    })
  }
})

test("ví dụ nhiều nấc cao: đang xem cuối danh sách mà gửi bình luận thì về đầu, thấy ngay bình luận vừa gửi", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  await section(page, "snap-points").getByRole("button", { name: "6 bình luận" }).click()
  const sheet = page.getByRole("dialog", { name: "6 bình luận" })
  await settled(sheet)
  const last = sheet.getByRole("listitem").last()
  await last.scrollIntoViewIfNeeded()
  await expect(last).toBeInViewport({ ratio: 1 })

  // Tên của sheet đổi theo số bình luận nên tìm ô nhập trong cả trang.
  const input = page.getByRole("textbox", { name: "Bình luận của bạn" })
  await input.press("Enter")
  await expect(sheet.getByRole("listitem")).toHaveCount(6)
  await input.fill("Tối nay mình gửi nhé.")
  await input.press("Enter")
  const after = page.getByRole("dialog", { name: "7 bình luận" })
  await expect(after.getByRole("listitem").first()).toContainText("Tối nay mình gửi nhé.")
  await expect(after.getByRole("listitem").first()).toBeInViewport({ ratio: 1 })
  await expect(input).toHaveValue("")
  await expect(input).toBeFocused()
})

for (const [width, side] of [
  [390, "bottom"],
  [1280, "right"],
] as const)
  test(`ví dụ không chặn trang, rộng ${width}: ngăn ở cạnh ${side}, vẫn điền được form phía sau`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 })
    await page.goto(PAGE)
    await page.waitForLoadState("networkidle")
    const part = section(page, "non-modal")
    await part.evaluate((el) => el.scrollIntoView({ block: "start", behavior: "instant" }))
    await part.getByRole("button", { name: "Cách điền" }).click()
    const guide = page.getByRole("dialog", { name: "Cách điền" })
    await expect(guide).toHaveAttribute("data-side", side)
    await expect(page.locator("[data-slot=drawer-overlay]")).toHaveCount(0)
    for (const name of ["Mã số thuế công ty", "Mã bưu chính"]) {
      const field = part.getByRole("textbox", { name })
      await field.click()
      await page.keyboard.type("12345")
      await expect(field).toHaveValue("12345")
    }
    await expect(guide).toBeVisible()
    await guide.getByRole("button", { name: "Close" }).click()
    await expect(guide).toHaveCount(0)
  })

test("drawer: thân chỉ có chữ thì nhận focus để cuộn bằng phím khi thiếu chỗ, đủ chỗ thì thôi", async ({ page }) => {
  await page.setViewportSize({ width: 393, height: 320 })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  await page.getByRole("button", { name: "Có ảnh", exact: true }).click()
  const sheet = page.getByRole("dialog", { name: "Đà Lạt tháng 12" })
  await settled(sheet)
  const body = sheet.locator("[data-slot=drawer-body]")
  expect(await body.evaluate((el) => el.scrollHeight - el.clientHeight)).toBeGreaterThan(1)
  await expect(body).toHaveAttribute("tabindex", "0")
  // Xoay máy, màn cao lên: hết cuộn nên bớt một điểm Tab.
  await page.setViewportSize({ width: 393, height: 852 })
  await expect.poll(() => body.evaluate((el) => el.scrollHeight - el.clientHeight)).toBe(0)
  await expect(body).not.toHaveAttribute("tabindex")
})
