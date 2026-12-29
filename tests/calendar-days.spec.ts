import { expect, test, type Locator, type Page } from "@playwright/test"
import { weekOfYear } from "../registry/healing/lib/time"
import { textColor } from "./colors"
import { ready } from "./hydrated"
import { settled } from "./settled"
import { inFullView } from "./full-view"

// Calendar, Date picker: cột số tuần và nội dung riêng trong ô ngày. Trang thử: /review/calendar-days.

const box = (page: Page, name: string) => page.locator(`[data-case="${name}"]`)
const day = (root: Locator, date: Date) =>
  root.locator(`button[data-day="${date.toDateString()}"]`)
const weeks = (root: Locator) =>
  root
    .getByRole("rowheader")
    .evaluateAll((all) =>
      all.map(
        (week) => `${week.textContent} ${week.getAttribute("aria-label")}`
      )
    )

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto("/review/calendar-days")
  await ready(page)
})

test("số tuần: Thứ hai theo ISO 8601, Chủ nhật theo kiểu Mỹ", () => {
  // Đếm lại theo cách khác: tuần 1 là tuần có ngày 4/1 (ISO) hoặc ngày 1/1 (kiểu Mỹ), rồi cộng dần từng tuần.
  const start = (d: Date, first: 0 | 1) =>
    new Date(
      d.getFullYear(),
      d.getMonth(),
      d.getDate() - ((d.getDay() - first + 7) % 7)
    )
  for (const first of [0, 1] as const) {
    const wrong: string[] = []
    for (let year = 2015; year < 2045; year++) {
      const one = start(new Date(year, 0, first ? 4 : 1), first)
      const next = start(new Date(year + 1, 0, first ? 4 : 1), first)
      let week = 1
      for (let i = 0; ; i++) {
        const d = new Date(one.getFullYear(), one.getMonth(), one.getDate() + i)
        if (d >= next) break
        if (i && i % 7 === 0) week++
        if (weekOfYear(d, first) !== week) wrong.push(d.toDateString())
      }
    }
    expect(wrong).toEqual([])
  }
})

test("cột số tuần: mỗi hàng một số có tên đọc, tuần nằm hẳn ở tháng sau thì chỉ để nhìn", async ({
  page,
}) => {
  expect(await weeks(box(page, "weeks"))).toEqual([
    "40 Week 40",
    "41 Week 41",
    "42 Week 42",
    "43 Week 43",
    "44 Week 44",
  ])
  // Năm mới: tuần 53 của năm cũ rồi tới tuần 1.
  expect(await weeks(box(page, "weeks new year"))).toEqual([
    "53 Week 53",
    "1 Week 1",
    "2 Week 2",
    "3 Week 3",
    "4 Week 4",
  ])
  await expect(
    box(page, "weeks").getByRole("columnheader", { name: "Week", exact: true })
  ).toHaveCount(1)
  await expect(box(page, "plain").getByRole("rowheader")).toHaveCount(0)

  // Số tuần nằm cùng hàng với đúng các ngày của tuần đó.
  for (const [name, first] of [
    ["weeks", 1],
    ["weeks sunday", 0],
  ] as const) {
    const rows = await box(page, name)
      .getByRole("row")
      .evaluateAll((all) =>
        all.flatMap((row) => {
          const head = row.querySelector("th[scope=row]")
          const days = [...row.querySelectorAll("[data-day]")]
          return head
            ? days.map((d) => [head.textContent, d.getAttribute("data-day")])
            : []
        })
      )
    expect(rows).toHaveLength(31)
    expect(
      rows.filter(([w, d]) => Number(w) !== weekOfYear(new Date(d!), first))
    ).toEqual([])
  }
})

test("cột số tuần rộng bằng một ô, ô ngày giữ cỡ; bấm và phím như thường", async ({
  page,
}) => {
  for (const [name, columns, cell] of [
    ["plain", 7, 40],
    ["plain sm", 7, 32],
    ["weeks", 8, 40],
    ["weeks sm", 8, 32],
    ["own size", 7, 56],
  ] as const) {
    const month = box(page, name).locator("[data-slot=calendar-month]")
    expect((await month.boundingBox())!.width, name).toBeCloseTo(
      columns * cell,
      1
    )
    const one = (await day(month, new Date(2026, 9, 8)).boundingBox())!
    expect([one.width, one.height].map(Math.round), name).toEqual([cell, cell])
  }

  const root = box(page, "weeks")
  await day(root, new Date(2026, 9, 14)).click()
  await expect(day(root, new Date(2026, 9, 14))).toHaveAttribute(
    "data-selected",
    "true"
  )
  await page.keyboard.press("Home")
  await expect(day(root, new Date(2026, 9, 12))).toBeFocused()
  await page.keyboard.press("ArrowLeft")
  await expect(day(root, new Date(2026, 9, 11))).toBeFocused()
})

