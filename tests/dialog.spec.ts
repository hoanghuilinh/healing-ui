import { expect, test } from "@playwright/test"

import { ready } from "./hydrated"
import { settled } from "./settled"
import { inFullView } from "./full-view"

// Hành vi Dialog (docs/mapping/dialog.md): role dialog có tên, focus vào ô đầu, Tab giữ trong hộp thoại, Esc đóng và trả focus;
// rộng theo size; khung kính padding 4, bo 20, bên trong bo 16; nút X Close button 24 px cách góc 16.

const PAGE = "/docs/components/dialog"

test("dialog: mở có tên, focus vào ô đầu, Esc đóng và trả focus về nút", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
  const trigger = page.locator('section[aria-labelledby="basic"]').getByRole("button", { name: "Đổi tên" })
  await trigger.click()
  const dialog = page.getByRole("dialog", { name: "Đổi tên dự án" })
  await expect(dialog).toBeVisible()
  await expect(dialog).toHaveAccessibleDescription("Tên mới hiện cho mọi thành viên của dự án.")
  await expect(dialog.getByRole("textbox", { name: "Tên dự án" })).toBeFocused()
  await page.keyboard.press("Escape")
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
})

test("dialog: Tab chỉ đi trong hộp thoại; nút Huỷ và nút X đóng", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
  const trigger = page.locator('section[aria-labelledby="basic"]').getByRole("button", { name: "Đổi tên" })
  await trigger.click()
  const dialog = page.getByRole("dialog", { name: "Đổi tên dự án" })
  for (let i = 0; i < 6; i++) {
    await page.keyboard.press("Tab")
    // Base UI đưa focus từ chốt chặn (focus guard) về đầu hộp thoại sau một nhịp: đợi bằng poll.
    await expect.poll(() => page.evaluate(() => !!document.activeElement?.closest("[role=dialog]"))).toBe(true)
  }
  await settled(dialog)
  await dialog.getByRole("button", { name: "Huỷ" }).click()
  await expect(dialog).toBeHidden()
  await trigger.click()
  await settled(dialog)
  await dialog.getByRole("button", { name: "Close" }).click()
  await expect(dialog).toBeHidden()
})

test("dialog: form trong hộp thoại: Enter gửi, còn ô sai thì ở lại, gửi được mới đóng; bấm ra ngoài không mất chữ đang gõ", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
  const section = page.locator('section[aria-labelledby="form"]')
  const trigger = section.getByRole("button", { name: "Mời bằng email" })
  await trigger.click()
  const dialog = page.getByRole("dialog", { name: "Mời vào nhóm" })
  const email = dialog.getByRole("textbox", { name: "Email" })
  const error = dialog.locator("[data-slot=field-error]:not([data-ending-style])")
  await expect(email).toBeFocused()
  await settled(dialog)
  // Còn ô sai: nút gửi hay phím Enter đều giữ hộp thoại lại, con trỏ về ô đó.
  await dialog.getByRole("button", { name: "Gửi lời mời" }).click()
  await expect(error).toHaveText("Nhập email.")
  await expect(email).toBeFocused()
  await page.keyboard.type("lan")
  await page.keyboard.press("Enter")
  await expect(error).toHaveText("Email có dạng ten@vidu.com.")
  await expect(dialog).toBeVisible()
  // Lớp phủ kín màn hình: bấm vào góc là bấm ra ngoài hộp thoại.
  await page.mouse.click(5, 5)
  await expect(email).toHaveValue("lan")
  await expect(dialog).toBeVisible()
  await email.fill("lan@vidu.com")
  await expect(error).toHaveCount(0)
  await email.press("Enter")
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
  await expect(section.getByRole("status")).toHaveText("Đã gửi lời mời tới lan@vidu.com.")
  // Mở lại là một form mới.
  await trigger.click()
  await expect(email).toHaveValue("")
  await expect(error).toHaveCount(0)
})

