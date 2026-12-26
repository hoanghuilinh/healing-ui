import { expect, test, type Locator, type Page } from "@playwright/test"
import { background, token } from "./colors"
import { hydrated } from "./hydrated"
import { openPanel } from "./open-panel"

// Code block, các dòng mã: số dòng đứng đúng dòng, dòng thêm, bớt, nổi bật, tiêu đề, thu gọn. Trang thử: /review/code-lines.

const box = (page: Page, name: string) => page.locator(`[data-case="${name}"]`)
const row = (root: Locator, line: number) =>
  root.locator(`[data-slot=code-block-line]:has([data-line="${line}"])`)
const rect = async (el: Locator) => (await el.boundingBox())!

/** Những khoảng có nét chữ trong một dải dọc của trang: mép trên và mép dưới, px. Nền từng hàng là điểm đầu hàng. */
async function ink(
  page: Page,
  clip: { x: number; y: number; width: number; height: number }
) {
  const png = await page.screenshot({ clip, animations: "disabled" })
  const found = await page.evaluate(async (data) => {
    const bytes = Uint8Array.from(atob(data), (c) => c.charCodeAt(0))
    const image = await createImageBitmap(new Blob([bytes]))
    const canvas = new OffscreenCanvas(image.width, image.height)
    const context = canvas.getContext("2d")!
    context.drawImage(image, 0, 0)
    const px = context.getImageData(0, 0, image.width, image.height).data
    const out: [number, number][] = []
    let open = false
    for (let y = 0; y < image.height; y++) {
      const from = y * image.width * 4
      let marked = false
      for (let x = 1; x < image.width && !marked; x++)
        marked =
          [0, 1, 2].reduce(
            (sum, c) => sum + Math.abs(px[from + x * 4 + c]! - px[from + c]!),
            0
          ) > 90
      if (marked && !open) out.push([y, y + 1])
      else if (marked) out[out.length - 1]![1] = y + 1
      open = marked
    }
    return out
  }, png.toString("base64"))
  return found.map(([top, bottom]) => [top + clip.y, bottom + clip.y] as const)
}

/** Mỗi dòng đang thấy có đúng một số, nằm ngang dòng chữ đầu tiên của dòng đó. */
async function numbersBesideLines(page: Page, root: Locator) {
  const card = await rect(root.locator("[data-slot=code-block-content]"))
  const gutter = await rect(root.locator("[data-slot=code-block-line-numbers]"))
  const lines = (
    await root.locator("[data-slot=code-block-line]").evaluateAll((all) =>
      all.map((el) => {
        const { top, bottom } = el.getBoundingClientRect()
        return { top, bottom }
      })
    )
  ).filter((l) => l.top >= card.y - 1 && l.bottom <= card.y + card.height + 1)
  expect(lines.length).toBeGreaterThan(3)
  // Bỏ 4 px đầu (viền khung, vạch của dòng nổi bật) và vạch ngăn 1 px cuối cột.
  const marks = await ink(page, {
    x: gutter.x + 4,
    y: card.y + 2,
    width: gutter.width - 6,
    height: card.height - 4,
  })
  expect(marks.length).toBe(lines.length)
  lines.forEach((line, i) => {
    expect(marks[i]![0]).toBeGreaterThanOrEqual(line.top)
    expect(marks[i]![1]).toBeLessThanOrEqual(line.top + 20)
  })
}

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 640, height: 900 })
  await page.goto("/review/code-lines")
  await hydrated(page)
})

test("số dòng đứng đúng dòng khi mã xuống dòng", async ({ page }) => {
  const root = box(page, "wrap")
  await root.scrollIntoViewIfNeeded()
  const second = await rect(row(root, 2))
  expect(second.height).toBeGreaterThanOrEqual(40)
  await numbersBesideLines(page, root)
  // Dòng trống vẫn cao một dòng, kể cả dòng cuối.
  expect((await rect(row(root, 3))).height).toBe(20)
  expect((await rect(row(box(page, "blank end"), 6))).height).toBe(20)
})

