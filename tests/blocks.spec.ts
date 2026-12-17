import { expect, test } from "@playwright/test"

// Blocks: trang /blocks (khung xem: đổi bề ngang, tab Mã) và block log-in-01 ở trang riêng /view/log-in-01.

test("blocks: khung xem đổi bề ngang iframe, tab Mã hiện mã từng file", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto("/blocks")
  const viewer = page.locator("[data-block=log-in-01]")
  const frame = viewer.locator("iframe")
  await expect(frame).toHaveAttribute("src", "/view/log-in-01")
  await viewer.getByRole("button", { name: "Mobile" }).click()
  await expect.poll(async () => Math.round((await frame.boundingBox())!.width)).toBe(393)
  await viewer.getByRole("button", { name: "Tablet" }).click()
  await expect.poll(async () => Math.round((await frame.boundingBox())!.width)).toBe(768)

  await viewer.getByRole("tab", { name: "Mã" }).click()
  await expect(viewer.getByRole("tabpanel").locator("pre").first()).toContainText("export default function Page()")
  await viewer.getByRole("button", { name: "components/auth-form.tsx" }).click()
  await expect(viewer.getByRole("tabpanel").locator("pre").first()).toContainText("export function AuthForm")
  await expect(viewer.getByText("shadcn@latest add @healing/log-in-01")).toBeVisible()
})

test("block log-in-01: số đo Figma, đổi tab Sign up, Log in", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 960 })
  await page.goto("/view/log-in-01")
  // Trang riêng: không có thanh trên của site.
  await expect(page.getByRole("navigation", { name: "Chính" })).toHaveCount(0)
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Log in to your account")
  const submit = page.getByRole("button", { name: "Sign in", exact: true })
  const box = (await submit.boundingBox())!
  expect([Math.round(box.width), Math.round(box.height)]).toEqual([360, 44])
  expect(Math.round(box.x)).toBe(540)
  // Logo cách mép trên 96 (Figma đệm trên desktop).
  const logo = (await page.locator("h1").locator("xpath=../..").locator("div").first().boundingBox())!
  expect(Math.round(logo.y)).toBe(96)
  await expect(page.locator("input[name=email]:visible")).toHaveAttribute("autocomplete", "email")
  await expect(page.locator("input[name=password]:visible")).toHaveAttribute("autocomplete", "current-password")

  await page.getByRole("button", { name: "Sign up", exact: true }).click()
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Create an account")
  await expect(page.getByRole("tab", { name: "Sign up" })).toHaveAttribute("aria-selected", "true")
  await expect(page.locator("input[name=password]:visible")).toHaveAttribute("autocomplete", "new-password")
  await page.getByRole("tab", { name: "Log in" }).click()
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Log in to your account")
})

test("block forgot-password-01: 4 bước, điều kiện mật khẩu, focus về tiêu đề", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 960 })
  await page.goto("/view/forgot-password-01")
  const h1 = page.getByRole("heading", { level: 1 })
  await expect(h1).toHaveText("Forgot password?")
  const submit = page.getByRole("button", { name: "Reset password" })
  expect(Math.round((await submit.boundingBox())!.width)).toBe(360)
  await page.getByRole("textbox", { name: "Email" }).fill("linh@example.com")
  await submit.click()
  await expect(h1).toHaveText("Check your email")
  await expect(h1).toBeFocused()
  await expect(page.getByText("linh@example.com")).toBeVisible()
  await expect(page.getByRole("link", { name: "Open email app" })).toHaveAttribute("href", "mailto:")
  await page.getByRole("button", { name: "Click to resend" }).click()
  await expect(page.getByRole("status")).toHaveText("We sent the link again.")

  await page.goto("/view/forgot-password-01?step=3")
  await expect(h1).toHaveText("Set new password")
  const rules = page.locator("[data-slot=requirement-item]")
  await page.locator("input[name=password]").fill("abc")
  await page.getByRole("button", { name: "Reset password" }).click()
  await expect(rules.nth(0)).toHaveAttribute("data-status", "failed")
  await expect(page.getByText("Passwords don’t match.")).toBeVisible()
  await page.locator("input[name=password]").fill("abcdefg!")
  await expect(rules.nth(0)).toHaveAttribute("data-status", "met")
  await expect(rules.nth(1)).toHaveAttribute("data-status", "met")
  await page.locator("input[name=confirm]").fill("abcdefg!")
  await page.getByRole("button", { name: "Reset password" }).click()
  await expect(h1).toHaveText("Password reset")
  await expect(page.getByRole("link", { name: "Back to log in" })).toBeVisible()
})