test("dialog: rộng theo size, khung kính và nút X theo Figma", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
  const W: Record<string, number> = { sm: 384, md: 448, lg: 576, xl: 768 }
  for (const size of ["sm", "md", "lg", "xl"]) {
    await page.locator('section[aria-labelledby="size"]').getByRole("button", { name: new RegExp(`^${size} `) }).click()
    const content = page.locator(`[data-slot=dialog-content][data-size=${size}]`)
    await expect(content).toBeVisible()
    // Đo bằng offset và style tính được: lúc mở có hiệu ứng scale 95% nên getBoundingClientRect chưa đúng cỡ thật.
    const m = await content.evaluate((el) => {
      const e = el as HTMLElement
      const cs = getComputedStyle(e)
      const inner = e.querySelector("[data-slot=dialog-container]") as HTMLElement
      const x = inner.querySelector("[data-slot=dialog-close][aria-label]") as HTMLElement
      const xs = getComputedStyle(x)
      return [e.offsetWidth, cs.paddingTop, cs.borderTopLeftRadius, getComputedStyle(inner).borderTopLeftRadius, x.offsetWidth, xs.right, xs.top]
    })
    expect(m).toEqual([W[size], "4px", "20px", "16px", 24, "16px", "16px"])
    await page.keyboard.press("Escape")
    await expect(content).toBeHidden()
  }
})

test("dialog: footer ngang nút ôm chữ canh phải từ 768, màn hẹp xếp dọc rộng hết (Figma Dialog footer basic, stretch)", async ({ page }) => {
  const measure = async () => {
    const dialog = page.getByRole("dialog", { name: "Đổi tên dự án" })
    await settled(dialog)
    const footer = dialog.locator("[data-slot=dialog-footer]")
    const f = await footer.boundingBox()
    const b = await footer.getByRole("button", { name: "Lưu" }).boundingBox()
    return { right: Math.round(f!.x + f!.width - (b!.x + b!.width)), wide: b!.width > f!.width / 2 }
  }
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto(PAGE)
  await ready(page)
  await page.locator('section[aria-labelledby="basic"]').getByRole("button", { name: "Đổi tên" }).click()
  expect(await measure()).toEqual({ right: 20, wide: false })
  await page.keyboard.press("Escape")
  await page.setViewportSize({ width: 375, height: 800 })
  await page.locator('section[aria-labelledby="basic"]').getByRole("button", { name: "Đổi tên" }).click()
  expect(await measure()).toEqual({ right: 20, wide: true })
})

test("dialog: nhiều bước có nút quay lại, header inline icon cách chữ 12 (Figma alignment inline, showBack)", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(PAGE)
  await ready(page)
  await page.locator('section[aria-labelledby="steps"]').getByRole("button", { name: "Mời thành viên" }).click()
  const dialog = page.getByRole("dialog", { name: "Chọn nhóm" })
  await settled(dialog)
  await expect(dialog.getByRole("button", { name: "Bước trước" })).toHaveCount(0)
  const gap = await dialog.evaluate((d) => {
    const icon = d.querySelector("[data-slot=dialog-icon]")!.getBoundingClientRect()
    const title = d.querySelector("[data-slot=dialog-title]")!.getBoundingClientRect()
    return [title.left - icon.right, title.top - icon.top]
  })
  expect(gap).toEqual([12, 0])
  await dialog.getByRole("button", { name: "Tiếp" }).click()
  const step2 = page.getByRole("dialog", { name: "Quyền sửa" })
  await expect(step2.getByText("Bước 2 trên 3")).toBeVisible()
  const back = step2.getByRole("button", { name: "Bước trước" })
  await expect(back).toHaveCSS("width", "24px")
  await settled(step2)
  await back.click()
  await expect(page.getByRole("dialog", { name: "Chọn nhóm" })).toBeVisible()
})