test("có chiều cao tối đa thì cột số cuộn cùng mã", async ({ page }) => {
  const root = box(page, "max height")
  await root.scrollIntoViewIfNeeded()
  expect((await rect(root.locator("[data-slot=code-block]"))).height).toBe(160)
  await numbersBesideLines(page, root)
  await root.locator("pre").evaluate((el) => el.scrollTo(0, el.scrollHeight))
  await expect(row(root, 24)).toBeInViewport()
  await numbersBesideLines(page, root)
})

test("cuộn ngang: số và dấu đứng yên, chữ chạy phía dưới", async ({ page }) => {
  const root = box(page, "diff")
  await root.evaluate((el) =>
    el.scrollIntoView({ block: "center", behavior: "instant" })
  )
  const pre = root.locator("pre")
  const cell = row(root, 4).locator("[data-line]")
  const before = await rect(cell)
  const card = await rect(root.locator("[data-slot=code-block-content]"))
  const lead = () =>
    page.screenshot({
      clip: {
        x: card.x,
        y: card.y,
        width: before.x + before.width - card.x,
        height: card.height,
      },
    })
  const still = await lead()
  await pre.evaluate((el) => el.scrollTo(el.scrollWidth, 0))
  expect(await pre.evaluate((el) => el.scrollLeft)).toBeGreaterThan(100)
  expect((await rect(cell)).x).toBe(before.x)
  await numbersBesideLines(page, root)
  // Chữ của mã không đè lên ô đầu dòng, cũng không lộ ra dưới số và dấu.
  expect(
    await cell.evaluate((el) => {
      const { left, right, top } = el.getBoundingClientRect()
      return [left + 6, (left + right) / 2, right - 4].every(
        (x) => document.elementFromPoint(x, top + 10) === el
      )
    })
  ).toBe(true)
  expect(still.equals(await lead())).toBe(true)
  // Cuộn hết sang phải: nền của dòng vẫn phủ tới mép thẻ.
  const line = await rect(row(root, 4))
  expect(line.x + line.width).toBeGreaterThanOrEqual(card.x + card.width - 1)
})

test("dòng nào nằm ngang nút nổi thì chừa chỗ cho nút, dòng khác thì không", async ({
  page,
}) => {
  for (const [name, beside] of [
    ["first line", 1],
    ["diff vertical", 1],
    ["small", 2],
  ] as const) {
    const root = box(page, name)
    const lines = await root.evaluate((el) => {
      const bar = el
        .querySelector("[data-slot=code-block-actions]")!
        .getBoundingClientRect()
      return [...el.querySelectorAll("[data-slot=code-block-line]")].map(
        (line) => {
          const { top, bottom } = line.getBoundingClientRect()
          const cover = line.lastElementChild!
          return {
            beside: Math.min(bottom, bar.bottom) - Math.max(top, bar.top) > 1,
            covered:
              cover.getAttribute("aria-hidden") === "true" &&
              cover.getBoundingClientRect().left <= bar.left,
          }
        }
      )
    })
    expect(lines.filter((line) => line.beside).length, name).toBe(beside)
    for (const [i, line] of lines.entries())
      expect(line.covered, `${name}, dòng ${i + 1}`).toBe(line.beside)
  }
})

test("dòng trống ở cuối, không có số dòng: vẫn cao một dòng", async ({
  page,
}) => {
  const lines = box(page, "blank end marked").locator(
    "[data-slot=code-block-line]"
  )
  await expect(lines).toHaveCount(2)
  await expect(lines.last()).toHaveText("")
  expect((await rect(lines.last())).height).toBe(20)
})

