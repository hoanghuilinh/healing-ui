import { expect, test, type Locator, type Page } from "@playwright/test"

import { hydrated } from "./hydrated"

// Hàng dài hơn khung có hai nút tới lui (docs/mapping/chart.md, tabs.md): chú thích biểu đồ và Tabs.
// Figma Chart legend 17046:2652 showSlider: mục cao 24, hai nút 24 đứng sát nhau ở cuối hàng, cách hàng 2.

const PAGE = "/review/chart-legend"
const box = (page: Page, name: string) => page.locator(`[data-case="${name}"]`)
const row = (root: Locator) => root.locator("[data-slot=chart-legend-row]")
const back = (root: Locator) =>
  root.getByRole("button", { name: "Previous legend items" })
const next = (root: Locator) =>
  root.getByRole("button", { name: "Next legend items" })
const rect = (el: Locator) =>
  el.evaluate((node) => {
    const { x, y, width, height } = node.getBoundingClientRect()
    return { x, y, width, height, right: x + width, bottom: y + height }
  })
/** Đã cuộn đi bao nhiêu kể từ đầu hàng, chờ chuyển động dừng hẳn. */
const passed = async (el: Locator) => {
  let before = -1
  await expect
    .poll(async () => {
      const now = await el.evaluate((node) => Math.abs(node.scrollLeft))
      const still = now === before
      before = now
      return still
    })
    .toBe(true)
  return before
}

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(PAGE)
  await hydrated(page)
})

test("một hàng cao 24, hai nút 24 ở cuối hàng; không đặt thì xuống dòng", async ({
  page,
}) => {
  const root = box(page, "buttons ltr")
  const legend = await rect(root.locator("[data-slot=chart-legend]"))
  expect(legend.height).toBe(24)
  const frame = await rect(root)
  expect(legend.right).toBe(frame.right)
  const [one, two] = [await rect(back(root)), await rect(next(root))]
  expect([one.width, one.height, two.width, two.height]).toEqual([
    24, 24, 24, 24,
  ])
  expect(two.right).toBe(frame.right)
  expect(two.x).toBe(one.right)
  // Tính từ mép khung cuộn: khung rộng hơn các mục 4 px mỗi bên để vòng focus không bị cắt.
  expect(one.x - (await rect(row(root))).right).toBe(2)
  const first = await rect(root.getByRole("listitem").first())
  expect(first.x).toBe(frame.x)
  const second = await rect(root.getByRole("listitem").nth(1))
  expect(second.x - first.right).toBe(2)
  // Firefox ẩn thanh cuộn bằng thuộc tính này, Safari trước 18.2 bằng ::-webkit-scrollbar.
  await expect(row(root)).toHaveCSS("scrollbar-width", "none")

  const wraps = await rect(
    box(page, "wraps ltr").locator("[data-slot=chart-legend]")
  )
  expect(wraps.height).toBeGreaterThan(24 * 3)
  await expect(next(box(page, "wraps ltr"))).toHaveCount(0)
})