test("dialog: phần trái footer ở bên trái từ 768, màn hẹp nằm trên các nút (Figma footer type checkbox, information)", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  const measure = async () => {
    await page.goto(PAGE)
    await ready(page)
    await page.locator('section[aria-labelledby="footer-leading"]').getByRole("button", { name: "Rời trang" }).click()
    const dialog = page.getByRole("dialog", { name: "Rời trang khi chưa lưu?" })
    await settled(dialog)
    return dialog.evaluate((d) => {
      const f = d.querySelector("[data-slot=dialog-footer]")!.getBoundingClientRect()
      const l = d.querySelector("[data-slot=dialog-footer-leading]")!.getBoundingClientRect()
      const b = [...d.querySelectorAll("[data-slot=dialog-footer] > button")].map((e) => e.getBoundingClientRect())
      return { left: Math.round(l.left - f.left), leadTop: l.top, btnTop: Math.min(...b.map((r) => r.top)), right: Math.round(f.right - Math.max(...b.map((r) => r.right))) }
    })
  }
  await page.setViewportSize({ width: 1280, height: 900 })
  let m = await measure()
  expect(m.left).toBe(20)
  expect(m.right).toBe(20)
  await page.setViewportSize({ width: 375, height: 800 })
  m = await measure()
  expect(m.leadTop).toBeLessThan(m.btnTop)
})

test("dialog: footer mobile (Figma Mobile footer) đo theo Figma", async ({ page }) => {
  await page.goto("/docs/components/dialog")
  await ready(page)
  const footers = page.locator('section[aria-labelledby="mobile-footer"] [data-slot=dialog-footer]')
  const box = async (i: number) => (await footers.nth(i).boundingBox())!
  // basic: 1 + 16 + 44 + 16 = 77; legal 105 (chữ 16 + khe 12); vertical 133.
  expect(Math.round((await box(0)).height)).toBe(77)
  expect(Math.round((await box(4)).height)).toBe(105)
  expect(Math.round((await box(5)).height)).toBe(133)
  // basic: nút canh phải, một hàng.
  const btns = footers.nth(0).getByRole("button")
  const [a, b] = [(await btns.nth(0).boundingBox())!, (await btns.nth(1).boundingBox())!]
  expect(Math.round(a.y)).toBe(Math.round(b.y))
  expect(Math.round((await box(0)).x + (await box(0)).width - (b.x + b.width))).toBe(16)
  // summary: phần trái bên trái, cùng hàng với nút.
  const lead = (await footers.nth(3).locator("[data-slot=dialog-footer-leading]").boundingBox())!
  expect(Math.round(lead.x - (await box(3)).x)).toBe(16)
  // stretch: hai nút chia đều.
  const s = footers.nth(4).getByRole("button")
  expect(Math.round((await s.nth(0).boundingBox())!.width)).toBe(Math.round((await s.nth(1).boundingBox())!.width))
})

