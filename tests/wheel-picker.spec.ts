import { expect, test, type Locator, type Page } from "@playwright/test"

import { ready } from "./hydrated"
import { holdClock } from "./page-clock"

test("Wheel picker: spinbutton, phím, bấm hàng lân cận", async ({ page }) => {
  await page.goto("/docs/components/wheel-picker")
  await ready(page)
  const time = page.getByRole("group", { name: "Time" })
  expect((await time.boundingBox())!.height).toBe(176)
  const hour = time.getByRole("spinbutton", { name: "Hour" })
  await expect(hour).toHaveAttribute("aria-valuetext", "10")
  await hour.focus()
  await page.keyboard.press("ArrowDown")
  await expect(hour).toHaveAttribute("aria-valuetext", "11")
  await page.keyboard.press("PageUp")
  await expect(hour).toHaveAttribute("aria-valuetext", "6")
  await page.keyboard.press("End")
  await expect(hour).toHaveAttribute("aria-valuetext", "12")
  const minute = time.getByRole("spinbutton", { name: "Minute" })
  const box = (await minute.boundingBox())!
  await page.mouse.click(box.x + box.width / 2, box.y + 16)
  await expect(minute).toHaveAttribute("aria-valuetext", "28")
  await expect(page.getByText("Đã chọn 12:28 AM")).toBeVisible()
  const period = time.getByRole("spinbutton", { name: "Period" })
  await period.focus()
  await page.keyboard.press("ArrowDown")
  await expect(period).toHaveAttribute("aria-valuetext", "PM")
})

test("Wheel picker: lăn chuột đổi từng nấc, trang không cuộn theo; chỉ kéo bằng nút chính", async ({ page }) => {
  await page.goto("/docs/components/wheel-picker")
  await ready(page)
  const hour = page.getByRole("group", { name: "Time" }).getByRole("spinbutton", { name: "Hour" })
  await hour.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }))
  const scrollY = await page.evaluate(() => window.scrollY)
  const box = (await hour.boundingBox())!
  const x = box.x + box.width / 2
  const y = box.y + box.height / 2
  await page.mouse.move(x, y)
  await page.mouse.wheel(0, 40)
  await expect(hour).toHaveAttribute("aria-valuetext", "11")
  await page.mouse.wheel(0, -40)
  await expect(hour).toHaveAttribute("aria-valuetext", "10")
  // Ở đầu cột vẫn không cuộn trang.
  await hour.focus()
  await page.keyboard.press("Home")
  await page.mouse.wheel(0, -120)
  await page.waitForTimeout(400)
  await expect(hour).toHaveAttribute("aria-valuetext", "1")
  expect(await page.evaluate(() => window.scrollY)).toBe(scrollY)

  await page.mouse.down({ button: "right" })
  await page.mouse.move(x, y - 64, { steps: 4 })
  await page.mouse.up({ button: "right" })
  await expect(hour).toHaveAttribute("aria-valuetext", "1")
  await page.mouse.move(x, y)
  await page.mouse.down()
  await page.mouse.move(x, y - 64, { steps: 4 })
  // Giữ yên rồi mới buông: dừng đúng hàng ở chỗ kéo tới.
  await page.waitForTimeout(200)
  await page.mouse.up()
  await expect(hour).toHaveAttribute("aria-valuetext", "3")
})

/** Cột Minute (00 đến 59, đang 30) của mẫu Time, nằm giữa màn hình; tâm cột để kéo. */
async function minuteColumn(page: Page) {
  await page.goto("/docs/components/wheel-picker")
  await ready(page)
  const wheel = page.getByRole("group", { name: "Time" })
  const minute = wheel.getByRole("spinbutton", { name: "Minute" })
  await minute.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }))
  const box = (await minute.boundingBox())!
  return { wheel, minute, x: box.x + box.width / 2, y: box.y + box.height / 2 }
}
/** Đang giữ chuột: kéo tiếp tới `to` trong 64 ms rồi buông. Mốc giờ tự đặt, nên đà lúc buông không tuỳ máy nhanh hay chậm. */
async function flick(page: Page, x: number, from: number, to: number) {
  // Cột tính đà theo 100 ms cuối: lần dời chuột trước đó phải nằm ngoài khoảng này.
  await page.waitForTimeout(120)
  const cdp = await page.context().newCDPSession(page)
  const start = Date.now() / 1000
  const send = (type: "mouseMoved" | "mouseReleased", step: number) =>
    cdp.send("Input.dispatchMouseEvent", {
      type,
      x,
      y: from + ((to - from) * step) / 4,
      button: "left",
      buttons: type === "mouseMoved" ? 1 : 0,
      clickCount: 1,
      timestamp: start + step * 0.016,
    })
  for (const step of [1, 2, 3, 4]) await send("mouseMoved", step)
  await send("mouseReleased", 4)
}
/** Đứng yên: không còn lớp đang dời, và chữ ở hàng giữa đúng là giá trị. */
async function still(column: Locator) {
  await expect(column.locator("[style*=transform]")).toHaveCount(0)
  await expect(column.locator("div:not([aria-hidden]):not(:has(div))")).toHaveText((await column.getAttribute("aria-valuetext"))!)
}