for (const dir of ["ltr", "rtl"]) {
  const forward = dir === "ltr" ? 1 : -1

  test(`${dir}: nút đi tới cuối hàng rồi về đầu, ở hai đầu thì nút khoá`, async ({
    page,
  }) => {
    const root = box(page, `buttons ${dir}`)
    const list = row(root)
    await expect(back(root)).toBeDisabled()
    await expect(next(root)).toBeEnabled()
    const { room, rest } = await list.evaluate((el) => ({
      room: el.clientWidth,
      rest: el.scrollWidth - el.clientWidth,
    }))
    expect(rest, "hàng thử phải cần hơn hai lần bấm").toBeGreaterThan(room)

    await next(root).click()
    expect(await passed(list)).toBeCloseTo(room * 0.8, 0)
    expect(Math.sign(await list.evaluate((el) => el.scrollLeft))).toBe(forward)
    await expect(back(root)).toBeEnabled()
    await expect(next(root)).toBeEnabled()

    // Còn lại ít hơn một khung thì đi hết luôn, không để sót vài px phải bấm thêm.
    let at = room * 0.8
    while (rest - at >= room) {
      await next(root).click()
      at = await passed(list)
    }
    await next(root).click()
    expect(await passed(list)).toBeCloseTo(rest, 0)
    await expect(next(root)).toBeDisabled()
    const last = await rect(root.getByRole("listitem").last())
    const frame = await rect(list)
    expect(last.x).toBeGreaterThanOrEqual(frame.x)
    expect(last.right).toBeLessThanOrEqual(frame.right)

    while (await back(root).isEnabled()) {
      await back(root).click()
      await passed(list)
    }
    expect(await passed(list)).toBe(0)
    await expect(next(root)).toBeEnabled()
  })

  test(`${dir}: phím Tab đi từng mục, mục nào cũng lộ trọn cả vòng focus`, async ({
    page,
  }) => {
    const root = box(page, `buttons ${dir}`)
    const list = row(root)
    // Mục là nút: hàng không thêm một điểm dừng, hai nút cuộn cũng không.
    await expect(list).not.toHaveAttribute("tabindex")
    for (const button of [back(root), next(root)])
      await expect(button).toHaveAttribute("tabindex", "-1")
    const items = root.getByRole("listitem").getByRole("button")
    await items.first().focus()
    for (let i = 0; i < (await items.count()); i++) {
      if (i) await page.keyboard.press("Tab")
      const item = items.nth(i)
      await expect(item).toBeFocused()
      await passed(list)
      const [a, b] = [await rect(item), await rect(list)]
      expect(a.x - 4, `mục ${i}`).toBeGreaterThanOrEqual(b.x - 1)
      expect(a.right + 4, `mục ${i}`).toBeLessThanOrEqual(b.right + 1)
    }
    await page.keyboard.press("Tab")
    await expect(root.locator(":focus")).toHaveCount(0)
  })

  test(`${dir}: bấm vào mục lộ một phần: hàng đứng yên dưới con trỏ, mục vẫn nhận cú bấm`, async ({
    page,
  }) => {
    const root = box(page, `buttons ${dir}`)
    const list = row(root)
    const item = root.getByRole("button", {
      name: "Western Europe",
      exact: true,
    })
    // Bấm bằng toạ độ nên hàng phải nằm trong màn hình.
    await root.evaluate((el) =>
      el.scrollIntoView({ block: "center", behavior: "instant" })
    )
    const [a, b] = [await rect(item), await rect(list)]
    const x = dir === "ltr" ? a.x + 12 : a.right - 12
    expect(dir === "ltr" ? a.right > b.right : a.x < b.x, "lộ một phần").toBe(
      true
    )
    await page.mouse.click(x, a.y + 12, { delay: 200 })
    await expect(item).toHaveAttribute("aria-pressed", "false")
    expect(await list.evaluate((el) => el.scrollLeft)).toBe(0)
  })

  test(`${dir}: mục chỉ có chữ thì hàng nhận focus, cuộn bằng phím mũi tên`, async ({
    page,
  }) => {
    const root = box(page, `text ${dir}`)
    const list = root.getByRole("list", { name: "Legend", exact: true })
    await expect(list).toHaveAttribute("tabindex", "0")
    await expect(list).toHaveCSS("box-shadow", "none")
    await list.focus()
    await expect(list).not.toHaveCSS("box-shadow", "none")
    await page.keyboard.press(dir === "ltr" ? "ArrowRight" : "ArrowLeft")
    await expect.poll(() => passed(list)).toBeGreaterThan(20)
    await expect(back(root)).toBeEnabled()
  })

  test(`${dir}: tab chọn bằng phím cuộn vào khung, nút cuộn đi đúng chiều`, async ({
    page,
  }) => {
    const root = box(page, `tabs ${dir}`)
    const list = root.getByRole("tablist")
    const buttons = {
      back: root.getByRole("button", { name: "Scroll left" }),
      next: root.getByRole("button", { name: "Scroll right" }),
    }
    await expect(buttons.back).toBeDisabled()
    await buttons.next.click()
    expect(await passed(list)).toBeGreaterThan(100)
    expect(Math.sign(await list.evaluate((el) => el.scrollLeft))).toBe(forward)
    await expect(buttons.back).toBeEnabled()

    const visible = async (name: string) => {
      const tab = root.getByRole("tab", { name, exact: true })
      await expect(tab).toBeFocused()
      await passed(list)
      // Trình duyệt chỉ cuộn theo số px chẵn nên cuối hàng lệch được 1.
      const [a, b] = [await rect(tab), await rect(list)]
      expect(a.x, name).toBeGreaterThanOrEqual(b.x - 1)
      expect(a.right, name).toBeLessThanOrEqual(b.right + 1)
    }
    await list.getByRole("tab", { selected: true }).focus()
    await visible("Month 1")
    await page.keyboard.press("End")
    await visible("Month 12")
    await page.keyboard.press("Enter")
    await expect(buttons.next).toBeDisabled()
    await page.keyboard.press("Home")
    await visible("Month 1")
  })
}