test("nội dung trong ô: đọc sau tên ngày, số ngày thẳng hàng, không lấn ra ngoài ô", async ({
  page,
}) => {
  const root = box(page, "content")
  await expect(
    root.getByRole("button", {
      name: "Thursday, October 8, 2026, selected, 2 left",
      exact: true,
    })
  ).toHaveCount(1)
  // Ngày không có nội dung: chỉ tên ngày, không thừa dấu phẩy.
  await expect(
    root.getByRole("button", {
      name: "Saturday, October 10, 2026",
      exact: true,
    })
  ).toHaveCount(1)
  await expect(
    box(page, "content zero").getByRole("button", {
      name: "Thursday, October 8, 2026, selected, 0",
      exact: true,
    })
  ).toHaveCount(1)

  for (const [name, cell] of [
    ["content", 48],
    ["content range", 48],
    ["content sm", 40],
    ["content long", 48],
  ] as const) {
    const rows = await box(page, name)
      .getByRole("row")
      .evaluateAll((all) =>
        all.map((row) => {
          /** Giữa dòng chữ đầu tiên trong ô: số ngày, hoặc số tuần. */
          const middle = (el: Element) => {
            const range = document.createRange()
            const text = document
              .createTreeWalker(el, NodeFilter.SHOW_TEXT)
              .nextNode()
            range.selectNodeContents(text!)
            const line = range.getBoundingClientRect()
            return Math.round(line.top + line.height / 2)
          }
          const numbers = [
            ...row.querySelectorAll(
              "[data-day] > [aria-hidden]:not([data-slot]), [data-slot=calendar-week-number]"
            ),
          ]
          return {
            lines: [...new Set(numbers.map(middle))],
            sizes: [...row.querySelectorAll("[data-day]")].map((el) => {
              const b = el.getBoundingClientRect()
              return [b.width, b.height].map(Math.round).join("x")
            }),
            out: [
              ...row.querySelectorAll("[data-slot=calendar-day-content]"),
            ].filter((el) => {
              const inner = el.getBoundingClientRect()
              const outer = el.parentElement!.getBoundingClientRect()
              return (
                inner.left < outer.left - 0.5 ||
                inner.right > outer.right + 0.5 ||
                inner.bottom > outer.bottom
              )
            }).length,
          }
        })
      )
    const inMonth = rows.filter((row) => row.sizes.length)
    expect(inMonth.length, name).toBe(5)
    for (const row of inMonth) {
      expect(row.lines, name).toHaveLength(1)
      expect(new Set(row.sizes), name).toEqual(new Set([`${cell}x${cell}`]))
      expect(row.out, name).toBe(0)
    }
  }

  // Số của ngày ngoài tháng (vẽ bằng CSS) đứng cùng hàng với số của ngày trong tháng: hai ô có cùng cấu trúc hai dòng.
  const spare = await root
    .locator("td[aria-hidden] > [data-label]")
    .first()
    .evaluate((el) => getComputedStyle(el, "::after").height)
  const line = await root
    .locator("[data-slot=calendar-day-content]")
    .first()
    .evaluate((el) => getComputedStyle(el).height)
  expect(spare).toBe(line)
})

test("ô có nội dung là ô vuông bo 10; chấm sự kiện ở góc, không đè lên số hay nội dung", async ({
  page,
}) => {
  for (const name of ["content range", "content sm"]) {
    const root = box(page, name)
    await expect(day(root, new Date(2026, 9, 8))).toHaveCSS(
      "border-radius",
      "10px"
    )
    const dots = await root
      .locator("[data-slot=calendar-event-dot]")
      .evaluateAll((all) =>
        all.map((dot) => {
          const cell = dot.parentElement!
          const a = dot.getBoundingClientRect()
          const frame = cell.getBoundingClientRect()
          const texts = [
            ...cell.querySelectorAll(
              "[aria-hidden]:not([data-slot]), [data-slot=calendar-day-content]"
            ),
          ].map((el) => {
            const range = document.createRange()
            range.selectNodeContents(el)
            return range.getBoundingClientRect()
          })
          return {
            texts: texts.length,
            over: texts.filter(
              (b) =>
                a.left < b.right &&
                b.left < a.right &&
                a.top < b.bottom &&
                b.top < a.bottom
            ).length,
            inside: a.top >= frame.top && a.right <= frame.right,
          }
        })
      )
    // Ngày 7, 14, 21, 28.
    expect(dots, name).toEqual(
      Array(4).fill({ texts: 2, over: 0, inside: true })
    )
  }
})

