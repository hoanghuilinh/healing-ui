import { expect, test, type Page } from "@playwright/test"

import { ready } from "./hydrated"
import { PAGES } from "./pages"
import { settled } from "./settled"

// "Hôm nay" và giờ hiện tại là của người xem. HTML từ máy chủ không đoán ngày: phần đã biết vẽ đủ và dùng được ngay, phần theo hôm nay
// để trống đúng cỡ, trang chạy thì hiện theo máy người xem. Trang thử /review/today dùng các component mà không truyền today, now.

const REVIEW = "/review/today"
/** Một tuần đã chọn sẵn, đúng tuần của ngày mà component dùng để vẽ khung (1/1/2026): không được đọc thành "This week". */
const HOLIDAYS = "Dec 29, 2025 – Jan 4, 2026"
/** 18 giờ 30 giờ quốc tế ngày 8/10: ở Việt Nam đã là 1 giờ 30 ngày 9. */
const EVENING = "2026-10-08T18:30:00Z"

const part = (page: Page, name: string) =>
  page.getByRole("region", { name, exact: true })
const today = (page: Page, name: string) =>
  part(page, name).locator("[aria-current=date]")

async function open(page: Page, time: string | Date) {
  await page.clock.install({ time: new Date(time) })
  await page.goto(REVIEW)
  await ready(page)
  await expect(today(page, "Calendar")).toBeVisible()
}

test("không trang nào chừa chỗ trống trong HTML để máy chủ gửi sau", async ({
  request,
}) => {
  const holes: string[] = []
  const left = [...PAGES]
  await Promise.all(
    Array.from({ length: 8 }, async () => {
      for (let path = left.pop(); path; path = left.pop()) {
        const response = await request.get(path)
        expect(response.ok(), path).toBe(true)
        if ((await response.text()).includes('<template id="B:'))
          holes.push(path)
      }
    })
  )
  expect(holes).toEqual([])
})

