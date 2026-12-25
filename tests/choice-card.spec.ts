import { expect, test } from "@playwright/test"

// Choice card (docs/mapping/choice-card.md): bấm bất kỳ đâu trên thẻ là chọn; chọn thì viền brand 2; md cao hơn sm.

const PAGE = "/docs/components/choice-card"
const card = (page: import("@playwright/test").Page, title: string) =>
  page.locator("#radio, #checkbox, #switch").locator("xpath=following::*[@data-slot='choice-card']").filter({ hasText: title }).first()

test("choice card: bấm thẻ chọn radio, viền brand", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const solo = card(page, "Cá nhân")
  const radio = solo.getByRole("radio")
  await expect(radio).not.toBeChecked()
  await solo.scrollIntoViewIfNeeded()
  const box = (await solo.boundingBox())!
  await page.mouse.click(box.x + box.width / 2, box.y + box.height - 6)
  await expect(radio).toBeChecked()
  await expect(card(page, "Nhóm").getByRole("radio")).not.toBeChecked()
  await expect.poll(() => solo.evaluate((el) => getComputedStyle(el).boxShadow)).toMatch(/0px 0px 0px 2px inset/)
})

test("choice card: checkbox, switch, mô tả nối aria, size", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const push = card(page, "Thông báo đẩy")
  const cb = push.getByRole("checkbox")
  await expect(cb).not.toBeChecked()
  // Bấm lên dòng mô tả (lớp ::after của nhãn phủ cả thẻ nên điểm bấm thuộc nhãn).
  const desc = push.getByText("Ngay khi có người nhắc tới bạn.")
  await desc.scrollIntoViewIfNeeded()
  const d = (await desc.boundingBox())!
  await page.mouse.click(d.x + d.width / 2, d.y + d.height / 2)
  await expect(cb).toBeChecked()
  expect(await cb.getAttribute("aria-describedby")).toBeTruthy()

  const weekly = card(page, "Bản tin hằng tuần")
  const sw = weekly.getByRole("switch")
  await expect(sw).not.toBeChecked()
  await weekly.click({ position: { x: 20, y: 20 } })
  await expect(sw).toBeChecked()

  // Cùng một nội dung ở hai cỡ (phần Size vẽ lại phần Chọn một).
  const sm = page.locator("section[aria-labelledby=size] [data-slot=choice-card][data-size=sm]").first()
  const md = page.locator("section[aria-labelledby=radio] [data-slot=choice-card][data-size=md]").first()
  expect((await sm.boundingBox())!.height).toBeLessThan((await md.boundingBox())!.height)
})

test("choice card: rê chuột lên thẻ thì radio cũng hover (Figma state=hover)", async ({ page }) => {
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const solo = card(page, "Cá nhân")
  const radio = solo.getByRole("radio")
  await solo.scrollIntoViewIfNeeded()
  const ring = () => radio.evaluate((el) => getComputedStyle(el).boxShadow)
  const before = await ring()
  const box = (await solo.boundingBox())!
  await page.mouse.move(box.x + box.width / 2, box.y + box.height - 6)
  await expect.poll(ring).not.toBe(before)
})

test("switch card Stable: bật thì viền brand 2, tắt Switch thì thẻ nền disabled_subtle, focus Switch thì thẻ có vòng focus", async ({ page }) => {
  await page.goto("/review/switch-card")
  await page.waitForLoadState("networkidle")
  const cards = page.locator("#sm [data-slot=choice-card]")
  const ring = (i: number) => cards.nth(i).evaluate((el) => getComputedStyle(el).boxShadow)
  expect(await ring(1)).toContain("0px 0px 0px 2px inset")
  const bg = (sel: string) => page.locator(sel).first().evaluate((el) => getComputedStyle(el).backgroundColor)
  expect(await bg("#disabled [data-slot=choice-card]")).not.toBe(await bg("#sm [data-slot=choice-card]"))
  await page.locator("#sm [role=switch]").first().focus()
  await page.keyboard.press("Shift+Tab")
  await page.keyboard.press("Tab")
  await expect.poll(() => ring(0)).toContain("rgb")
  expect((await ring(0)).split("rgb").length).toBeGreaterThan(2)
})

