import { expect, test } from "@playwright/test"

import { settled } from "./settled"

// Toast (docs/mapping/toast.md): cao, bo theo size Figma; hiện thật qua sonner; lỗi role alert; hành động không tự ẩn, bấm X đóng.

const PAGE = "/docs/components/toast"
const section = (page: import("@playwright/test").Page, id: string) => page.locator(`section[aria-labelledby="${id}"]`)
/** Phần tử trượt vào là thẻ li của sonner, không phải thẻ bên trong: chờ đúng phần tử đang chuyển động. */
const arrived = (card: import("@playwright/test").Locator) => settled(card.locator("xpath=ancestor-or-self::li"))

test("toast: đo theo Figma", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const m = await section(page, "size")
    .locator("[data-slot=toast]")
    .evaluateAll((els) => els.map((e) => [Math.round(e.getBoundingClientRect().height), getComputedStyle(e).borderTopLeftRadius]))
  expect(m[0]).toEqual([32, "8px"])
  expect(m[1]).toEqual([36, "8px"])
  expect(m[2][1]).toBe("12px")
  const icons = await section(page, "size")
    .locator("[data-slot=toast] > span[aria-hidden] svg")
    .evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().width)))
  expect(icons).toEqual([16, 20, 20])

  // Figma stroke inside: kiểu stroke cao bằng kiểu khác (viền không cộng thêm).
  const stroke = section(page, "variant").locator('[data-slot=toast][data-variant="stroke"]').first()
  const size = await stroke.getAttribute("data-size")
  expect(Math.round(await stroke.evaluate((e) => e.getBoundingClientRect().height))).toBe(size === "sm" ? 32 : 36)
  await expect(stroke).toHaveCSS("border-top-width", "0px")
  // Nền nhạt: nút X fg-primary như Figma (không phải fg-quaternary).
  const light = section(page, "variant").locator('[data-slot=toast][data-variant="light"] button').last()
  const fgPrimary = await page.evaluate(() => {
    const d = document.createElement("span")
    d.style.color = "var(--color-fg-primary)"
    document.body.append(d)
    const c = getComputedStyle(d).color
    d.remove()
    return c
  })
  await expect(light).toHaveCSS("color", fgPrimary)
})

test("toast: hiện, đọc, đóng", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const region = page.getByRole("region", { name: /Notifications/ })
  await page.getByRole("button", { name: "Toast mặc định" }).click()
  await expect(region.getByText("Đã lưu bản nháp")).toBeVisible()

  await page.getByRole("button", { name: "Lỗi có hành động" }).click()
  const err = region.getByRole("alert")
  await expect(err).toContainText("Không gửi được tệp")
  // Có hành động: không tự ẩn sau 5 giây.
  await page.waitForTimeout(5600)
  await expect(err).toBeVisible()
  await expect(region.getByText("Đã lưu bản nháp")).toHaveCount(0)
  await err.getByRole("button", { name: "Close notification" }).click()
  await expect(err).toHaveCount(0)
})

test("Toaster đặt trong khung có khe (gap) không chiếm chỗ, không nhốt toast dưới lớp nổi khác", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const toaster = page.locator("[data-slot=toaster]")
  await expect(toaster.getByRole("region")).toHaveCount(1)
  // Hàng nút của ví dụ có khe 8 và Toaster đứng đầu hàng: nút đầu vẫn sát mép trái.
  const row = toaster.locator("..")
  expect(await row.evaluate((el) => parseFloat(getComputedStyle(el).columnGap))).toBeGreaterThan(0)
  const button = row.getByRole("button").first()
  expect((await button.boundingBox())!.x).toBe((await row.boundingBox())!.x)
  // Có z-index là cả vùng thành một tầng riêng, toast nằm dưới hộp thoại.
  await expect(toaster).toHaveCSS("z-index", "auto")
})

test("toast: đóng một toast khi còn toast khác thì focus về nút đã bấm; trang có thanh ở đáy thì toast nằm phía trên thanh", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const region = page.getByRole("region", { name: /Notifications/ })
  const trigger = page.getByRole("button", { name: "Lỗi có hành động" })
  await trigger.focus()
  await page.keyboard.press("Enter")
  await page.keyboard.press("Enter")
  const errors = region.getByRole("alert")
  await expect(errors).toHaveCount(2)
  await page.keyboard.press("Alt+t")
  const close = errors.first().getByRole("button", { name: "Close notification" })
  await close.focus()
  await page.keyboard.press("Enter")
  await expect(errors).toHaveCount(1)
  await expect(trigger).toBeFocused()

  const list = page.locator("[data-sonner-toaster]")
  await expect(list).toHaveCSS("bottom", "24px")
  await page.evaluate(() => document.documentElement.style.setProperty("--toast-inset-bottom", "72px"))
  await expect(list).toHaveCSS("bottom", "96px")
})