test("dòng dài chạy dưới nút nổi: chữ được che, cuộn hết thì đọc đủ", async ({
  page,
}) => {
  const root = box(page, "first line")
  await root.scrollIntoViewIfNeeded()
  const bar = await rect(root.locator("[data-slot=code-block-actions]"))
  const pre = root.locator("pre")
  // Khe giữa hai nút và quanh nút không có nét chữ nào.
  const end = row(root, 1).locator("> span").last()
  const cover = await rect(end)
  expect(cover.x + 16).toBeLessThanOrEqual(bar.x)
  await root
    .locator("[data-slot=code-block-actions]")
    .evaluate((el) => (el.style.visibility = "hidden"))
  expect(
    await ink(page, {
      x: cover.x + 16,
      y: cover.y,
      width: cover.width - 18,
      height: cover.height,
    })
  ).toEqual([])
  // Mép trái của phần che mờ dần: ở đó còn thấy chữ.
  expect(
    await ink(page, {
      x: cover.x,
      y: cover.y,
      width: 8,
      height: cover.height,
    })
  ).not.toEqual([])
  await pre.evaluate((el) => el.scrollTo(el.scrollWidth, 0))
  const last = await row(root, 1)
    .locator("[data-slot=code-block-line-content]")
    .evaluate((el) => {
      const range = document.createRange()
      range.selectNodeContents(el)
      return Math.max(...[...range.getClientRects()].map((r) => r.right))
    })
  expect(last).toBeLessThanOrEqual(cover.x + 16)
})

test("mã cuộn dọc: dòng nào tới chỗ nút cũng được che", async ({ page }) => {
  const root = box(page, "max height wide")
  await root.scrollIntoViewIfNeeded()
  const actions = root.locator("[data-slot=code-block-actions]")
  const bar = await rect(actions)
  await actions.evaluate((el) => (el.style.visibility = "hidden"))
  for (const top of [0, 110, 230]) {
    await root.locator("pre").evaluate((el, y) => el.scrollTo(0, y), top)
    expect(await ink(page, bar), `cuộn ${top}`).toEqual([])
  }
})

test("khung gọn: hai dòng đầu đều dừng trước nút", async ({ page }) => {
  const root = box(page, "small")
  const bar = await rect(root.locator("[data-slot=code-block-actions]"))
  const texts = await root
    .locator("[data-slot=code-block-line-content]")
    .evaluateAll((all) =>
      all.map((el) => {
        const range = document.createRange()
        range.selectNodeContents(el)
        const { top, right } = range.getBoundingClientRect()
        return { top, right }
      })
    )
  // Nút cao 28 nên nằm ngang cả dòng thứ hai; dòng này dài, xuống hai dòng.
  const beside = texts.filter((t) => t.top < bar.y + bar.height)
  expect(beside.length).toBe(2)
  for (const t of beside) expect(t.right).toBeLessThanOrEqual(bar.x)
  expect(beside[1]!.right).toBeGreaterThan(bar.x - 60)
})