test("Wheel picker: cột đi theo tay từng px", async ({ page }) => {
  const { minute, x, y } = await minuteColumn(page)
  await page.mouse.move(x, y)
  await page.mouse.down()
  // 4 px đầu để phân biệt bấm và kéo; từ đó cột đi đúng bằng tay. Hàng cao 32 px: chưa quá nửa hàng thì 30 vẫn là giá trị.
  const row = minute.getByText("30", { exact: true })
  const up = async () => {
    const box = (await row.boundingBox())!
    return Math.round(y - (box.y + box.height / 2))
  }
  await page.mouse.move(x, y - 4)
  await page.mouse.move(x, y - 16)
  await expect.poll(up).toBe(12)
  await page.mouse.move(x, y - 10)
  await expect.poll(up).toBe(6)
  await expect(minute).toHaveAttribute("aria-valuetext", "30")
  // Cột tính đà theo 100 ms cuối: đứng tay lâu hơn thế rồi buông thì cột không trôi.
  await page.waitForTimeout(120)
  await page.mouse.up()
  await still(minute)
  await expect(minute).toHaveAttribute("aria-valuetext", "30")
})

test("Wheel picker: hất tay thì cột trôi tiếp rồi dừng đúng hàng", { tag: "@chromium" }, async ({ page }) => {
  const { minute, x, y } = await minuteColumn(page)
  await page.mouse.move(x, y)
  await page.mouse.down()
  await page.mouse.move(x, y - 10, { steps: 2 })
  await flick(page, x, y - 10, y - 80)
  await expect.poll(async () => Number(await minute.getAttribute("aria-valuetext"))).toBeGreaterThan(36)
  await still(minute)
})

test("Wheel picker: chạm vào cột đang trôi là giữ nó lại", async ({ page }) => {
  const { minute, x, y } = await holdClock(page, () => minuteColumn(page))
  const gliding = () => minute.locator("[style*=transform]").count()
  await page.mouse.move(x, y)
  await page.mouse.down()
  for (const pulled of [20, 40]) {
    await page.clock.runFor(16)
    await page.mouse.move(x, y - pulled)
  }
  await page.mouse.up()
  // Vừa trôi được ba khung hình thì chạm vào.
  await page.clock.runFor(48)
  expect(await gliding()).toBeGreaterThan(0)
  await page.mouse.down()
  const caught = await minute.getAttribute("aria-valuetext")
  await page.clock.runFor(1000)
  await expect(minute).toHaveAttribute("aria-valuetext", caught!)
  await page.mouse.up()
  await page.clock.runFor(1000)
  await still(minute)
  await expect(minute).toHaveAttribute("aria-valuetext", caught!)
})