test("notification: rộng 400, nút X cách góc 8, icon outline cách chữ 8, avatar cách 16; lỗi là role alert", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto("/docs/components/toast")
  await page.waitForLoadState("networkidle")
  const cards = page.locator("[data-slot=notification-examples] [data-slot=notification]")
  const geo = await cards.evaluateAll((els) =>
    els.map((e) => {
      const box = e.getBoundingClientRect()
      const close = e.querySelector("[aria-label='Close notification']")!.getBoundingClientRect()
      const media = (e.firstElementChild as HTMLElement).getBoundingClientRect()
      const text = e.querySelector("[data-slot=notification-title]")!.getBoundingClientRect()
      return { w: box.width, close: [box.right - close.right, close.top - box.top], gap: Math.round(text.left - media.right) }
    })
  )
  expect(geo[0]).toEqual({ w: 400, close: [8, 8], gap: 8 })
  expect(geo[2].gap).toBe(16)
  await expect(cards.nth(1)).toHaveAttribute("role", "alert")
})

test("snackbar: cao 48 (hai dòng 68), bo 4, nút cao 48, X có tên; hiện thật qua toast.snackbar", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const bars = section(page, "snackbar").locator("[data-slot=snackbar]")
  const geo = await bars.evaluateAll((els) =>
    els.map((e) => [Math.round(e.getBoundingClientRect().height), getComputedStyle(e).borderTopLeftRadius]),
  )
  expect(geo[0]).toEqual([48, "4px"])
  expect(geo[1][0]).toBe(68)
  expect(geo[2]).toEqual([48, "4px"])
  const action = bars.first().getByRole("button", { name: "Action" })
  expect(Math.round(await action.evaluate((e) => e.getBoundingClientRect().height))).toBe(48)
  await expect(bars.nth(1).getByRole("button", { name: "Close" })).toBeVisible()

  await page.getByRole("button", { name: "Snackbar" }).click()
  const region = page.getByRole("region", { name: /Notifications/ })
  await expect(region.getByText("Đã xoá 1 thư")).toBeVisible()
  await region.getByRole("button", { name: "Undo" }).click()
  await expect(region.getByText("Đã xoá 1 thư")).toHaveCount(0)
})

test("notification có ảnh: thẻ rộng thì ảnh 160 cao hết thẻ bên trái, thẻ hẹp thì ảnh cao 160 dưới chữ", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const cards = page.locator("[data-slot=notification-image-examples] [data-slot=notification]")
  await expect(cards).toHaveCount(2)
  const geo = await cards.evaluateAll((els) =>
    els.map((card) => {
      const box = card.getBoundingClientRect()
      const at = (selector: string) => {
        const el = card.querySelector(selector)!
        const r = el.getBoundingClientRect()
        return { x: Math.round(r.x - box.x), y: Math.round(r.y - box.y), w: Math.round(r.width), h: Math.round(r.height), bottom: Math.round(r.bottom - box.y) }
      }
      const picture = at("[data-slot=notification-image]")
      const img = at("[data-slot=notification-image] img")
      return {
        card: [Math.round(box.width), Math.round(box.height)],
        picture: [picture.x, picture.y, picture.w, picture.h],
        // Ảnh phủ kín khung, không để hở và không méo (object-cover).
        filled: img.w === picture.w && img.h === picture.h && getComputedStyle(card.querySelector("img")!).objectFit === "cover",
        radius: getComputedStyle(card.querySelector("[data-slot=notification-image]")!).borderRadius,
        titleAt: [at("[data-slot=notification-title]").x, at("[data-slot=notification-title]").y],
        textToPicture: picture.y - at("[data-slot=notification-description]").bottom,
        actionsAfter: at("a, button").y - Math.max(at("[data-slot=notification-description]").bottom, picture.y > 0 ? picture.bottom : 0),
      }
    })
  )
  // Figma 1135:618 type=image: desktop 496 × 128, ảnh 160 × 128, đệm chữ 20 · 16, hành động cách chữ 12.
  expect(geo[0]).toEqual({
    card: [496, 128],
    picture: [0, 0, 160, 128],
    filled: true,
    radius: "12px 0px 0px 12px",
    titleAt: [180, 16],
    textToPicture: expect.any(Number),
    actionsAfter: 12,
  })
  // mobile 377 × 308: đệm 16, chữ, ảnh 345 × 160 bo 6, hành động cách nhau 16.
  expect(geo[1]).toEqual({
    card: [377, 308],
    picture: [16, 96, 345, 160],
    filled: true,
    radius: "6px",
    titleAt: [16, 16],
    textToPicture: 16,
    actionsAfter: 16,
  })
})

test("notification có ảnh trong Toaster: máy tính rộng 496 sát góc phải, điện thoại rộng bằng màn hình và nằm gọn trong màn", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  await page.getByRole("button", { name: "Notification có ảnh" }).click()
  const card = page.getByRole("region", { name: /Notifications/ }).locator("[data-slot=notification]")
  await arrived(card)
  const wide = (await card.boundingBox())!
  expect([Math.round(wide.width), Math.round(1280 - wide.x - wide.width), Math.round(900 - wide.y - wide.height)]).toEqual([496, 24, 24])

  await page.setViewportSize({ width: 393, height: 852 })
  await arrived(card)
  // Khoảng cách tới đáy đổi có chuyển động (24 xuống 16).
  await expect
    .poll(async () => {
      const phone = (await card.boundingBox())!
      return [Math.round(phone.x), Math.round(phone.width), Math.round(852 - phone.y - phone.height)]
    })
    .toEqual([16, 361, 16])
  const picture = (await card.locator("[data-slot=notification-image]").boundingBox())!
  expect([Math.round(picture.width), Math.round(picture.height)]).toEqual([329, 160])
})