test("dòng thêm, bớt, nổi bật: thẻ, dấu, tên đọc", async ({ page }) => {
  const root = box(page, "diff")
  await expect(root).toMatchAriaSnapshot(`
    - figure "contact-form.ts":
      - button "Copy code"
      - code:
        - deletion: "Removed: const response = await fetch(\\"/api/contact\\")"
        - insertion: /Added. const response/
        - mark: "Highlighted: form.reset()"
  `)
  const cells = await root
    .locator("[data-line]")
    .evaluateAll((all) =>
      all.map((el) =>
        ["::before", "::after"]
          .map(
            (part) => JSON.parse(getComputedStyle(el, part).content) as string
          )
          .join("")
      )
    )
  expect(cells).toEqual(["1", "2", "3\u2212", "4+", "5", "6", "7", "8"])
  // Dòng nổi bật không có dấu nhưng có vạch ở mép (còn thấy khi in, khi tương phản cao).
  expect(
    await row(root, 8)
      .locator("[data-line]")
      .evaluate((el) => getComputedStyle(el).borderInlineStartWidth)
  ).toBe("3px")
  for (const [line, name] of [
    [3, "error"],
    [4, "success"],
    [8, "brand"],
  ] as const)
    expect(await background(row(root, line)), name).toBe(
      await token(page, `--color-bg-${name}-primary`)
    )
  // Viền của thẻ vẽ trên nền các dòng: ở mép phải, dòng có màu và dòng thường như nhau.
  await root.scrollIntoViewIfNeeded()
  const card = await rect(root.locator("[data-slot=code-block]"))
  const edge = async (line: number) => {
    const { y, height } = await rect(row(root, line))
    const x = card.x + card.width - 1
    return page.screenshot({ clip: { x, y, width: 1, height } })
  }
  expect((await edge(4)).equals(await edge(5))).toBe(true)
  // Trình duyệt vốn gạch chân ins và gạch ngang del: mã phải đọc được nguyên chữ.
  for (const tag of ["ins", "del"])
    await expect(root.locator(tag)).toHaveCSS("text-decoration-line", "none")

  // Một dòng có trong nhiều danh sách: bớt thắng thêm, thêm thắng nổi bật.
  expect(
    await box(page, "start diff")
      .locator("[data-slot=code-block-line]")
      .evaluateAll((all) => all.map((el) => el.getAttribute("data-mark")))
  ).toEqual(["removed", null, "added", "highlighted", null])
})

for (const theme of ["light", "dark"] as const)
  test(`màu trên nền dòng thêm, bớt, nổi bật đủ tương phản (${theme})`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: theme })
    await page.evaluate(
      (dark) => document.documentElement.classList.toggle("dark", dark),
      theme === "dark"
    )
    const low = await page.evaluate(() => {
      const context = Object.assign(document.createElement("canvas"), {
        width: 1,
        height: 1,
      }).getContext("2d", { willReadFrequently: true })!
      const light = (color: string) => {
        context.clearRect(0, 0, 1, 1)
        context.fillStyle = color
        context.fillRect(0, 0, 1, 1)
        const [r, g, b] = [
          ...context.getImageData(0, 0, 1, 1).data.slice(0, 3),
        ].map((v) => {
          const c = v / 255
          return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
        }) as [number, number, number]
        return 0.2126 * r + 0.7152 * g + 0.0722 * b
      }
      const ratio = (a: string, b: string) => {
        const [x, y] = [light(a), light(b)].sort((m, n) => n - m) as [
          number,
          number,
        ]
        return (x + 0.05) / (y + 0.05)
      }
      const out: string[] = []
      let seen = 0
      for (const line of document.querySelectorAll("[data-mark]")) {
        const back = getComputedStyle(line).backgroundColor
        const cell = line.querySelector("[data-line]")!
        const code = line.querySelector("[data-slot=code-block-line-content]")!
        const colors = [
          ["số", getComputedStyle(cell, "::before").color],
          ["dấu", getComputedStyle(cell, "::after").color],
          ["chữ", getComputedStyle(code).color],
          ...[...code.querySelectorAll("span")].map((s) => [
            s.textContent,
            getComputedStyle(s).color,
          ]),
        ] as [string, string][]
        for (const [what, color] of colors) {
          seen++
          const r = ratio(color, back)
          if (r < 4.5)
            out.push(
              `${line.getAttribute("data-mark")} ${what} ${r.toFixed(2)}`
            )
        }
      }
      if (seen < 40) out.push(`chỉ đo được ${seen} màu`)
      return out
    })
    expect(low).toEqual([])
  })

test("bôi đen rồi chép được đúng mã, không dính số dòng và dấu", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  for (const name of ["diff", "wrap", "start line", "small plain"]) {
    const pre = box(page, name).locator("pre")
    await pre.scrollIntoViewIfNeeded()
    const text = await pre.evaluate((el) => {
      getSelection()!.selectAllChildren(el)
      return el.textContent
    })
    expect(text.split("\n").length, name).toBeGreaterThan(3)
    await page.evaluate(() => navigator.clipboard.writeText(""))
    await page.keyboard.press("ControlOrMeta+c")
    await expect
      .poll(() => page.evaluate(() => navigator.clipboard.readText()), name)
      .toBe(text)
  }
})