test.describe("HTML từ máy chủ", () => {
  test.use({ javaScriptEnabled: false })

  test("nút chọn ngày bấm được ngay, có sẵn ngày đang chọn", async ({
    page,
  }) => {
    await page.goto(REVIEW)
    const buttons = part(page, "Date pickers").getByRole("button")
    await expect(buttons).toHaveText([
      "Select date",
      "Oct 6, 2026",
      HOLIDAYS,
      "Oct 5, 2026 – Oct 11, 2026",
    ])
    for (const button of await buttons.all()) await expect(button).toBeEnabled()
  })

  for (const width of [390, 1360])
    test(`không đoán ngày thay người xem ở ${width} px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })
      await page.goto(REVIEW)
      const main = page.getByRole("main")
      // Chữ đang thấy và tên đọc cho trình đọc màn hình: chỉ có các ngày nơi dùng đã truyền, đều nằm trong lịch tháng 10/2026
      // (28/9 tới 1/11).
      const seen =
        `${await main.innerText()}\n${await main.ariaSnapshot()}`.replaceAll(
          HOLIDAYS,
          ""
        )
      expect(seen).toContain("Thursday, October 1, 2026")
      const dates = seen.match(
        /\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]* \d+(, \d{4})?|\b(January|December)\b|\b20\d\d\b/g
      )!
      expect(
        dates.filter(
          (d) => !/^Oct|^2026$|^Sep\w* (28|29|30)$|^Nov\w* 1$/.test(d)
        )
      ).toEqual([])
      await expect(page.locator("[aria-current=date]")).toHaveCount(0)
      for (const name of ["Slots", "Planner", "Events by week"])
        await expect(
          part(page, name).locator("[aria-pressed=true]"),
          name
        ).toHaveCount(0)
      for (const name of ["Calendar", "Events by month", "Events by day"])
        expect(await part(page, name).innerText(), name).not.toMatch(
          /\b\d\d?\b(?! [AP]M)/
        )
      // Tháng đã biết, tuần thì tuỳ hôm nay có nằm trong tháng đó không.
      const october = await part(page, "Events in October").innerText()
      expect(october).toContain("October 2026")
      expect(october).not.toMatch(/Week \d/)
    })
})

for (const width of [390, 1360])
  test(`phần đã hiện từ máy chủ đứng yên khi biết hôm nay ở ${width} px`, async ({
    browser,
  }) => {
    const measure = async (scripts: boolean) => {
      const page = await browser.newPage({
        viewport: { width, height: 900 },
        javaScriptEnabled: scripts,
        reducedMotion: "reduce",
      })
      // Tháng 12/2026: năm tuần, 31 ngày như khung vẽ sẵn, không có sự kiện nào.
      if (scripts) await open(page, new Date(2026, 11, 16, 12))
      else await page.goto(REVIEW)
      // Hỏi từng lần: trang tắt JavaScript thì document.fonts.ready của Firefox không bao giờ xong.
      await expect
        .poll(() => page.evaluate(() => document.fonts.status))
        .toBe("loaded")
      const boxes = await page.evaluate(() =>
        [
          ...document.querySelectorAll<HTMLElement>(
            "main :is(section[aria-label], header, button, h2, th, td, [role=columnheader], [role=radio], [data-slot]:not([data-slot$=-now], [data-slot$=-today]))"
          ),
        ].map((el) => {
          const r = el.getBoundingClientRect()
          return {
            name: `${el.closest("section[aria-label]")?.ariaLabel} › ${el.dataset.slot ?? el.localName} ${el.innerText.slice(0, 20)}`,
            seen: el.checkVisibility({ visibilityProperty: true }),
            box: [r.left, r.top + scrollY, r.width, r.height].map(Math.round),
          }
        })
      )
      await page.close()
      return boxes
    }
    const before = await measure(false)
    const after = await measure(true)
    expect(before.filter((b) => b.seen).length).toBeGreaterThan(150)
    expect(after.length).toBe(before.length)
    expect(
      before.flatMap(({ name, seen, box }, i) =>
        seen && box.some((v, k) => Math.abs(v - after[i]!.box[k]!) > 1)
          ? [`${name}: ${box} thành ${after[i]!.box}`]
          : []
      )
    ).toEqual([])
  })

for (const [timezoneId, day] of [
  ["Asia/Ho_Chi_Minh", 9],
  ["America/New_York", 8],
] as const)
  test.describe(`múi giờ ${timezoneId}`, () => {
    test.use({ timezoneId })

    test("hôm nay là ngày trên máy người xem", async ({ page }) => {
      await open(page, EVENING)
      for (const name of [
        "Calendar",
        "Calendar in October",
        "Events by month",
        "Events by week",
        "Events by day",
        "Planner",
        "Rooms",
      ])
        await expect(
          today(page, name).filter({ visible: true }).first(),
          name
        ).toContainText(String(day))
      await expect(
        part(page, "Date pickers").getByRole("button").last()
      ).toHaveText("This week")
      const due = part(page, "Date pickers").getByRole("button").first()
      await due.click()
      const popup = page.getByRole("dialog")
      await settled(popup)
      await popup.getByRole("button", { name: "Today", exact: true }).click()
      await popup.getByRole("button", { name: "Apply" }).click()
      await expect(due).toHaveText(`Oct ${day}, 2026`)
    })
  })

test("qua nửa đêm: dấu hôm nay sang ngày mới, tháng và ngày đang xem đứng yên", async ({
  page,
}) => {
  await open(page, new Date(2026, 9, 31, 23, 58))
  const month = part(page, "Calendar").getByRole("combobox").first()
  const picked = part(page, "Planner").locator("[aria-pressed=true]")
  const events = part(page, "Events by month").getByRole("heading").last()
  await expect(today(page, "Calendar")).toHaveText("31")
  await expect(picked).toContainText("31")
  await expect(events).toHaveText("October 2026")
  await page.clock.runFor("03:00")
  await expect(today(page, "Planner")).toContainText("Sun")
  await expect(today(page, "Calendar")).toHaveCount(0)
  await expect(month).toHaveText("October")
  await expect(picked).toContainText("31")
  await expect(events).toHaveText("October 2026")
})

test("quay lại thẻ trình duyệt để lâu: hôm nay đổi ngay", async ({ page }) => {
  await open(page, new Date(2026, 9, 8, 12))
  await expect(today(page, "Calendar")).toHaveText("8")
  await page.clock.setSystemTime(new Date(2026, 9, 10, 8))
  await page.evaluate(() =>
    document.dispatchEvent(new Event("visibilitychange"))
  )
  await expect(today(page, "Calendar")).toHaveText("10")
})

test("giờ trống, công việc tải xong sau khi trang mở: mở đúng ngày đầu còn giờ, trục bắt đầu từ việc sớm nhất", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 900 })
  await open(page, new Date(2026, 9, 20, 12))
  const slots = part(page, "Slots")
  const day = slots.locator("[aria-pressed=true]")
  const axis = part(page, "Tasks").getByRole("columnheader").nth(1)
  await expect(day).toContainText("20")
  await expect(slots).toContainText("No times available")
  await expect(axis).toHaveText("Oct 19")
  await page.getByRole("button", { name: "Load data" }).click()
  await expect(day).toContainText("12")
  await expect(slots.getByRole("radio")).toHaveCount(2)
  await expect(axis).toHaveText("Oct 5")
})
