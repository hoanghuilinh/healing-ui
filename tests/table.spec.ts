import { expect, test } from "@playwright/test"

// Table (docs/mapping/table.md): cao ô theo size Figma, tiêu đề th scope col, sắp xếp có aria-sort, chọn hàng có
// aria-selected và nền bg-selected, chọn tất cả lưng chừng, khung cuộn có tên.

const PAGE = "/docs/components/table"

test("table: cỡ, tiêu đề, khung cuộn", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const heights: Record<string, [number, number]> = { xs: [32, 48], sm: [40, 64], md: [44, 72] }
  for (const [size, [head, cell]] of Object.entries(heights)) {
    const table = page.getByRole("table", { name: `Hoá đơn, cỡ ${size}` })
    expect((await table.getByRole("columnheader").first().boundingBox())!.height).toBe(head)
    expect((await table.getByRole("cell").first().boundingBox())!.height).toBe(cell)
    // Ô hai dòng chữ (tên và dòng phụ) vẫn đúng chiều cao đó.
    const name = table.getByRole("rowheader").first()
    await name.evaluate((el) => el.append(document.createElement("br"), "Dòng phụ"))
    expect((await name.boundingBox())!.height).toBe(cell)
  }
  await expect(page.getByRole("table", { name: "Hoá đơn", exact: true }).getByRole("columnheader").first()).toHaveAttribute(
    "scope",
    "col"
  )
  await expect(page.getByRole("region", { name: "Hoá đơn", exact: true })).toHaveAttribute("tabindex", "0")
  const radius = await page
    .getByRole("region", { name: "Hoá đơn", exact: true })
    .evaluate((el) => getComputedStyle(el.parentElement!).borderRadius)
  expect(radius).toBe("12px")
})

test("table: chọn hàng và sắp xếp", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const table = page.getByRole("table", { name: "Thành viên nhóm" })
  const all = table.getByRole("checkbox", { name: "Chọn tất cả" })
  await expect(all).toHaveAttribute("aria-checked", "mixed")
  const chi = table.getByRole("row").filter({ hasText: "Lê Chi" })
  await expect(chi).toHaveAttribute("aria-selected", "true")
  const bg = await chi.evaluate((el) => getComputedStyle(el).backgroundColor)
  expect(bg).not.toBe("rgba(0, 0, 0, 0)")

  await all.click()
  await expect(all).toHaveAttribute("aria-checked", "true")
  await expect(table.locator("tbody tr[aria-selected=true]")).toHaveCount(4)

  const head = table.getByRole("columnheader", { name: "Số việc" })
  await expect(head).toHaveAttribute("aria-sort", "none")
  await head.getByRole("button").click()
  await expect(head).toHaveAttribute("aria-sort", "descending")
  await expect(table.locator("tbody tr").first()).toContainText("Lê Chi")
  await head.getByRole("button").click()
  await expect(head).toHaveAttribute("aria-sort", "ascending")
  await expect(table.locator("tbody tr").first()).toContainText("Trần Bình")
})

test("table: vùng cuộn cùng tên với bảng; hàng chọn thắng nền sọc, rê chuột thì đậm thêm; tiêu đề cột canh phải ngang hàng các cột khác", async ({ page }) => {
  await page.goto("/view/data-table-02")
  await page.waitForLoadState("networkidle")
  // Bảng lấy tên từ tiêu đề của thẻ (aria-labelledby) thì vùng cuộn cũng vậy.
  await expect(page.getByRole("region", { name: "Invoices", exact: true })).toHaveAttribute("tabindex", "0")
  const color = (token: string) =>
    page.evaluate((name) => {
      const probe = document.body.appendChild(document.createElement("i"))
      probe.style.color = `var(${name})`
      const value = getComputedStyle(probe).color
      probe.remove()
      return value
    }, token)
  const rows = page.locator("tbody tr")
  await expect(rows.nth(0)).toHaveCSS("background-color", await color("--color-bg-secondary"))
  await rows.nth(0).hover()
  await expect(rows.nth(0)).toHaveCSS("background-color", await color("--color-bg-secondary-hover"))
  for (const n of [0, 1]) {
    await rows.nth(n).getByRole("checkbox").click()
    await expect(rows.nth(n)).toHaveCSS("background-color", await color("--color-bg-selected"))
  }

  const top = (name: string) =>
    page
      .getByRole("columnheader", { name, exact: true })
      .getByRole("button")
      .evaluate((el) => {
        const text = document.createRange()
        text.selectNodeContents([...el.childNodes].find((node) => node.textContent)!)
        return text.getBoundingClientRect().top
      })
  expect(await top("Amount")).toBe(await top("Invoice"))
})

