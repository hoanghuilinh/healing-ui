import { expect, test, type Locator, type Page } from "@playwright/test"

import { typedText } from "./cut-text"
import { ready } from "./hydrated"
import { settled } from "./settled"

// Màn cảm ứng không rê chuột được: thứ gì chỉ hiện khi rê chuột thì phải có cách khác để thấy (docs/ui-rules.md, mục "Rê chuột và chạm").
const PHONE = {
  hasTouch: true,
  isMobile: true,
  viewport: { width: 390, height: 844 },
}
const TABLET = { ...PHONE, viewport: { width: 1180, height: 820 } }

async function open(page: Page, path: string) {
  await page.goto(path)
  await ready(page)
}

// Lời giải thích sau một nút nhỏ: trang docs, tên nút, tên khung, chữ trong khung.
const HELP = [
  ["tooltip", "Trợ giúp: Mã số thuế", "Mã số thuế", "10 hoặc 13 chữ số"],
  ["input-group", "Mã giới thiệu là gì?", "Mã giới thiệu", "Mã 6 ký tự"],
  ["date-input", "Which time zone?", "Time zone", "your own time zone"],
  ["metric", "Trợ giúp: Tỷ lệ chuyển đổi", "Tỷ lệ chuyển đổi", "Số phiên"],
] as const

// Cùng kiểu, trong block. Bảng giá có hai bố cục: bảng ngang trên máy tính bảng, từng gói xếp dọc trên điện thoại.
// Bản đồ văn phòng chỉ có từ 1024 px; điện thoại viết thẳng địa chỉ (tests/blocks.spec.ts).
const BLOCK_HELP = [
  ["pricing-03", /^About Users$/, "Users", "People who can sign in", "cả hai"],
  ["pricing-20", /^About Users$/, "Users", "People who can sign in", "cả hai"],
  ["contact-20", /^Melbourne/, /^Melbourne/, "100 Smith", "máy tính bảng"],
  ["data-table-01", /more:/, "More teams", "Finance", "máy tính bảng"],
] as const