test("block email-verification-01: 3 bước, Input OTP 4 ô, lỗi khi thiếu số", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 960 })
  await page.goto("/view/email-verification-01")
  const h1 = page.getByRole("heading", { level: 1 })
  await expect(h1).toHaveText("Check your email")
  await page.getByRole("button", { name: "Enter code manually" }).click()
  await expect(h1).toBeFocused()
  const otp = page.locator("[data-slot=input-otp-slot]")
  await expect(otp).toHaveCount(4)
  expect(Math.round((await otp.first().boundingBox())!.width)).toBe(80)
  await page.getByRole("button", { name: "Verify email" }).click()
  await expect(page.getByText("Enter all 4 digits.")).toBeVisible()
  await otp.first().click()
  await page.keyboard.type("3066")
  await page.getByRole("button", { name: "Verify email" }).click()
  await expect(h1).toHaveText("Email verified")
  await expect(page.getByRole("link", { name: "Continue" })).toBeVisible()
})

test("block sign-up-01: mở sẵn tab Sign up, điều kiện mật khẩu đổi theo chữ gõ", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 960 })
  await page.goto("/view/sign-up-01")
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Create an account")
  await expect(page.getByRole("tab", { name: "Sign up" })).toHaveAttribute("aria-selected", "true")
  const rules = page.locator("[data-slot=requirement-item]:visible")
  await expect(rules).toHaveCount(2)
  await expect(rules.nth(0)).toHaveAttribute("data-status", "pending")
  await page.locator("input[name=password]:visible").fill("healing!")
  await expect(rules.nth(0)).toHaveAttribute("data-status", "met")
  await expect(rules.nth(1)).toHaveAttribute("data-status", "met")
  expect(Math.round((await page.getByRole("button", { name: "Get started" }).boundingBox())!.width)).toBe(360)
})

test("block log-in-02, log-in-03: card 440 bo 16 trên desktop, mobile bỏ bo và bóng", async ({ page }) => {
  for (const name of ["log-in-02", "log-in-03"]) {
    await page.setViewportSize({ width: 1440, height: 960 })
    await page.goto(`/view/${name}`)
    const form = page.locator("form")
    const card = form.locator("..")
    const box = (await card.boundingBox())!
    expect(Math.round(box.width)).toBe(440)
    expect(await card.evaluate((el) => getComputedStyle(el).borderTopLeftRadius)).toBe("16px")
    expect(Math.round((await page.getByRole("button", { name: "Sign in", exact: true }).boundingBox())!.width)).toBe(name === "log-in-02" ? 376 : 360)
    await page.setViewportSize({ width: 393, height: 812 })
    expect(await card.evaluate((el) => getComputedStyle(el).borderTopLeftRadius)).toBe("0px")
    expect(await card.evaluate((el) => getComputedStyle(el).boxShadow)).toBe("none")
    expect(Math.round((await page.getByRole("button", { name: "Sign in", exact: true }).boundingBox())!.width)).toBe(361)
  }
})

