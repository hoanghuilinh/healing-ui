import { expect, test } from "@playwright/test"

import { ready } from "./hydrated"

const section = (page: import("@playwright/test").Page, id: string) =>
  page.locator(`section[aria-labelledby="${id}"]`)

test("carousel dọc: ↓ chuyển slide, nút lên xuống", async ({ page }) => {
  await page.goto("/docs/components/carousel")
  await ready(page)
  const root = section(page, "vertical").locator("[data-slot=carousel]")
  await expect(root).toHaveAttribute("data-orientation", "vertical")
  const vp = root.locator("[data-slot=carousel-content]")
  await vp.focus()
  await page.keyboard.press("ArrowDown")
  await expect.poll(() => vp.evaluate((e) => e.scrollTop)).toBeGreaterThan(100)
  await expect(root.getByRole("button", { name: "Previous slide" })).not.toHaveAttribute("aria-disabled")
  const prev = await root.getByRole("button", { name: "Previous slide" }).boundingBox()
  const next = await root.getByRole("button", { name: "Next slide" }).boundingBox()
  expect(next!.y).toBeGreaterThan(prev!.y + 100)
})

test("carousel tự chạy: chuyển sau thời gian, dừng bằng nút, aria-live off khi chạy", async ({ page }) => {
  await page.clock.install()
  await page.goto("/docs/components/carousel")
  await ready(page)
  const root = section(page, "autoplay").locator("[data-slot=carousel]")
  await root.scrollIntoViewIfNeeded()
  await page.mouse.move(0, 0)
  const toggle = root.getByRole("button", { name: "Stop slide rotation" })
  await expect(toggle).toBeVisible()
  await expect(root.locator("[aria-live]")).toHaveAttribute("aria-live", "off")
  await page.clock.runFor(6500)
  await expect(root.getByRole("button", { name: "Go to slide 2" })).toHaveAttribute("aria-current", "true")

  // Bấm dừng: không chuyển nữa (focus vẫn ở nút, nút đổi tên).
  await toggle.click()
  await expect(root.getByRole("button", { name: "Start slide rotation" })).toBeVisible()
  await page.mouse.move(0, 0)
  await page.clock.runFor(13000)
  await expect(root.getByRole("button", { name: "Go to slide 2" })).toHaveAttribute("aria-current", "true")
})

test("carousel tự chạy: giảm chuyển động thì không chạy", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/docs/components/carousel")
  await ready(page)
  const root = section(page, "autoplay").locator("[data-slot=carousel]")
  await expect(root.getByRole("button", { name: "Start slide rotation" })).toBeVisible()
})

test("carousel tự chạy: đang vuốt thì chưa chuyển, nhấc tay thì chờ lại đủ một nhịp", async ({ page }) => {
  await page.clock.install()
  await page.goto("/docs/components/carousel")
  await ready(page)
  const root = section(page, "autoplay").locator("[data-slot=carousel]")
  await root.scrollIntoViewIfNeeded()
  await page.mouse.move(0, 0)
  // Đếm lần khung tự cuộn: hình trượt theo giờ thật nên chấm đang xem đổi muộn hơn đồng hồ giả.
  const view = root.locator("[data-slot=carousel-content]")
  await view.evaluate((el) => {
    const go = el.scrollTo.bind(el) as (options?: ScrollToOptions) => void
    el.scrollTo = ((options?: ScrollToOptions) => {
      el.dataset.moves = String(Number(el.dataset.moves ?? 0) + 1)
      go(options)
    }) as typeof el.scrollTo
  })
  const moves = () => view.evaluate((el) => Number(el.dataset.moves ?? 0))
  // Firefox, WebKit trên máy tính không tự tạo được TouchEvent: gửi sự kiện thường kèm danh sách ngón tay còn đặt trên màn hình.
  const touch = (type: "touchstart" | "touchend" | "touchcancel", on: ("khung" | "ngoài")[]) =>
    root.locator("[data-slot=carousel-item]").first().evaluate(
      (item, [type, on]) => {
        const touches = on.map((where) => ({ target: where === "khung" ? item : document.body }))
        item.dispatchEvent(Object.assign(new Event(type, { bubbles: true }), { touches }))
      },
      [type, on] as const
    )

  await touch("touchstart", ["khung"])
  await page.clock.pauseAt(Date.now() + 60_000)
  expect(await moves()).toBe(0)

  // Hai ngón, nhấc một: vẫn còn tay trên khung.
  await touch("touchstart", ["khung", "khung"])
  await touch("touchend", ["khung"])
  await page.clock.runFor(20_000)
  expect(await moves()).toBe(0)

  // Nhấc hết (ngón còn lại nằm chỗ khác trên trang): đếm lại từ đầu, không chuyển ngay.
  await touch("touchend", ["ngoài"])
  await page.clock.runFor(5900)
  expect(await moves()).toBe(0)
  await page.clock.runFor(200)
  expect(await moves()).toBe(1)

  // Trình duyệt giành lấy cú vuốt thì gửi touchcancel.
  await page.clock.resume()
  await expect(root.getByRole("button", { name: "Go to slide 2" })).toHaveAttribute("aria-current", "true")
  await touch("touchstart", ["khung"])
  await touch("touchcancel", [])
  await page.clock.runFor(6500)
  expect(await moves()).toBe(2)
})