test("rtl là hình soi gương của ltr, mũi tên cũng lật", async ({ page }) => {
  for (const name of ["buttons", "end", "fits", "long name", "values"]) {
    const [ltr, rtl] = await Promise.all(
      ["ltr", "rtl"].map((dir) =>
        box(page, `${name} ${dir}`).evaluate((root) => {
          const frame = root.getBoundingClientRect()
          const start = getComputedStyle(root).direction === "rtl"
          return [...root.querySelectorAll("li, button")].map((el) => {
            const { left, right, top, width } = el.getBoundingClientRect()
            return [
              start ? frame.right - right : left - frame.left,
              top - frame.top,
              width,
            ].map(Math.round)
          })
        })
      )
    )
    expect(ltr!.length, name).toBeGreaterThan(1)
    expect(rtl, name).toEqual(ltr)
  }
  for (const [dir, flip] of [
    ["ltr", "none"],
    ["rtl", "matrix(-1, 0, 0, 1, 0, 0)"],
  ] as const)
    for (const el of [
      back(box(page, `buttons ${dir}`)),
      next(box(page, `buttons ${dir}`)),
      box(page, `tabs ${dir}`).getByRole("button", { name: "Scroll left" }),
      box(page, `tabs ${dir}`).getByRole("button", { name: "Scroll right" }),
    ]) {
      const seen = await el.evaluate((node) => {
        const { scale, transform } = getComputedStyle(node)
        return scale === "none"
          ? transform
          : new DOMMatrix().scale(...scale.split(" ").map(Number)).toString()
      })
      expect(seen, dir).toBe(flip)
    }
})

test("mở trang ở tab cuối: hàng đứng sẵn ở đó, không trượt đi trước mắt người xem", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const scrollBy = Element.prototype.scrollBy
    Element.prototype.scrollBy = function (options?: ScrollToOptions | number) {
      const { behavior } = options as ScrollToOptions
      const seen = document.documentElement.dataset
      if (this.getAttribute("role") === "tablist")
        seen.scrolls = `${seen.scrolls ?? ""} ${behavior}`.trim()
      Reflect.apply(scrollBy, this, [options])
    }
  })
  await page.reload()
  await hydrated(page)
  const root = box(page, "tabs last ltr")
  const [tab, list] = [
    await rect(root.getByRole("tab", { selected: true })),
    await rect(root.getByRole("tablist")),
  ]
  expect(tab.x).toBeGreaterThanOrEqual(list.x)
  expect(tab.right).toBeLessThanOrEqual(list.right + 1)
  await expect(page.locator("html")).toHaveAttribute(
    "data-scrolls",
    /^instant( instant)*$/
  )
})

test("vừa khung thì không có nút; thêm chuỗi tới khi dài hơn khung thì nút hiện ra", async ({
  page,
}) => {
  const errors: string[] = []
  page.on("pageerror", (error) => errors.push(error.message))
  const fits = box(page, "fits ltr")
  await expect(row(fits)).toBeVisible()
  await expect(next(fits)).toHaveCount(0)
  await expect(row(fits)).not.toHaveAttribute("tabindex")
  // Đứng cuối khung như chú thích xuống dòng.
  expect((await rect(row(fits))).right - 4).toBe((await rect(fits)).right)

  const growing = box(page, "growing ltr")
  const add = growing.getByRole("button", { name: "Add a series" })
  await expect(next(growing)).toHaveCount(0)
  await add.click()
  await add.click()
  await expect(growing.getByRole("listitem")).toHaveCount(4)
  await expect(next(growing)).toBeEnabled()
  expect(
    (await rect(growing.locator("[data-slot=chart-legend]"))).right
  ).toBeLessThanOrEqual((await rect(growing)).right)

  // Đang đứng cuối hàng mà thêm chuỗi thì đi tới được chuỗi mới.
  while (await next(growing).isEnabled()) {
    await next(growing).click()
    await passed(row(growing))
  }
  await add.click()
  await expect(next(growing)).toBeEnabled()
  expect(errors).toEqual([])
})

