import { expect, test } from "@playwright/test"

import { ready } from "./hydrated"

// Gantt chart: kích thước Figma (header 40, hàng 44, cột tên 240 / 118), thanh theo ngày, thu gọn nhóm, đường hôm nay.

test("gantt chart: thanh theo ngày và thu gọn nhóm", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 })
  await page.goto("/docs/components/gantt-chart")
  await ready(page)
  const g = page.locator('[data-slot="gantt-chart"]').first()
  const table = g.getByRole("table")
  await expect(table.getByRole("columnheader")).toHaveCount(9)
  await expect(table.getByRole("columnheader").nth(1)).toHaveText("Aug 31")
  const head = await table.getByRole("columnheader").first().boundingBox()
  expect(head?.height).toBe(40)
  expect(head?.width).toBe(240)
  await expect(table.getByRole("row")).toHaveCount(12)
  expect(
    (await table.getByRole("rowheader").first().boundingBox())?.height
  ).toBe(44)

  // User interviews Aug 31 tới Sep 11 (12 ngày): lệch 2, rộng 12/56 track trừ 4.
  const cell = await table.getByRole("cell").nth(1).boundingBox()
  const bar = table.getByRole("cell").nth(1).locator('[data-type="task"]')
  await expect(bar).toContainText("User interviews, Aug 31 – Sep 11")
  const box = await bar.boundingBox()
  expect(Math.round(box!.x - cell!.x)).toBe(2)
  expect(Math.round(box!.width)).toBe(Math.round((cell!.width * 12) / 56 - 4))
  await expect(bar).toHaveCSS("height", "28px")
  await expect(table.locator('[data-type="summary"]').first()).toHaveCSS(
    "height",
    "6px"
  )
  await expect(table.locator('[data-type="milestone"]')).toHaveCount(2)
  await expect(g.getByText("Today, Sep 30")).toBeAttached()
  await expect(g.locator('[data-slot="gantt-chart-today"]')).toBeAttached()

  const research = table.getByRole("button", { name: "Research" })
  await expect(research).toHaveAttribute("aria-expanded", "true")
  await expect(async () => {
    await research.click()
    await expect(research).toHaveAttribute("aria-expanded", "false", {
      timeout: 1000,
    })
  }).toPass()
  await expect(table.getByRole("row")).toHaveCount(10)
})

test("gantt chart: điều khiển nhóm và mobile", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 })
  await page.goto("/docs/components/gantt-chart")
  await ready(page)
  const g = page.locator('[data-slot="gantt-chart"]').nth(1)
  const table = g.getByRole("table")
  await expect(table.getByRole("row")).toHaveCount(7)
  expect(
    (await table.getByRole("rowheader").first().boundingBox())?.width
  ).toBe(118)
  expect(await g.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true)
  await expect(async () => {
    await table.getByRole("button", { name: "Build" }).click()
    await expect(page.getByText("Open groups: design, build")).toBeVisible({
      timeout: 1000,
    })
  }).toPass()
  await expect(table.getByRole("row")).toHaveCount(10)
})

test("gantt chart, resource schedule: bên trong không có nút thì khung nhận focus để cuộn bằng phím", async ({
  page,
}) => {
  await page.goto("/review/own-props")
  await ready(page)
  const frames = page.locator('[data-case="scroll"] > [data-slot]')
  await expect(frames).toHaveCount(2)
  for (const name of ["gantt-chart", "resource-schedule"]) {
    const frame = page.locator(`[data-case="scroll"] > [data-slot="${name}"]`)
    await expect(frame).toHaveAttribute("tabindex", "0")
    await frame.press("ArrowRight")
    await expect(frame).toHaveCSS("outline-style", "solid")
    await expect
      .poll(() => frame.evaluate((el) => el.scrollLeft))
      .toBeGreaterThan(0)
  }
  // Có nút bên trong (nhóm thu gọn, sự kiện): Tab tới nút là đủ, không thêm điểm dừng.
  await page.setViewportSize({ width: 375, height: 800 })
  for (const name of ["gantt-chart", "resource-schedule"]) {
    await page.goto(`/docs/components/${name}`)
    await ready(page)
    const frame = page.locator(`[data-slot="${name}"]`).nth(1)
    expect(
      await frame.evaluate((el) => el.scrollWidth - el.clientWidth)
    ).toBeGreaterThan(1)
    await expect(frame).not.toHaveAttribute("tabindex")
  }
})

test("gantt chart: mốc ở nửa sau có tên dài thì tên nằm bên trái hình thoi, không ra ngoài lưới", async ({
  page,
}) => {
  await page.goto("/review/long-text/wide")
  await ready(page)
  for (const kind of ["sentence", "word"]) {
    const bar = page.locator(
      `[data-case="${kind}/gantt"] [data-type=milestone]`
    )
    await expect(bar).toHaveCount(1)
    const at = await bar.evaluate((el) => {
      const lane = el.parentElement!.getBoundingClientRect()
      const [mark, name] = [...el.children].map((e) =>
        e.getBoundingClientRect()
      )
      return {
        gap: Math.round(mark.left - name.right),
        inside: name.left >= lane.left && mark.right <= lane.right,
        whole: el.children[1].scrollWidth <= el.children[1].clientWidth,
      }
    })
    expect(at).toEqual({ gap: 8, inside: true, whole: true })
  }
})