test("chồng toast: thông báo cao, rộng nằm sau toast nhỏ thì chỉ ló mép, rê chuột vào thì hiện đủ", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const region = page.getByRole("region", { name: /Notifications/ })
  await page.getByRole("button", { name: "Notification có ảnh" }).click()
  await arrived(region.locator("[data-slot=notification]"))
  await page.getByRole("button", { name: "Thành công" }).click()
  await page.mouse.move(5, 5)
  const front = region.locator("[data-front=true]")
  const back = region.locator("[data-slot=notification]")
  await expect(front).toContainText("Đã gửi lời mời")
  await arrived(front)
  await arrived(back)

  /** Toast nào đang ở điểm này (elementFromPoint tính cả phần bị cắt), theo data-slot của thẻ. */
  const at = (x: number, y: number) =>
    page.evaluate(([x, y]) => document.elementFromPoint(x, y)?.closest("[data-slot=toast], [data-slot=notification]")?.getAttribute("data-slot") ?? null, [x, y])
  const f = (await front.boundingBox())!
  const b = (await back.boundingBox())!
  // Không lòi ra dưới toast trên cùng, ló phía trên khoảng 8, nội dung đã phủ kín.
  expect(b.y + b.height).toBeLessThanOrEqual(f.y + f.height)
  expect(f.y - b.y).toBeGreaterThan(5)
  await expect.poll(() => back.evaluate((el) => getComputedStyle(el, "::after").opacity)).toBe("1")
  // Phần rộng hơn toast trên cùng bị cắt; giữa mép ló ra vẫn thấy.
  expect(await at(f.x + f.width / 2, f.y - 4)).toBe("notification")
  expect(await at(f.x - 20, f.y + f.height / 2)).toBeNull()

  await page.mouse.move(f.x + 40, f.y + f.height / 2)
  await expect.poll(() => back.evaluate((el) => getComputedStyle(el, "::after").opacity)).toBe("0")
  await arrived(back)
  const open = (await back.boundingBox())!
  expect([Math.round(open.width), Math.round(open.height)]).toEqual([496, Math.round(await back.evaluate((el) => el.scrollHeight))])
  expect(Math.round((await front.boundingBox())!.y - open.y - open.height)).toBe(8)
  expect(await at(open.x + 20, open.y + open.height / 2)).toBe("notification")

  // Toast trên cùng cũng rộng thì không cắt.
  await page.mouse.move(5, 5)
  await page.getByRole("button", { name: "Notification có ảnh" }).click()
  await page.mouse.move(5, 5)
  await arrived(front)
  const wide = (await front.boundingBox())!
  expect(Math.round(wide.width)).toBe(496)
  await arrived(region.locator("[data-slot=notification]").last())
  await expect(region.locator("[data-sonner-toast]")).toHaveCount(3)
  const last = region.locator("[data-sonner-toast]").last()
  const l = (await last.boundingBox())!
  expect(await at(l.x + 20, l.y + 3)).toBe("notification")
})

test("toast: đi bằng phím Tab vào toast thì chồng mở ra, không tự ẩn; Esc trả focus về chỗ cũ rồi mới đếm giờ tiếp", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.clock.install()
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const region = page.getByRole("region", { name: /Notifications/ })
  const toasts = region.locator("[data-sonner-toast]")
  const trigger = page.getByRole("button", { name: "Toast mặc định" })
  await trigger.focus()
  await page.keyboard.press("Enter")
  await expect(toasts).toHaveCount(1)
  await page.keyboard.press("Enter")
  await expect(toasts).toHaveCount(2)

  // Toaster đứng trước nút trong trang: Shift+Tab tới nút X của toast cũ nhất, đang nằm sau.
  await page.keyboard.press("Shift+Tab")
  const close = toasts.last().getByRole("button", { name: "Close notification" })
  await expect(close).toBeFocused()
  await expect(toasts.last()).toHaveAttribute("data-expanded", "true")
  await arrived(toasts.last())
  // Nút đang focus không bị toast khác che.
  expect(
    await close.evaluate((el) => {
      const r = el.getBoundingClientRect()
      return el.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2))
    })
  ).toBe(true)
  await page.clock.runFor(20_000)
  await expect(toasts).toHaveCount(2)
  await expect(close).toBeFocused()

  await page.keyboard.press("Escape")
  await expect(trigger).toBeFocused()
  await expect(toasts.last()).toHaveAttribute("data-expanded", "false")
  await page.clock.runFor(6_000)
  await expect(toasts).toHaveCount(0)
})