test("choice card stacked (Figma icon-card): đầu thẻ cao 64 có kẻ dưới, thân đệm 16, bấm thân thẻ chọn radio", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto("/docs/components/choice-card")
  await page.waitForLoadState("networkidle")
  const sec = page.locator("section[aria-labelledby=stacked]")
  const business = sec.getByRole("radio", { name: "Business plan" })
  const card = sec.locator("[data-layout=stacked]").nth(1)
  const header = card.locator("[data-slot=choice-card-header]")
  expect(Math.round((await header.boundingBox())!.height)).toBe(64)
  expect(await header.evaluate((el) => getComputedStyle(el).boxShadow)).toContain("0px -1px 0px 0px inset")
  expect(await card.locator("[data-slot=choice-card-body]").evaluate((el) => getComputedStyle(el).paddingTop)).toBe("16px")
  await expect(business).toHaveAttribute("aria-describedby", /.+/)
  await card.click({ position: { x: 120, y: 130 } })
  await expect(business).toBeChecked()
  expect(await header.evaluate((el) => getComputedStyle(el).boxShadow)).toContain("0px -2px 0px 0px inset")
})

test("choice card media: hình rộng hết thẻ, sm cao 120, md cao 160, ảnh phủ kín; bấm vào hình cũng chọn; điện thoại xếp một cột", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(PAGE)
  await page.waitForLoadState("networkidle")
  const sec = page.locator("section[aria-labelledby=media]")
  // Đo so với thẻ: đệm 16, hình cách chữ 12, control sát mép phải và ngang dòng tiêu đề (Figma Radio card type=media).
  const measure = (title: string) =>
    sec
      .locator("[data-slot=choice-card]")
      .filter({ hasText: title })
      .evaluate((card) => {
        const box = card.getBoundingClientRect()
        const rect = (s: string) => card.querySelector(s)!.getBoundingClientRect()
        const m = rect("[data-slot=choice-card-media]")
        const content = rect("[data-slot=field-content]")
        const control = rect("[data-slot=choice-card-control]")
        return {
          media: [m.x - box.x, m.y - box.y, box.right - m.right, m.height].map(Math.round),
          radius: getComputedStyle(card.querySelector("[data-slot=choice-card-media]")!).borderRadius,
          text: [content.x - box.x, content.y - m.bottom, control.x - content.right].map(Math.round),
          control: [box.right - control.right, control.y - content.y].map(Math.round),
        }
      })
  expect(await measure("Sáng")).toEqual({ media: [16, 16, 16, 120], radius: "4px", text: [16, 12, 4], control: [16, 0] })
  expect(await measure("Ảnh bìa")).toEqual({ media: [16, 16, 16, 160], radius: "4px", text: [16, 12, 4], control: [16, 0] })
  const fill = await sec.locator("[data-slot=choice-card-media] > img").evaluateAll((imgs) =>
    imgs.map((img) => {
      const a = img.getBoundingClientRect()
      const b = img.parentElement!.getBoundingClientRect()
      return [a.width === b.width, a.height === b.height, getComputedStyle(img).objectFit]
    })
  )
  expect(fill).toEqual([
    [true, true, "cover"],
    [true, true, "cover"],
  ])

  const dark = sec.getByRole("radio", { name: "Tối" })
  await expect(dark).not.toBeChecked()
  const media = sec.locator("[data-slot=choice-card-media]").nth(1)
  await media.scrollIntoViewIfNeeded()
  const box = (await media.boundingBox())!
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)
  await expect(dark).toBeChecked()
  await expect(sec.getByRole("radio", { name: "Sáng" })).not.toBeChecked()

  await page.setViewportSize({ width: 375, height: 800 })
  const lefts = await sec.locator("[data-slot=choice-card]").evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().x)))
  expect(new Set(lefts).size).toBe(1)
  expect(lefts).toHaveLength(5)
})