test("nút chép: mã sau khi sửa, không có dòng đã bớt", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  const read = () => page.evaluate(() => navigator.clipboard.readText())
  const diff = box(page, "diff")
  const code = await diff.locator("code").innerText()
  await diff.getByRole("button", { name: "Copy code" }).click()
  await expect.poll(read).toContain("form.reset()")
  const copied = await read()
  expect(copied.split("\n").length).toBe(7)
  expect(copied).toContain('method: "POST"')
  expect(copied).not.toContain('fetch("/api/contact")')
  expect(code).toContain('fetch("/api/contact")')

  // Đoạn trích từ giữa tệp: dòng đã bớt đếm từ số dòng đầu.
  await box(page, "start diff")
    .getByRole("button", { name: "Copy code" })
    .click()
  await expect.poll(read).toContain("export function Save")
  expect((await read()).split("\n").length).toBe(4)
  expect(await read()).not.toContain("import")

  // Trong tab: mã của tab đang mở, cũng bỏ dòng đã bớt.
  const tabs = box(page, "tabs")
  await expect(openPanel(tabs).locator("mark")).toHaveCount(1)
  await tabs.getByRole("button", { name: "Copy code" }).click()
  await expect.poll(read).toContain("import")
  await tabs.getByRole("tab", { name: "form.ts" }).click()
  await expect(openPanel(tabs).getByRole("deletion")).toHaveCount(1)
  await expect(openPanel(tabs).getByRole("insertion")).toHaveCount(1)
  await expect(
    openPanel(tabs).locator("[data-slot=code-block-line-numbers]")
  ).toHaveCount(1)
  await tabs.getByRole("button", { name: /Cop/ }).click()
  await expect.poll(read).toBe(copied)
})

test("số dòng đầu: cột số, dòng nổi bật và nút chép cùng đếm từ đó", async ({
  page,
}) => {
  const root = box(page, "start line")
  await expect(root.locator("[data-line]")).toHaveCount(5)
  expect(
    await root
      .locator("[data-line]")
      .evaluateAll((all) =>
        all.map(
          (el) => JSON.parse(getComputedStyle(el, "::before").content) as string
        )
      )
  ).toEqual(["98", "99", "100", "101", "102"])
  await expect(root.locator("[data-mark]")).toHaveCount(1)
  await expect(root.locator("mark")).toContainText("return <Button")
  // Cột đủ rộng cho số dài nhất: chữ số không chạm mép.
  const gutter = await rect(root.locator("[data-slot=code-block-line-numbers]"))
  await root.scrollIntoViewIfNeeded()
  await numbersBesideLines(page, root)
  expect(gutter.width).toBeGreaterThan(54)
})

test("tiêu đề: tên của khung, nút nằm cùng hàng, không đè lên mã", async ({
  page,
}) => {
  for (const name of ["title", "title vertical"]) {
    const root = box(page, name)
    const figure = root.getByRole("figure", {
      name: "src/components/save-button.tsx",
    })
    await expect(figure).toBeVisible()
    const header = figure.locator("[data-slot=code-block-header]")
    await expect(
      header.getByRole("button", { name: "Copy code" })
    ).toBeVisible()
    await expect(figure.getByRole("button", { name: "Copy code" })).toHaveCount(
      1
    )
    const code = await rect(figure.locator("[data-slot=code-block-content]"))
    const bar = await rect(header.locator("[data-slot=code-block-actions]"))
    const card = await rect(figure)
    expect(bar.y + bar.height).toBeLessThanOrEqual(code.y)
    // Nút ở sát mép phải, cách 8.
    expect(card.x + card.width - bar.x - bar.width).toBe(8)
  }
  // Không có nút nào: chỉ còn tên. Không có tiêu đề: nơi dùng đặt tên bằng aria-label.
  const alone = box(page, "title alone")
  await expect(
    alone.getByRole("figure", { name: "save-button.tsx" })
  ).toBeVisible()
  await expect(alone.getByRole("button")).toHaveCount(0)
  await expect(
    box(page, "named").getByRole("figure", { name: "Save button" })
  ).toBeVisible()
  await expect(box(page, "plain").getByRole("figure")).toHaveCount(0)
})