test("Wheel picker: đang trôi thì vẽ xong ngay trong từng khung hình, nên chạm vào lúc nào cũng giữ đúng chỗ đang thấy", async ({ page }) => {
  // Trang đếm giờ chậm 4 lần: cột có khi chỉ trôi 180 ms, máy chậm đã trôi xong mà chưa kịp vẽ chỗ nào giữa đường.
  await page.addInitScript(() => {
    const now = performance.now.bind(performance)
    const frame = window.requestAnimationFrame.bind(window)
    performance.now = () => now() / 4
    window.requestAnimationFrame = (draw) => frame((time) => draw(time / 4))
  })
  const { minute, x, y } = await minuteColumn(page)
  /** Ghi hình cột ở mỗi khung hình: `before` ghi trước lúc component vẽ khung đó, `after` (bắt đầu ngay trong sự kiện buông tay) ghi sau lúc vẽ. */
  const films = await minute.evaluateHandle((el) => {
    const film = () => {
      const seen = new Map<number, string>()
      requestAnimationFrame(function look(now) {
        const moved = el.querySelector<HTMLElement>("[style*=transform]")
        seen.set(now, `${el.getAttribute("aria-valuetext")} ${moved?.style.transform}`)
        requestAnimationFrame(look)
      })
      return seen
    }
    const films = { before: film(), after: new Map<number, string>() }
    window.addEventListener("pointerup", () => void (films.after = film()), { once: true })
    return films
  })
  await page.mouse.move(x, y)
  await page.mouse.down()
  await page.mouse.move(x, y - 40, { steps: 2 })
  await page.mouse.up()
  await still(minute)
  const { places, late } = await films.evaluate(({ before, after }) => {
    const drawn = [...after]
    return {
      places: new Set(after.values()).size,
      late: drawn.filter(([, place], i) => {
        const next = before.get(drawn[i + 1]?.[0] ?? 0)
        return next !== undefined && next !== place
      }),
    }
  })
  expect(places).toBeGreaterThan(4)
  expect(late.slice(0, 3)).toEqual([])
})

test("Wheel picker: kéo quá đầu, quá cuối vẫn dừng ở giá trị đầu, cuối", async ({ page }) => {
  const { minute, x, y } = await minuteColumn(page)
  await minute.focus()
  for (const [key, dy, value] of [["Home", 90, "00"], ["End", -90, "59"]] as const) {
    await page.keyboard.press(key)
    await still(minute)
    await page.mouse.move(x, y)
    await page.mouse.down()
    await page.mouse.move(x, y + dy, { steps: 3 })
    await expect(minute).toHaveAttribute("aria-valuetext", value)
    // Cột nhích theo tay cho biết đã hết, nhiều nhất một hàng (32 px).
    const row = (await minute.locator(`[data-label="${value}"]`).boundingBox())!
    const pulled = Math.abs(row.y + row.height / 2 - y)
    expect(pulled).toBeGreaterThan(8)
    expect(pulled).toBeLessThanOrEqual(32)
    await page.mouse.up()
    await still(minute)
    await expect(minute).toHaveAttribute("aria-valuetext", value)
  }
})

test("Wheel picker: bấm khoảng trống bên cạnh cột tính cho cột gần nhất", async ({ page }) => {
  const { wheel, y } = await minuteColumn(page)
  const box = (await wheel.boundingBox())!
  await page.mouse.click(box.x + 6, y + 32)
  await expect(wheel.getByRole("spinbutton", { name: "Hour" })).toHaveAttribute("aria-valuetext", "11")
  await page.mouse.click(box.x + box.width - 6, y + 32)
  await expect(wheel.getByRole("spinbutton", { name: "Period" })).toHaveAttribute("aria-valuetext", "PM")
  await expect(wheel.getByRole("spinbutton", { name: "Minute" })).toHaveAttribute("aria-valuetext", "30")
})

test("Wheel picker: giảm chuyển động thì không trượt, không trôi", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  const { minute, x, y } = await minuteColumn(page)
  await minute.focus()
  await page.keyboard.press("ArrowDown")
  expect(await minute.locator("[style*=transform]").count()).toBe(0)
  await page.mouse.move(x, y)
  await page.mouse.down()
  await page.mouse.move(x, y - 68, { steps: 3 })
  await page.mouse.up()
  await expect(minute).toHaveAttribute("aria-valuetext", "33")
  await page.waitForTimeout(300)
  await expect(minute).toHaveAttribute("aria-valuetext", "33")
  await still(minute)
})

test("Wheel picker: giá trị viết khác chiều trang thì dấu ba chấm đứng ở cuối chữ, không che phần đầu", async ({ page }) => {
  await page.goto("/docs/components/wheel-picker")
  await ready(page)
  const period = page.getByRole("group", { name: "Time" }).getByRole("spinbutton", { name: "Period" })
  const value = period.getByText("AM", { exact: true }).filter({ visible: true })
  await expect(value).toHaveCSS("direction", "ltr")
  // Dấu ba chấm đứng theo direction của khung chữ, ở mọi trình duyệt.
  await value.evaluate((el) => (el.firstChild!.nodeValue = "قبل الظهر"))
  await expect(period.getByText("قبل الظهر").filter({ visible: true })).toHaveCSS("direction", "rtl")
})
