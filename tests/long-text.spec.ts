import { expect, test, type Page } from "@playwright/test"

import { seconds } from "./hard-mode"
import { ready } from "./hydrated"
import { measureCases, measureLongText } from "./long-text"
import { settled } from "./settled"

// Người dùng thật gõ tên dài, dịch giao diện sang tiếng Việt, phóng to chữ. Ba trang /review/long-text đặt mọi component có chữ
// vào khung hẹp với hai loại chữ: một câu dài và một từ dài không ngắt được (địa chỉ email). Chữ dài thì phải xuống dòng hoặc có
// dấu ba chấm; không được lòi khỏi khung, bị cắt ngang, đè lên chữ khác hay bóp nhãn bên cạnh.

async function open(page: Page, path: string, width: number) {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.setViewportSize({ width, height: 900 })
  await page.goto(path)
  await ready(page)
  await page.evaluate(() => document.fonts.ready)
}

/** Biểu đồ đo khung rồi mới vẽ. Chưa vẽ thì chưa có chữ nào để sai, nên phải chờ đủ chữ và số chữ đứng yên. */
async function drawn(page: Page, least: number) {
  let before = -1
  await expect
    .poll(
      async () => {
        const now = await page.locator("svg text").count()
        const still = now === before && now >= least
        before = now
        return still || now
      },
      { intervals: [400], timeout: 15_000 }
    )
    .toBe(true)
}

// Mỗi mục: đường dẫn, bề rộng màn, số ô mẫu và số chữ trong biểu đồ ít nhất phải có (đếm thiếu nghĩa là trang vỡ hoặc
// chưa vẽ xong chứ không phải hết lỗi).
const PAGES = [
  ["/review/long-text", 1360, 190, 0],
  ["/review/long-text", 320, 190, 0],
  ["/review/long-text/wide", 1360, 80, 140],
  ["/review/long-text/wide", 768, 80, 140],
  ["/review/long-text/wide", 390, 80, 140],
] as const

for (const [path, width, least, texts] of PAGES) {
  test(`chữ dài không vỡ component: ${path} ở ${width} px`, async ({
    page,
  }) => {
    test.setTimeout(seconds(60))
    await open(page, path, width)
    await drawn(page, texts)
    // Nhãn trục còn sắp lại sau lần vẽ đầu nên đo lại tới khi yên.
    await expect
      .poll(async () => (await measureCases(page)).errors, { timeout: 15_000 })
      .toEqual([])
    expect((await measureCases(page)).count).toBeGreaterThanOrEqual(least)
  })
}

// content-label chạy được trên máy chủ nên gắn sự kiện theo cách khác (lib/one-line).
for (const name of ["button", "content-label"])
  test(`nhãn bị cắt thì rê chuột vào đọc được đủ: ${name}`, async ({
    page,
  }) => {
    const sentence = "Xuất báo cáo doanh thu theo khu vực và tháng"
    await open(page, "/review/long-text", 1360)
    const frame = page.locator(`[data-case="sentence/${name}"] [data-frame]`)
    const label = frame.getByText(sentence).first()
    const told = frame.locator("[title]")
    await label.hover()
    await expect(told).toHaveAttribute("title", sentence)
    // Chữ còn đổi được, nên chuột rời đi là gỡ.
    await page.mouse.move(0, 0)
    await expect(told).toHaveCount(0)
    // Khung rộng ra, chữ thấy hết: không nhắc lại lần nữa.
    await frame.evaluate((el) => (el.style.width = "600px"))
    await label.hover()
    await expect(told).toHaveCount(0)
    // Nơi dùng đã đặt title riêng thì giữ nguyên.
    await page.mouse.move(0, 0)
    await frame.evaluate((el) => {
      el.style.width = ""
      el.setAttribute("title", "Báo cáo")
    })
    await label.hover()
    await expect(told).toHaveCount(0)
    await page.mouse.move(0, 0)
    await expect(frame).toHaveAttribute("title", "Báo cáo")
  })

test("thông báo tự ẩn, banner nhỏ trên điện thoại: câu dài mấy cũng hiện đủ", async ({
  page,
}) => {
  // Chạm thì không có cách nào đọc phần bị cắt, thông báo ẩn rồi là hết. Trả về số px chữ còn khuất.
  const hidden = (el: Element) => {
    el.textContent = `${el.textContent} `.repeat(6)
    let most = 0
    for (
      let box: Element | null = el;
      box && !box.matches("[data-frame], [data-demo]");
      box = box.parentElement
    )
      if (getComputedStyle(box).display !== "inline")
        most = Math.max(
          most,
          box.scrollHeight - box.clientHeight,
          box.scrollWidth - box.clientWidth
        )
    return most
  }
  await open(page, "/review/long-text", 1360)
  for (const name of ["toast-md", "toast-lg", "snackbar", "notification"]) {
    const frame = page.locator(`[data-case="sentence/${name}"] [data-frame]`)
    const text = frame.getByText("Xuất báo cáo doanh thu").first()
    expect(await text.evaluate(hidden), name).toBeLessThanOrEqual(1)
  }
  await open(page, "/docs/components/alert", 390)
  const banner = page.locator("[data-layout=banner][data-size=sm]").first()
  await banner.evaluate((el) => el.parentElement!.setAttribute("data-demo", ""))
  const title = banner.locator("[data-slot=alert-title]")
  expect(await title.evaluate(hidden)).toBeLessThanOrEqual(1)
})

for (const width of [1360, 320])
  for (const kind of ["sentence", "word"])
    test(`chữ dài không vỡ khung nổi (${kind}) ở ${width} px`, async ({
      page,
    }) => {
      test.setTimeout(seconds(120))
      await open(page, "/review/long-text/popups", width)
      const cases = page.locator(`[data-text=${kind}] [data-case]`)
      const names = await cases.evaluateAll((els) =>
        els.map((e) => [e.dataset.case!, e.dataset.how!])
      )
      expect(names.length).toBeGreaterThanOrEqual(20)
      const popup = page.locator(
        "[data-popup]:visible, [data-slot=tour]:visible"
      )
      const errors: string[] = []
      for (const [name, how] of names) {
        const trigger = page.locator(`[data-case="${name}"] [data-open]`)
        if (how === "hover") {
          await page.mouse.move(0, 0)
          await trigger.hover()
        } else
          await trigger.click({ button: how === "context" ? "right" : "left" })
        await expect(popup.first(), name).toBeVisible()
        await settled(popup.first())
        // Khung nổi còn đổi cỡ vài khung hình: đo lại tới khi yên, hết giờ thì giữ lỗi cuối.
        let bad: string[] = []
        await expect
          .poll(
            async () =>
              (bad = (
                await Promise.all(
                  (await popup.all()).map((p) => p.evaluate(measureLongText))
                )
              ).flat()),
            {
              timeout: 3000,
            }
          )
          .toEqual([])
          .catch(() => undefined)
        errors.push(...bad.map((e) => `${name}: ${e}`))
        for (const p of await popup.all()) {
          const box = await p.boundingBox()
          if (box && (box.x < -0.5 || box.x + box.width > width + 0.5))
            errors.push(`${name}: khung ra ngoài màn hình`)
        }
        // Menu con, tooltip: Escape đóng từng lớp, khung mở bằng trỏ chuột đóng khi chuột rời đi.
        await expect(async () => {
          await page.keyboard.press("Escape")
          await page.mouse.move(0, 0)
          await expect(popup).toHaveCount(0, { timeout: 500 })
        }).toPass({ timeout: 5000 })
      }
      expect(errors).toEqual([])
    })