test("nội dung quá dài thì cắt bằng dấu ba chấm, giá ngắn thì đủ chữ", async ({
  page,
}) => {
  const cut = (name: string) =>
    box(page, name)
      .locator("[data-slot=calendar-day-content]")
      .evaluateAll((all) =>
        all.map(
          (el) =>
            el.scrollWidth > el.clientWidth &&
            getComputedStyle(el).textOverflow === "ellipsis"
        )
      )
  expect(new Set(await cut("content long"))).toEqual(new Set([true]))
  for (const name of ["content", "content range", "content sm"])
    expect(new Set(await cut(name)), name).toEqual(new Set([false]))
})

test("ngày đang chọn: nội dung đổi màu theo nền, kể cả chữ tự tô màu; bỏ chọn thì về màu cũ", async ({
  page,
}) => {
  const root = box(page, "content color")
  const chosen = day(root, new Date(2026, 9, 13))
  const price = chosen.locator("[data-slot=calendar-day-content] > span")
  const free = day(root, new Date(2026, 9, 20)).locator(
    "[data-slot=calendar-day-content] > span"
  )
  expect(await textColor(price)).toEqual(await textColor(chosen))
  expect(await textColor(free)).not.toEqual(
    await textColor(day(root, new Date(2026, 9, 20)))
  )
  expect(await textColor(price)).not.toEqual(await textColor(free))
})

test("Date picker: khung nổi, hai lịch của khoảng ngày và sheet rộng theo ô ngày", async ({
  page,
}) => {
  const open = async (name: string) => {
    await box(page, name).getByRole("button").first().click()
    const panel = page.locator("[data-slot=date-picker-content]")
    await settled(panel)
    return panel
  }
  const months = (panel: Locator) =>
    panel
      .locator("[data-slot=calendar-month]")
      .evaluateAll((all) =>
        all.map((m) => Math.round(m.getBoundingClientRect().width))
      )
  const close = async () => {
    await page.keyboard.press("Escape")
    await expect(page.locator("[data-slot=date-picker-content]")).toHaveCount(0)
  }

  const single = await open("picker single")
  expect(await months(single)).toEqual([384])
  // Ô gõ ngày và nút Today vừa bằng bề rộng lịch, không đẩy khung rộng thêm.
  expect(Math.round((await single.boundingBox())!.width)).toBe(432)
  const row = single.locator("[data-date-input]").locator("xpath=..")
  expect(Math.round((await row.boundingBox())!.width)).toBe(384)
  await expect(
    single.getByRole("rowheader", { name: "Week 41", exact: true })
  ).toHaveCount(1)
  await close()

  // Mỗi tháng của khoảng ngày có đệm 24 hai bên.
  expect(await months(await open("picker range"))).toEqual([384, 384])
  await close()
  expect(await months(await open("picker weeks"))).toEqual([368, 368])
  await close()

  const sheet = await open("sheet range")
  await inFullView(
    sheet.getByRole("button", {
      name: "Thursday, October 8, 2026, selected, $80",
      exact: true,
    })
  )
})

test("màn 320: số tuần và giá vẫn đủ chữ, lịch không tràn khung", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 720 })
  for (const name of ["picker single", "sheet range"]) {
    await box(page, name).getByRole("button").first().click()
    const panel = page.locator("[data-slot=date-picker-content]")
    await settled(panel)
    const cut = await panel
      .locator("[data-slot=calendar-day-content]")
      .evaluateAll(
        (all) => all.filter((el) => el.scrollWidth > el.clientWidth).length
      )
    expect(cut, name).toBe(0)
    const frame = (await panel.boundingBox())!
    expect(frame.x, name).toBeGreaterThanOrEqual(0)
    expect(frame.x + frame.width, name).toBeLessThanOrEqual(320)
    expect(
      await panel.evaluate((el) => el.scrollWidth - el.clientWidth),
      name
    ).toBe(0)
    await page.keyboard.press("Escape")
    await expect(panel).toHaveCount(0)
  }
})