test("màn 320: tên dài xuống dòng thẳng hàng với chữ, không tràn", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 900 })
  const title = box(page, "title").locator("[data-slot=code-block-title]")
  const lefts = await title.evaluate((el) => {
    const range = document.createRange()
    range.selectNodeContents(el.lastChild!)
    return [...range.getClientRects()].map((r) => Math.round(r.left))
  })
  expect(lefts.length).toBeGreaterThan(1)
  expect(new Set(lefts).size).toBe(1)
  const icon = await rect(title.locator("svg"))
  expect(lefts[0]! - (icon.x + icon.width)).toBeGreaterThanOrEqual(5)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320
  )
})

test("trang viết từ phải sang trái: mã vẫn viết từ trái, số dòng bên trái", async ({
  page,
}) => {
  const root = box(page, "rtl")
  const card = await rect(root.locator("[data-slot=code-block-content]"))
  const gutter = await rect(root.locator("[data-slot=code-block-line-numbers]"))
  expect(gutter.x).toBe(card.x)
  const text = await rect(
    row(root, 1).locator("[data-slot=code-block-line-content]")
  )
  expect(text.x - (gutter.x + gutter.width)).toBe(20)
  // Tên ở bên phải, nút chép bên trái như trang.
  const title = await rect(root.locator("[data-slot=code-block-title]"))
  const copy = await rect(root.getByRole("button", { name: "Copy code" }))
  expect(copy.x + copy.width).toBeLessThanOrEqual(title.x)
})

test("thu gọn: chỉ khi mã cao hơn khung, kể cả khi mã dài dần", async ({
  page,
}) => {
  const more = (name: string) =>
    box(page, name).getByRole("button", { name: "Show more" })
  await expect(more("collapsible")).toBeVisible()
  await expect(more("collapsible wrap")).toBeVisible()
  // Khung hẹp: chiều cao thật gấp ba ước lượng 80 chữ một dòng.
  await expect(more("collapsible narrow")).toBeVisible()
  await expect(more("collapsible short")).toHaveCount(0)
  await expect(more("growing")).toHaveCount(0)
  const short = await rect(
    box(page, "collapsible short").locator("[data-slot=code-block-content]")
  )
  expect(short.height).toBeLessThan(200)

  const add = box(page, "growing").getByRole("button", { name: "Add lines" })
  const content = box(page, "growing").locator("[data-slot=code-block-content]")
  await add.click()
  await expect(more("growing")).toHaveCount(0)
  await add.click()
  await expect(more("growing")).toBeVisible()
  expect((await rect(content)).height).toBe(320)
  await more("growing").focus()
  await page.keyboard.press("Enter")
  const less = box(page, "growing").getByRole("button", { name: "Show less" })
  await expect(less).toBeFocused()
  expect((await rect(content)).height).toBe(500)
  await page.keyboard.press("Enter")
  await expect(more("growing")).toBeFocused()
  expect((await rect(content)).height).toBe(320)
})

test("trước khi có JavaScript: mã dài đã thu gọn sẵn, không giật khi tải xong", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false })
  const page = await context.newPage()
  await page.goto("/review/code-lines")
  for (const [name, count] of [
    ["collapsible", 1],
    ["collapsible wrap", 1],
    ["collapsible short", 0],
  ] as const)
    await expect(
      box(page, name).getByText("Show more", { exact: true }),
      name
    ).toHaveCount(count)
  await context.close()
})