test("block log-in-04: email bắt buộc, OR, bốn nút mạng xã hội cao 44 cách 12", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 960 })
  await page.goto("/view/log-in-04")
  await expect(page.getByRole("textbox", { name: /Email/ })).toHaveAttribute("required", "")
  expect(Math.round((await page.getByRole("button", { name: "Continue with email" }).boundingBox())!.width)).toBe(360)
  const google = (await page.getByRole("button", { name: "Continue with Google" }).boundingBox())!
  const apple = (await page.getByRole("button", { name: "Continue with Apple" }).boundingBox())!
  expect(Math.round(google.height)).toBe(44)
  expect(Math.round(apple.y + apple.height - google.y)).toBe(212)
  await expect(page.getByText("OR", { exact: true })).toBeVisible()
})

test("block not-found-01: chữ theo Figma, nút xl cạnh nhau trên desktop, xếp dọc trên mobile", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 960 })
  await page.goto("/view/not-found-01")
  const h1 = page.getByRole("heading", { level: 1 })
  await expect(h1).toHaveText("We can’t find that page")
  expect(await h1.evaluate((el) => getComputedStyle(el).fontSize)).toBe("60px")
  expect(Math.round((await h1.boundingBox())!.x)).toBe(100)
  const back = (await page.getByRole("button", { name: "Go back" }).boundingBox())!
  const home = (await page.getByRole("link", { name: "Take me home" }).boundingBox())!
  expect(Math.round(back.height)).toBe(48)
  expect(Math.round(home.x - back.x - back.width)).toBe(12)
  await page.setViewportSize({ width: 393, height: 812 })
  // Display md trên mobile theo token breakpoint là 30 (Figma khung mobile chưa đặt mode mobile nên hiện 36).
  expect(await h1.evaluate((el) => getComputedStyle(el).fontSize)).toBe("30px")
  expect(Math.round((await page.getByRole("link", { name: "Take me home" }).boundingBox())!.width)).toBe(361)
})

test("block not-found-02: Badge 404, ba link gợi ý có mô tả, mục cách nhau 24", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 960 })
  await page.goto("/view/not-found-02")
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Page not found")
  expect(Math.round((await page.locator("[data-slot=badge]").first().boundingBox())!.height)).toBe(28)
  const items = page.getByRole("listitem")
  await expect(items).toHaveCount(3)
  const a = (await items.nth(0).boundingBox())!
  const b = (await items.nth(1).boundingBox())!
  expect(Math.round(a.height)).toBe(52)
  expect(Math.round(b.y - a.y - a.height)).toBe(24)
  await expect(page.getByRole("link", { name: "Documentation" })).toBeVisible()
})

test("block app-shell-01: thanh bên 280, header 64, ô tìm 280; mobile mở thanh bên bằng nút", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 960 })
  await page.goto("/view/app-shell-01")
  const nav = page.getByRole("navigation", { name: "Main" })
  expect(Math.round((await nav.boundingBox())!.width)).toBe(280)
  await expect(nav.getByRole("link", { name: "Healing UI", exact: true }).last()).toHaveAttribute("aria-current", "page")
  const header = page.locator("header").first()
  expect(Math.round((await header.boundingBox())!.height)).toBe(64)
  expect(Math.round((await header.getByRole("searchbox", { name: "Search" }).locator("..").boundingBox())!.width)).toBe(280)
  await page.getByRole("button", { name: "Dismiss" }).first().click()
  await expect(page.getByRole("heading", { name: "Used space" })).toHaveCount(0)
  await page.setViewportSize({ width: 393, height: 812 })
  await expect(nav).toBeHidden()
  await page.locator("header").first().getByRole("button").first().click()
  await expect(page.getByRole("navigation", { name: "Main" })).toBeVisible()
})