test.describe("điện thoại", () => {
  test.use(PHONE)

  test("message: chạm vào tin thì cụm thao tác hiện; chạm lại, chạm tin khác thì ẩn; đang ẩn thì không nhận cú chạm", async ({
    page,
  }) => {
    await open(page, "/review/nested-events")
    const lan = page.getByRole("article", { name: "Lan" })
    const minh = page.getByRole("article", { name: "Minh" })
    const panel = (message: typeof lan) =>
      message.locator("[data-slot=message-actions-anchor]")
    const catchesTaps = (message: typeof lan) =>
      panel(message).evaluate((el) => {
        el.scrollIntoView({ block: "center", behavior: "instant" })
        const box = el.getBoundingClientRect()
        const at = document.elementFromPoint(
          box.x + box.width / 2,
          box.y + box.height / 2
        )
        return el.contains(at)
      })
    const text = (message: typeof lan) =>
      message.getByText("Is the checkout ready?")

    await expect(panel(lan)).toHaveCSS("opacity", "0")
    expect(await catchesTaps(lan)).toBe(false)
    await text(lan).tap({ position: { x: 20, y: 18 } })
    await expect(panel(lan)).toHaveCSS("opacity", "1")
    expect(await catchesTaps(lan)).toBe(true)
    // Ngón tay cần vùng chạm rộng hơn hình: nút 20, chạm được 32.
    expect(
      await lan.getByRole("button", { name: "More" }).evaluate((el) => {
        const box = el.getBoundingClientRect()
        const hit = (x: number, y: number) =>
          el.contains(document.elementFromPoint(x, y))
        const y = box.y + box.height / 2
        return [
          box.width,
          hit(box.x - 5, y),
          hit(box.right + 5, y),
          hit(box.x + 10, box.y - 5),
          hit(box.x + 10, box.bottom + 5),
        ]
      })
    ).toEqual([20, true, true, true, true])

    await text(minh).tap({ position: { x: 20, y: 18 } })
    await expect(panel(minh)).toHaveCSS("opacity", "1")
    await expect(panel(lan)).toHaveCSS("opacity", "0")
    await text(minh).tap({ position: { x: 20, y: 18 } })
    await expect(panel(minh)).toHaveCSS("opacity", "0")

    // Chạm vào link trong tin thì chỉ link đó chạy.
    await lan.getByRole("link", { name: "Design file" }).tap()
    await expect(page).toHaveURL(/#design$/)
    await expect(lan).not.toHaveAttribute("data-tapped")
  })

  test("message: menu mở từ cụm thao tác thì cụm ở lại tới khi menu đóng", async ({
    page,
  }) => {
    await open(page, "/review/nested-events")
    const lan = page.getByRole("article", { name: "Lan" })
    const panel = lan.locator("[data-slot=message-actions-anchor]")
    await lan
      .getByText("Is the checkout ready?")
      .tap({ position: { x: 20, y: 18 } })
    await lan.getByRole("button", { name: "More" }).tap()
    const edit = page.getByRole("menuitem", { name: "Edit" })
    await expect(edit).toBeVisible()
    await settled(page.getByRole("menu"))
    await expect(panel).toHaveCSS("opacity", "1")
    await settled(edit)
    await edit.tap()
    await expect(page.getByRole("menu")).toHaveCount(0)
    // Chọn trong menu không phải là chạm vào tin.
    await expect(lan).not.toHaveAttribute("data-tapped")
    await page.getByRole("heading", { name: "Nested events" }).tap()
    await expect(panel).toHaveCSS("opacity", "0")
  })

  test("message: focus sang ô khác thì cụm thao tác ẩn; cú chạm mà nơi dùng đã xử lý thì tin để yên", async ({
    page,
  }) => {
    await open(page, "/review/nested-events")
    const lan = page.getByRole("article", { name: "Lan" })
    const text = lan.getByText("Is the checkout ready?")
    const tap = () => text.tap({ position: { x: 20, y: 18 } })
    await tap()
    await expect(lan).toHaveAttribute("data-tapped")
    // Nút Trả lời thường đưa focus xuống ô soạn tin.
    await page
      .getByRole("textbox")
      .first()
      .evaluate((el) => (el as HTMLElement).focus())
    await expect(lan).not.toHaveAttribute("data-tapped")

    await text.evaluate((el) =>
      el.addEventListener("click", (e) => e.preventDefault(), { once: true })
    )
    await tap()
    // Cú chạm đầu bị bỏ qua thì cú thứ hai mới mở cụm.
    await tap()
    await expect(lan).toHaveAttribute("data-tapped")
  })

  for (const width of [320, 344])
    test.describe(`màn ${width}`, () => {
      test.use({ viewport: { width, height: 844 } })

      test("color picker: mã rộng nhất và 100% vẫn hiện trọn trong ô", async ({
        page,
      }) => {
        await open(page, "/docs/components/color-picker")
        const codes = page.getByRole("textbox", { name: /hex color$/i })
        await expect(codes.first()).toBeVisible()
        for (const code of await codes.all()) {
          await code.fill("CCCCCC")
          await code.press("Enter")
          await expect(code).toHaveValue("CCCCCC")
        }
        expect(await typedText(page)).toEqual([])
      })
    })

  test("thanh bên: nút mở, nút X, nút tìm của ngăn kéo nhận chạm trong ô 44, rộng hơn nút đang thấy", async ({
    page,
  }) => {
    /** Từ tâm nút dò ra bốn phía, đếm số điểm ảnh liền nhau mà chạm vào thì trúng nút. */
    const reach = (button: Locator) =>
      button.evaluate((el) => {
        const box = el.getBoundingClientRect()
        const x = box.x + box.width / 2
        const y = box.y + box.height / 2
        const own = (dx: number, dy: number) =>
          el.contains(document.elementFromPoint(x + dx, y + dy))
        const run = (hit: (n: number) => boolean) => {
          let from = 0
          let to = 0
          while (from > -60 && hit(from - 1)) from--
          while (to < 60 && hit(to + 1)) to++
          return to - from + 1
        }
        return {
          seen: [box.width, box.height],
          tap: [run((n) => own(n, 0)), run((n) => own(0, n))],
        }
      })
    const size = { seen: [36, 36], tap: [44, 44] }
    await open(page, "/view/sidebar-04")
    const menu = page.getByRole("button", { name: "Open menu" })
    expect(await reach(menu)).toEqual(size)
    await menu.tap()
    const close = page.getByRole("button", { name: "Close menu" })
    await settled(close)
    expect(await reach(close)).toEqual(size)
    const search = page.getByRole("dialog").getByRole("button", {
      name: "Search",
    })
    expect(await reach(search)).toEqual({ seen: [28, 28], tap: [44, 44] })
    await close.tap()
    await expect(page.getByRole("dialog")).toHaveCount(0)
  })

  test("property field: ô chọn luôn có mũi tên", async ({ page }) => {
    await open(page, "/docs/components/property-field")
    const panel = page.getByRole("region", { name: "Thuộc tính task" })
    await expect(
      panel.getByRole("button", { name: "Priority Empty" }).locator("svg")
    ).toBeVisible()
  })

  for (const [path, button, title, text] of HELP) {
    test(`${path}: chạm vào icon trợ giúp thì mở lời giải thích`, async ({
      page,
    }) => {
      await open(page, `/docs/components/${path}`)
      const help = page.getByRole("button", { name: button })
      await help.tap()
      const popup = page.getByRole("dialog", { name: title })
      await expect(popup).toContainText(text)
      await settled(popup)
      const box = (await popup.boundingBox())!
      expect(box.x).toBeGreaterThanOrEqual(0)
      expect(box.x + box.width).toBeLessThanOrEqual(390)
      await page.getByRole("heading", { level: 1 }).tap()
      await expect(popup).toHaveCount(0)
    })
  }
})

for (const [device, use] of [
  ["điện thoại", PHONE],
  ["máy tính bảng", TABLET],
] as const) {
  test.describe(device, () => {
    test.use(use)

    for (const [name, card] of [
      ["testimonial-14", "[data-slot=testimonial-glass-cards] li"],
      ["testimonial-15", "[data-slot=testimonial-glass-grid-card]"],
    ]) {
      test(`${name}: trích dẫn hiện sẵn, nằm gọn trong ảnh`, async ({
        page,
      }) => {
        await open(page, `/view/${name}`)
        const cards = page.locator(card)
        const quotes = await cards.evaluateAll((els) =>
          els
            .filter((el) => el.checkVisibility())
            .map((el) => {
              const quote = el.querySelector("blockquote")!
              const glass = el.querySelector("figure")!
              return {
                open: quote.clientHeight > 60,
                whole: quote.scrollHeight - quote.clientHeight,
                inside:
                  glass.getBoundingClientRect().top >=
                  el.getBoundingClientRect().top,
              }
            })
        )
        expect(quotes.length).toBeGreaterThan(2)
        expect(quotes).toEqual(
          quotes.map(() => ({ open: true, whole: 0, inside: true }))
        )
      })
    }
  })
}

for (const [name, button, title, text, devices] of BLOCK_HELP) {
  for (const [device, use] of [
    ["điện thoại", PHONE],
    ["máy tính bảng", TABLET],
  ] as const) {
    if (devices !== "cả hai" && devices !== device) continue
    test.describe(device, () => {
      test.use(use)

      test(`${name}: chạm thì mở, chạm ra ngoài thì đóng`, async ({ page }) => {
        await open(page, `/view/${name}`)
        await page.getByRole("button", { name: button }).first().tap()
        const popup = page.getByRole("dialog", { name: title })
        await expect(popup).toContainText(text)
        await settled(popup)
        const box = (await popup.boundingBox())!
        expect(box.x).toBeGreaterThanOrEqual(0)
        expect(box.x + box.width).toBeLessThanOrEqual(use.viewport.width)
        await page.getByRole("heading").first().tap()
        await expect(popup).toHaveCount(0)
      })
    })
  }
}

test.describe("máy tính", () => {
  for (const [path, button, title, text] of [
    ...HELP.map(([p, ...rest]) => [`/docs/components/${p}`, ...rest] as const),
    ...BLOCK_HELP.map(([p, ...rest]) => [`/view/${p}`, ...rest] as const),
  ]) {
    test(`${path}: rê chuột thì lời giải thích hiện, rê ra thì ẩn`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: 1280, height: 900 })
      await open(page, path)
      const help = page.getByRole("button", { name: button }).first()
      // Trang cuộn mượt: để hover() tự cuộn thì chuột tới nơi trước nút.
      await help.evaluate((el) =>
        el.scrollIntoView({ block: "center", behavior: "instant" })
      )
      await help.hover()
      const popup = page.getByRole("dialog", { name: title })
      await expect(popup).toContainText(text)
      await page.mouse.move(2, 2, { steps: 5 })
      await expect(popup).toHaveCount(0)
    })
  }
})