test("dialog: cột phụ rộng 256 bên trái, cách phần chính 4; hộp thoại hẹp thì nằm trên nội dung, không mất nút", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 })
  await page.goto(PAGE)
  await ready(page)
  const section = page.locator('section[aria-labelledby="aside"]')
  const boxes = async (dialog: import("@playwright/test").Locator) => {
    await settled(dialog)
    const box = async (slot: string) => {
      const b = (await dialog.locator(`[data-slot=${slot}]`).boundingBox())!
      return { x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height) }
    }
    return { aside: await box("dialog-aside"), main: await box("dialog-container") }
  }
  // Figma Base dialog showAside: cột 256, phần chính còn 308 (lg) và 500 (xl), cao bằng nhau.
  for (const [button, title, main] of [
    ["Có gì mới", "Album chung", 308],
    ["Tạo dự án", "Thông tin", 500],
  ] as const) {
    await section.getByRole("button", { name: button }).click()
    const dialog = page.getByRole("dialog", { name: title })
    const b = await boxes(dialog)
    expect([b.aside.w, b.main.w, b.main.x - b.aside.x - b.aside.w]).toEqual([256, main, 4])
    expect([b.main.y, b.main.h]).toEqual([b.aside.y, b.aside.h])
    if (title === "Album chung") {
      // Ảnh là phần tử duy nhất: phủ kín cột, không làm hộp thoại cao thêm.
      const img = (await dialog.locator("[data-slot=dialog-aside] img").boundingBox())!
      expect([Math.round(img.width), Math.round(img.height)]).toEqual([b.aside.w, b.aside.h])
    }
    await page.keyboard.press("Escape")
    await expect(dialog).toHaveCount(0)
  }

  // Điện thoại dọc: cột phụ nằm trên, rộng bằng phần chính; điện thoại ngang: vẫn một hàng vì đủ rộng. Nút ở chân luôn thấy.
  for (const [width, height, stacked] of [
    [375, 667, true],
    [320, 568, true],
    [667, 375, false],
  ] as const) {
    await page.setViewportSize({ width, height })
    await section.getByRole("button", { name: "Tạo dự án" }).click()
    const dialog = page.getByRole("dialog", { name: "Thông tin" })
    const b = await boxes(dialog)
    if (stacked) {
      expect([b.aside.x, b.aside.w, b.main.y - b.aside.y - b.aside.h]).toEqual([b.main.x, b.main.w, 4])
      await expect(dialog.getByText("Bước 1 trên 3")).toBeVisible()
    } else {
      expect(b.main.x - b.aside.x - b.aside.w).toBe(4)
      await expect(dialog.getByRole("list", { name: "Các bước tạo dự án" })).toBeVisible()
    }
    for (const name of ["Tiếp", "Quay lại", "Close"]) await inFullView(dialog.getByRole("button", { name }))
    await page.keyboard.press("Escape")
    await expect(dialog).toHaveCount(0)
  }

  // Màn thấp, không đủ chỗ cho cả ảnh và nội dung: phần chính co lại, thân cuộn, nút vẫn thấy.
  await page.setViewportSize({ width: 375, height: 480 })
  await section.getByRole("button", { name: "Có gì mới" }).click()
  const dialog = page.getByRole("dialog", { name: "Album chung" })
  await settled(dialog)
  for (const name of ["Tạo album", "Để sau", "Close"]) await inFullView(dialog.getByRole("button", { name }))
  expect(await dialog.locator("[data-slot=dialog-body]").evaluate((e) => e.scrollHeight - e.clientHeight)).toBeGreaterThan(20)
})

test("dialog: nội dung dài toàn chữ tự nhận focus để cuộn bằng phím; có ô nhập bên trong thì không thêm điểm Tab", async ({ page }) => {
  await page.goto(PAGE)
  await ready(page)
  await page.locator('section[aria-labelledby="scroll"]').getByRole("button", { name: "Điều khoản" }).press("Enter")
  const terms = page.getByRole("dialog", { name: "Điều khoản sử dụng" })
  const text = terms.locator("[data-slot=dialog-body]")
  await settled(terms)
  await expect(text).toHaveAttribute("tabindex", "0")
  await expect(text).toBeFocused()
  await expect(text).toHaveCSS("outline-style", "solid")
  await page.keyboard.press("End")
  await expect.poll(() => text.evaluate((el) => Math.round(el.scrollHeight - el.clientHeight - el.scrollTop))).toBeLessThanOrEqual(1)
  await page.keyboard.press("Tab")
  await expect(terms.getByRole("button", { name: "Đã hiểu" })).toBeFocused()
  await page.keyboard.press("Escape")
  await expect(terms).toBeHidden()

  await page.setViewportSize({ width: 1280, height: 500 })
  await page.goto("/review/dialog-keyboard")
  await ready(page)
  await page.getByRole("button", { name: "Form", exact: true }).press("Enter")
  const form = page.getByRole("dialog", { name: "Form" })
  const fields = form.locator("[data-slot=dialog-body]")
  await settled(form)
  expect(await fields.evaluate((el) => el.scrollHeight - el.clientHeight)).toBeGreaterThan(1)
  await expect(fields).not.toHaveAttribute("tabindex")
  await expect(form.getByRole("textbox").first()).toBeFocused()
})