test("chữ của một mục rộng ra (font tải xong, đổi cỡ chữ) thì nút hiện ra", async ({
  page,
}) => {
  const fits = box(page, "fits ltr")
  await expect(next(fits)).toHaveCount(0)
  // Đổi thẳng trên phần tử: React không vẽ lại, khung ngoài đã rộng hết cỡ.
  await fits
    .getByRole("listitem")
    .last()
    .evaluate((item) => (item.style.paddingInlineEnd = "300px"))
  await expect(next(fits)).toBeEnabled()

  // Khung đã rộng hết cỡ nên không đổi, chỉ mục rộng ra: đang ở cuối hàng thì đi tiếp được.
  const full = box(page, "buttons ltr")
  while (await next(full).isEnabled()) {
    await next(full).click()
    await passed(row(full))
  }
  await full
    .getByRole("listitem")
    .last()
    .evaluate((item) => (item.style.paddingInlineEnd = "300px"))
  await expect(next(full)).toBeEnabled()
})

test("nhãn dài hơn cả khung: chú thích xuống dòng thì nhãn cũng xuống dòng trong mục của nó", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 900 })
  const root = box(page, "wraps long name ltr")
  const frame = await rect(root)
  const item = await rect(root.getByRole("listitem").first())
  expect(item.right).toBeLessThanOrEqual(frame.right)
  expect(item.height).toBeGreaterThan(24)
})

test("biểu đồ tự ghép và Scatter: scrollButtons, scrollLegend giữ một hàng; không đặt thì xuống dòng", async ({
  page,
}) => {
  for (const name of ["custom row", "scatter"]) {
    const root = box(page, `${name} ltr`)
    await root.scrollIntoViewIfNeeded()
    await expect(next(root), name).toBeEnabled()
    await expect(row(root).getByRole("listitem"), name).toHaveCount(8)
    expect((await rect(row(root))).height, name).toBe(32)
    const [a, b] = [await rect(next(root)), await rect(root)]
    expect(a.right, name).toBeLessThanOrEqual(b.right)
  }
  const wraps = box(page, "custom ltr")
  await expect(next(wraps)).toHaveCount(0)
  // Đệm trên 8 nằm trong khung chú thích.
  const legend = await rect(wraps.locator("[data-slot=chart-legend]"))
  expect(legend.height).toBeGreaterThan(24 * 3 + 8)
})

test("xếp dọc thì mỗi mục một dòng, không có nút", async ({ page }) => {
  const root = box(page, "vertical ltr")
  await expect(row(root)).toHaveCount(0)
  await expect(next(root)).toHaveCount(0)
  const tops = await root
    .getByRole("listitem")
    .evaluateAll((all) => all.map((el) => el.getBoundingClientRect().top))
  expect(new Set(tops).size).toBe(8)
})

test("trước khi JavaScript chạy: hàng cuộn được, trang không tràn", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 800 },
    baseURL,
  })
  const page = await context.newPage()
  await page.goto(PAGE)
  const list = row(box(page, "buttons ltr"))
  await expect(list).toHaveCSS("overflow-x", "auto")
  expect((await rect(list)).right).toBeLessThanOrEqual(390)
  await context.close()
})

test("biểu đồ dựng sẵn: scrollLegend giữ chú thích một hàng, bấm mục vẫn tắt chuỗi", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 800 })
  await page.goto("/docs/components/chart")
  const root = page.locator("section[aria-labelledby=legend]")
  await root.scrollIntoViewIfNeeded()
  const legend = root.locator("[data-slot=chart-legend]")
  await expect(next(root)).toBeVisible()
  expect((await rect(legend)).height).toBe(24)
  const asia = root.getByRole("button", { name: "East Asia", exact: true })
  await asia.click()
  await expect(asia).toHaveAttribute("aria-pressed", "false")
  await passed(row(root))
  const [a, b] = [await rect(asia), await rect(row(root))]
  expect(a.x).toBeGreaterThanOrEqual(b.x)
  expect(a.right).toBeLessThanOrEqual(b.right)
})