test("table: số đo theo Figma (checkbox 20 cách chữ 12, kẻ dưới phía trong, nền tiêu đề divider)", async ({ page }) => {
  await page.goto("/review/table")
  await page.waitForLoadState("networkidle")
  const row = page.locator("#text tr").last()
  const box = await row.locator("[role=checkbox]").boundingBox()
  expect(box!.width).toBe(20)
  const text = await row.getByText("Text", { exact: true }).boundingBox()
  expect(Math.round(text!.x - (box!.x + box!.width))).toBe(12)
  expect((await row.boundingBox())!.height).toBe(72)
  const shadow = await row.locator("td").last().evaluate((el) => getComputedStyle(el).boxShadow)
  expect(shadow).toContain("inset")

  await page.goto("/review/table-head")
  await page.waitForLoadState("networkidle")
  const th = page.locator("#h-check th").last()
  expect((await th.boundingBox())!.height).toBe(44)

  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const head = page.getByRole("table", { name: "Hoá đơn", exact: true }).getByRole("columnheader").first()
  const bg = await head.evaluate((el) => getComputedStyle(el).backgroundColor)
  expect(bg).not.toBe("rgba(0, 0, 0, 0)")
})

test("table: lead action radio md 20 (chọn một hàng), Switch sm 36 × 20", async ({ page }) => {
  await page.goto("/docs/components/table")
  await page.waitForLoadState("networkidle")
  const table = page.getByRole("table", { name: "Gói dịch vụ" })
  const radios = page.getByRole("radio", { name: /Chọn gói/ })
  const box = await radios.first().boundingBox()
  expect([box!.width, box!.height]).toEqual([20, 20])
  const sw = await table.getByRole("switch").first().boundingBox()
  expect([sw!.width, sw!.height]).toEqual([36, 20])
  await page.getByRole("radio", { name: "Chọn gói Doanh nghiệp" }).click()
  await expect(page.getByRole("radio", { name: "Chọn gói Doanh nghiệp" })).toBeChecked()
  await expect(page.getByRole("radio", { name: "Chọn gói Nhóm" })).not.toBeChecked()
})

test("table: chú thích của bảng rộng nằm giữa phần đang thấy, đứng yên khi cuộn ngang, dài thì xuống dòng", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 900 })
  await page.goto("/review/long-text/wide")
  await page.waitForLoadState("networkidle")
  for (const kind of ["sentence", "word"]) {
    const scroller = page.locator(`[data-case="${kind}/table"] [data-slot=table-scroll]`)
    await expect.poll(() => scroller.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeGreaterThan(200)
    /** Khoảng trống hai bên chữ, tính từ mép khung cuộn. */
    const gaps = () =>
      scroller.evaluate((el) => {
        const frame = el.getBoundingClientRect()
        const range = document.createRange()
        range.selectNodeContents(el.querySelector("caption")!)
        const text = range.getBoundingClientRect()
        return { left: text.left - frame.left, right: frame.right - text.right, height: text.height }
      })
    const wide = await scroller.evaluate((el) => el.scrollWidth)
    for (const x of [0, 120, wide]) {
      await scroller.evaluate((el, x) => el.scrollTo({ left: x, behavior: "instant" }), x)
      const { left, right, height } = await gaps()
      expect(left).toBeGreaterThan(8)
      expect(Math.abs(left - right)).toBeLessThan(1)
      if (kind === "word") expect(height).toBeGreaterThan(24)
    }
    // Chú thích không làm vùng cuộn dài thêm.
    expect(await scroller.evaluate((el) => el.scrollWidth - el.querySelector("table")!.offsetWidth)).toBeLessThanOrEqual(0)
    // Canh trái: đứng yên ở mép trái của phần đang thấy.
    await scroller.locator("caption").evaluate((el) => el.classList.replace("text-center", "text-left"))
    for (const x of [0, wide]) {
      await scroller.evaluate((el, x) => el.scrollTo({ left: x, behavior: "instant" }), x)
      expect((await gaps()).left).toBeCloseTo(8, 0)
    }
  }
})