test("block settings-01: tab Notifications mở sẵn, mô tả Switch cùng cỡ nhãn, mobile đổi tab bằng Select", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 960 })
  await page.goto("/view/settings-01")
  await expect(page.getByRole("tab", { name: "Notifications" })).toHaveAttribute("aria-selected", "true")
  await expect(page.getByRole("link", { name: "Settings" }).first()).toHaveAttribute("aria-current", "page")
  const sw = page.getByRole("switch", { name: "Mentions and replies" })
  await expect(sw).toBeChecked()
  expect(await page.getByText("When someone mentions you").evaluate((el) => getComputedStyle(el).fontSize)).toBe("16px")
  await expect(page.getByRole("checkbox", { name: "SMS" })).not.toBeChecked()
  await expect(page.getByRole("radio", { name: "Light" })).toBeChecked()
  await page.setViewportSize({ width: 393, height: 812 })
  await expect(page.getByRole("tablist")).toBeHidden()
  await page.getByRole("combobox", { name: "Settings sections" }).click()
  await page.getByRole("option", { name: "Billing" }).click()
  await expect(page.getByText("Billing settings go here.")).toBeVisible()
})

test("block dashboard-01: bốn thẻ số liệu, chọn tất cả hoá đơn, phân trang", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 960 })
  await page.goto("/view/dashboard-01")
  await expect(page.getByRole("list", { name: "Key metrics" }).getByRole("listitem")).toHaveCount(4)
  expect(Math.round((await page.getByRole("list", { name: "Key metrics" }).getByRole("listitem").first().boundingBox())!.height)).toBe(140)
  const table = page.getByRole("table", { name: "Recent invoices" })
  await expect(table.getByRole("row")).toHaveCount(9)
  expect(Math.round((await table.getByRole("columnheader", { name: "Date" }).boundingBox())!.x - (await table.boundingBox())!.x)).toBe(176)
  await table.getByRole("checkbox", { name: "Select invoice #3065" }).check()
  await expect(table.getByRole("checkbox", { name: "Select all invoices" })).toHaveAttribute("aria-checked", "mixed")
  await table.getByRole("checkbox", { name: "Select all invoices" }).click()
  await expect(table.getByRole("checkbox", { name: "Select invoice #3059" })).toBeChecked()
  await page.getByRole("button", { name: "Page 2" }).click()
  await expect(page.getByRole("button", { name: "Page 2" })).toHaveAttribute("aria-current", "page")
})

test("block settings-01: tab Profile có ảnh, họ tên hai cột, Select ngôn ngữ, giới thiệu", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 960 })
  await page.goto("/view/settings-01")
  await page.getByRole("tab", { name: "Profile" }).click()
  const first = page.getByRole("textbox", { name: "First name" })
  const last = page.getByRole("textbox", { name: "Last name" })
  await expect(first).toHaveValue("Olivia")
  const a = (await first.boundingBox())!
  const b = (await last.boundingBox())!
  expect(Math.round(b.y)).toBe(Math.round(a.y))
  await expect(page.getByRole("combobox", { name: "Language" })).toContainText("English (US)")
  await expect(page.getByRole("textbox", { name: "Bio" })).toHaveValue(/Product designer/)
  await expect(page.getByRole("button", { name: "Upload" })).toBeVisible()
})

test("block settings-01: tab Security đo độ mạnh mật khẩu, báo mật khẩu nhập lại lệch, đăng xuất phiên khác", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 960 })
  await page.goto("/view/settings-01")
  await page.getByRole("tab", { name: "Security" }).click()
  await page.getByLabel("New password", { exact: true }).fill("Healing1!")
  await expect(page.locator("[data-slot=password-strength]")).toHaveAttribute("data-strength", "4")
  await page.getByLabel("Confirm new password").fill("Healing1")
  await expect(page.getByText("Passwords don’t match.")).toBeVisible()
  await expect(page.getByRole("switch", { name: "Authenticator app" })).toBeChecked()
  const sessions = page.getByRole("list", { name: "Where you are signed in" }).getByRole("listitem")
  await expect(sessions).toHaveCount(3)
  await page.getByRole("button", { name: "Sign out of all other sessions" }).click()
  await expect(sessions).toHaveCount(1)
})
