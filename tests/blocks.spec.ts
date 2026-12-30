import { readFileSync } from "node:fs"
import {
  expect,
  test,
  type Locator,
  type Page,
  type Response,
} from "@playwright/test"

import { BLOCK_GROUPS, BLOCK_VIEW_PAGES, BLOCKS } from "../src/lib/blocks"
import { allowCopy, pasted } from "./clipboard"
import { ready } from "./hydrated"
import { openPanel } from "./open-panel"
import { clickItem, settled } from "./settled"

// Blocks: mục lục /blocks, trang nhóm /blocks/<nhóm> (khung xem: đổi bề ngang, tab Mã) và block log-in-01 ở trang riêng /view/log-in-01.

test("blocks: mục lục dẫn tới mọi nhóm, trang nhóm có đủ block và nhóm kế", async ({
  page,
}) => {
  await page.goto("/blocks")
  await ready(page)
  const main = page.getByRole("main")
  await expect(main.getByRole("listitem")).toHaveCount(BLOCK_GROUPS.length)
  // Mỗi block nằm đúng một nhóm.
  expect(BLOCK_GROUPS.flatMap((group) => group.blocks)).toHaveLength(
    BLOCKS.length
  )
  await main.getByRole("link", { name: /^Hero/ }).click()
  await expect(page).toHaveURL(/\/blocks\/hero$/)
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Hero")
  const heroes = BLOCKS.filter((block) => /^hero-\d+$/.test(block.name))
  await expect(page.locator("[data-slot=block-viewer]")).toHaveCount(
    heroes.length
  )
  await page
    .getByRole("navigation", { name: "Nhóm trước, nhóm sau" })
    .getByRole("link")
    .last()
    .click()
  // Trang Hero có 44 khung xem: Firefox trên máy chậm mất hơn 5 giây mới sang được trang kế.
  await expect(page).not.toHaveURL(/\/blocks\/hero$/, { timeout: 15_000 })
})

// Block cả trang (đăng nhập, lỗi 404, khung ứng dụng) tự có main; block một phần trang thì trang xem bọc main. Thêm block mà quên
// khai báo đúng loại (isFullPage) là trang xem có hai main hoặc không có main nào. Đọc HTML của máy chủ, chưa chạy JavaScript: main
// phải có sẵn nội dung, không thì người dùng mạng chậm nhìn trang trắng (ví dụ block đọc ?step= bằng useSearchParams).
test("blocks: mỗi trang xem block có đúng một main, có nội dung ngay trong HTML của máy chủ", async ({
  request,
}) => {
  test.slow()
  const wrong: string[] = []
  for (let i = 0; i < BLOCK_VIEW_PAGES.length; i += 20) {
    await Promise.all(
      BLOCK_VIEW_PAGES.slice(i, i + 20).map(async (path) => {
        const response = await request.get(path)
        if (response.status() !== 200) {
          wrong.push(`${path}: ${response.status()}`)
          return
        }
        const html = await response.text()
        const body = html.replace(/<script[\s\S]*?<\/script>/g, "")
        const mains = body.match(/<main\b/g)?.length ?? 0
        if (mains !== 1) wrong.push(`${path}: ${mains} main`)
        const inside = body.match(/<main\b[\s\S]*?<\/main>/)?.[0] ?? ""
        const text = inside.replace(/<[^>]*>/g, "").trim()
        // Khung hỗ trợ (chat-02) lúc đóng chỉ có một nút tròn mang tên bằng aria-label.
        if (!text && !/<button\b[^>]*aria-label=/.test(inside)) {
          wrong.push(`${path}: main trống`)
        }
      })
    )
  }
  expect(wrong).toEqual([])
})

test("blocks: link cũ /blocks#tên và link trong registry đều dẫn tới đúng block", async ({
  page,
}) => {
  await page.goto("/blocks#hero-05")
  await expect(page).toHaveURL(/\/blocks\/hero#hero-05$/)
  await expect(page.locator("[data-block=hero-05]")).toBeInViewport()

  const { items } = JSON.parse(readFileSync("registry.json", "utf8")) as {
    items: { name: string; type: string; docs?: string }[]
  }
  const wrong = items.filter(
    ({ name, type, docs }) =>
      type === "registry:block" &&
      !docs?.endsWith(`/blocks/${name.replace(/-\d+$/, "")}#${name}`)
  )
  expect(wrong.map(({ name }) => name)).toEqual([])
})

test("blocks: khung xem đổi bề ngang iframe, tab Mã hiện mã từng file", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto("/blocks/log-in")
  await ready(page)
  const viewer = page.locator("[data-block=log-in-01]")
  const frame = viewer.locator("iframe")
  await expect(frame).toHaveAttribute("src", "/view/log-in-01")
  await viewer.getByRole("button", { name: "Mobile" }).click()
  await expect
    .poll(async () => Math.round((await frame.boundingBox())!.width))
    .toBe(393)
  await viewer.getByRole("button", { name: "Tablet" }).click()
  await expect
    .poll(async () => Math.round((await frame.boundingBox())!.width))
    .toBe(768)

  await viewer.getByRole("tab", { name: "Mã" }).click()
  const code = openPanel(viewer).locator("pre").first()
  await expect(code).toContainText("export default function Page()")
  // Đường dẫn import như lúc cài về, không phải đường dẫn trong repo này: chép tay cũng chạy.
  await expect(code).toContainText('from "@/components/auth-form"')
  await viewer.getByRole("button", { name: "components/auth-form.tsx" }).click()
  await expect(code).toContainText("export function AuthForm")
  await expect(code).toContainText('from "@/lib/utils"')
  await expect(code).toContainText('from "@/components/ui/button"')
  await expect(code).not.toContainText("@/registry/")
  await expect(
    viewer.getByText("shadcn@latest add @healing/log-in-01")
  ).toBeVisible()
})

// Nhóm Hero có 2 MB mã: kèm sẵn vào trang thì máy tính bảng, điện thoại phải đọc hết dù không ai mở tab Mã.
test("blocks: trang nhóm không kèm mã, tab Mã tải khi mở, hỏng thì thử lại được", async ({
  page,
}) => {
  const html = await (await page.request.get("/blocks/log-in")).text()
  expect(html).toContain("log-in-01")
  expect(html).not.toContain("export default function")

  let broken = true
  let loads = 0
  await page.route("**/r/log-in-01.json", async (route) => {
    loads++
    if (broken) await route.abort()
    else await route.continue()
  })
  await page.goto("/blocks/log-in")
  await ready(page)
  expect(loads).toBe(0)
  const viewer = page.locator("[data-block=log-in-01]")
  await viewer.getByRole("tab", { name: "Mã" }).click()
  const panel = viewer.getByRole("tabpanel", { name: "Mã" })
  await expect(panel.getByRole("status").first()).toHaveText(
    /^Không tải được mã của block này\./
  )
  const again = panel.getByRole("button", { name: "Thử lại" })
  // Hỏng lần nữa: nút còn nguyên, vẫn đang focus để bấm tiếp.
  await again.focus()
  await page.keyboard.press("Enter")
  await expect.poll(() => loads).toBeGreaterThan(1)
  await expect(again).toBeFocused()

  broken = false
  await page.keyboard.press("Enter")
  await expect(panel.locator("pre")).toContainText(
    "export default function Page()"
  )
  // Nút đã đi: focus ở lại trong khung mã, Tab kế là tệp đầu.
  await expect(again).toHaveCount(0)
  await page.keyboard.press("Tab")
  await expect(panel.getByRole("button", { name: "page.tsx" })).toBeFocused()

  // Mở lại tab không tải lần nữa.
  const before = loads
  await viewer.getByRole("tab", { name: "Xem trước" }).click()
  await viewer.getByRole("tab", { name: "Mã" }).click()
  await expect(panel.locator("pre")).toBeVisible()
  expect(loads).toBe(before)
})

// Mỗi block một route (scripts/block-views.ts). Gộp mọi block vào một route thì mở block nào cũng tải mã của cả 460.
test("blocks: trang xem một block không tải mã của block khác, không tải thanh trên của website", async ({
  page,
}) => {
  const code = async (path: string, ...words: string[]) => {
    const files: Promise<string>[] = []
    const keep = (response: Response) => {
      if (response.request().resourceType() === "script")
        files.push(response.text())
    }
    page.on("response", keep)
    await page.goto(path)
    await ready(page)
    page.off("response", keep)
    const all = (await Promise.all(files)).join("\n")
    return words.filter((word) => all.includes(word))
  }
  // Chữ chỉ có trong mã của hộp chat, trong ô tìm của website.
  const chat = "conversation-item"
  const search = "Tên component hoặc tên khác"
  expect(await code("/view/chat-01", chat, search)).toEqual([chat])
  expect(await code("/view/log-in-01", chat, search)).toEqual([])
  expect(await code("/blocks", chat, search)).toEqual([search])
})

test("blocks: khung xem cao theo block thấp, block cả màn hình giữ 900", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  const frame = (name: string) =>
    page.locator(`[data-block=${name}]`).locator("iframe")
  const height = async (name: string) =>
    Math.round((await frame(name).boundingBox())!.height)
  await page.goto("/blocks/metric-card")
  await ready(page)
  // Hàng thẻ cao 264 kể cả lề: khung thấp nhất 320, đủ chỗ mở một menu.
  await expect.poll(() => height("metric-card-01")).toBe(320)
  // Cỡ Mobile: bốn thẻ xếp dọc nên khung tự cao lên, dài quá 900 thì cuộn bên trong.
  await page
    .locator("[data-block=metric-card-01]")
    .getByRole("button", { name: "Mobile" })
    .click()
  await expect.poll(() => height("metric-card-01")).toBe(900)

  await page.goto("/blocks/log-in")
  await expect
    .poll(async () => (await frame("log-in-01").contentFrame().getByRole("main").count()))
    .toBe(1)
  await expect.poll(() => height("log-in-01")).toBe(900)
})

// Mạng chậm: khung đầu tải xong trước khi React gắn onLoad thì sự kiện load đã qua. Hỏi contentDocument của khung chưa tải thì trình
// duyệt phải dựng ngay một trang trắng cho nó: trang có 44 khung khựng thêm vài trăm mili giây trên điện thoại.
test("blocks: khung tải xong trước khi trang chạy mã vẫn co theo block, khung ở xa chưa bị hỏi tới", async ({
  page,
}) => {
  await page.setViewportSize({ width: 800, height: 800 })
  await page.addInitScript(() => {
    if (window !== window.top) return
    const asked: string[] = []
    Object.assign(window, { asked })
    const frame = HTMLIFrameElement.prototype
    const own = Object.getOwnPropertyDescriptor(frame, "contentDocument")!
    Object.defineProperty(frame, "contentDocument", {
      ...own,
      get(this: HTMLIFrameElement) {
        asked.push(this.getAttribute("src")!)
        return own.get!.call(this)
      },
    })
  })
  let run = () => {}
  const ready = new Promise<void>((resolve) => (run = resolve))
  // Trang và khung dùng chung vài tệp mã. Trang đang chờ tệp nào thì khung trong WebKit cũng phải chờ tệp đó, nên chỉ giữ tệp riêng
  // của trang.
  const shared = await (await page.request.get("/view/inline-cta-01")).text()
  await page.route("**/_next/static/**/*.js", async (route) => {
    const own = !shared.includes(new URL(route.request().url()).pathname)
    if (own && route.request().frame() === page.mainFrame()) await ready
    await route.continue()
  })
  await page.goto("/blocks/inline-cta", { waitUntil: "commit" })
  const inside = () =>
    page.frames().find((frame) => frame.url().endsWith("/view/inline-cta-01"))
  await expect.poll(() => Boolean(inside())).toBe(true)
  // Playwright không phải lúc nào cũng báo sự kiện load của khung trong WebKit: hỏi thẳng trang bên trong.
  await expect
    .poll(() => inside()!.evaluate(() => document.readyState))
    .toBe("complete")
  const viewers = page.locator("[data-slot=block-viewer]")
  const frame = viewers.first().locator("iframe")
  const height = async () => Math.round((await frame.boundingBox())!.height)
  expect(await height()).toBe(900)

  run()
  const block = Math.ceil(
    (await inside()!.locator("#block").boundingBox())!.height
  )
  expect(block).toBeLessThan(900)
  await expect.poll(height).toBe(block)
  const last = await viewers.last().getAttribute("data-block")
  const asked = await page.evaluate(
    () => (window as unknown as { asked: string[] }).asked
  )
  expect(asked).toContain("/view/inline-cta-01")
  expect(asked).not.toContain(`/view/${last}`)
})

test("block log-in-01: số đo Figma, đổi tab Sign up, Log in", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 960 })
  await page.goto("/view/log-in-01")
  await ready(page)
  // Trang riêng: không có thanh trên của site.
  await expect(page.getByRole("navigation", { name: "Chính" })).toHaveCount(0)
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Log in to your account"
  )
  const submit = page.getByRole("button", { name: "Sign in", exact: true })
  const box = (await submit.boundingBox())!
  expect([Math.round(box.width), Math.round(box.height)]).toEqual([360, 44])
  expect(Math.round(box.x)).toBe(540)
  // Logo cách mép trên 96 (Figma đệm trên desktop).
  const logo = (await page
    .locator("h1")
    .locator("xpath=../..")
    .locator("div")
    .first()
    .boundingBox())!
  expect(Math.round(logo.y)).toBe(96)
  await expect(page.locator("input[name=email]:visible")).toHaveAttribute(
    "autocomplete",
    "email"
  )
  await expect(page.locator("input[name=password]:visible")).toHaveAttribute(
    "autocomplete",
    "current-password"
  )

  await page.getByRole("button", { name: "Sign up", exact: true }).click()
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Create an account"
  )
  await expect(page.getByRole("tab", { name: "Sign up" })).toHaveAttribute(
    "aria-selected",
    "true"
  )
  await expect(
    openPanel(page).locator("input[name=password]")
  ).toHaveAttribute("autocomplete", "new-password")
  await page.getByRole("tab", { name: "Log in" }).click()
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Log in to your account"
  )
})

test("block forgot-password-01: 4 bước, điều kiện mật khẩu, focus về tiêu đề", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 960 })
  await page.goto("/view/forgot-password-01")
  await ready(page)
  const h1 = page.getByRole("heading", { level: 1 })
  await expect(h1).toHaveText("Forgot password?")
  const submit = page.getByRole("button", { name: "Reset password" })
  expect(Math.round((await submit.boundingBox())!.width)).toBe(360)
  await page.getByRole("textbox", { name: "Email" }).fill("linh@example.com")
  await submit.click()
  await expect(h1).toHaveText("Check your email")
  await expect(h1).toBeFocused()
  await expect(page.getByText("linh@example.com")).toBeVisible()
  await expect(
    page.getByRole("link", { name: "Open email app" })
  ).toHaveAttribute("href", "mailto:")
  await page.getByRole("button", { name: "Click to resend" }).click()
  await expect(page.getByRole("status")).toHaveText("We sent the link again.")

  await page.goto("/view/forgot-password-01?step=3")
  await ready(page)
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

test("block forgot-password-02: cột tiến trình, chấm và form đi cùng một bước; dưới 1024 còn chấm ở đáy", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 960 })
  await page.goto("/view/forgot-password-02")
  await ready(page)
  const steps = page.getByRole("list", { name: "Password reset steps" })
  const dots = page.getByText(/^Step \d of \d$/)
  const y = async (target: typeof steps) =>
    Math.round((await target.boundingBox())!.y)

  // Vị trí theo Figma 5055:372573: cột trái 384, Steps ở 128, icon 160, ô nhập 358, link 502, chấm 554.
  const rail = page.getByRole("complementary", {
    name: "Password reset progress",
  })
  expect((await rail.boundingBox())!.width).toBe(384)
  expect(await y(steps)).toBe(128)
  expect(await y(page.locator("main [data-slot=featured-icon]"))).toBe(160)
  expect(await y(page.getByRole("textbox", { name: "Email" }))).toBe(358)
  expect(await y(page.getByRole("link", { name: "Back to log in" }))).toBe(502)
  expect(await y(dots.locator("..").locator("[aria-hidden]").first())).toBe(554)

  await expect(steps.locator('[aria-current="step"]')).toContainText(
    "Your email"
  )
  await expect(dots).toHaveText("Step 1 of 4")
  await page.getByRole("textbox", { name: "Email" }).fill("linh@example.com")
  await page.getByRole("button", { name: "Reset password" }).click()
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused()
  await expect(steps.locator('[aria-current="step"]')).toContainText(
    "Check your inbox"
  )
  await expect(dots).toHaveText("Step 2 of 4")

  await page.setViewportSize({ width: 393, height: 812 })
  await page.goto("/view/forgot-password-02?step=3")
  await ready(page)
  await expect(rail).toBeHidden()
  await expect(dots).toHaveText("Step 3 of 4")
  // Đáy trang đệm 48, chấm cao 8.
  expect(await y(dots.locator("..").locator("[aria-hidden]").first())).toBe(
    812 - 48 - 8
  )
})

test("block nhiều bước: ?step= mở đúng bước, số lạ thì mở bước 1, không lỗi ghép HTML của máy chủ", async ({
  page,
}) => {
  const errors: string[] = []
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text())
  })
  page.on("pageerror", (error) => errors.push(error.message))
  const h1 = page.getByRole("heading", { level: 1 })
  const flows = [
    ["forgot-password-01", "Forgot password?", "Set new password"],
    ["forgot-password-02", "Forgot password?", "Set new password"],
    ["email-verification-01", "Check your email", "Email verified"],
  ] as const
  for (const [name, first, third] of flows) {
    for (const step of ["2.5", "9", "03", "x"]) {
      await page.goto(`/view/${name}?step=${step}`)
      await ready(page)
      await expect(h1, `${name} ?step=${step}`).toHaveText(first)
    }
    await page.goto(`/view/${name}?step=3`)
    await expect(h1, `${name} ?step=3`).toHaveText(third)
  }
  expect(errors).toEqual([])
})

test("block email-verification-01: 3 bước, Input OTP 4 ô, lỗi khi thiếu số", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 960 })
  await page.goto("/view/email-verification-01")
  await ready(page)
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

test("block sign-up-01: mở sẵn tab Sign up, điều kiện mật khẩu đổi theo chữ gõ", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 960 })
  await page.goto("/view/sign-up-01")
  await ready(page)
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Create an account"
  )
  await expect(page.getByRole("tab", { name: "Sign up" })).toHaveAttribute(
    "aria-selected",
    "true"
  )
  const rules = page.locator("[data-slot=requirement-item]:visible")
  await expect(rules).toHaveCount(1)
  await expect(rules.nth(0)).toHaveAttribute("data-status", "pending")
  await page.locator("input[name=password]:visible").fill("healing!")
  await expect(rules.nth(0)).toHaveAttribute("data-status", "met")
  expect(
    Math.round(
      (await page.getByRole("button", { name: "Get started" }).boundingBox())!
        .width
    )
  ).toBe(360)
})

test("block log-in-02, log-in-03: card 440 bo 16 trên desktop, mobile bỏ bo và bóng", async ({
  page,
}) => {
  for (const name of ["log-in-02", "log-in-03"]) {
    await page.setViewportSize({ width: 1440, height: 960 })
    await page.goto(`/view/${name}`)
    const form = page.locator("form")
    const card = form.locator("..")
    const box = (await card.boundingBox())!
    expect(Math.round(box.width)).toBe(440)
    expect(
      await card.evaluate((el) => getComputedStyle(el).borderTopLeftRadius)
    ).toBe("16px")
    expect(
      Math.round(
        (await page
          .getByRole("button", { name: "Sign in", exact: true })
          .boundingBox())!.width
      )
    ).toBe(name === "log-in-02" ? 376 : 360)
    await page.setViewportSize({ width: 393, height: 812 })
    expect(
      await card.evaluate((el) => getComputedStyle(el).borderTopLeftRadius)
    ).toBe("0px")
    expect(await card.evaluate((el) => getComputedStyle(el).boxShadow)).toBe(
      "none"
    )
    expect(
      Math.round(
        (await page
          .getByRole("button", { name: "Sign in", exact: true })
          .boundingBox())!.width
      )
    ).toBe(361)
  }
})

test("block log-in-04: email bắt buộc, OR, bốn nút mạng xã hội cao 44 cách 12", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 960 })
  await page.goto("/view/log-in-04")
  await expect(page.getByRole("textbox", { name: /Email/ })).toHaveAttribute(
    "required",
    ""
  )
  expect(
    Math.round(
      (await page
        .getByRole("button", { name: "Continue with email" })
        .boundingBox())!.width
    )
  ).toBe(360)
  const google = (await page
    .getByRole("button", { name: "Continue with Google" })
    .boundingBox())!
  const apple = (await page
    .getByRole("button", { name: "Continue with Apple" })
    .boundingBox())!
  expect(Math.round(google.height)).toBe(44)
  expect(Math.round(apple.y + apple.height - google.y)).toBe(212)
  await expect(page.getByText("OR", { exact: true })).toBeVisible()
})

test("block not-found-01: chữ theo Figma, nút xl cạnh nhau trên desktop, xếp dọc trên mobile", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 960 })
  await page.goto("/view/not-found-01")
  const h1 = page.getByRole("heading", { level: 1 })
  await expect(h1).toHaveText("We can’t find that page")
  expect(await h1.evaluate((el) => getComputedStyle(el).fontSize)).toBe("60px")
  expect(Math.round((await h1.boundingBox())!.x)).toBe(100)
  const back = (await page
    .getByRole("button", { name: "Go back" })
    .boundingBox())!
  const home = (await page
    .getByRole("link", { name: "Take me home" })
    .boundingBox())!
  expect(Math.round(back.height)).toBe(48)
  expect(Math.round(home.x - back.x - back.width)).toBe(12)
  await page.setViewportSize({ width: 393, height: 812 })
  // Khung điện thoại của Figma để tiêu đề 36.
  expect(await h1.evaluate((el) => getComputedStyle(el).fontSize)).toBe("36px")
  expect(
    Math.round(
      (await page.getByRole("link", { name: "Take me home" }).boundingBox())!
        .width
    )
  ).toBe(361)
})

test("block not-found-02: Badge 404, ba link gợi ý có mô tả, mục cách nhau 24", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 960 })
  await page.goto("/view/not-found-02")
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Page not found"
  )
  expect(
    Math.round(
      (await page.locator("[data-slot=badge]").first().boundingBox())!.height
    )
  ).toBe(28)
  const items = page.getByRole("listitem")
  await expect(items).toHaveCount(3)
  const a = (await items.nth(0).boundingBox())!
  const b = (await items.nth(1).boundingBox())!
  expect(Math.round(a.height)).toBe(52)
  expect(Math.round(b.y - a.y - a.height)).toBe(24)
  await expect(page.getByRole("link", { name: "Documentation" })).toBeVisible()
})

test("block settings-01: tab Notifications mở sẵn, mô tả Switch cùng cỡ nhãn, mobile đổi tab bằng Select", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 960 })
  await page.goto("/view/settings-01")
  await ready(page)
  await expect(
    page.getByRole("tab", { name: "Notifications" })
  ).toHaveAttribute("aria-selected", "true")
  await expect(
    page.getByRole("link", { name: "Settings" }).first()
  ).toHaveAttribute("aria-current", "page")
  const sw = page.getByRole("switch", { name: "Mentions and replies" })
  await expect(sw).toBeChecked()
  expect(
    await page
      .getByText("When someone mentions you")
      .evaluate((el) => getComputedStyle(el).fontSize)
  ).toBe("16px")
  await expect(page.getByRole("checkbox", { name: "SMS" })).not.toBeChecked()
  await expect(page.getByRole("radio", { name: "Light" })).toBeChecked()
  await page.setViewportSize({ width: 393, height: 812 })
  await expect(page.getByRole("tablist")).toBeHidden()
  await page.getByRole("combobox", { name: "Settings sections" }).click()
  await clickItem(page.getByRole("option", { name: "Billing" }))
  await expect(
    page.getByText("Manage your plan, payment method and invoices.")
  ).toBeVisible()
})

test("block settings-01: tab Profile có ảnh, họ tên hai cột, Select ngôn ngữ, giới thiệu", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 960 })
  await page.goto("/view/settings-01")
  await ready(page)
  await page.getByRole("tab", { name: "Profile" }).click()
  const first = page.getByRole("textbox", { name: "First name" })
  const last = page.getByRole("textbox", { name: "Last name" })
  await expect(first).toHaveValue("Olivia")
  const a = (await first.boundingBox())!
  const b = (await last.boundingBox())!
  expect(Math.round(b.y)).toBe(Math.round(a.y))
  await expect(page.getByRole("combobox", { name: "Language" })).toContainText(
    "English (US)"
  )
  await expect(page.getByRole("textbox", { name: "Bio" })).toHaveValue(
    /Product designer/
  )
  await expect(page.getByRole("button", { name: "Upload" })).toBeVisible()
})

test("block settings-01: Cancel ở tab Profile bỏ ảnh vừa chọn, trả chữ và lựa chọn về như cũ", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 960 })
  await page.goto("/view/settings-01")
  await ready(page)
  await page.getByRole("tab", { name: "Profile" }).click()
  const photo = page.getByRole("img", { name: "Your profile photo" })
  const first = page.getByRole("textbox", { name: "First name" })
  const language = page.getByRole("combobox", { name: "Language" })
  await expect(photo).toHaveCount(0)
  await page.locator("input[type=file]").setInputFiles({
    name: "photo.png",
    mimeType: "image/png",
    buffer: Buffer.from(
      "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==",
      "base64"
    ),
  })
  await expect(photo).toBeVisible()
  await first.fill("Phoenix")
  await language.click()
  await clickItem(page.getByRole("option", { name: "English (UK)" }))
  await expect(language).toContainText("English (UK)")
  await openPanel(page).getByRole("button", { name: "Cancel" }).click()
  await expect(photo).toHaveCount(0)
  await expect(first).toHaveValue("Olivia")
  await expect(language).toContainText("English (US)")
})

test("block settings-01: tab Security đo độ mạnh mật khẩu, báo mật khẩu nhập lại lệch, đăng xuất phiên khác", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 960 })
  await page.goto("/view/settings-01")
  await ready(page)
  await page.getByRole("tab", { name: "Security" }).click()
  await page.getByLabel("New password", { exact: true }).fill("Healing1!")
  await expect(page.locator("[data-slot=password-strength]")).toHaveAttribute(
    "data-strength",
    "4"
  )
  await page.getByLabel("Confirm new password").fill("Healing1")
  await expect(page.getByText("Passwords don’t match.")).toBeVisible()
  await expect(
    page.getByRole("switch", { name: "Authenticator app" })
  ).toBeChecked()
  const sessions = page
    .getByRole("list", { name: "Where you are signed in" })
    .getByRole("listitem")
  await expect(sessions).toHaveCount(3)
  await page
    .getByRole("button", { name: "Sign out of all other sessions" })
    .click()
  await expect(sessions).toHaveCount(1)
})

test("block settings-01: tab Integrations lọc app khi gõ, bật tắt bằng Switch card", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 960 })
  await page.goto("/view/settings-01")
  await ready(page)
  await page.getByRole("tab", { name: "Integrations" }).click()
  const apps = page.getByRole("list", { name: "Apps" }).getByRole("listitem")
  await expect(apps).toHaveCount(5)
  const hourglass = page.getByRole("switch", { name: /Hourglass/ })
  await expect(hourglass).not.toBeChecked()
  await apps.nth(2).click()
  await expect(hourglass).toBeChecked()
  await page.getByRole("searchbox", { name: "Search apps" }).fill("analytics")
  await expect(apps).toHaveCount(1)
  await page.getByRole("searchbox", { name: "Search apps" }).fill("zzz")
  await expect(
    page.getByRole("status").filter({ hasText: "No apps match" })
  ).toBeVisible()
})

test("block settings-01: tab Billing có thẻ gói giá, đổi thẻ mặc định bằng link, bảng hoá đơn", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 960 })
  await page.goto("/view/settings-01")
  await ready(page)
  await page.getByRole("tab", { name: "Billing" }).click()
  await expect(page.getByRole("radio", { name: "Basic plan" })).toBeChecked()
  const firstCard = page.getByRole("radio", { name: "Card ending in 1234" })
  await expect(firstCard).toBeChecked()
  await page.getByRole("button", { name: "Set as default" }).click()
  await expect(
    page.getByRole("radio", { name: "Card ending in 8899" })
  ).toBeChecked()
  await expect(firstCard).not.toBeChecked()
  const table = page.getByRole("table", { name: "Billing history" })
  await expect(table.getByRole("row")).toHaveCount(11)
  await expect(table.getByText("Failed")).toBeVisible()
})

test("block cta-01, cta-02: số đo Figma, theme brand chữ on-brand, mobile nút chính lên trên", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/cta-01")
  const def = page.getByRole("region", {
    name: "Start your free trial",
    exact: true,
  })
  expect(Math.round((await def.boundingBox())!.height)).toBe(366)
  expect(
    await def
      .getByRole("heading")
      .evaluate((el) => getComputedStyle(el).fontSize)
  ).toBe("36px")
  const brand = page.getByRole("region", {
    name: "Start your free trial, brand",
  })
  expect(
    await brand.evaluate((el) => getComputedStyle(el).backgroundColor)
  ).not.toBe(await def.evaluate((el) => getComputedStyle(el).backgroundColor))
  await page.goto("/view/cta-02")
  const card = page.getByRole("region", {
    name: "Start your 30-day free trial",
    exact: true,
  })
  expect(Math.round((await card.boundingBox())!.height)).toBe(414)
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/cta-01")
  const m = page.getByRole("region", {
    name: "Start your free trial",
    exact: true,
  })
  expect(Math.round((await m.boundingBox())!.height)).toBe(378)
  const get = (await m
    .getByRole("link", { name: "Get started" })
    .boundingBox())!
  const learn = (await m
    .getByRole("link", { name: "Learn more" })
    .boundingBox())!
  expect(get.y).toBeLessThan(learn.y)
  expect(Math.round(get.width)).toBe(361)
})

test("block faq-01: số đo Figma, mục đầu mở sẵn, bấm câu hỏi mở đóng, icon cộng trừ", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/faq-01")
  await ready(page)
  const def = page.getByRole("region", {
    name: "Frequently asked questions",
    exact: true,
  })
  expect(Math.round((await def.boundingBox())!.height)).toBe(1220)
  expect(
    await def
      .getByRole("heading", { level: 2 })
      .evaluate((el) => getComputedStyle(el).fontSize)
  ).toBe("36px")
  const first = def.getByRole("button", {
    name: "Is there a free trial available?",
  })
  const second = def.getByRole("button", {
    name: "Can I change my plan later?",
  })
  await expect(first).toHaveAttribute("aria-expanded", "true")
  await expect(second).toHaveAttribute("aria-expanded", "false")
  await second.click()
  await expect(second).toHaveAttribute("aria-expanded", "true")
  await expect(def.getByText("Of course. Our pricing scales")).toBeVisible()
  const brand = page.getByRole("region", {
    name: "Frequently asked questions, brand",
  })
  expect(
    await brand.evaluate((el) => getComputedStyle(el).backgroundColor)
  ).not.toBe(await def.evaluate((el) => getComputedStyle(el).backgroundColor))
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/faq-01")
  const m = page.getByRole("region", {
    name: "Frequently asked questions",
    exact: true,
  })
  expect(Math.round((await m.boundingBox())!.height)).toBe(1246)
  expect(
    Math.round(
      (await m.getByRole("link", { name: "Get in touch" }).boundingBox())!.width
    )
  ).toBeLessThan(361)
})

test("block newsletter-01, newsletter-02: số đo Figma, gửi form báo trạng thái, mobile xếp dọc", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/newsletter-01")
  await ready(page)
  const sec = page.getByRole("region", {
    name: "Sign up for our newsletter",
    exact: true,
  })
  expect(Math.round((await sec.boundingBox())!.height)).toBe(392)
  const email = sec.getByRole("textbox", { name: "Email" })
  await email.fill("linh@example.com")
  await sec.getByRole("button", { name: "Subscribe" }).click()
  await expect(sec.getByRole("status")).toHaveText(
    "Thanks for subscribing. Check your inbox to confirm."
  )
  await page.goto("/view/newsletter-02")
  const card = page.getByRole("region", {
    name: "Join 2,000+ subscribers",
    exact: true,
  })
  expect(Math.round((await card.boundingBox())!.height)).toBe(414)
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/newsletter-01")
  const m = page.getByRole("region", {
    name: "Sign up for our newsletter",
    exact: true,
  })
  expect(Math.round((await m.boundingBox())!.height)).toBe(446)
  expect(
    Math.round(
      (await m.getByRole("button", { name: "Subscribe" }).boundingBox())!.width
    )
  ).toBe(361)
  await page.goto("/view/newsletter-02")
  expect(
    Math.round(
      (await page
        .getByRole("region", { name: "Join 2,000+ subscribers", exact: true })
        .boundingBox())!.height
    )
  ).toBe(526)
})

test("block metrics-01: số đo Figma, 4 cột desktop, mobile xếp dọc vạch trên", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/metrics-01")
  const sec = page.getByRole("region", {
    name: "Build something great",
    exact: true,
  })
  expect(Math.round((await sec.boundingBox())!.height)).toBe(562)
  const values = sec.getByRole("listitem")
  await expect(values).toHaveCount(4)
  const [a, b] = [
    (await values.nth(0).boundingBox())!,
    (await values.nth(1).boundingBox())!,
  ]
  expect(a.y).toBe(b.y)
  expect(Math.round(a.height)).toBe(132)
  expect(
    await sec.getByText("400+").evaluate((el) => getComputedStyle(el).fontSize)
  ).toBe("48px")
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/metrics-01")
  const m = page.getByRole("region", {
    name: "Build something great",
    exact: true,
  })
  expect(Math.round((await m.boundingBox())!.height)).toBe(910)
})

test("block header-01, header-02: số đo Figma, h1, mobile nút chính lên trên, ô tìm 320", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/header-01")
  const sec = page.getByRole("region", { name: "Page header", exact: true })
  expect(Math.round((await sec.boundingBox())!.height)).toBe(438)
  expect(
    await sec
      .getByRole("heading", { level: 1 })
      .evaluate((el) => getComputedStyle(el).fontSize)
  ).toBe("48px")
  await page.goto("/view/header-02")
  const s2 = page.getByRole("region", { name: "Page header", exact: true })
  expect(Math.round((await s2.boundingBox())!.height)).toBe(438)
  const search = (await s2.getByRole("search").boundingBox())!
  expect([Math.round(search.width), Math.round(search.height)]).toEqual([
    320, 48,
  ])
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/header-01")
  const m = page.getByRole("region", { name: "Page header", exact: true })
  expect(Math.round((await m.boundingBox())!.height)).toBe(416)
  const get = (await m
    .getByRole("link", { name: "Get started" })
    .boundingBox())!
  const chat = (await m
    .getByRole("link", { name: "Chat to sales" })
    .boundingBox())!
  expect(get.y).toBeLessThan(chat.y)
})

test("block contact-01, contact-02: số đo Figma, form gửi báo trạng thái, bộ đếm lời nhắn", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/contact-01")
  const sec = page.getByRole("region", { name: "Get in touch", exact: true })
  expect(Math.round((await sec.boundingBox())!.height)).toBe(554)
  await expect(sec.getByRole("heading", { level: 3 })).toHaveCount(3)
  await page.goto("/view/contact-02")
  await ready(page)
  const form = page.getByRole("region", { name: "Get in touch", exact: true })
  expect(Math.round((await form.boundingBox())!.height)).toBe(976)
  await form.getByRole("textbox", { name: "First name" }).fill("Linh")
  await form.getByRole("textbox", { name: "Last name" }).fill("Hoang")
  await form.getByRole("textbox", { name: "Email" }).fill("linh@example.com")
  await form.getByRole("textbox", { name: "Message" }).fill("Hello")
  await expect(form.getByText("5/500")).toBeVisible()
  await form.getByRole("checkbox").check()
  await form.getByRole("button", { name: "Send message" }).click()
  await expect(form.getByRole("status")).toContainText(
    "Thanks for reaching out"
  )
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/contact-01")
  expect(
    Math.round(
      (await page
        .getByRole("region", { name: "Get in touch", exact: true })
        .boundingBox())!.height
    )
  ).toBe(826)
  await page.goto("/view/contact-02")
  expect(
    Math.round(
      (await page
        .getByRole("region", { name: "Get in touch", exact: true })
        .boundingBox())!.height
    )
  ).toBe(1002)
})

test("block footer-01: số đo Figma, 6 cột desktop, mobile 3 cột", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/footer-01")
  const nav = page.getByRole("navigation", { name: "Footer", exact: true })
  const footer = page.locator("footer").first()
  expect(Math.round((await footer.boundingBox())!.height)).toBe(452)
  await expect(nav.getByRole("heading", { level: 2 })).toHaveCount(6)
  const heads = nav.getByRole("heading", { level: 2 })
  expect((await heads.nth(0).boundingBox())!.y).toBe(
    (await heads.nth(5).boundingBox())!.y
  )
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/footer-01")
  expect(
    Math.round((await page.locator("footer").first().boundingBox())!.height)
  ).toBe(712)
  const m = page
    .getByRole("navigation", { name: "Footer", exact: true })
    .getByRole("heading", { level: 2 })
  expect((await m.nth(2).boundingBox())!.y).toBeLessThan(
    (await m.nth(3).boundingBox())!.y
  )
})

test("block features-01: số đo Figma, 3 cột desktop, mobile xếp dọc", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/features-01")
  const sec = page.getByRole("region", {
    name: "Beautiful analytics to grow smarter",
    exact: true,
  })
  expect(Math.round((await sec.boundingBox())!.height)).toBe(816)
  const items = sec.getByRole("listitem")
  await expect(items).toHaveCount(6)
  expect((await items.nth(0).boundingBox())!.y).toBe(
    (await items.nth(2).boundingBox())!.y
  )
  expect(Math.round((await items.nth(0).boundingBox())!.width)).toBe(392)
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/features-01")
  expect(
    Math.round(
      (await page
        .getByRole("region", {
          name: "Beautiful analytics to grow smarter",
          exact: true,
        })
        .boundingBox())!.height
    )
  ).toBe(1572)
})

test("block pricing-01: số đo Figma, thẻ gói 392 x 594, mobile xếp dọc", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/pricing-01")
  const sec = page.getByRole("region", {
    name: "Simple, transparent pricing",
    exact: true,
  })
  expect(Math.round((await sec.boundingBox())!.height)).toBe(980)
  const card = sec
    .getByRole("listitem")
    .filter({ has: page.getByRole("heading", { name: "Basic plan" }) })
  const box = (await card.boundingBox())!
  expect([Math.round(box.width), Math.round(box.height)]).toEqual([392, 594])
  await expect(
    sec
      .getByRole("list", { name: "Business plan features" })
      .getByRole("listitem")
  ).toHaveCount(5)
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/pricing-01")
  expect(
    Math.round(
      (await page
        .getByRole("region", {
          name: "Simple, transparent pricing",
          exact: true,
        })
        .boundingBox())!.height
    )
  ).toBe(2054)
})

test("block testimonial-01: số đo Figma, chấm chuyển trích dẫn", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/testimonial-01")
  await ready(page)
  const sec = page.getByRole("region", {
    name: "Customer testimonials",
    exact: true,
  })
  expect(Math.round((await sec.boundingBox())!.height)).toBe(516)
  expect(
    await sec
      .locator("blockquote")
      .first()
      .evaluate((el) => getComputedStyle(el).fontSize)
  ).toBe("36px")
  await sec.getByRole("button", { name: "Go to slide 2" }).click()
  await expect(
    sec.getByRole("button", { name: "Go to slide 2" })
  ).toHaveAttribute("aria-current", "true")
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/testimonial-01")
  expect(
    Math.round(
      (await page
        .getByRole("region", { name: "Customer testimonials", exact: true })
        .boundingBox())!.height
    )
  ).toBe(554)
})

test("block team-01: số đo Figma, 2 cột thành viên desktop, mobile xếp dọc", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/team-01")
  const section = page.getByRole("region", { name: "Leadership team" })
  expect(Math.round((await section.boundingBox())!.height)).toBe(720)
  const members = section.getByRole("heading", { level: 3 })
  await expect(members).toHaveCount(6)
  expect((await members.nth(0).boundingBox())!.y).toBe(
    (await members.nth(1).boundingBox())!.y
  )
  await expect(
    section.getByRole("link", { name: "Amélie Laurent on LinkedIn" })
  ).toBeVisible()
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/team-01")
  const m = page.getByRole("region", { name: "Leadership team" })
  expect(Math.round((await m.boundingBox())!.height)).toBe(1590)
  const h = m.getByRole("heading", { level: 3 })
  expect((await h.nth(0).boundingBox())!.y).toBeLessThan(
    (await h.nth(1).boundingBox())!.y
  )
})

test("block blog-01: số đo Figma, 3 bài một hàng desktop, mobile nút xuống cuối", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/blog-01")
  const section = page.getByRole("region", { name: "Latest blog posts" })
  expect(Math.round((await section.boundingBox())!.height)).toBe(831)
  const posts = section.getByRole("article")
  await expect(posts).toHaveCount(3)
  expect((await posts.nth(0).boundingBox())!.y).toBe(
    (await posts.nth(2).boundingBox())!.y
  )
  await expect(
    section.getByRole("link", { name: "View all posts" })
  ).toHaveCount(1)
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/blog-01")
  const m = page.getByRole("region", { name: "Latest blog posts" })
  expect(Math.round((await m.boundingBox())!.height)).toBe(1782)
  const all = m.getByRole("link", { name: "View all posts" })
  expect((await all.boundingBox())!.y).toBeGreaterThan(
    (await m.getByRole("article").nth(2).boundingBox())!.y
  )
})

test("block hero-01: số đo Figma, hai nửa desktop, mobile xếp dọc", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/hero-01")
  const section = page.getByRole("region", {
    name: "People who care about your growth",
  })
  expect(Math.round((await section.boundingBox())!.height)).toBe(720)
  const h1 = section.getByRole("heading", { level: 1 })
  expect(Math.round((await h1.boundingBox())!.height)).toBe(216)
  await expect(
    section.getByRole("link", { name: /We’re hiring!/ })
  ).toHaveCount(1)
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/hero-01")
  await ready(page)
  const m = page.getByRole("region", {
    name: "People who care about your growth",
  })
  expect(Math.round((await m.boundingBox())!.height)).toBe(874)
  await m.getByRole("textbox", { name: "Email" }).fill("a@b.co")
  await m.getByRole("button", { name: "Get started" }).click()
  await expect(m.getByRole("status")).toHaveText(/Thanks/)
})

test("block social-proof-01: số đo Figma, 6 logo một hàng desktop, mobile 3 hàng", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/social-proof-01")
  const section = page.getByRole("region", {
    name: "Join 4,000+ companies already growing",
  })
  expect(Math.round((await section.boundingBox())!.height)).toBe(288)
  const logos = section.getByRole("img")
  await expect(logos).toHaveCount(6)
  expect((await logos.nth(0).boundingBox())!.y).toBe(
    (await logos.nth(5).boundingBox())!.y
  )
  expect(
    Math.round(
      (await section.getByRole("img", { name: "Kintsugi" }).boundingBox())!
        .width
    )
  ).toBe(123)
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/social-proof-01")
  expect(
    Math.round(
      (await page
        .getByRole("region", { name: "Join 4,000+ companies already growing" })
        .boundingBox())!.height
    )
  ).toBe(324)
  expect(
    Math.round(
      (await page
        .getByRole("region", { name: "Customers, brand" })
        .boundingBox())!.height
    )
  ).toBe(324)
})

/**
 * Mở mục có khung thả xuống (Navigation menu) bằng phím. click() rê chuột tới trước, khung mở ra vì rê; hơn nửa giây sau mới nhấn thì
 * Base UI hiểu là đóng, máy chậm là khung vừa mở đã mất.
 */
const openByKey = (trigger: Locator) => trigger.press("Enter")

test("block navbar-01: cao 72 desktop với menu thả xuống, mobile 64 với khung menu", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/navbar-01")
  await ready(page)
  const header = page.locator("[data-slot=site-header]")
  expect(Math.round((await header.boundingBox())!.height)).toBe(72)
  const nav = page.getByRole("navigation", { name: "Main" })
  await expect(page.getByRole("button", { name: "Menu" })).toBeHidden()
  await openByKey(nav.getByRole("button", { name: "Resources" }))
  await expect(page.getByRole("link", { name: /Documentation/ })).toBeVisible()
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/navbar-01")
  await ready(page)
  expect(
    Math.round(
      (await page.locator("[data-slot=site-header]").boundingBox())!.height
    )
  ).toBe(64)
  const menu = page.getByRole("button", { name: "Menu" })
  await expect(menu).toHaveAttribute("aria-expanded", "false")
  await menu.click()
  await expect(menu).toHaveAttribute("aria-expanded", "true")
  const mobileNav = page.getByRole("navigation", { name: "Main" })
  await mobileNav.getByRole("button", { name: "Resources" }).click()
  await expect(
    mobileNav.getByRole("link", { name: /Help and support/ })
  ).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(menu).toHaveAttribute("aria-expanded", "false")
  await expect(menu).toBeFocused()
})

test("block careers-02 đến 04: cao từng section đúng Figma (desktop, mobile, hai theme)", async ({
  page,
}) => {
  // [tên, số vị trí, cao desktop, cao mobile default, cao mobile brand].
  const cases: [string, number, number, number, number][] = [
    ["careers-02", 5, 1078, 1294, 1134],
    ["careers-03", 5, 920, 1382, 1222],
    ["careers-04", 4, 1040, 1500, 1372],
  ]
  for (const [name, count, desktop, mobile, mobileBrand] of cases) {
    for (const [w, h] of [
      [1440, [desktop, desktop]],
      [393, [mobile, mobileBrand]],
    ] as const) {
      await page.setViewportSize({ width: w, height: 900 })
      await page.goto(`/view/${name}`)
      const sections = page.locator("[data-slot=careers-section]")
      await expect(sections).toHaveCount(2)
      await expect(
        sections.first().getByRole("heading", { level: 3 })
      ).toHaveCount(count)
      const heights = await sections.evaluateAll((els) =>
        els.map((el) => Math.round(el.getBoundingClientRect().height))
      )
      expect([name, w, heights]).toEqual([name, w, h])
    }
  }
})

test("block careers-05 đến 08: cao đúng Figma (desktop, mobile), bộ lọc chạy thật", async ({
  page,
}) => {
  // [tên, số thẻ, cao desktop, cao mobile].
  const cases: [string, number, number, number][] = [
    ["careers-05", 5, 1402, 1406],
    ["careers-06", 5, 1196, 1494],
    ["careers-07", 6, 2232, 2108],
    ["careers-08", 6, 2375, 2284],
  ]
  for (const [name, count, desktop, mobile] of cases) {
    for (const [w, h] of [
      [1440, desktop],
      [393, mobile],
    ] as const) {
      await page.setViewportSize({ width: w, height: 900 })
      await page.goto(`/view/${name}`)
      const section = page.locator("[data-slot=careers-cards]")
      await expect(section.locator("li.group\\/job")).toHaveCount(count)
      const height = await section.evaluate((el) =>
        Math.round(el.getBoundingClientRect().height)
      )
      expect([name, w, height]).toEqual([name, w, h])
    }
  }
  // card-01: tab Design chỉ còn 1 thẻ; mobile dùng Select.
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/careers-05")
  await ready(page)
  const section = page.locator("[data-slot=careers-cards]")
  await page.getByRole("tab", { name: "Design" }).click()
  await expect(section.locator("li.group\\/job")).toHaveCount(1)
  await expect(
    section.getByRole("link", { name: "Product Designer" })
  ).toBeVisible()
  // card-02: lọc Remote giữ 5 thẻ, Melbourne cũng 5 (dữ liệu mẫu), Select mở bằng phím.
  await page.goto("/view/careers-06")
  await ready(page)
  const trigger = page.getByRole("combobox", { name: "Location" })
  await expect(trigger).toContainText("Worldwide")
  await trigger.click()
  await clickItem(page.getByRole("option", { name: "Remote" }))
  await expect(trigger).toContainText("Remote")
  await expect(section.locator("li.group\\/job")).toHaveCount(5)
})

test("block inline-cta-01 đến 07: cao đúng Figma (desktop, mobile), nút chính lên trên ở mobile", async ({
  page,
}) => {
  // [tên, cao desktop 768, cao mobile 361].
  const cases: [string, number, number][] = [
    ["inline-cta-01", 150, 410],
    ["inline-cta-02", 150, 210],
    ["inline-cta-03", 180, 244],
    ["inline-cta-04", 320, 332],
    ["inline-cta-05", 346, 410],
    ["inline-cta-06", 214, 206],
    ["inline-cta-07", 186, 250],
  ]
  for (const [name, desktop, mobile] of cases) {
    for (const [w, size] of [
      [1440, [768, desktop]],
      [393, [361, mobile]],
    ] as const) {
      await page.setViewportSize({ width: w, height: 900 })
      await page.goto(`/view/${name}`)
      const cta = page.locator("[data-slot=inline-cta]")
      await expect(cta.getByRole("heading", { level: 3 })).toHaveCount(1)
      const box = await cta.evaluate((el) => {
        const r = el.getBoundingClientRect()
        return [Math.round(r.width), Math.round(r.height)]
      })
      expect([name, w, box]).toEqual([name, w, size])
    }
  }
  // Mobile: nút chính (Upgrade plan) nằm trên nút phụ (Dismiss).
  await page.goto("/view/inline-cta-02")
  const primary = await page
    .getByRole("button", { name: "Upgrade plan" })
    .boundingBox()
  const secondary = await page
    .getByRole("button", { name: "Dismiss" })
    .boundingBox()
  expect(primary!.y).toBeLessThan(secondary!.y)
})

test("block bulk-action-bar-01: chọn dòng hiện thanh 48, không cướp focus, phím mũi tên, Esc bỏ chọn, xoá bớt dòng", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 800 })
  await page.goto("/view/bulk-action-bar-01")
  await ready(page)
  const bar = page.locator("[data-slot=bulk-action-bar]")
  await expect(bar).toHaveCount(0)
  const first = page.getByRole("checkbox", { name: "Select Q4 report.xlsx" })
  await first.click()
  await page.getByRole("checkbox", { name: "Select Press kit.zip" }).click()
  await expect(bar).toBeVisible()
  await expect(
    page.getByRole("checkbox", { name: "Select Press kit.zip" })
  ).toBeFocused()
  expect(Math.round((await bar.boundingBox())!.height)).toBe(48)
  await expect(
    bar.getByRole("button", { name: "Delete 2 files" })
  ).toBeVisible()
  // Phím mũi tên đi giữa các nút của thanh (APG Toolbar).
  await bar.getByRole("button", { name: "Download 2 files" }).focus()
  await page.keyboard.press("ArrowRight")
  await expect(bar.getByRole("button", { name: "Share 2 files" })).toBeFocused()
  // Esc bỏ chọn, thanh ẩn.
  await page.keyboard.press("Escape")
  await expect(bar).toHaveCount(0)
  // Xoá: dòng đã chọn biến mất, thanh ẩn theo; focus về ô chọn đầu bảng, không rơi về đầu trang.
  await first.click()
  await bar.getByRole("button", { name: "Delete 1 file" }).click()
  await expect(
    page.getByRole("checkbox", { name: "Select Q4 report.xlsx" })
  ).toHaveCount(0)
  await expect(page.locator("tbody tr")).toHaveCount(5)
  await expect(bar).toHaveCount(0)
  await expect(page.locator("thead [role=checkbox]")).toBeFocused()
})

test("block careers-01: số đo Figma, 2 cột desktop, mobile 1 cột, brand không có Badge", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/careers-01")
  const section = page.getByRole("region", {
    name: "We’re looking for talented people",
  })
  expect(Math.round((await section.boundingBox())!.height)).toBe(842)
  const jobs = section.getByRole("heading", { level: 3 })
  await expect(jobs).toHaveCount(6)
  expect((await jobs.nth(0).boundingBox())!.y).toBe(
    (await jobs.nth(1).boundingBox())!.y
  )
  expect(
    Math.round(
      (await page
        .getByRole("region", { name: "Open positions, brand" })
        .boundingBox())!.height
    )
  ).toBe(842)
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/careers-01")
  expect(
    Math.round(
      (await page
        .getByRole("region", { name: "We’re looking for talented people" })
        .boundingBox())!.height
    )
  ).toBe(1572)
  expect(
    Math.round(
      (await page
        .getByRole("region", { name: "Open positions, brand" })
        .boundingBox())!.height
    )
  ).toBe(1380)
})

test("block content-01: số đo Figma, hai cột desktop, mobile xếp dọc", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/content-01")
  const section = page.getByRole("region", {
    name: "Beautiful analytics to grow smarter",
  })
  expect(Math.round((await section.boundingBox())!.height)).toBe(700)
  const sub = section.getByRole("heading", { name: "How we can help" })
  expect(Math.round((await sub.boundingBox())!.height)).toBe(98)
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/content-01")
  expect(
    Math.round(
      (await page
        .getByRole("region", { name: "Beautiful analytics to grow smarter" })
        .boundingBox())!.height
    )
  ).toBe(948)
})

test("block pricing-02: số đo Figma, thẻ gói 604 x 572, nút chuyển Annual đổi giá", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/pricing-02")
  await ready(page)
  const sec = page.getByRole("region", {
    name: "Plans that fit your scale",
    exact: true,
  })
  expect(Math.round((await sec.boundingBox())!.height)).toBe(1110)
  const tabs = sec.getByRole("tablist", { name: "Billing period" })
  expect((await tabs.boundingBox())!.height).toBe(52)
  const panel = openPanel(sec)
  const card = panel
    .getByRole("listitem")
    .filter({ has: page.getByRole("heading", { name: "Basic plan" }) })
  const box = (await card.boundingBox())!
  expect([Math.round(box.width), Math.round(box.height)]).toEqual([604, 572])
  await expect(
    panel
      .getByRole("list", { name: "Business plan features" })
      .getByRole("listitem")
  ).toHaveCount(10)
  await expect(card).toContainText("$10per month")
  await sec.getByRole("tab", { name: "Annual billing" }).click()
  await expect(
    sec.getByRole("tab", { name: "Annual billing" })
  ).toHaveAttribute("aria-selected", "true")
  await expect(
    openPanel(sec)
      .getByRole("listitem")
      .filter({ has: page.getByRole("heading", { name: "Basic plan" }) })
  ).toContainText("$8per month")
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/pricing-02")
  expect(
    Math.round(
      (await page
        .getByRole("region", { name: "Plans that fit your scale", exact: true })
        .boundingBox())!.height
    )
  ).toBe(2120)
  expect(
    Math.round(
      (await page
        .getByRole("tablist", { name: "Billing period" })
        .boundingBox())!.width
    )
  ).toBe(361)
})

test("block pricing-03: số đo Figma, bảng so sánh 3 gói, nút giải thích, mobile xếp từng gói", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/pricing-03")
  await ready(page)
  const sec = page.getByRole("region", {
    name: "Compare our plans and find yours",
    exact: true,
  })
  expect(Math.round((await sec.boundingBox())!.height)).toBe(2444)
  const table = sec.getByRole("table", { name: "Compare plans" })
  await expect(table.getByRole("columnheader")).toHaveCount(3)
  await expect(table.getByRole("rowheader", { name: /^Users/ })).toBeVisible()
  const row = table
    .getByRole("row")
    .filter({ has: page.getByRole("rowheader", { name: /^Audit log/ }) })
  await expect(row).toContainText("Not includedNot includedIncluded")
  expect(Math.round((await row.boundingBox())!.height)).toBe(64)
  await sec.getByRole("button", { name: "About Users" }).click()
  await expect(page.getByRole("dialog", { name: "Users" })).toContainText(
    "People who can sign in"
  )
  await sec.getByRole("tab", { name: "Annual billing" }).click()
  await expect(openPanel(sec).getByRole("table")).toContainText(
    "$32"
  )
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/pricing-03")
  const m = page.getByRole("region", {
    name: "Compare our plans and find yours",
    exact: true,
  })
  expect(Math.round((await m.boundingBox())!.height)).toBe(5390)
  await expect(m.getByRole("heading", { level: 3 })).toHaveCount(3)
})

test("block pricing-04: số đo Figma, chữ trái hai thẻ phải 352 x 594, mobile xếp dọc", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/pricing-04")
  const sec = page.getByRole("region", {
    name: "Pricing plans that scale",
    exact: true,
  })
  expect(Math.round((await sec.boundingBox())!.height)).toBe(786)
  const card = sec
    .getByRole("listitem")
    .filter({ has: page.getByRole("heading", { name: "Business plan" }) })
  const box = (await card.boundingBox())!
  expect([
    Math.round(box.x),
    Math.round(box.width),
    Math.round(box.height),
  ]).toEqual([988, 352, 594])
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/pricing-04")
  expect(
    Math.round(
      (await page
        .getByRole("region", { name: "Pricing plans that scale", exact: true })
        .boundingBox())!.height
    )
  ).toBe(1426)
})

test("block pricing-05: số đo Figma, thẻ 392 x 510, chú thích Most popular nhô trên góc thẻ", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/pricing-05")
  const sec = page.getByRole("region", {
    name: "Simple, transparent pricing",
    exact: true,
  })
  expect(Math.round((await sec.boundingBox())!.height)).toBe(896)
  const card = sec
    .getByRole("listitem")
    .filter({ has: page.getByRole("heading", { name: "Basic plan" }) })
  const box = (await card.boundingBox())!
  expect([Math.round(box.width), Math.round(box.height)]).toEqual([392, 510])
  const note = card.getByText("Most popular!")
  const nb = (await note.boundingBox())!
  expect([Math.round(nb.x - box.x), Math.round(nb.y - box.y)]).toEqual([
    363, -33,
  ])
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/pricing-05")
  expect(
    Math.round(
      (await page
        .getByRole("region", {
          name: "Simple, transparent pricing",
          exact: true,
        })
        .boundingBox())!.height
    )
  ).toBe(1874)
})

test("block pricing-06: số đo Figma, lợi ích 512 bên trái, thẻ gói 664 x 572", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/pricing-06")
  const sec = page.getByRole("region", {
    name: "Unlock more features",
    exact: true,
  })
  expect(Math.round((await sec.boundingBox())!.height)).toBe(956)
  const card = sec.locator("div.shadow-lg")
  const box = (await card.boundingBox())!
  expect([
    Math.round(box.x),
    Math.round(box.width),
    Math.round(box.height),
  ]).toEqual([676, 664, 572])
  await expect(sec.getByRole("heading", { level: 3 })).toHaveCount(4)
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/pricing-06")
  expect(
    Math.round(
      (await page
        .getByRole("region", { name: "Unlock more features", exact: true })
        .boundingBox())!.height
    )
  ).toBe(1618)
})

test("block pricing-07: số đo Figma, thẻ 392 x 692 hai nút, mobile xếp dọc", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/pricing-07")
  const sec = page.getByRole("region", {
    name: "Plans that fit your scale",
    exact: true,
  })
  expect(Math.round((await sec.boundingBox())!.height)).toBe(1078)
  const card = sec
    .getByRole("listitem")
    .filter({ has: page.getByRole("heading", { name: "Basic plan" }) })
  const box = (await card.boundingBox())!
  expect([Math.round(box.width), Math.round(box.height)]).toEqual([392, 692])
  await expect(card.getByRole("link")).toHaveCount(2)
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/pricing-07")
  expect(
    Math.round(
      (await page
        .getByRole("region", { name: "Plans that fit your scale", exact: true })
        .boundingBox())!.height
    )
  ).toBe(2366)
})

test("block pricing-08: số đo Figma, thẻ nền xám 352 x 514, icon nổi lệch lên 24", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/pricing-08")
  const sec = page.getByRole("region", {
    name: "Pricing plans that scale",
    exact: true,
  })
  expect(Math.round((await sec.boundingBox())!.height)).toBe(706)
  const card = sec
    .getByRole("listitem")
    .filter({ has: page.getByRole("heading", { name: "Basic plan" }) })
  const box = (await card.boundingBox())!
  expect([
    Math.round(box.x),
    Math.round(box.width),
    Math.round(box.height),
  ]).toEqual([604, 352, 514])
  const icon = (await card.locator("[data-slot=featured-icon]").boundingBox())!
  expect([Math.round(icon.x - box.x), Math.round(icon.y - box.y)]).toEqual([
    152, -24,
  ])
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/pricing-08")
  expect(
    Math.round(
      (await page
        .getByRole("region", { name: "Pricing plans that scale", exact: true })
        .boundingBox())!.height
    )
  ).toBe(1362)
})

/**
 * Figma mobile chỉ vẽ mấy bài đầu; code hiện đủ, vì số trang dùng chung cho mọi máy: bài bị ẩn thì điện thoại không đọc được.
 * Kiểm có đủ `all` bài, rồi trả về chiều cao của block khi chỉ để `drawn` bài như Figma vẽ.
 */
async function phoneHeight(
  root: Locator,
  posts: Locator,
  drawn: number,
  all: number
) {
  await expect(posts.filter({ visible: true })).toHaveCount(all)
  return posts.evaluateAll(
    (own, { block, drawn }) => {
      const extra = own
        .filter((post) => post.checkVisibility())
        .slice(drawn)
        .map((post) => post.closest("li")!)
      for (const item of extra) item.style.display = "none"
      const height = Math.round(block!.getBoundingClientRect().height)
      for (const item of extra) item.style.display = ""
      return height
    },
    { block: await root.elementHandle(), drawn }
  )
}

test("block blog-02: số đo Figma, tab lọc, tìm kiếm, sắp xếp, mobile đủ bài", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/blog-02")
  await ready(page)
  const root = page.locator("[data-slot=blog-list]")
  // Figma 2207: hàng 2 của Figma là thẻ 436 và hai thẻ 370 cao khác nhau; code dùng lưới 3 cột đều (lệch 15).
  expect(Math.round((await root.boundingBox())!.height)).toBe(2222)
  expect(Math.round((await root.locator("header").boundingBox())!.height)).toBe(
    438
  )
  expect(
    Math.round(
      (await page
        .getByRole("searchbox", { name: "Search posts" })
        .locator("..")
        .boundingBox())!.height
    )
  ).toBe(48)
  expect(
    Math.round(
      (await root
        .getByRole("navigation", { name: "Blog pages" })
        .boundingBox())!.height
    )
  ).toBe(56)
  const posts = root.getByRole("article")
  await expect(posts).toHaveCount(8)
  await expect(
    root.getByRole("heading", { name: "Weekly newsletter" })
  ).toBeVisible()
  await root.getByRole("tab", { name: "Design" }).click()
  await expect(root.getByRole("article")).toHaveCount(3)
  await root.getByRole("tab", { name: "View all" }).click()
  await page.getByRole("searchbox", { name: "Search posts" }).fill("planning 101")
  await expect(root.getByRole("article")).toHaveCount(1)
  await page.getByRole("searchbox", { name: "Search posts" }).fill("zzz")
  await expect(
    openPanel(root).getByText("No posts match your search.")
  ).toBeVisible()
  await page.getByRole("searchbox", { name: "Search posts" }).fill("")
  await root.getByRole("combobox", { name: "Sort posts" }).click()
  await clickItem(page.getByRole("option", { name: "Oldest first" }))
  await expect(
    openPanel(root).getByRole("article").first().getByRole("heading")
  ).toHaveText("Podcast: Creating a better CX Community")
  await root.getByRole("button", { name: "Page 2" }).click()
  await expect(root.getByRole("button", { name: "Page 2" })).toHaveAttribute(
    "aria-current",
    "page"
  )
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/blog-02")
  expect(await phoneHeight(root, root.getByRole("article"), 5, 8)).toBe(3472)
  await expect(root.getByText("Page 1 of 10")).toBeVisible()
})

test("block blog-03: số đo Figma, bài nổi bật chữ phủ desktop, mobile thành thẻ thường", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/blog-03")
  await ready(page)
  const root = page.locator("[data-slot=blog-featured]")
  expect(Math.round((await root.boundingBox())!.height)).toBe(2924)
  const featured = root.getByRole("article").filter({ visible: true }).first()
  const fb = (await featured.boundingBox())!
  expect([Math.round(fb.width), Math.round(fb.height)]).toEqual([1240, 734])
  await expect(featured.getByRole("link", { name: "Research" })).toBeVisible()
  await expect(root.getByRole("article").filter({ visible: true })).toHaveCount(
    10
  )
  expect(
    Math.round(
      (await root.getByRole("tablist", { name: "Categories" }).boundingBox())!
        .width
    )
  ).toBe(1040)
  await root.getByRole("tab", { name: "Product" }).click()
  await expect(openPanel(root).getByRole("article")).toHaveCount(3)
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/blog-03")
  // Figma mobile 3456: Tabs line lg mobile cao 36 trong Figma, code 40 (lệch 4).
  expect(await phoneHeight(root, root.getByRole("article"), 6, 10)).toBe(3460)
  expect(
    Math.round(
      (await root
        .getByRole("article")
        .filter({ visible: true })
        .first()
        .boundingBox())!.height
    )
  ).toBe(452)
})

test("block blog-04: số đo Figma, thanh bên Tabs dọc lọc chủ đề, tìm kiếm, mobile đủ bài", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/blog-04")
  await ready(page)
  const root = page.locator("[data-slot=blog-sidebar]")
  expect(Math.round((await root.boundingBox())!.height)).toBe(2632)
  const tabs = root.getByRole("tablist", { name: "Blog categories" })
  const tb = (await tabs.boundingBox())!
  // Danh sách rộng bằng nhãn dài nhất, mọi tab rộng bằng nhau.
  const tabWidths = await tabs
    .getByRole("tab")
    .evaluateAll((els) =>
      els.map((e) => Math.round(e.getBoundingClientRect().width))
    )
  expect(Math.round(tb.x)).toBe(100)
  expect(new Set(tabWidths)).toEqual(new Set([Math.round(tb.width)]))
  expect(tb.width).toBeLessThan(280)
  const art = (await root.getByRole("article").first().boundingBox())!
  expect([
    Math.round(art.x),
    Math.round(art.width),
    Math.round(art.height),
  ]).toEqual([444, 432, 428])
  await expect(
    root.getByRole("link", { name: /^Read post.*UX review presentations/ })
  ).toBeVisible()
  await root.getByRole("tab", { name: "Leadership" }).click()
  await expect(openPanel(root).getByRole("article")).toHaveCount(1)
  await root.getByRole("tab", { name: "Management" }).click()
  await expect(root.getByText("No posts in this category yet.")).toBeVisible()
  await root.getByRole("tab", { name: "View all" }).click()
  await page
    .getByRole("searchbox", { name: "Search posts" })
    .fill("wireframing")
  await expect(openPanel(root).getByRole("article")).toHaveCount(1)
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/blog-04")
  expect(await phoneHeight(root, root.getByRole("article"), 6, 8)).toBe(3546)
  // Khung điện thoại của Figma cũng để danh sách rộng bằng nhãn dài nhất.
  expect(Math.round((await tabs.boundingBox())!.width)).toBe(
    Math.round(tb.width)
  )
})

test("block blog-05: số đo Figma, lưới đè nền xám, Badge group tĩnh, mobile đủ bài", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/blog-05")
  await ready(page)
  const root = page.locator("[data-slot=blog-library]")
  expect(Math.round((await root.boundingBox())!.height)).toBe(2174)
  const header = (await root.locator("header").boundingBox())!
  const first = (await root.getByRole("article").first().boundingBox())!
  // Lưới kéo lên đè nền xám 96.
  expect(Math.round(header.y + header.height - first.y)).toBe(96)
  expect([Math.round(first.width), Math.round(first.height)]).toEqual([
    392, 457,
  ])
  await expect(root.getByRole("article")).toHaveCount(9)
  await expect(
    root.getByRole("article").first().getByText("8 min read")
  ).toBeVisible()
  await expect(
    root.getByRole("article").first().getByRole("button")
  ).toHaveCount(0)
  await root.getByRole("textbox", { name: "Email" }).fill("a@b.co")
  await root.getByRole("button", { name: "Subscribe" }).click()
  await expect(root.getByRole("status")).toHaveText(/Thanks/)
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/blog-05")
  expect(await phoneHeight(root, root.getByRole("article"), 6, 9)).toBe(3494)
})

test("block blog-06: số đo Figma, thẻ ngang hai cột, mobile Select thay Tabs", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/blog-06")
  await ready(page)
  const root = page.locator("[data-slot=blog-stories]")
  // Figma 1679 (lưới 997, code 4 hàng 213 cách 48 là 996).
  expect(Math.round((await root.boundingBox())!.height)).toBe(1678)
  expect(Math.round((await root.locator("header").boundingBox())!.height)).toBe(
    394
  )
  const cards = root.getByRole("article")
  const a = (await cards.nth(0).boundingBox())!
  const b = (await cards.nth(1).boundingBox())!
  expect([Math.round(a.width), Math.round(a.height), Math.round(b.x)]).toEqual([
    604, 213, 736,
  ])
  await root.getByRole("tab", { name: "Customer Success" }).click()
  await expect(openPanel(root).getByRole("article")).toHaveCount(1)
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/blog-06")
  await ready(page)
  // Figma mobile 3142: mô tả mobile của Figma là đoạn khác dài 5 dòng; code giữ một mô tả (3 dòng), lệch 56.
  expect(await phoneHeight(root, root.getByRole("article"), 5, 8)).toBe(3086)
  await root.getByRole("combobox", { name: "Categories" }).click()
  await clickItem(page.getByRole("option", { name: "Design" }))
  await expect(
    openPanel(root).getByRole("article").filter({ visible: true })
  ).toHaveCount(3)
})

test("block blog-07: số đo Figma, đầu trang brand, hàng tag, mobile đủ bài", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/blog-07")
  const root = page.locator("[data-slot=blog-brand]")
  expect(Math.round((await root.boundingBox())!.height)).toBe(2102)
  const first = root.getByRole("article").first()
  const fb = (await first.boundingBox())!
  expect([Math.round(fb.width), Math.round(fb.height)]).toEqual([392, 433])
  await expect(
    first.getByRole("list", { name: "Tags" }).getByRole("listitem")
  ).toHaveCount(3)
  await expect(first.getByText("Olivia Rhye • 20 Jan 2027")).toBeVisible()
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/blog-07")
  // Figma mobile 3486: đầu trang mobile Figma đệm trên 128 (type khác 64); code 64 (FIGMA_FEEDBACK #92).
  expect(await phoneHeight(root, root.getByRole("article"), 6, 9)).toBe(3422)
})

test("block blog-08: số đo Figma, đầu trang brand, Load more hiện thêm bài", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/blog-08")
  await ready(page)
  const root = page.locator("[data-slot=blog-load-more]")
  // Tiêu đề "How collaboration makes us better designers" vừa khít một dòng (thẻ 401) ở Chrome, Safari; ở Figma và Firefox chữ rộng
  // hơn vài phần px nên xuống hai dòng (thẻ 429, cả khối 2096).
  expect([2068, 2096]).toContain(Math.round((await root.boundingBox())!.height))
  const first = (await root.getByRole("article").first().boundingBox())!
  expect([Math.round(first.width), Math.round(first.height)]).toEqual([
    392, 401,
  ])
  await expect(root.getByRole("article")).toHaveCount(9)
  const more = root.getByRole("button", { name: "Load more" })
  expect(Math.round((await more.boundingBox())!.width)).toBe(148)
  await more.click()
  await expect(root.getByRole("article")).toHaveCount(12)
  await expect(root.getByRole("status")).toHaveText("Showing all 12 posts.")
  await expect(
    root.getByRole("link", {
      name: /^Read post.*Running better design critiques/,
    })
  ).toBeFocused()
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/blog-08")
  await ready(page)
  expect(Math.round((await root.boundingBox())!.height)).toBe(3190)
  await expect(root.getByRole("article").filter({ visible: true })).toHaveCount(
    6
  )
  await root.getByRole("button", { name: "Load more" }).click()
  await expect(root.getByRole("article").filter({ visible: true })).toHaveCount(
    12
  )
})

test("block blog-09: số đo Figma, thẻ lớn hai cột, Tabs pill-gray, mobile Select", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/blog-09")
  await ready(page)
  const root = page.locator("[data-slot=blog-library-cards]")
  expect(Math.round((await root.boundingBox())!.height)).toBe(3093)
  const first = (await root.getByRole("article").first().boundingBox())!
  expect([Math.round(first.width), Math.round(first.height)]).toEqual([
    604, 543,
  ])
  await root.getByRole("tab", { name: "Design" }).click()
  await expect(openPanel(root).getByRole("article")).toHaveCount(3)
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/blog-09")
  await ready(page)
  expect(await phoneHeight(root, root.getByRole("article"), 6, 8)).toBe(3314)
  await root.getByRole("combobox", { name: "Categories" }).click()
  await clickItem(page.getByRole("option", { name: "Product" }))
  await expect(
    openPanel(root).getByRole("article").filter({ visible: true })
  ).toHaveCount(3)
})

test("block blog-10, blog-11: số đo Figma, bài nổi bật lớn, theme brand đè nền", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/blog-10")
  const root = page.locator("[data-slot=blog-featured-grid]")
  expect(Math.round((await root.boundingBox())!.height)).toBe(2666)
  const featured = (await root.getByRole("article").first().boundingBox())!
  expect([Math.round(featured.width), Math.round(featured.height)]).toEqual([
    1240, 979,
  ])
  await expect(root.getByRole("article")).toHaveCount(7)
  await page.goto("/view/blog-11")
  expect(Math.round((await root.boundingBox())!.height)).toBe(2664)
  const header = (await root.locator("header").boundingBox())!
  const first = (await root.getByRole("article").first().boundingBox())!
  expect(Math.round(header.y + header.height - first.y)).toBe(96)
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/blog-10")
  expect(await phoneHeight(root, root.getByRole("article"), 6, 7)).toBe(3366)
})

test("block blog-12: số đo Figma, bài nổi bật, tìm kiếm và Tabs dọc lọc bài", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/blog-12")
  await ready(page)
  const root = page.locator("[data-slot=blog-featured-sidebar]")
  expect(Math.round((await root.boundingBox())!.height)).toBe(3436)
  const featured = (await root.getByRole("article").first().boundingBox())!
  expect([Math.round(featured.width), Math.round(featured.height)]).toEqual([
    1240, 734,
  ])
  await expect(openPanel(root).getByRole("article")).toHaveCount(8)
  await root.getByRole("tab", { name: "Leadership" }).click()
  await expect(openPanel(root).getByRole("article")).toHaveCount(1)
  await root.getByRole("tab", { name: "View all" }).click()
  await root
    .getByRole("searchbox", { name: "Search posts" })
    .fill("wireframing")
  await expect(openPanel(root).getByRole("article")).toHaveCount(1)
  await root.getByRole("tab", { name: "Leadership" }).click()
  // Đang đổi tab thì tab cũ còn trong DOM một lát.
  await expect(openPanel(root)).toHaveCount(1)
  await expect(openPanel(root)).toContainText("No posts match your search.")
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/blog-12")
  // Figma mobile 3768: instance Tabs dọc ghi đè khe 4, component gốc 8 (FIGMA_FEEDBACK #93).
  expect(await phoneHeight(root, openPanel(root).getByRole("article"), 5, 8)).toBe(3792)
})

test("block blog-13: số đo Figma, bài đầu nổi bật, Tabs dọc và Select mobile cùng lọc", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/blog-13")
  await ready(page)
  const root = page.locator("[data-slot=blog-sidebar-featured]")
  expect(Math.round((await root.boundingBox())!.height)).toBe(3020)
  const visible = root
    .getByRole("tabpanel")
    .getByRole("article")
    .filter({ visible: true })
  const featured = (await visible.first().boundingBox())!
  expect([Math.round(featured.width), Math.round(featured.height)]).toEqual([
    896, 334,
  ])
  await expect(visible).toHaveCount(9)
  await root.getByRole("tab", { name: "Product" }).click()
  await expect(visible).toHaveCount(3)
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/blog-13")
  await ready(page)
  expect(await phoneHeight(root, visible, 6, 9)).toBe(3432)
  await root.getByRole("combobox", { name: "Blog categories" }).click()
  await clickItem(page.getByRole("option", { name: "Leadership" }))
  await expect(visible).toHaveCount(1)
})

test("block blog-14: số đo Figma, bài đầu nổi bật, lưới hai cột, ô đăng ký", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/blog-14")
  await ready(page)
  const root = page.locator("[data-slot=blog-two-column]")
  expect(Math.round((await root.boundingBox())!.height)).toBe(3833)
  const visible = root.getByRole("article").filter({ visible: true })
  const featured = (await visible.first().boundingBox())!
  expect([Math.round(featured.width), Math.round(featured.height)]).toEqual([
    1240, 424,
  ])
  await expect(visible).toHaveCount(9)
  await root.getByRole("textbox", { name: "Email" }).fill("linh@example.com")
  await root.getByRole("button", { name: "Get started" }).click()
  await expect(root.getByRole("status")).toContainText("Thanks for subscribing")
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/blog-14")
  expect(await phoneHeight(root, visible, 6, 9)).toBe(3558)
})

test("block blog-15: số đo Figma, phần Recent có hai thẻ ngang, phần All lưới ba cột", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/blog-15")
  const root = page.locator("[data-slot=blog-recent-all]")
  expect(Math.round((await root.boundingBox())!.height)).toBe(2451)
  const recent = root
    .getByRole("region", { name: "Recent blog posts" })
    .getByRole("article")
  await expect(recent).toHaveCount(3)
  const side = (await recent.nth(1).boundingBox())!
  expect([Math.round(side.width), Math.round(side.height)]).toEqual([604, 213])
  await expect(
    root.getByRole("region", { name: "All blog posts" }).getByRole("article")
  ).toHaveCount(6)
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/blog-15")
  const every = root
    .getByRole("region", { name: "All blog posts" })
    .getByRole("article")
  expect(await phoneHeight(root, every, 3, 6)).toBe(3518)
})

test("block blog-16: số đo Figma, tab lọc theo tag, tìm kiếm, Load more chuyển focus", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/blog-16")
  await ready(page)
  const root = page.locator("[data-slot=blog-featured-tabs]")
  expect(Math.round((await root.boundingBox())!.height)).toBe(2225)
  const grid = root
    .getByRole("tabpanel")
    .getByRole("article")
    .filter({ visible: true })
  await expect(grid).toHaveCount(6)
  await root.getByRole("tab", { name: "Product" }).click()
  await expect(grid).toHaveCount(2)
  await root.getByRole("tab", { name: "View all" }).click()
  await root
    .getByRole("searchbox", { name: "Search posts" })
    .fill("wireframing")
  await expect(grid).toHaveCount(1)
  await root.getByRole("searchbox", { name: "Search posts" }).fill("")
  await root.getByRole("button", { name: "Load more" }).click()
  await expect(grid).toHaveCount(8)
  await expect(root.getByRole("status").last()).toHaveText("Showing all posts.")
  await expect(
    page.getByRole("link", { name: "Our top 10 Javascript frameworks to use" })
  ).toBeFocused()
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/blog-16")
  expect(Math.round((await root.boundingBox())!.height)).toBe(3438)
  await expect(root.getByRole("article").filter({ visible: true })).toHaveCount(
    6
  )
})

test("block blog-17: số đo Figma, cột bài 768 giữa trang, thẻ ngang", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/blog-17")
  const root = page.locator("[data-slot=blog-list-column]")
  expect(Math.round((await root.boundingBox())!.height)).toBe(3320)
  const cards = root.getByRole("article").filter({ visible: true })
  await expect(cards).toHaveCount(9)
  const first = (await cards.first().boundingBox())!
  expect([
    Math.round(first.x),
    Math.round(first.width),
    Math.round(first.height),
  ]).toEqual([336, 768, 251])
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/blog-17")
  expect(await phoneHeight(root, cards, 6, 9)).toBe(3394)
})

// Dải kính trên ảnh có hai cột; tên chuyên mục dài ("Software Development") từng ép tên tác giả và ngày gãy đôi ở điện thoại hẹp.
test("dải thông tin trên ảnh bài blog ở 320 px: tác giả, ngày luôn một dòng", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 })
  for (const name of ["blog-04", "blog-08", "blog-09", "blog-18", "blog-23"]) {
    await page.goto(`/view/${name}`)
    const dates = page
      .locator("#block [data-theme=dark] time")
      .filter({ visible: true })
    await expect(dates.first()).toBeVisible()
    const lines = await dates.evaluateAll((els) =>
      els.flatMap((time) =>
        [time, time.previousElementSibling!].map((el) =>
          Math.round(
            el.getBoundingClientRect().height /
              parseFloat(getComputedStyle(el).lineHeight)
          )
        )
      )
    )
    expect(lines.length, name).toBeGreaterThanOrEqual(8)
    expect(new Set(lines), name).toEqual(new Set([1]))
  }
})

test("block blog-18: số đo Figma, lưới hai cột, nút View all posts căn phải", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/blog-18")
  const root = page.locator("[data-slot=blog-section-grid]")
  expect(Math.round((await root.boundingBox())!.height)).toBe(1611)
  await expect(root.getByRole("article")).toHaveCount(4)
  const btn = (await root
    .getByRole("link", { name: "View all posts" })
    .boundingBox())!
  expect(Math.round(btn.x + btn.width)).toBe(1340)
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/blog-18")
  expect(Math.round((await root.boundingBox())!.height)).toBe(2046)
  expect(
    Math.round(
      (await root.getByRole("link", { name: "View all posts" }).boundingBox())!
        .width
    )
  ).toBe(361)
})

test("block blog-19: số đo Figma, ba thẻ có tag, nút View all posts ở giữa", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/blog-19")
  const root = page.locator("[data-slot=blog-section-centered]")
  expect(Math.round((await root.boundingBox())!.height)).toBe(931)
  await expect(root.getByRole("article")).toHaveCount(3)
  await expect(root.getByRole("heading", { level: 3 })).toHaveCount(3)
  const btn = (await root
    .getByRole("link", { name: "View all posts" })
    .boundingBox())!
  expect(Math.round(btn.x + btn.width / 2)).toBe(720)
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/blog-19")
  expect(Math.round((await root.boundingBox())!.height)).toBe(1746)
  expect(
    Math.round(
      (await root.getByRole("link", { name: "View all posts" }).boundingBox())!
        .width
    )
  ).toBe(361)
})

test("block blog-20: số đo Figma, thẻ ngang hai cột trên desktop, thẻ dọc trên mobile", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/blog-20")
  const root = page.locator("[data-slot=blog-section-horizontal]")
  const h = Math.round((await root.boundingBox())!.height)
  expect(h).toBeGreaterThanOrEqual(824)
  expect(h).toBeLessThanOrEqual(825)
  const cards = root.getByRole("article")
  await expect(cards).toHaveCount(4)
  expect(Math.round((await cards.first().boundingBox())!.height)).toBe(213)
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/blog-20")
  expect(Math.round((await root.boundingBox())!.height)).toBe(2126)
  expect(Math.round((await cards.first().boundingBox())!.height)).toBe(424)
})

for (const [name, slot, desk, mob, card] of [
  ["blog-21", "blog-section-split", 660, 1334, [372, 468, 436]],
  ["blog-22", "blog-section-split-list", 747, 1278, [776, 253, 424]],
] as const) {
  test(`block ${name}: số đo Figma, nút bên trái trên desktop, nút rộng đầy ở cuối trên mobile`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    const root = page.locator(`[data-slot=${slot}]`)
    expect(Math.round((await root.boundingBox())!.height)).toBe(desk)
    const cards = root.getByRole("article")
    await expect(cards).toHaveCount(2)
    const c = (await cards.first().boundingBox())!
    expect([Math.round(c.width), Math.round(c.height)]).toEqual([
      card[0],
      card[1],
    ])
    const btn = root.getByRole("link", { name: "View all posts" })
    await expect(btn).toHaveCount(1)
    expect(Math.round((await btn.boundingBox())!.x)).toBe(100)
    await page.setViewportSize({ width: 393, height: 852 })
    await page.goto(`/view/${name}`)
    expect(Math.round((await root.boundingBox())!.height)).toBe(mob)
    expect(Math.round((await cards.first().boundingBox())!.height)).toBe(
      card[2]
    )
    await expect(btn).toHaveCount(1)
    const b = (await btn.boundingBox())!
    expect(Math.round(b.width)).toBe(361)
    expect(b.y).toBeGreaterThan((await cards.last().boundingBox())!.y)
  })
}

for (const [name, slot, desk, mob, cards] of [
  ["blog-23", "blog-section-carousel", 898, 875, 9],
  ["blog-24", "blog-section-carousel-tags", 866, 847, 4],
] as const) {
  test(`block ${name}: số đo Figma, dải thẻ thẳng mép khung, nút mũi tên cuộn dải`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    await ready(page)
    const root = page.locator(`[data-slot=${slot}]`)
    expect(Math.round((await root.boundingBox())!.height)).toBe(desk)
    const items = root.locator("[data-slot=carousel-item]")
    await expect(items).toHaveCount(cards)
    const first = (await items.first().boundingBox())!
    expect([Math.round(first.x), Math.round(first.width)]).toEqual([100, 384])
    const prev = root.getByRole("button", { name: "Previous slide" })
    const next = root.getByRole("button", { name: "Next slide" })
    await expect(prev).toHaveAttribute("aria-disabled", "true")
    expect(Math.round((await next.boundingBox())!.width)).toBe(56)
    await next.click()
    await expect
      .poll(async () => Math.round((await items.first().boundingBox())!.x))
      .toBeLessThan(0)
    await expect(prev).not.toHaveAttribute("aria-disabled", "true")
    await page.setViewportSize({ width: 393, height: 852 })
    await page.goto(`/view/${name}`)
    expect(Math.round((await root.boundingBox())!.height)).toBe(mob)
    expect(Math.round((await items.first().boundingBox())!.width)).toBe(320)
    expect(
      Math.round(
        (await root
          .getByRole("link", { name: "View all posts" })
          .boundingBox())!.width
      )
    ).toBe(361)
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth)
    ).toBe(393)
  })
}

test("block blog-post-01: số đo Figma từng khối thân bài, h1 duy nhất, nút Copy link chép địa chỉ", async ({
  page,
  context,
}) => {
  await allowCopy(context)
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/blog-post-01")
  await ready(page)
  const root = page.locator("[data-slot=blog-post-large-image]")
  expect(Math.round((await root.boundingBox())!.height)).toBe(5545)
  expect(Math.round((await root.locator("header").boundingBox())!.height)).toBe(
    1145
  )
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "UX review presentations"
  )
  await expect(root.getByRole("heading", { level: 2 })).toHaveCount(4)
  const blocks = await root
    .locator(".max-w-\\[672px\\] > *")
    .evaluateAll((els) =>
      els.map((e) => Math.round(e.getBoundingClientRect().height))
    )
  expect(blocks).toEqual([
    58, 242, 580, 112, 296, 400, 80, 242, 80, 270, 1028, 270, 574, 72,
  ])
  await root.getByRole("button", { name: "Copy link" }).click()
  await expect(root.getByRole("button", { name: "Copied" })).toBeVisible()
  expect(await pasted(page)).toContain(
    "/view/blog-post-01"
  )
  for (const name of ["Share on X", "Share on Facebook", "Share on LinkedIn"])
    await expect(root.getByRole("button", { name })).toBeVisible()
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/blog-post-01")
  expect(Math.round((await root.boundingBox())!.height)).toBe(5397)
})

// Trang bài viết blog (Figma Blog post page header): chiều cao trang ở hai cỡ màn, đầu trang và từng khối thân bài khớp Figma.
const BLOG_POSTS: {
  name: string
  slot: string
  desk: number
  header: number
  blocks: number[]
  mob: number
}[] = [
  {
    name: "blog-post-02",
    slot: "blog-post-gallery",
    desk: 5508,
    header: 1244,
    blocks: [58, 242, 1028, 272, 400, 80, 242, 80, 270, 580, 270, 574, 72],
    mob: 5284,
  },
  {
    name: "blog-post-03",
    slot: "blog-post-centered",
    desk: 5338,
    header: 1076,
    blocks: [
      120, 32, 98, 242, 804, 310, 400, 80, 242, 80, 270, 580, 270, 574, 64,
    ],
    mob: 5267,
  },
  {
    name: "blog-post-04",
    slot: "blog-post-simple",
    desk: 2830,
    header: 472,
    blocks: [242, 98, 400, 98, 400, 80, 84, 80, 84, 80, 84, 98, 84, 80, 270],
    mob: 3480,
  },
  {
    name: "blog-post-05",
    slot: "blog-post-sidebar",
    desk: 4519,
    header: 1189,
    blocks: [58, 242, 580, 112, 320, 400, 80, 242, 80, 270, 580, 270],
    // Mobile: hàng nút chia sẻ xuống dưới hàng tác giả, cách 32 như Figma.
    mob: 4667,
  },
  {
    name: "blog-post-06",
    slot: "blog-post-split",
    desk: 5016,
    header: 720,
    blocks: [
      120, 32, 98, 242, 804, 248, 400, 80, 242, 80, 270, 580, 270, 574, 64,
    ],
    mob: 5124,
  },
  {
    name: "blog-post-07",
    slot: "blog-post-story",
    desk: 5032,
    header: 800,
    blocks: [
      120, 32, 98, 242, 580, 112, 296, 400, 80, 242, 80, 270, 580, 270, 574, 64,
    ],
    mob: 5340,
  },
  {
    name: "blog-post-08",
    slot: "blog-post-split-framed",
    desk: 4600,
    header: 720,
    blocks: [58, 242, 580, 248, 400, 80, 242, 80, 270, 580, 270, 574, 64],
    mob: 5020,
  },
  {
    name: "blog-post-09",
    slot: "blog-post-toc",
    desk: 5382,
    header: 800,
    blocks: [
      120, 32, 98, 242, 580, 112, 358, 400, 80, 242, 80, 270, 1028, 270, 574, 0,
    ],
    mob: 5774,
  },
  {
    name: "blog-post-10",
    slot: "blog-post-sticky-image",
    desk: 5080,
    header: 480,
    blocks: [
      150, 32, 98, 298, 524, 112, 358, 456, 80, 298, 80, 326, 524, 298, 630, 48,
    ],
    mob: 5298,
  },
  {
    name: "blog-post-11",
    slot: "blog-post-featured",
    desk: 5472,
    header: 880,
    blocks: [
      120, 32, 98, 242, 580, 112, 320, 400, 80, 242, 80, 270, 1028, 270, 574, 48,
    ],
    mob: 5724,
  },
  {
    name: "blog-post-12",
    slot: "blog-post-brand",
    desk: 5817,
    header: 516,
    blocks: [
      120, 32, 98, 242, 1028, 248, 400, 80, 242, 80, 270, 804, 270, 574, 64,
    ],
    mob: 5425,
  },
  // blog-post:next
]

for (const bp of BLOG_POSTS) {
  test(`block ${bp.name}: số đo Figma đầu trang và từng khối thân bài, một h1`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${bp.name}`)
    const root = page.locator(`[data-slot=${bp.slot}]`)
    expect(Math.round((await root.boundingBox())!.height)).toBe(bp.desk)
    expect(
      Math.round((await root.locator("header").first().boundingBox())!.height)
    ).toBe(bp.header)
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1)
    const blocks = await root
      .locator(".max-w-\\[672px\\] > *")
      .evaluateAll((els) =>
        els.map((e) => Math.round(e.getBoundingClientRect().height))
      )
    expect(blocks).toEqual(bp.blocks)
    await page.setViewportSize({ width: 393, height: 852 })
    await page.goto(`/view/${bp.name}`)
    expect(Math.round((await root.boundingBox())!.height)).toBe(bp.mob)
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth)
    ).toBe(393)
  })
}

test("block blog-post-04: Tabs đổi giữa toàn văn và tóm tắt", async ({
  page,
}) => {
  await page.goto("/view/blog-post-04")
  await ready(page)
  const summary = page.getByRole("tab", { name: "Summary" })
  await summary.click()
  await expect(summary).toHaveAttribute("aria-selected", "true")
  await expect(openPanel(page)).toContainText(
    "We never sell your personal data"
  )
})

test("block blog-post-05: thẻ bản tin gửi được, cột phụ nằm bên phải ở desktop", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/blog-post-05")
  await ready(page)
  const aside = page.getByRole("complementary", { name: "Newsletter" })
  expect(Math.round((await aside.boundingBox())!.width)).toBe(384)
  await aside.getByRole("textbox", { name: "Email" }).fill("a@b.co")
  await aside.getByRole("button", { name: "Subscribe" }).click()
  await expect(aside.getByRole("status")).toContainText(
    "Thanks for subscribing"
  )
  await page.setViewportSize({ width: 393, height: 900 })
  for (const name of ["Copy link", "Share on X", "Share on Facebook", "Share on LinkedIn"])
    await expect(page.locator("header").getByRole("button", { name })).toBeVisible()
})

test("block blog-post-09: mục lục trỏ tới từng h2, thanh bên chỉ hiện từ desktop", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/blog-post-09")
  await ready(page)
  const toc = page.getByRole("navigation", { name: "Table of contents" })
  const links = toc.getByRole("link")
  await expect(links).toHaveCount(4)
  for (const href of await links.evaluateAll((els) =>
    els.map((e) => e.getAttribute("href"))
  )) {
    await expect(page.locator(`h2${href}`)).toHaveCount(1)
  }
  expect(
    Math.round(
      (await page
        .getByRole("complementary", { name: "Article details" })
        .boundingBox())!.width
    )
  ).toBe(280)
  await page.setViewportSize({ width: 393, height: 900 })
  await expect(toc).toBeHidden()
  await expect(
    page.getByRole("heading", { name: "Contributors" })
  ).toBeVisible()
  const email = page.getByRole("textbox", { name: "Email" })
  await email.fill("a@b.co")
  await page.getByRole("button", { name: "Subscribe" }).click()
  await expect(
    page.getByRole("status").filter({ hasText: "Thanks for subscribing" })
  ).toBeVisible()
})

test("block blog-post-11: mục lục trỏ tới từng h2, mũi tên vẽ tay chỉ hiện từ desktop", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/blog-post-11")
  const links = page
    .getByRole("navigation", { name: "Table of contents" })
    .getByRole("link")
  await expect(links).toHaveCount(4)
  for (const href of await links.evaluateAll((els) =>
    els.map((e) => e.getAttribute("href"))
  )) {
    await expect(page.locator(`h2${href}`)).toHaveCount(1)
  }
  const arrow = page.locator(
    '[data-slot=blog-post-featured] header svg[viewBox="0 0 201.9 141.289"]'
  )
  await expect(arrow).toBeVisible()
  await page.setViewportSize({ width: 393, height: 900 })
  await expect(arrow).toBeHidden()
})

test("block blog-post-10: ảnh dính bên trái từ desktop, nằm giữa chữ và thân bài trên mobile", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/blog-post-10")
  const root = page.locator("[data-slot=blog-post-sticky-image]")
  const img = root.locator("div.bg-tertiary").first()
  expect((await img.boundingBox())!.x).toBeLessThan(
    (await root.locator("h1").boundingBox())!.x
  )
  await expect(img).toHaveCSS("position", "sticky")
  await page.setViewportSize({ width: 393, height: 900 })
  const h1 = (await root.locator("h1").boundingBox())!.y
  expect((await img.boundingBox())!.y).toBeGreaterThan(h1)
})

for (const [name, slot, desk, mob] of [
  ["faq-02", "faq-cards", 938, 960],
  ["faq-03", "faq-split", 596, 826],
  ["faq-04", "faq-split-cards", 804, 1010],
] as const) {
  test(`block ${name}: cao khớp Figma, mục đầu mở sẵn, bấm câu khác thì mở`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    await ready(page)
    const root = page.locator(`[data-slot=${slot}]`).first()
    expect(Math.round((await root.boundingBox())!.height)).toBe(desk)
    const first = root.getByRole("button", {
      name: "Is there a free trial available?",
    })
    await expect(first).toHaveAttribute("aria-expanded", "true")
    const second = root.getByRole("button", {
      name: "Can I change my plan later?",
    })
    await second.click()
    await expect(second).toHaveAttribute("aria-expanded", "true")
    await page.setViewportSize({ width: 393, height: 900 })
    await page.reload()
    expect(Math.round((await root.boundingBox())!.height)).toBe(mob)
  })
}

// faq-05: lưới hỏi đáp thấp hơn Figma 24 vì mục 4 của Figma chép lại câu trả lời dài của mục 1 (FB-95); code dùng câu trả lời đúng.
for (const [name, slot, desk, mob, cols] of [
  ["faq-05", "faq-grid", 910, 1580, 3],
  ["faq-06", "faq-icon-grid-centered", 1120, 1834, 3],
  ["faq-07", "faq-icon-grid", 974, 1772, 3],
  ["faq-08", "faq-icon-list-image", 992, 1360, 1],
] as const) {
  test(`block ${name}: cao khớp Figma, ${cols} cột ở desktop, một cột ở mobile`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    const root = page.locator(`[data-slot=${slot}]`).first()
    expect(Math.round((await root.boundingBox())!.height)).toBe(desk)
    const dts = root.locator("dt, li h3")
    const tops = await dts.evaluateAll((els) =>
      els.map((e) => Math.round(e.getBoundingClientRect().top))
    )
    expect(tops.filter((t) => t === tops[0]).length).toBe(cols)
    await page.setViewportSize({ width: 393, height: 900 })
    await page.reload()
    expect(Math.round((await root.boundingBox())!.height)).toBe(mob)
    const tops2 = await dts.evaluateAll((els) =>
      els.map((e) => Math.round(e.getBoundingClientRect().top))
    )
    expect(new Set(tops2).size).toBe(tops2.length)
  })
}

test("block faq-08: ảnh nằm bên phải danh sách ở desktop, xuống dưới ở mobile", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/faq-08")
  const root = page.locator("[data-slot=faq-icon-list-image]").first()
  const img = root.locator("div.bg-tertiary")
  const list = root.locator("ul")
  expect((await img.boundingBox())!.x).toBeGreaterThan(
    (await list.boundingBox())!.x + 500
  )
  expect(Math.round((await img.boundingBox())!.height)).toBe(560)
  await page.setViewportSize({ width: 393, height: 900 })
  const l = (await list.boundingBox())!
  expect((await img.boundingBox())!.y).toBeGreaterThan(l.y + l.height)
})

for (const [name, slot, desk, mob, logosDesk, logosMob] of [
  ["social-proof-02", "social-proof-cards", 608, 420, 8, 7],
  ["social-proof-03", "social-proof-masked", 288, 264, 8, 10],
  ["social-proof-04", "social-proof-dual", 352, 376, 12, 8],
  ["social-proof-05", "social-proof-card", 416, 420, 6, 6],
] as const) {
  test(`block ${name}: cao khớp Figma, số logo hiện ở desktop và mobile`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    const root = page.locator(`[data-slot=${slot}]`).first()
    expect(Math.round((await root.boundingBox())!.height)).toBe(desk)
    await expect(root.locator("svg[role=img]:visible")).toHaveCount(logosDesk)
    await page.setViewportSize({ width: 393, height: 900 })
    await page.reload()
    expect(Math.round((await root.boundingBox())!.height)).toBe(mob)
    await expect(root.locator("svg[role=img]:visible")).toHaveCount(logosMob)
  })
}

test("block social-proof-02: theme brand và dark mode dùng logo một màu thay logo badge", async ({
  page,
}) => {
  await page.goto("/view/social-proof-02")
  const light = page.locator(
    "[data-slot=social-proof-cards][data-theme=default]"
  )
  const brand = page.locator("[data-slot=social-proof-cards][data-theme=brand]")
  await expect(light.getByRole("img", { name: "Wildcrafted" })).toHaveCount(1)
  await expect(brand.getByRole("img", { name: "Wildcrafted" })).toHaveCount(1)
  // Badge có ô vuông gradient (filter); bản một màu không có filter.
  expect(
    await light
      .getByRole("img", { name: "Wildcrafted" })
      .locator("filter")
      .count()
  ).toBeGreaterThan(0)
  expect(
    await brand
      .getByRole("img", { name: "Wildcrafted" })
      .locator("filter")
      .count()
  ).toBe(0)
  await page.emulateMedia({ colorScheme: "dark" })
  await page.reload()
  expect(
    await light
      .getByRole("img", { name: "Wildcrafted" })
      .locator("filter")
      .count()
  ).toBe(0)
})

for (const [name, slot, desk, mob, count] of [
  ["metrics-02", "metrics-centered", 542, 722, 3],
  ["metrics-03", "metrics-minimal", 432, 624, 4],
  ["metrics-04", "metrics-card", 590, 752, 3],
  ["metrics-05", "metrics-actions", 514, 938, 4],
  ["metrics-06", "metrics-icons", 424, 1154, 4],
] as const) {
  test(`block ${name}: cao khớp Figma, ${count} số liệu cùng hàng ở desktop, xếp dọc ở mobile`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    const root = page.locator(`[data-slot=${slot}]`).first()
    expect(Math.round((await root.boundingBox())!.height)).toBe(desk)
    const items = root.locator("li")
    await expect(items).toHaveCount(count)
    const top = async () =>
      items.evaluateAll((els) =>
        els.map((e) => Math.round(e.getBoundingClientRect().top))
      )
    const desktopTops = await top()
    // metrics-06 là lưới 2 x 2: hàng đầu có 2 số liệu.
    expect(desktopTops.filter((t) => t === desktopTops[0]).length).toBe(
      name === "metrics-06" ? 2 : count
    )
    await page.setViewportSize({ width: 393, height: 900 })
    await page.reload()
    expect(Math.round((await root.boundingBox())!.height)).toBe(mob)
    expect(new Set(await top()).size).toBe(count)
  })
}

test("block metrics-05, metrics-06: mobile nút chính lên trên, rộng hết; desktop nút chính bên phải", async ({
  page,
}) => {
  for (const name of ["metrics-05", "metrics-06"]) {
    await page.setViewportSize({ width: 393, height: 900 })
    await page.goto(`/view/${name}`)
    const primary = page.getByRole("link", { name: "Get started" })
    const secondary = page.getByRole("link", { name: "Demo" })
    const p = (await primary.boundingBox())!
    const s2 = (await secondary.boundingBox())!
    expect(p.y).toBeLessThan(s2.y)
    expect(Math.round(p.width)).toBe(361)
    await page.setViewportSize({ width: 1440, height: 900 })
    expect((await primary.boundingBox())!.x).toBeGreaterThan(
      (await secondary.boundingBox())!.x
    )
  }
})

for (const [name, slot, desk, mob, count] of [
  ["metrics-07", "metrics-split-image", 976, 1382, 4],
  ["metrics-08", "metrics-image-left", 752, 1236, 4],
  ["metrics-09", "metrics-image-cards", 734, 1058, 3],
  ["metrics-10", "metrics-brand-image-cards", 806, 1186, 3],
] as const) {
  test(`block ${name}: cao khớp Figma, đủ ${count} số liệu`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    const root = page.locator(`[data-slot=${slot}]`).first()
    expect(Math.round((await root.boundingBox())!.height)).toBe(desk)
    await expect(root.locator("li")).toHaveCount(count)
    await page.setViewportSize({ width: 393, height: 900 })
    await page.reload()
    // metrics-09 mobile: Figma 1114 vì mô tả mobile dài hơn bản desktop; code dùng một nội dung (FB-96).
    expect(Math.round((await root.boundingBox())!.height)).toBe(mob)
  })
}

test("block metrics-09, metrics-10: ba thẻ cùng hàng ở desktop, xếp dọc ở mobile; viền thẻ không làm tăng chiều cao", async ({
  page,
}) => {
  for (const [name, slot] of [
    ["metrics-09", "metrics-image-cards"],
    ["metrics-10", "metrics-brand-image-cards"],
  ]) {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    const cards = page.locator(`[data-slot=${slot}] li`)
    const tops = () =>
      cards.evaluateAll((els) =>
        els.map((e) => Math.round(e.getBoundingClientRect().top))
      )
    expect(new Set(await tops()).size).toBe(1)
    expect(Math.round((await cards.first().boundingBox())!.height)).toBe(212)
    await page.setViewportSize({ width: 393, height: 900 })
    expect(new Set(await tops()).size).toBe(3)
  }
})

test("block metrics-10: thẻ kính luôn sáng ở dark mode; nút chính lên trên ở mobile, bên phải ở desktop", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark" })
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/metrics-10")
  const label = page
    .locator("[data-slot=metrics-brand-image-cards] li")
    .first()
    .getByText("Projects completed")
  // text-primary ở dark mode là màu sáng; trong thẻ (scheme-light) phải giữ màu tối.
  const color = await label.evaluate((e) => getComputedStyle(e).color)
  const rgb = color.match(/[\d.]+/g)!.map(Number)
  expect(Math.max(rgb[0], rgb[1], rgb[2])).toBeLessThan(100)
  const primary = page.getByRole("link", { name: "Get started" })
  const secondary = page.getByRole("link", { name: "Demo" })
  expect((await primary.boundingBox())!.x).toBeGreaterThan(
    (await secondary.boundingBox())!.x
  )
  await page.setViewportSize({ width: 393, height: 900 })
  const p = (await primary.boundingBox())!
  expect(p.y).toBeLessThan((await secondary.boundingBox())!.y)
  expect(Math.round(p.width)).toBe(361)
})

for (const [name, slot, desk, mob] of [
  ["testimonial-02", "testimonial-logo", 536, 542],
  ["testimonial-03", "testimonial-logos", 552, 542],
  ["testimonial-04", "testimonial-image", 520, 620],
] as const) {
  test(`block ${name}: cao khớp Figma desktop và mobile`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    const root = page.locator(`[data-slot=${slot}]`).first()
    expect(Math.round((await root.boundingBox())!.height)).toBe(desk)
    await page.setViewportSize({ width: 393, height: 900 })
    await page.reload()
    expect(Math.round((await root.boundingBox())!.height)).toBe(mob)
  })
}

test("block testimonial-03: desktop hiện 5 logo; mobile một logo, nút mũi tên đổi logo", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/testimonial-03")
  await ready(page)
  const root = page.locator("[data-slot=testimonial-logos]").first()
  await expect(
    root.getByRole("list", { name: "Customers" }).getByRole("img")
  ).toHaveCount(5)
  await expect(root.getByRole("button", { name: "Next customer" })).toBeHidden()
  await page.setViewportSize({ width: 393, height: 900 })
  const pager = root.locator("[data-slot=testimonial-logos-pager]")
  await expect(root.getByRole("list", { name: "Customers" })).toBeHidden()
  await expect(pager.getByRole("img")).toHaveAccessibleName("GlobalBank")
  await pager.getByRole("button", { name: "Next customer" }).click()
  await expect(pager.getByRole("img")).toHaveAccessibleName("Ikigai Labs")
  await pager.getByRole("button", { name: "Previous customer" }).click()
  await pager.getByRole("button", { name: "Previous customer" }).click()
  await expect(pager.getByRole("img")).toHaveAccessibleName("Warpspeed")
})

test("block testimonial-04: desktop khối chữ dạt mép phải, canh đỉnh với ảnh như Figma", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/testimonial-04")
  const root = page.locator("[data-slot=testimonial-image]").first()
  const r = (await root.boundingBox())!
  const q = (await root.locator("blockquote").boundingBox())!
  expect(Math.round(q.x - r.x)).toBe(572)
  expect(Math.round(q.y - r.y)).toBe(140)
})

for (const [name, slot, desk, mob] of [
  ["testimonial-05", "testimonial-card", 584, 536],
  ["testimonial-06", "testimonial-card-video", 640, 812],
] as const) {
  test(`block ${name}: cao khớp Figma desktop và mobile (mọi theme)`, async ({
    page,
  }) => {
    const roots = page.locator(`[data-slot=${slot}]`)
    const heights = async () => {
      // testimonial-06: đợi Carousel hiện chấm chuyển (sau khi đo slide) rồi mới đo.
      if (name === "testimonial-06")
        await expect(
          page.locator("[data-slot=carousel-indicator]").first()
        ).toBeVisible()
      return (await roots.evaluateAll((els) =>
        els.map((e) => Math.round(e.getBoundingClientRect().height))
      )) as number[]
    }
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    expect(await heights()).toEqual([desk, desk])
    await page.setViewportSize({ width: 393, height: 900 })
    await page.reload()
    expect(await heights()).toEqual([mob, mob])
  })
}

test("block testimonial-06: chấm chuyển đổi trích dẫn; nút phát video là liên kết có tên", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/testimonial-06")
  await ready(page)
  const root = page.locator("[data-slot=testimonial-card-video]").first()
  await expect(root.getByRole("link", { name: "Watch video" })).toBeVisible()
  await root.getByRole("button", { name: "Go to slide 2" }).click()
  await expect(
    root.getByRole("button", { name: "Go to slide 2" })
  ).toHaveAttribute("aria-current", "true")
  await expect(root.getByText("Mathilde Lewis")).toBeInViewport()
})

for (const [name, slot, desk, mob, second] of [
  ["testimonial-07", "testimonial-split-image", 720, 1014, "Olivia Rhye"],
  ["testimonial-08", "testimonial-image-panel", 912, 1130, "Candice Wu"],
  ["testimonial-09", "testimonial-image-right", 912, 970, "Koray Okumus"],
  ["testimonial-10", "testimonial-abstract-image", 688, 1020, "Olly Schroeder"],
] as const) {
  test(`block ${name}: cao khớp Figma; nút mũi tên đổi trích dẫn, slide ẩn không nhận focus`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    await ready(page)
    const root = page.locator(`[data-slot=${slot}]`)
    expect(Math.round((await root.boundingBox())!.height)).toBe(desk)
    await expect(root.getByText(second).first()).toBeHidden()
    await root.getByRole("button", { name: "Next testimonial" }).click()
    await expect(root.getByText(second).first()).toBeVisible()
    await expect(root.locator("[aria-live=polite]")).toContainText(
      `Testimonial 2 of 3: ${second}`
    )
    await root.getByRole("button", { name: "Previous testimonial" }).click()
    await expect(root.getByText(second).first()).toBeHidden()
    expect(
      await root.locator("[inert]").evaluateAll((els) => els.length)
    ).toBeGreaterThan(0)
    await page.setViewportSize({ width: 393, height: 900 })
    await page.reload()
    expect(Math.round((await root.boundingBox())!.height)).toBe(mob)
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth)
    ).toBe(393)
  })
}

for (const [name, slot, desk, mob, cols, count] of [
  ["testimonial-11", "testimonial-logo-cards", 886, 1534, 2, 4],
  // Figma mobile 1842: thẻ 3 xuống 4 dòng trong Figma, Chrome vẽ vừa 3 dòng (chữ sát mép), thấp hơn 24.
  ["testimonial-12", "testimonial-wall", 878, 1818, 3, 6],
] as const) {
  test(`block ${name}: cao khớp Figma, ${count} thẻ ${cols} cột ở desktop, 1 cột ở mobile`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    const root = page.locator(`[data-slot=${slot}]`).first()
    expect(Math.round((await root.boundingBox())!.height)).toBe(desk)
    const cards = root.locator("li")
    await expect(cards).toHaveCount(count)
    const tops = () =>
      cards.evaluateAll((els) =>
        els.map((e) => Math.round(e.getBoundingClientRect().top))
      )
    const t = await tops()
    expect(t.filter((x) => x === t[0]).length).toBe(cols)
    await expect(root.getByRole("img", { name: "Verified" })).toHaveCount(count)
    await page.setViewportSize({ width: 393, height: 900 })
    await page.reload()
    expect(Math.round((await root.boundingBox())!.height)).toBe(mob)
    expect(new Set(await tops()).size).toBe(count)
  })
}

test("block testimonial-11: logo ở đầu thẻ trên mobile, cạnh tên ở desktop", async ({
  page,
}) => {
  await page.setViewportSize({ width: 393, height: 900 })
  await page.goto("/view/testimonial-11")
  const card = page.locator("[data-slot=testimonial-logo-cards] li").first()
  const logo = card.getByRole("img", { name: "Warpspeed" })
  const quote = card.locator("blockquote")
  expect((await logo.boundingBox())!.y).toBeLessThan(
    (await quote.boundingBox())!.y
  )
  await page.setViewportSize({ width: 1440, height: 900 })
  const l = (await logo.boundingBox())!
  const cap = (await card.locator("figcaption").boundingBox())!
  expect(l.y).toBeGreaterThan((await quote.boundingBox())!.y)
  expect(l.x).toBeGreaterThan(cap.x + cap.width)
})

test("block testimonial-13: cao khớp Figma; desktop 3 cột so le 9 thẻ, mobile 4 thẻ; đáy mờ dần", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/testimonial-13")
  const root = page.locator("[data-slot=testimonial-masonry]").first()
  expect(Math.round((await root.boundingBox())!.height)).toBe(1330)
  const cards = root.locator("figure")
  await expect(cards).toHaveCount(9)
  const cols = root.locator("[data-slot=testimonial-masonry-column]")
  const tops = await cols.evaluateAll((els) =>
    els.map((e) => Math.round(e.firstElementChild!.getBoundingClientRect().top))
  )
  // Cột đầu lùi 32, cột ba lùi 40 so với cột giữa.
  expect([tops[0] - tops[1], tops[2] - tops[1]]).toEqual([32, 40])
  const mask = await cols
    .first()
    .evaluate((e) => getComputedStyle(e.parentElement!).maskImage)
  expect(mask).toContain("linear-gradient")
  await page.setViewportSize({ width: 393, height: 900 })
  await page.reload()
  expect(Math.round((await root.boundingBox())!.height)).toBe(1386)
  expect(
    await cards.evaluateAll(
      (els) => els.filter((e) => e.checkVisibility()).length
    )
  ).toBe(4)
})

test("block testimonial-14: cao khớp Figma; hai kiểu thẻ kính; trích dẫn mở trong thẻ khi focus; mũi tên cuộn một thẻ", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/testimonial-14")
  await ready(page)
  const roots = page.locator("[data-slot=testimonial-glass-cards]")
  const root = roots.first()
  expect(Math.round((await root.boundingBox())!.height)).toBe(918)
  // Dải ảnh bắt đầu thẳng lề nội dung (x 100) và tràn ra mép phải.
  const card = root.locator("li").first()
  expect(Math.round((await card.boundingBox())!.x)).toBe(100)
  // floating: thẻ kính bo 16, cách mép ảnh 16; full: không bo, sát mép.
  const glass = (r: typeof root) => r.locator("figure").first()
  await expect(glass(root)).toHaveCSS("border-radius", "16px")
  await expect(glass(roots.nth(1))).toHaveCSS("border-radius", "0px")
  const glassBox = (await glass(root).boundingBox())!
  const cardBox = (await card.boundingBox())!
  expect(
    Math.round(cardBox.x + cardBox.width - glassBox.x - glassBox.width)
  ).toBe(16)
  // Trích dẫn nằm trong thẻ kính: lúc đầu cao 0 nhưng trình đọc màn hình vẫn đọc được, focus vào thẻ thì mở ra trọn vẹn.
  const quote = card.getByRole("blockquote")
  await expect(quote).toHaveCount(1)
  const quoteHeight = async () => (await quote.boundingBox())!.height
  expect(await quoteHeight()).toBe(0)
  await card.focus()
  await expect
    .poll(() => quote.evaluate((e) => e.clientHeight - e.scrollHeight))
    .toBe(0)
  expect(await quoteHeight()).toBeGreaterThan(60)
  // Mở ra vẫn nằm gọn trong ảnh.
  expect((await glass(root).boundingBox())!.y).toBeGreaterThan(cardBox.y)
  const track = root.locator("ul")
  await root.getByRole("button", { name: "Next testimonials" }).click()
  await expect
    .poll(() => track.evaluate((e) => Math.round(e.scrollLeft)))
    .toBe(392)
  await page.setViewportSize({ width: 393, height: 900 })
  await page.reload()
  expect(Math.round((await root.boundingBox())!.height)).toBe(928)
})

test("block testimonial-15: cao khớp Figma; desktop 6 thẻ 3 cột, mobile 3 thẻ và Load more", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/testimonial-15")
  await ready(page)
  const root = page.locator("[data-slot=testimonial-glass-grid]").first()
  expect(Math.round((await root.boundingBox())!.height)).toBe(1342)
  const cards = root.locator("[data-slot=testimonial-glass-grid-card]")
  const visible = () =>
    cards.evaluateAll((els) => els.filter((e) => e.checkVisibility()).length)
  expect(await visible()).toBe(6)
  expect(Math.round((await cards.first().boundingBox())!.width)).toBe(392)
  // Rê chuột vào thẻ thì trích dẫn mở trọn vẹn trong thẻ kính.
  const quote = cards.first().getByRole("blockquote")
  expect((await quote.boundingBox())!.height).toBe(0)
  await cards.first().hover()
  await expect
    .poll(() => quote.evaluate((e) => e.clientHeight - e.scrollHeight))
    .toBe(0)
  expect((await quote.boundingBox())!.height).toBeGreaterThan(60)
  await expect(root.getByRole("button", { name: "Load more" })).toBeHidden()
  await page.setViewportSize({ width: 393, height: 900 })
  await page.reload()
  await ready(page)
  expect(Math.round((await root.boundingBox())!.height)).toBe(1792)
  expect(await visible()).toBe(3)
  await root.getByRole("button", { name: "Load more" }).click()
  expect(await visible()).toBe(6)
  await expect(cards.nth(3)).toBeFocused()
  await expect(root.getByRole("button", { name: "Load more" })).toHaveCount(0)
})

test("block testimonial-16: cao khớp Figma; thẻ màu giữ nguyên ở chế độ tối; link có tên công ty", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/testimonial-16")
  const root = page.locator("[data-slot=testimonial-case-studies]").first()
  expect(Math.round((await root.boundingBox())!.height)).toBe(942)
  const cards = root.locator("[data-slot=testimonial-case-study]")
  await expect(cards).toHaveCount(4)
  const size = (await cards.first().boundingBox())!
  expect([Math.round(size.width), Math.round(size.height)]).toEqual([384, 504])
  await expect(
    root.getByRole("link", { name: "Read case study: Sisyphus" })
  ).toHaveCount(1)
  await expect(root.getByRole("img", { name: "Capsule" })).toHaveCount(1)
  const bgs = () =>
    cards.evaluateAll((els) =>
      els.map((e) => getComputedStyle(e).backgroundColor)
    )
  const light = await bgs()
  // Brand mặc định là Blue 600 nên thẻ 1 và 3 cùng màu.
  expect(new Set(light).size).toBe(3)
  await page.emulateMedia({ colorScheme: "dark" })
  await page.evaluate(() => document.documentElement.classList.add("dark"))
  expect(await bgs()).toEqual(light)
  await page.setViewportSize({ width: 393, height: 900 })
  await page.reload()
  expect(Math.round((await root.boundingBox())!.height)).toBe(1016)
})

for (const [name, slot, desk, mob, socials] of [
  ["team-02", "team-centered", 800, 1894, 0],
  ["team-03", "team-grid", 954, 2612, 24],
  ["team-04", "team-cards", 1192, 3146, 24],
] as const) {
  test(`block ${name}: cao khớp Figma; 8 thành viên 4 cột; ${socials} link mạng xã hội có tên`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    const root = page.locator(`[data-slot=${slot}]`).first()
    expect(Math.round((await root.boundingBox())!.height)).toBe(desk)
    const items = root.locator(":scope > div > ul > li")
    await expect(items).toHaveCount(8)
    const tops = await items.evaluateAll((els) =>
      els.map((e) => Math.round(e.getBoundingClientRect().top))
    )
    expect(new Set(tops.slice(0, 4)).size).toBe(1)
    expect(tops[4]).toBeGreaterThan(tops[0])
    await expect(
      root.getByRole("link", { name: /^.+ on (X|LinkedIn|Dribbble)$/ })
    ).toHaveCount(socials)
    await page.setViewportSize({ width: 393, height: 900 })
    await page.reload()
    expect(Math.round((await root.boundingBox())!.height)).toBe(mob)
  })
}

for (const [name, slot, desk, mob, cols, socials] of [
  ["team-05", "team-image-cards", 1364, 4674, 4, 0],
  ["team-06", "team-image-grid", 1142, 4264, 4, 0],
  ["team-07", "team-image-left", 1675, 4882, 2, 24],
] as const) {
  test(`block ${name}: cao khớp Figma; 8 thành viên ${cols} cột; ${socials} link mạng xã hội`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    const root = page.locator(`[data-slot=${slot}]`).first()
    expect(Math.round((await root.boundingBox())!.height)).toBe(desk)
    const items = root.locator("ul").first().locator(":scope > li")
    await expect(items).toHaveCount(8)
    const tops = await items.evaluateAll((els) =>
      els.map((e) => Math.round(e.getBoundingClientRect().top))
    )
    expect(new Set(tops.slice(0, cols)).size).toBe(1)
    expect(tops[cols]).toBeGreaterThan(tops[0])
    await expect(
      root.getByRole("link", { name: /^.+ on (X|LinkedIn|Dribbble)$/ })
    ).toHaveCount(socials)
    await page.setViewportSize({ width: 393, height: 900 })
    await page.reload()
    expect(Math.round((await root.boundingBox())!.height)).toBe(mob)
  })
}

test("block team-08: cao khớp Figma; dải thành viên bắt đầu thẳng lề, mũi tên cuộn một thẻ", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/team-08")
  await ready(page)
  const root = page.locator("[data-slot=team-carousel]").first()
  expect(Math.round((await root.boundingBox())!.height)).toBe(842)
  const cards = root.locator("[data-slot=team-carousel-member]")
  await expect(cards).toHaveCount(8)
  expect(Math.round((await cards.first().boundingBox())!.x)).toBe(100)
  const track = root.getByRole("list", { name: "Team members" })
  await root.getByRole("button", { name: "Next team members" }).click()
  await expect
    .poll(() => track.evaluate((e) => Math.round(e.scrollLeft)))
    .toBe(312)
  await page.setViewportSize({ width: 393, height: 900 })
  await page.reload()
  expect(Math.round((await root.boundingBox())!.height)).toBe(976)
})

for (const [name, slot, desk, mob, count, cols] of [
  ["team-09", "team-glass-cards", 1573, 3522, 6, 3],
  ["team-10", "team-glass-grid", 1463, 3504, 6, 3],
  ["team-11", "team-glass-split", 1269, 2334, 4, 2],
] as const) {
  test(`block ${name}: cao khớp Figma; ${count} thẻ ${cols} cột; tên là liên kết, mạng xã hội có tên`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    const root = page.locator(`[data-slot=${slot}]`).first()
    expect(Math.round((await root.boundingBox())!.height)).toBe(desk)
    const items = root.locator("ul").first().locator(":scope > li")
    await expect(items).toHaveCount(count)
    const tops = await items.evaluateAll((els) =>
      els.map((e) => Math.round(e.getBoundingClientRect().top))
    )
    expect(new Set(tops.slice(0, cols)).size).toBe(1)
    await expect(
      root.getByRole("link", { name: "Alisa Hester", exact: true })
    ).toHaveCount(1)
    await expect(
      root.getByRole("link", { name: /^.+ on (X|LinkedIn|Dribbble)$/ })
    ).toHaveCount(count * 3)
    await page.setViewportSize({ width: 393, height: 900 })
    await page.reload()
    expect(Math.round((await root.boundingBox())!.height)).toBe(mob)
  })
}

test("block team-12: cao khớp Figma; dải thẻ kính bắt đầu thẳng lề, mũi tên cuộn một thẻ", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/team-12")
  await ready(page)
  const root = page.locator("[data-slot=team-glass-carousel]").first()
  expect(Math.round((await root.boundingBox())!.height)).toBe(950)
  const cards = root.locator("[data-slot=team-glass-carousel-member]")
  await expect(cards).toHaveCount(6)
  expect(Math.round((await cards.first().boundingBox())!.x)).toBe(100)
  const track = root.getByRole("list", { name: "Team members" })
  await root.getByRole("button", { name: "Next team members" }).click()
  await expect
    .poll(() => track.evaluate((e) => Math.round(e.scrollLeft)))
    .toBe(416)
  await page.setViewportSize({ width: 393, height: 900 })
  await page.reload()
  expect(Math.round((await root.boundingBox())!.height)).toBe(945)
})

test("block team-13: cao khớp Figma; cụm 3 cột 5 hàng, thẻ lớn hiện giới thiệu, thẻ nhỏ ẩn", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/team-13")
  const root = page.locator("[data-slot=team-collage]").first()
  expect(Math.round((await root.boundingBox())!.height)).toBe(2392)
  const items = root.locator("ul").first().locator(":scope > li")
  await expect(items).toHaveCount(8)
  const box = async (name: string) => {
    const b = (await items
      .filter({ has: page.getByRole("link", { name, exact: true }) })
      .boundingBox())!
    return [Math.round(b.width), Math.round(b.height)]
  }
  expect(await box("Alisa Hester")).toEqual([819, 744])
  expect(await box("Rich Wilson")).toEqual([397, 360])
  await expect(
    root.getByText("Lead engineering teams at Sisyphus")
  ).toBeHidden()
  await expect(root.getByText("Former co-founder of Hourglass")).toBeVisible()
  await page.setViewportSize({ width: 393, height: 900 })
  await page.reload()
  expect(Math.round((await root.boundingBox())!.height)).toBe(4571)
  await expect(
    root.getByText("Lead engineering teams at Sisyphus")
  ).toBeVisible()
})

test("block team-14: cao khớp Figma; cụm 5 ảnh trang trí ẩn với trình đọc màn hình", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/team-14")
  const root = page.locator("[data-slot=team-collage-split]").first()
  expect(Math.round((await root.boundingBox())!.height)).toBe(688)
  const collage = root.locator("[aria-hidden=true]").first()
  await expect(collage.locator(":scope > div")).toHaveCount(5)
  const b = (await collage.boundingBox())!
  expect([Math.round(b.width), Math.round(b.height)]).toEqual([588, 496])
  await page.setViewportSize({ width: 393, height: 900 })
  await page.reload()
  expect(Math.round((await root.boundingBox())!.height)).toBe(1056)
})

for (const [name, slot, desk, mob] of [
  ["newsletter-03", "newsletter-left", 286, 446],
  // Figma mobile 526: tiêu đề 2 dòng; Chrome vẽ vừa 1 dòng nên thấp 38.
  ["newsletter-04", "newsletter-card-centered", 520, 488],
] as const) {
  test(`block ${name}: cao khớp Figma; gửi email báo trạng thái; theme brand đổi nền`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    await ready(page)
    const roots = page.locator(`[data-slot=${slot}]`)
    const root = roots.first()
    expect(Math.round((await root.boundingBox())!.height)).toBe(desk)
    const form = root.locator("form")
    expect(Math.round((await form.boundingBox())!.width)).toBe(448)
    await root.getByRole("textbox", { name: "Email" }).fill("a@b.co")
    await root.getByRole("button", { name: "Subscribe" }).click()
    await expect(root.getByRole("status")).toHaveText(/Thanks for subscribing/)
    const bg = async (i: number) => {
      const el =
        name === "newsletter-03"
          ? roots.nth(i)
          : roots.nth(i).locator(":scope > div > div")
      return el.evaluate((e) => getComputedStyle(e).backgroundColor)
    }
    expect(await bg(1)).not.toBe(await bg(0))
    await page.setViewportSize({ width: 393, height: 900 })
    await page.reload()
    expect(Math.round((await root.boundingBox())!.height)).toBe(mob)
  })
}

for (const [name, slot, desk, mob, phones] of [
  ["newsletter-05", "newsletter-iphone", 592, 806, 1],
  ["newsletter-06", "newsletter-iphone-notifications", 752, 806, 1],
  ["newsletter-07", "newsletter-iphones", 704, 806, 2],
  ["newsletter-08", "newsletter-iphone-card", 672, 852, 1],
] as const) {
  test(`block ${name}: cao khớp Figma; ${phones} khung iPhone; gửi email báo trạng thái`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    await ready(page)
    const root = page.locator(`[data-slot=${slot}]`).first()
    expect(Math.round((await root.boundingBox())!.height)).toBe(desk)
    await expect(root.locator("[data-slot=iphone-mockup]")).toHaveCount(phones)
    const queue = root.locator("[data-slot=notification-queue]")
    if (name === "newsletter-06" || name === "newsletter-08") {
      await expect(queue).toBeVisible()
      await expect(queue).toHaveAttribute("aria-hidden", "true")
    }
    await root.getByRole("textbox", { name: "Email" }).fill("a@b.co")
    await root.getByRole("button", { name: "Subscribe" }).click()
    await expect(root.getByRole("status")).toHaveText(/Thanks for subscribing/)
    await page.setViewportSize({ width: 393, height: 900 })
    await page.reload()
    expect(Math.round((await root.boundingBox())!.height)).toBe(mob)
    await expect(queue).toHaveCount(
      name === "newsletter-06" || name === "newsletter-08" ? 1 : 0
    )
    if (await queue.count()) await expect(queue).toBeHidden()
  })
}

for (const [name, slot, desk, mob, wDesk, wMob] of [
  ["newsletter-09", "newsletter-screen", 704, 816, 1024, 343],
  ["newsletter-10", "newsletter-screen-iphone", 760, 834, 768, 0],
  ["newsletter-11", "newsletter-screen-centered", 806, 768, 1216, 343],
  ["newsletter-12", "newsletter-screen-card", 672, 770, 768, 342],
] as const) {
  test(`block ${name}: cao khớp Figma; khung màn hình thu nhỏ đúng cỡ; gửi email báo trạng thái`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    await ready(page)
    const root = page.locator(`[data-slot=${slot}]`).first()
    expect(Math.round((await root.boundingBox())!.height)).toBe(desk)
    const screen = root.locator("[data-slot=screen-mockup]")
    await expect(screen).toHaveAttribute("aria-hidden", "true")
    expect(Math.round((await screen.boundingBox())!.width)).toBe(wDesk)
    const inner = (await screen.locator(":scope > div").boundingBox())!
    expect(Math.round(inner.width)).toBe(wDesk)
    await root.getByRole("textbox", { name: "Email" }).fill("a@b.co")
    await root.getByRole("button", { name: "Subscribe" }).click()
    await expect(root.getByRole("status")).toHaveText(/Thanks for subscribing/)
    await page.setViewportSize({ width: 393, height: 900 })
    await page.reload()
    expect(Math.round((await root.boundingBox())!.height)).toBe(mob)
    if (wMob) {
      const m = (await screen.locator(":scope > div").boundingBox())!
      expect(Math.round(m.width)).toBe(wMob)
    } else {
      await expect(screen).toBeHidden()
    }
  })
}

test("block newsletter-05: khung iPhone 314x640 (mobile 284 rộng) ẩn khỏi trình đọc màn hình, bị cắt ở mép section", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/newsletter-05")
  const root = page.locator("[data-slot=newsletter-iphone]").first()
  const phone = root.locator("[data-slot=iphone-mockup]")
  await expect(phone).toHaveAttribute("aria-hidden", "true")
  const r = (await root.boundingBox())!
  const b = (await phone.boundingBox())!
  expect([Math.round(b.width), Math.round(b.height)]).toEqual([314, 640])
  expect(b.y + b.height).toBeGreaterThan(r.y + r.height)
  expect(await root.evaluate((e) => getComputedStyle(e).overflow)).toBe(
    "hidden"
  )
  await page.setViewportSize({ width: 393, height: 900 })
  await page.reload()
  const m = (await phone.boundingBox())!
  expect(Math.round(m.width)).toBe(284)
  expect(Math.round(m.x + m.width / 2)).toBe(197)
})
for (const [name, slot, desk, mob, logos] of [
  ["cta-03", "cta-left", 286, 378, 0],
  ["cta-04", "cta-card-centered", 494, 458, 0],
  ["cta-05", "cta-logos", 430, 566, 8],
  ["cta-06", "cta-logos-split", 426, 614, 9],
] as const) {
  test(`block ${name}: cao khớp Figma; hai nút là link; theme brand đổi nền; mobile còn 6 logo`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    const roots = page.locator(`[data-slot=${slot}]`)
    const root = roots.first()
    expect(Math.round((await root.boundingBox())!.height)).toBe(desk)
    await expect(root.getByRole("link", { name: "Get started" })).toBeVisible()
    await expect(root.getByRole("link", { name: "Learn more" })).toBeVisible()
    const imgs = root.getByRole("img")
    await expect(imgs).toHaveCount(logos)
    const bg = (i: number) => {
      const el =
        name === "cta-04"
          ? roots.nth(i).locator(":scope > div > div")
          : roots.nth(i)
      return el.evaluate((e) => getComputedStyle(e).backgroundColor)
    }
    expect(await bg(1)).not.toBe(await bg(0))
    await page.setViewportSize({ width: 393, height: 900 })
    await page.reload()
    expect(Math.round((await root.boundingBox())!.height)).toBe(mob)
    if (logos) await expect(imgs).toHaveCount(6)
  })
}

for (const [name, slot, desk, mob, phones, screens] of [
  // Mobile cao hơn Figma 64 ở 4 type iPhone: Figma dùng hàng huy hiệu cửa hàng ứng dụng cao 44, code thay bằng hai nút xếp dọc (FB-103).
  ["cta-07", "cta-iphone", 592, 748, 1, 0],
  ["cta-08", "cta-iphone-notifications", 752, 748, 1, 0],
  ["cta-09", "cta-iphones", 704, 748, 2, 0],
  ["cta-10", "cta-iphone-card", 672, 746, 1, 0],
  ["cta-11", "cta-screen", 704, 786, 0, 1],
  ["cta-12", "cta-screen-iphone", 760, 748, 1, 1],
  ["cta-13", "cta-screen-centered", 734, 672, 0, 1],
  ["cta-14", "cta-screen-card", 672, 722, 0, 1],
] as const) {
  test(`block ${name}: cao khớp Figma; mockup ẩn khỏi trình đọc màn hình; hai nút là link, mobile nút chính lên trên`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    const root = page.locator(`[data-slot=${slot}]`).first()
    expect(Math.round((await root.boundingBox())!.height)).toBe(desk)
    const phone = root.locator("[data-slot=iphone-mockup]")
    await expect(phone).toHaveCount(phones)
    for (let i = 0; i < phones; i++)
      await expect(phone.nth(i)).toHaveAttribute("aria-hidden", "true")
    const screen = root.locator("[data-slot=screen-mockup]")
    await expect(screen).toHaveCount(screens)
    if (screens) await expect(screen).toHaveAttribute("aria-hidden", "true")
    const primary = root.getByRole("link", { name: "Get started" })
    const secondary = root.getByRole("link", { name: "Learn more" })
    const a = (await secondary.boundingBox())!
    const b = (await primary.boundingBox())!
    expect(a.x).toBeLessThan(b.x)
    expect(Math.round(a.y)).toBe(Math.round(b.y))
    await page.setViewportSize({ width: 393, height: 900 })
    await page.reload()
    expect(Math.round((await root.boundingBox())!.height)).toBe(mob)
    const m1 = (await primary.boundingBox())!
    const m2 = (await secondary.boundingBox())!
    expect(m1.y).toBeLessThan(m2.y)
    expect(Math.round(m1.width)).toBe(Math.round(m2.width))
  })
}

for (const [name, slot, desk, mob] of [
  ["cta-15", "cta-abstract-images", 688, 940],
  ["cta-16", "cta-split-image", 720, 820],
  // Figma mobile 706 dùng chữ khác desktop (tiêu đề 1 dòng, mô tả 2 dòng); code giữ chữ desktop nên cao hơn 10.
  ["cta-17", "cta-split-image-columns", 784, 716],
  ["cta-18", "cta-split-image-centered", 982, 738],
  ["cta-19", "cta-split-image-card", 592, 746],
] as const) {
  test(`block ${name}: cao khớp Figma; ảnh trang trí ẩn khỏi trình đọc màn hình; hai nút là link`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    const roots = page.locator(`[data-slot=${slot}]`)
    const root = roots.first()
    expect(Math.round((await root.boundingBox())!.height)).toBe(desk)
    await expect(root.locator("[aria-hidden=true]").first()).toBeAttached()
    await expect(root.getByRole("img")).toHaveCount(0)
    const primary = root.getByRole("link", { name: "Get started" })
    const secondary = root.getByRole("link", { name: "Learn more" })
    expect((await secondary.boundingBox())!.x).toBeLessThan(
      (await primary.boundingBox())!.x
    )
    if (name === "cta-15") {
      const bg = (i: number) =>
        roots.nth(i).evaluate((e) => getComputedStyle(e).backgroundColor)
      expect(await bg(1)).not.toBe(await bg(0))
    }
    await page.setViewportSize({ width: 393, height: 900 })
    await page.reload()
    expect(Math.round((await root.boundingBox())!.height)).toBe(mob)
    expect((await primary.boundingBox())!.y).toBeLessThan(
      (await secondary.boundingBox())!.y
    )
  })
}

for (const [name, slot, desk, mob] of [
  ["cta-20", "cta-split-image-quote", 720, 1220],
  ["cta-21", "cta-split-image-quote-columns", 912, 1116],
  ["cta-22", "cta-split-image-quote-reverse", 720, 1220],
  ["cta-23", "cta-split-image-quote-columns-reverse", 912, 1116],
] as const) {
  test(`block ${name}: cao khớp Figma; thẻ trích dẫn là carousel, nút Next đổi slide và báo qua aria-live`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    await ready(page)
    const root = page.locator(`[data-slot=${slot}]`).first()
    expect(Math.round((await root.boundingBox())!.height)).toBe(desk)
    await expect(root.getByRole("link", { name: "Get started" })).toBeVisible()
    const region = root.getByRole("region", { name: "Testimonials" })
    await expect(region).toHaveAttribute("aria-roledescription", "carousel")
    expect(Math.round((await region.boundingBox())!.height)).toBe(720)
    const live = region.locator("[aria-live=polite]")
    await expect(live).toHaveText(/1 of 3: Lana Steiner/)
    await region.getByRole("button", { name: "Next testimonial" }).click()
    await expect(live).toHaveText(/2 of 3: Olivia Rhye/)
    await expect(region.getByText("Olivia Rhye", { exact: true })).toBeVisible()
    await region.getByRole("button", { name: "Previous testimonial" }).click()
    await region.getByRole("button", { name: "Previous testimonial" }).click()
    await expect(live).toHaveText(/3 of 3: Phoenix Baker/)
    await page.setViewportSize({ width: 393, height: 900 })
    await page.reload()
    expect(Math.round((await root.boundingBox())!.height)).toBe(mob)
    expect(Math.round((await region.boundingBox())!.height)).toBe(680)
  })
}

for (const [name, label, desk, mob, h3] of [
  ["contact-03", "Contact channels", 360, 664, 3],
  ["contact-04", "Get in touch", 554, 826, 3],
  ["contact-05", "Visit our stores", 496, 890, 6],
] as const) {
  test(`block ${name}: cao khớp Figma ở desktop và mobile, theme brand đổi nền`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    const sec = page.getByRole("region", { name: label, exact: true })
    const brand = page.getByRole("region", { name: `${label}, brand` })
    expect(Math.round((await sec.boundingBox())!.height)).toBe(desk)
    await expect(sec.getByRole("heading", { level: 3 })).toHaveCount(h3)
    const bg = (l: typeof sec) =>
      l.evaluate((e) => getComputedStyle(e).backgroundColor)
    expect(await bg(brand)).not.toBe(await bg(sec))
    if (name === "contact-05") {
      const x = (i: number) =>
        sec
          .locator("li")
          .nth(i)
          .boundingBox()
          .then((b) => Math.round(b!.x))
      expect(await x(0)).toBe(580)
      expect(await x(1)).toBe(964)
    } else {
      await expect(
        sec.getByRole("link", { name: "hi@company.com" })
      ).toHaveAttribute("href", "mailto:hi@company.com")
    }
    await page.setViewportSize({ width: 393, height: 900 })
    await page.reload()
    expect(Math.round((await sec.boundingBox())!.height)).toBe(mob)
  })
}

for (const [name, label, desk, mob, cards] of [
  ["contact-06", "We’d love to hear from you", 676, 1384, 4],
  ["contact-07", "Get in touch", 664, 1162, 4],
  ["contact-08", "We’d love to hear from you", 1340, 1416, 3],
] as const) {
  test(`block ${name}: cao khớp Figma, thẻ liên hệ có link mailto và tel`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    const sec = page.getByRole("region", { name: label, exact: true })
    expect(Math.round((await sec.boundingBox())!.height)).toBe(desk)
    await expect(sec.getByRole("heading", { level: 3 })).toHaveCount(cards)
    await expect(
      sec.getByRole("link", { name: "sales@company.com" })
    ).toHaveAttribute("href", "mailto:sales@company.com")
    await expect(
      sec.getByRole("link", { name: "+1 (555) 000-0000" })
    ).toHaveAttribute("href", "tel:+15550000000")
    await page.setViewportSize({ width: 393, height: 900 })
    await page.reload()
    // Mobile: thẻ Visit us giữ địa chỉ hai dòng (Figma mobile ghi hi@company.com), nên contact-06, 08 cao hơn Figma 24.
    expect(Math.round((await sec.boundingBox())!.height)).toBe(mob)
  })
}

for (const [name, label, desk, mob, submit] of [
  ["contact-09", "Contact us", 960, 970, "Send message"],
  [
    "contact-10",
    "Let’s level up your brand, together",
    1084,
    1124,
    "Get started",
  ],
  ["contact-11", "Level up your brand", 1040, 1768, "Get started"],
  ["contact-12", "Contact form", 960, 1502, "Send message"],
] as const) {
  test(`block ${name}: cao khớp Figma ở desktop, gửi form báo trạng thái`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    await ready(page)
    const sec = page.getByRole("region", { name: label, exact: true })
    expect(Math.round((await sec.boundingBox())!.height)).toBe(desk)
    await sec.getByRole("textbox", { name: "First name" }).fill("Linh")
    await sec.getByRole("textbox", { name: "Last name" }).fill("Hoang")
    await sec.getByRole("textbox", { name: "Email" }).fill("linh@example.com")
    await sec.getByRole("textbox", { name: "Message" }).fill("Hello")
    await expect(sec.getByText("5/500")).toBeVisible()
    if (submit === "Get started") {
      const services = sec.getByRole("group", { name: "Services" })
      await expect(services.getByRole("checkbox")).toHaveCount(6)
      await services.getByRole("checkbox").first().check()
    } else {
      await sec.getByRole("checkbox").check()
    }
    if (name === "contact-11" || name === "contact-12") {
      const aside = sec.getByRole("complementary", { name: "Contact details" })
      await expect(aside.getByRole("heading", { level: 3 })).toHaveCount(3)
      await expect(aside.getByRole("link", { name: "LinkedIn" })).toBeVisible()
    }
    await sec.getByRole("button", { name: submit }).click()
    await expect(sec.getByRole("status")).toContainText(
      "Thanks for reaching out"
    )
    await page.setViewportSize({ width: 393, height: 900 })
    await page.reload()
    // Mobile: contact-11, 12 giữ cột thông tin (Figma mobile bỏ, FB-104) nên cao hơn Figma.
    expect(Math.round((await sec.boundingBox())!.height)).toBe(mob)
  })
}

for (const [name, label, desk, mob, brandMob] of [
  ["contact-13", "Chat to our friendly team", 962, 1588, 1652],
  ["contact-14", "Get in touch", 812, 1142, 1142],
  ["contact-15", "Chat to our friendly team", 960, 806, 806],
  ["contact-16", "Our locations", 936, 818, 818],
] as const) {
  test(`block ${name}: cao khớp Figma ở desktop, theme brand đổi nền, bản đồ có nhãn`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    await ready(page)
    const sec = page.getByRole("region", { name: label, exact: true })
    const brand = page.getByRole("region", { name: `${label}, brand` })
    expect(Math.round((await sec.boundingBox())!.height)).toBe(desk)
    expect(Math.round((await brand.boundingBox())!.height)).toBe(desk)
    const bg = (l: typeof sec, sel: string) =>
      l
        .locator(sel)
        .first()
        .evaluate((e) => getComputedStyle(e).backgroundColor)
    const strip =
      name === "contact-15" || name === "contact-16" ? "div" : ":scope"
    expect(await bg(brand, strip)).not.toBe(await bg(sec, strip))
    if (name === "contact-14" || name === "contact-16") {
      const map = sec.getByRole("img", { name: /^Map showing our office/ })
      expect(Math.round((await map.boundingBox())!.height)).toBe(
        name === "contact-14" ? 426 : 516
      )
    }
    if (name === "contact-13") {
      await sec.getByRole("textbox", { name: "Message" }).fill("Hi")
      await expect(sec.getByText("2/500")).toBeVisible()
    }
    await page.setViewportSize({ width: 393, height: 900 })
    await page.reload()
    // Mobile contact-13, 15: tiêu đề một dòng (Figma xuống hai dòng) nên thấp hơn Figma 38.
    expect(Math.round((await sec.boundingBox())!.height)).toBe(mob)
    expect(Math.round((await brand.boundingBox())!.height)).toBe(brandMob)
  })
}

for (const [name, label, desk, mob] of [
  ["contact-17", "Our locations", 1058, 1006],
  ["contact-18", "Visit our stores", 842, 1062],
] as const) {
  test(`block ${name}: cao khớp Figma ở desktop, tab cửa hàng theo APG đổi nhãn bản đồ`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    await ready(page)
    const sec = page.getByRole("region", { name: label, exact: true })
    expect(Math.round((await sec.boundingBox())!.height)).toBe(desk)
    const tabs = sec.getByRole("tab")
    await expect(tabs).toHaveCount(3)
    await expect(tabs.first()).toHaveAttribute("aria-selected", "true")
    await expect(
      sec.getByRole("img", { name: "Map showing our store in Melbourne" })
    ).toBeVisible()
    await tabs.first().focus()
    await page.keyboard.press(
      name === "contact-17" ? "ArrowRight" : "ArrowDown"
    )
    await expect(tabs.nth(1)).toBeFocused()
    await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true")
    await expect(openPanel(sec)).toHaveAccessibleName(/Sydney/)
    await expect(
      sec.getByRole("img", { name: "Map showing our store in Sydney" })
    ).toBeVisible()
    await page.keyboard.press("End")
    await expect(tabs.nth(2)).toHaveAttribute("aria-selected", "true")
    await tabs.first().click()
    await expect(tabs.first()).toHaveAttribute("aria-selected", "true")
    await page.setViewportSize({ width: 393, height: 900 })
    await page.reload()
    expect(Math.round((await sec.boundingBox())!.height)).toBe(mob)
  })
}

test("block contact-19, contact-20: cao khớp Figma; ghim văn phòng mở địa chỉ", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/contact-19")
  const center = page.getByRole("region", {
    name: "Visit our stores",
    exact: true,
  })
  expect(Math.round((await center.boundingBox())!.height)).toBe(722)
  await expect(center.getByRole("heading", { level: 3 })).toHaveCount(6)
  const map = center.getByRole("img", {
    name: "Map showing our store locations",
  })
  expect(Math.round((await map.boundingBox())!.width)).toBe(512)
  await page.goto("/view/contact-20")
  await ready(page)
  const world = page.getByRole("region", { name: "Our locations", exact: true })
  expect(Math.round((await world.boundingBox())!.height)).toBe(1046)
  const pins = world
    .getByRole("group", { name: "Office locations" })
    .getByRole("button")
  await expect(pins).toHaveCount(9)
  // Đọc tên trước: mở ra thì trên máy Apple phần tử canh của Base UI đứng đầu danh sách nút.
  const name = (await pins.first().getAttribute("aria-label"))!
  await pins.first().click()
  await expect(page.getByRole("dialog", { name })).toContainText("100 Smith Street")
  await page.setViewportSize({ width: 393, height: 900 })
  await page.reload()
  await expect(
    world.getByRole("group", { name: "Office locations" })
  ).toBeHidden()
  // Điện thoại: bản đồ nhường chỗ cho danh sách văn phòng.
  const offices = world.getByRole("list", { name: "Office locations" })
  await expect(offices.getByRole("listitem")).toHaveCount(9)
  await expect(offices).toContainText("100 Smith Street")
  expect(Math.round((await world.boundingBox())!.height)).toBe(1380)
  await page.goto("/view/contact-19")
  expect(Math.round((await center.boundingBox())!.height)).toBe(1206)
})

const footerHeights = async (page: Page, name: string, w: number) => {
  await page.setViewportSize({ width: w, height: 900 })
  await page.goto(`/view/${name}`)
  return Promise.all(
    (await page.locator("footer").all()).map(async (f) =>
      Math.round((await f.boundingBox())!.height)
    )
  )
}

test("block footer-02 đến 05: chiều cao Figma desktop và mobile, hai theme", async ({
  page,
}) => {
  const cases: [string, number, number][] = [
    ["footer-02", 124, 308],
    ["footer-03", 124, 192],
    ["footer-04", 124, 236],
    ["footer-05", 224, 328],
  ]
  for (const [name, desk, mob] of cases) {
    expect(await footerHeights(page, name, 1440)).toEqual([desk, desk])
    expect(await footerHeights(page, name, 393)).toEqual([mob, mob])
  }
})

test("block footer-02: 6 liên kết một hàng desktop, 2 cột mobile", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/footer-02")
  const links = page
    .getByRole("navigation", { name: "Footer", exact: true })
    .getByRole("link")
  await expect(links).toHaveCount(6)
  expect((await links.nth(0).boundingBox())!.y).toBe(
    (await links.nth(5).boundingBox())!.y
  )
  // Điện thoại: hai cột, đọc hết cột đầu rồi sang cột sau.
  await page.setViewportSize({ width: 393, height: 852 })
  const [first, second, , fourth] = await links.evaluateAll((els) =>
    els.map((e) => e.getBoundingClientRect().toJSON() as DOMRect)
  )
  expect([second!.x, fourth!.y]).toEqual([first!.x, first!.y])
  expect(second!.y).toBeGreaterThan(first!.y)
  expect(fourth!.x).toBeGreaterThan(first!.x)
})

test("block footer-04: 5 liên kết mạng xã hội có tên truy cập", async ({
  page,
}) => {
  await page.goto("/view/footer-04")
  const footer = page.locator("footer").first()
  for (const n of ["X", "LinkedIn", "Facebook", "GitHub", "Dribbble"])
    await expect(
      footer.getByRole("link", { name: `Healing UI on ${n}` })
    ).toBeVisible()
})

test("block footer-05: ô email có nhãn, gửi báo trạng thái", async ({
  page,
}) => {
  await page.goto("/view/footer-05")
  await ready(page)
  const footer = page.locator("footer").first()
  const email = footer.getByLabel("Email address")
  await email.fill("hi@example.com")
  await footer.getByRole("button", { name: "Subscribe" }).click()
  await expect(footer.getByRole("status")).toHaveText("Thanks for subscribing.")
})

test("block footer-06 đến 08: chiều cao Figma desktop và mobile", async ({
  page,
}) => {
  const cases: [string, number[], number[]][] = [
    ["footer-06", [444, 444], [940, 940]],
    ["footer-07", [452, 452], [832, 832]],
    // Bản brand ẩn huy hiệu khách hàng như Figma nên mobile thấp hơn 60.
    ["footer-08", [444, 444], [844, 784]],
  ]
  for (const [name, desk, mob] of cases) {
    expect(await footerHeights(page, name, 1440)).toEqual(desk)
    expect(await footerHeights(page, name, 393)).toEqual(mob)
  }
})

test("block footer-06: huy hiệu đánh giá có tên, 5 cột liên kết", async ({
  page,
}) => {
  await page.goto("/view/footer-06")
  const footer = page.locator("footer").first()
  await expect(
    footer.getByRole("img", { name: "Rated 5 out of 5" })
  ).toBeVisible()
  await expect(
    footer
      .getByRole("navigation", { name: "Footer", exact: true })
      .getByRole("heading", { level: 2 })
  ).toHaveCount(5)
})

test("block footer-07: hai nút tải app có tên, mobile lên đầu", async ({
  page,
}) => {
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/footer-07")
  const footer = page.locator("footer").first()
  const store = footer.getByRole("link", { name: "iOS app" })
  await expect(store).toBeVisible()
  await expect(footer.getByRole("link", { name: "Android app" })).toBeVisible()
  const nav = footer.getByRole("navigation", { name: "Footer", exact: true })
  expect((await store.boundingBox())!.y).toBeLessThan(
    (await nav.boundingBox())!.y
  )
})

test("block footer-08: ô bản tin có nhãn, gửi báo trạng thái", async ({
  page,
}) => {
  await page.goto("/view/footer-08")
  await ready(page)
  const footer = page.locator("footer").first()
  await footer.getByLabel("Stay up to date").fill("hi@example.com")
  await footer.getByRole("button", { name: "Subscribe" }).click()
  await expect(footer.getByRole("status")).toHaveText("Thanks for subscribing.")
  await expect(
    footer.getByRole("link", { name: /Join 2,000\+ companies/ })
  ).toBeVisible()
})

test("block footer-09 đến 12: chiều cao Figma desktop và mobile, hai theme", async ({
  page,
}) => {
  const cases: [string, number, number][] = [
    ["footer-09", 388, 576],
    ["footer-10", 308, 564],
    ["footer-11", 308, 376],
    ["footer-12", 332, 476],
  ]
  for (const [name, desk, mob] of cases) {
    expect(await footerHeights(page, name, 1440)).toEqual([desk, desk])
    expect(await footerHeights(page, name, 393)).toEqual([mob, mob])
  }
})

test("block footer-11: liên kết căn giữa một hàng desktop, mobile 2 cột theo cột", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/footer-11")
  const footer = page.locator("footer").first()
  const links = footer
    .getByRole("navigation", { name: "Footer", exact: true })
    .getByRole("link")
  await expect(links).toHaveCount(6)
  const first = (await links.nth(0).boundingBox())!
  const last = (await links.nth(5).boundingBox())!
  const box = (await footer.boundingBox())!
  expect(first.y).toBe(last.y)
  expect(
    Math.abs(first.x - box.x - (box.x + box.width - (last.x + last.width)))
  ).toBeLessThan(2)
  await page.setViewportSize({ width: 393, height: 852 })
  expect((await links.nth(1).boundingBox())!.x).toBe(
    (await links.nth(0).boundingBox())!.x
  )
  expect((await links.nth(3).boundingBox())!.y).toBe(
    (await links.nth(0).boundingBox())!.y
  )
  await expect(
    footer.getByRole("list", { name: "Legal" }).getByRole("link")
  ).toHaveCount(3)
})

test("block footer-12: ô email có nhãn ẩn, gửi báo trạng thái", async ({
  page,
}) => {
  await page.goto("/view/footer-12")
  await ready(page)
  const footer = page.locator("footer").first()
  await footer.getByLabel("Email address").fill("hi@example.com")
  await footer.getByRole("button", { name: "Subscribe" }).click()
  await expect(footer.getByRole("status")).toHaveText("Thanks for subscribing.")
})

test("block footer-13 đến 16: chiều cao Figma desktop và mobile", async ({
  page,
}) => {
  const cases: [string, number[], number[]][] = [
    ["footer-13", [602, 602], [1240, 1240]],
    // Bản brand ẩn huy hiệu khách hàng như Figma nên mobile thấp hơn 60.
    ["footer-14", [624, 624], [1216, 1156]],
    ["footer-15", [488, 488], [556, 556]],
    ["footer-16", [480, 480], [600, 600]],
  ]
  for (const [name, desk, mob] of cases) {
    expect(await footerHeights(page, name, 1440)).toEqual(desk)
    expect(await footerHeights(page, name, 393)).toEqual(mob)
  }
})

test("block footer-13: dải bản tin có ô email nhãn ẩn, gửi báo trạng thái", async ({
  page,
}) => {
  await page.goto("/view/footer-13")
  await ready(page)
  const footer = page.locator("footer").first()
  await expect(
    footer.getByRole("heading", { name: "Join our newsletter" })
  ).toBeVisible()
  await footer.getByLabel("Email address").fill("hi@example.com")
  await footer.getByRole("button", { name: "Subscribe" }).click()
  await expect(footer.getByRole("status")).toHaveText("Thanks for subscribing.")
  await expect(
    footer.getByRole("img", { name: "Rated 5 out of 5" })
  ).toBeVisible()
})

test("block footer-15: hai nút kêu gọi, mobile tràn rộng xếp dọc", async ({
  page,
}) => {
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/footer-15")
  const footer = page.locator("footer").first()
  const demo = footer.getByRole("link", { name: "View demo" })
  const start = footer.getByRole("link", { name: "Get started" })
  expect(Math.round((await demo.boundingBox())!.width)).toBe(361)
  // Nút chính đứng trên.
  expect((await demo.boundingBox())!.y).toBeGreaterThan(
    (await start.boundingBox())!.y
  )
  await page.setViewportSize({ width: 1440, height: 900 })
  expect((await start.boundingBox())!.y).toBe((await demo.boundingBox())!.y)
})

test("block footer-17 đến 20: chiều cao Figma desktop và mobile", async ({
  page,
}) => {
  const cases: [string, number[], number[]][] = [
    // Bản brand ẩn huy hiệu khách hàng như Figma nên thấp hơn 60.
    ["footer-17", [702, 642], [1040, 980]],
    ["footer-18", [696, 696], [1020, 1020]],
    ["footer-19", [656, 656], [1160, 1160]],
    ["footer-20", [696, 696], [892, 892]],
  ]
  for (const [name, desk, mob] of cases) {
    expect(await footerHeights(page, name, 1440)).toEqual(desk)
    expect(await footerHeights(page, name, 393)).toEqual(mob)
  }
})

test("block footer-18: 6 cột liên kết, mobile 3 cột hai hàng", async ({
  page,
}) => {
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto("/view/footer-18")
  const heads = page
    .locator("footer")
    .first()
    .getByRole("navigation", { name: "Footer", exact: true })
    .getByRole("heading", { level: 2 })
  await expect(heads).toHaveCount(6)
  expect((await heads.nth(2).boundingBox())!.y).toBe(
    (await heads.nth(0).boundingBox())!.y
  )
  expect((await heads.nth(3).boundingBox())!.y).toBeGreaterThan(
    (await heads.nth(0).boundingBox())!.y
  )
})

test("block footer-20: hai nút kêu gọi, nút tải app, hàng liên kết", async ({
  page,
}) => {
  await page.goto("/view/footer-20")
  const footer = page.locator("footer").first()
  await expect(footer.getByRole("link", { name: "View demo" })).toBeVisible()
  await expect(footer.getByRole("link", { name: "iOS app" })).toBeVisible()
  await expect(
    footer
      .getByRole("navigation", { name: "Footer", exact: true })
      .getByRole("link")
  ).toHaveCount(6)
})

const sectionHeights = async (page: Page, name: string, w: number) => {
  await page.setViewportSize({ width: w, height: 900 })
  await page.goto(`/view/${name}`)
  return Promise.all(
    (await page.locator("section").all()).map(async (s) =>
      Math.round((await s.boundingBox())!.height)
    )
  )
}

test("block features-02 đến 06: chiều cao Figma desktop và mobile", async ({
  page,
}) => {
  const cases: [string, number[], number[]][] = [
    ["features-02", [360, 360], [688, 688]],
    ["features-03", [896, 896], [1812, 1812]],
    ["features-04", [568, 568], [1244, 1244]],
    // Figma mobile bỏ Link trong thẻ (FB-111); code giữ nên cao hơn 4 x 40.
    ["features-05", [744], [1604]],
    ["features-06", [832], [1612]],
  ]
  for (const [name, desk, mob] of cases) {
    expect(await sectionHeights(page, name, 1440)).toEqual(desk)
    expect(await sectionHeights(page, name, 393)).toEqual(mob)
  }
})

test("block features-03: 6 mục có Learn more với tên tính năng", async ({
  page,
}) => {
  await page.goto("/view/features-03")
  const section = page.locator("section").first()
  await expect(section.getByRole("listitem")).toHaveCount(6)
  await expect(
    section.getByRole("link", { name: "Learn more about share team inboxes" })
  ).toBeVisible()
})

test("block features-05: 4 thẻ một hàng desktop, xếp dọc mobile", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/features-05")
  const cards = page.locator("section").first().getByRole("listitem")
  await expect(cards).toHaveCount(4)
  expect((await cards.nth(0).boundingBox())!.y).toBe(
    (await cards.nth(3).boundingBox())!.y
  )
  await page.setViewportSize({ width: 393, height: 852 })
  expect((await cards.nth(1).boundingBox())!.y).toBeGreaterThan(
    (await cards.nth(0).boundingBox())!.y
  )
})

test("block features-07 đến 10: chiều cao Figma desktop và mobile", async ({
  page,
}) => {
  const cases: [string, number[], number[]][] = [
    ["features-07", [466], [712]],
    ["features-08", [736], [828]],
    ["features-09", [888], [1748]],
    // Mô tả dùng tên chung thay tên ứng dụng thật (FB-112): mobile có 3 thẻ xuống 3 dòng (Figma 1 thẻ) nên cao hơn 48.
    ["features-10", [856], [1704]],
  ]
  for (const [name, desk, mob] of cases) {
    expect(await sectionHeights(page, name, 1440)).toEqual(desk)
    expect(await sectionHeights(page, name, 393)).toEqual(mob)
  }
})

test("block features-07: ô ứng dụng có tên, mobile Button primary lên trước", async ({
  page,
}) => {
  await page.setViewportSize({ width: 393, height: 900 })
  await page.goto("/view/features-07")
  const section = page.locator("section").first()
  const list = section.getByRole("list", { name: "Integrations" })
  await expect(list.getByRole("listitem")).toHaveCount(8)
  await expect(list.getByText("Docs", { exact: true })).toBeAttached()
  const all = await section
    .getByRole("link", { name: "All integrations" })
    .boundingBox()
  const demo = await section.getByRole("link", { name: "Demo" }).boundingBox()
  expect(all!.y).toBeLessThan(demo!.y)
  expect(all!.width).toBe(361)
  await page.setViewportSize({ width: 1440, height: 900 })
  const all2 = await section
    .getByRole("link", { name: "All integrations" })
    .boundingBox()
  const demo2 = await section.getByRole("link", { name: "Demo" }).boundingBox()
  expect(demo2!.x).toBeLessThan(all2!.x)
})

test("block features-08: 16 ô, desktop 8 ô một hàng, mobile 4", async ({
  page,
}) => {
  for (const [w, perRow] of [
    [1440, 8],
    [393, 4],
  ]) {
    await page.setViewportSize({ width: w, height: 900 })
    await page.goto("/view/features-08")
    const items = page.locator("section ul li")
    await expect(items).toHaveCount(16)
    const ys = await items.evaluateAll((els) =>
      els.map((e) => Math.round(e.getBoundingClientRect().y))
    )
    expect(ys.filter((y) => y === ys[0]).length).toBe(perRow)
  }
})

test("block features-09: Link View integration có tên tích hợp", async ({
  page,
}) => {
  await page.goto("/view/features-09")
  await expect(
    page.getByRole("link", { name: "View integration for Docs integration" })
  ).toBeVisible()
})

test("block features-11 đến 14: chiều cao Figma desktop và mobile", async ({
  page,
}) => {
  const cases: [string, number[], number[]][] = [
    ["features-11", [976], [1506]],
    ["features-12", [976], [1254]],
    ["features-13", [1024], [923]],
    ["features-14", [1000], [960]],
  ]
  for (const [name, desk, mob] of cases) {
    expect(await sectionHeights(page, name, 1440)).toEqual(desk)
    expect(await sectionHeights(page, name, 393)).toEqual(mob)
  }
})

test("block features-11: laptop rộng 768 desktop, 407 mobile; mũi tên chỉ desktop", async ({
  page,
}) => {
  for (const [w, width, arrow] of [
    [1440, 768, true],
    [393, 407, false],
  ] as const) {
    await page.setViewportSize({ width: w, height: 900 })
    await page.goto("/view/features-11")
    const laptop = page.locator('[data-slot="laptop-mockup"]')
    expect(Math.round((await laptop.boundingBox())!.width)).toBe(width)
    await expect(page.locator("section > div svg[width='283']")).toBeVisible({
      visible: arrow,
    })
  }
})

// Figma mobile dùng Video player sm (không có thanh tua). Code dùng một trình phát cho mọi cỡ: điện thoại cũng tua được, trang chỉ
// tải video một lần.
test("block features-13, hero-41: một trình phát video ở mọi cỡ màn hình, điện thoại cũng có thanh tua", async ({
  page,
}) => {
  for (const [block, name] of [
    ["features-13", "Introducing team inboxes, video"],
    ["hero-41", "Team engagement dashboard overview, video"],
  ])
    for (const [w, width] of [
      [1440, 960],
      [393, 361],
    ]) {
      await page.setViewportSize({ width: w, height: 900 })
      await page.goto(`/view/${block}`)
      await expect(page.locator("video")).toHaveCount(1)
      const player = page.getByRole("group", { name })
      expect(Math.round((await player.boundingBox())!.width)).toBe(width)
      await expect(player.getByRole("slider", { name: "Seek" })).toBeVisible()
    }
})

test("bảng bớt cột trên điện thoại thì phần thiếu nằm dưới tên hàng", async ({
  page,
}) => {
  for (const [block, row, phone, tablet] of [
    [
      "filter-bar-01",
      "Phoenix Baker",
      ["#8412 · Jan 6", "Online store · Australia"],
      ["Australia"],
    ],
    ["bulk-action-bar-01", "Brand guidelines.pdf", ["Updated Dec 18, 2026"], []],
  ] as const)
    for (const [width, lines] of [
      [390, phone],
      [768, tablet],
      [1280, []],
    ] as const) {
      await page.setViewportSize({ width, height: 900 })
      await page.goto(`/view/${block}`)
      const head = page.getByRole("rowheader").filter({ hasText: row })
      await expect
        .poll(async () => (await head.innerText()).split("\n"))
        .toEqual([row, ...lines])
    }
})

test("block features-15 đến 17: chiều cao Figma desktop và mobile", async ({
  page,
}) => {
  const cases: [string, number[], number[]][] = [
    ["features-15", [2176], [2510]],
    // Figma mobile dùng mô tả ngắn hơn desktop ở hàng 1, 2 (FB-114); code một nội dung nên mobile cao hơn 72.
    ["features-16", [1840], [2340]],
    ["features-17", [2392], [2540]],
  ]
  for (const [name, desk, mob] of cases) {
    expect(await sectionHeights(page, name, 1440)).toEqual(desk)
    expect(await sectionHeights(page, name, 393)).toEqual(mob)
  }
})

test("block features-15: mockup xen kẽ trái phải ở desktop, 343 ở mobile", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/features-15")
  const mocks = page.locator('[data-slot="screen-mockup"]')
  await expect(mocks).toHaveCount(3)
  const xs = await mocks.evaluateAll((els) =>
    els.map((e) => Math.round(e.getBoundingClientRect().x))
  )
  expect(xs).toEqual([768, -91, 768])
  await page.setViewportSize({ width: 393, height: 900 })
  expect(Math.round((await mocks.first().boundingBox())!.width)).toBe(343)
})

test("block features-16: Learn more có tên hàng, họa tiết nét chỉ desktop", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/features-16")
  await expect(
    page.getByRole("link", { name: "Learn more about share team inboxes" })
  ).toBeVisible()
  const pattern = page.locator('svg[viewBox="0 0 298 408"]').first()
  await expect(pattern).toBeVisible()
  await page.setViewportSize({ width: 393, height: 900 })
  await expect(pattern).toBeHidden()
})

test("block features-18 đến 21: chiều cao Figma desktop và mobile", async ({
  page,
}) => {
  const cases: [string, number[], number[]][] = [
    ["features-18", [928], [1516]],
    // Chữ mẫu "Untitled’s" đổi thành "our" nên mô tả thứ 3 mobile ngắn đi một dòng (-24).
    ["features-19", [1056], [1342]],
    ["features-20", [976], [1286]],
    ["features-21", [1056], [1516]],
  ]
  for (const [name, desk, mob] of cases) {
    expect(await sectionHeights(page, name, 1440)).toEqual(desk)
    expect(await sectionHeights(page, name, 393)).toEqual(mob)
  }
})

test("block features-18 đến 21: khung iPhone 314 desktop, 284 mobile", async ({
  page,
}) => {
  for (const [name, desk] of [
    ["features-18", 1],
    ["features-19", 1],
    ["features-20", 2],
    ["features-21", 1],
  ] as const) {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    const phones = page
      .locator('[data-slot="iphone-mockup"]')
      .filter({ visible: true })
    await expect(phones).toHaveCount(desk)
    expect(Math.round((await phones.first().boundingBox())!.width)).toBe(314)
    await page.setViewportSize({ width: 393, height: 900 })
    await expect(phones).toHaveCount(1)
    expect(Math.round((await phones.first().boundingBox())!.width)).toBe(284)
  }
})

test("block features-22 đến 26: chiều cao Figma desktop và mobile", async ({
  page,
}) => {
  const cases: [string, number[], number[]][] = [
    ["features-22", [824], [1492]],
    // Chữ mẫu "Untitled’s" đổi thành "our" nên mô tả thứ 3 mobile ngắn đi một dòng (-24).
    ["features-23", [1056], [1310]],
    ["features-24", [976], [1310]],
    ["features-25", [976], [1310]],
    ["features-26", [2176], [2816]],
  ]
  for (const [name, desk, mob] of cases) {
    expect(await sectionHeights(page, name, 1440)).toEqual(desk)
    expect(await sectionHeights(page, name, 393)).toEqual(mob)
  }
})

test("block features-23 đến 25: số thẻ ngân hàng và ô hình 664", async ({
  page,
}) => {
  for (const [name, count] of [
    ["features-23", 2],
    ["features-24", 4],
    ["features-25", 3],
  ] as const) {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    const cards = page.locator('[data-slot="credit-card"]')
    await expect(cards).toHaveCount(count)
    const box = cards.first().locator("../..")
    expect(Math.round((await box.boundingBox())!.width)).toBe(664)
    await expect(box).toHaveAttribute("aria-hidden", "true")
  }
})

test("block features-26: iPhone 314 desktop, 284 mobile giữ đúng tỉ lệ", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/features-26")
  const phones = page
    .locator('[data-slot="iphone-mockup"]')
    .filter({ visible: true })
  await expect(phones).toHaveCount(3)
  expect(Math.round((await phones.first().boundingBox())!.width)).toBe(314)
  await page.setViewportSize({ width: 393, height: 900 })
  await expect(phones).toHaveCount(2)
  const b = (await phones.first().boundingBox())!
  expect(Math.round(b.width)).toBe(284)
  expect(Math.round(b.height)).toBe(579)
})

test("block features-27 đến 30: chiều cao Figma desktop và mobile", async ({
  page,
}) => {
  const cases: [string, number[], number[]][] = [
    ["features-27", [1144], [1172]],
    ["features-28", [1144], [1360]],
    ["features-29", [1144], [1360]],
    ["features-30", [1272], [1360]],
  ]
  for (const [name, desk, mob] of cases) {
    expect(await sectionHeights(page, name, 1440)).toEqual(desk)
    expect(await sectionHeights(page, name, 393)).toEqual(mob)
  }
})

test("block features-27: tab tính năng chọn bằng phím mũi tên, vạch brand theo tab đang chọn", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/features-27")
  await ready(page)
  const tabs = page.getByRole("tab")
  await expect(tabs).toHaveCount(3)
  await expect(tabs.nth(0)).toHaveAttribute("aria-selected", "true")
  await tabs.nth(0).focus()
  await page.keyboard.press("ArrowRight")
  await expect(tabs.nth(1)).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true")
  const border = (i: number) =>
    tabs.nth(i).evaluate((e) => getComputedStyle(e).borderTopColor)
  expect(await border(1)).not.toBe(await border(0))
  await expect(openPanel(page)).toHaveCount(1)
  expect(Math.round((await tabs.nth(0).boundingBox())!.height)).toBe(128)
})

test("block features-31 đến 34: chiều cao Figma desktop và mobile", async ({
  page,
}) => {
  const cases: [string, number[], number[]][] = [
    ["features-31", [944], [1264]],
    ["features-32", [928], [1348]],
    ["features-33", [976], [1226]],
    ["features-34", [928], [1218]],
  ]
  for (const [name, desk, mob] of cases) {
    expect(await sectionHeights(page, name, 1440)).toEqual(desk)
    expect(await sectionHeights(page, name, 393)).toEqual(mob)
  }
})

test("block features-31: tab dọc chọn bằng phím, Link Learn more nằm ngoài nút tab", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/features-31")
  await ready(page)
  // Tablist dùng display: contents để grid xếp Link dưới từng tab: vẫn phải còn trong cây a11y.
  await expect(
    page.getByRole("tablist", { includeHidden: false })
  ).toHaveAttribute("aria-orientation", "vertical")
  const tabs = page.getByRole("tab")
  await expect(tabs).toHaveCount(3)
  await expect(tabs.locator("a")).toHaveCount(0)
  await expect(
    page.getByRole("link", { name: "Learn more about deliver instant answers" })
  ).toBeVisible()
  await tabs.nth(0).focus()
  await page.keyboard.press("ArrowDown")
  await expect(tabs.nth(1)).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true")
  const border = (i: number) =>
    tabs.nth(i).evaluate((e) => getComputedStyle(e).borderLeftColor)
  expect(await border(1)).not.toBe(await border(0))
  const link = page.getByRole("link", {
    name: "Learn more about share team inboxes",
  })
  const tab = (await tabs.nth(0).boundingBox())!
  const linkBox = (await link.boundingBox())!
  expect(Math.round(linkBox.y - (tab.y + tab.height))).toBe(16)
})

test("block features-35 đến 38: chiều cao Figma desktop và mobile, hình thay qua prop media", async ({
  page,
}) => {
  const cases: [string, number[], number[]][] = [
    ["features-35", [976], [1340]],
    ["features-36", [1056], [1308]],
    ["features-37", [976], [1308]],
    ["features-38", [976], [1308]],
  ]
  for (const [name, desk, mob] of cases) {
    expect(await sectionHeights(page, name, 1440)).toEqual(desk)
    expect(await sectionHeights(page, name, 393)).toEqual(mob)
  }
  await page.setViewportSize({ width: 1440, height: 900 })
  for (const [name, count] of [
    ["features-36", 2],
    ["features-37", 4],
    ["features-38", 3],
  ] as const) {
    await page.goto(`/view/${name}`)
    await expect(page.locator('[data-slot="credit-card"]')).toHaveCount(count)
    await expect(page.getByRole("tab")).toHaveCount(3)
  }
  await page.goto("/view/features-35")
  await expect(
    page.locator('[data-slot="iphone-mockup"]').filter({ visible: true })
  ).toHaveCount(2)
})

test("block features-39 đến 42: chiều cao Figma desktop và mobile, iPhone 244 thu nhỏ, màn hình tràn mép dưới", async ({
  page,
}) => {
  const cases: [string, number[], number[]][] = [
    ["features-39", [1544], [1378]],
    ["features-40", [1286], [1508]],
    ["features-41", [880], [642]],
    ["features-42", [880], [640]],
  ]
  for (const [name, desk, mob] of cases) {
    expect(await sectionHeights(page, name, 1440)).toEqual(desk)
    expect(await sectionHeights(page, name, 393)).toEqual(mob)
  }
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/features-40")
  const phone = page
    .locator('[data-slot="iphone-mockup"]')
    .filter({ visible: true })
  await expect(phone).toHaveCount(1)
  const box = await phone.boundingBox()
  expect(Math.round(box!.width)).toBe(244)
  await expect(page.getByRole("link", { name: /Learn more/ })).toHaveCount(3)
  for (const name of ["features-41", "features-42"]) {
    await page.goto(`/view/${name}`)
    const section = await page.locator("section").first().boundingBox()
    const screen = await page
      .locator('[data-slot="screen-mockup"] > div')
      .first()
      .boundingBox()
    // Màn hình cao hơn phần lộ ra: đáy màn hình vượt đáy section (bị cắt).
    expect(screen!.y + screen!.height).toBeGreaterThan(
      section!.y + section!.height
    )
  }
})

test("block header-03 đến 07: chiều cao Figma 3 alignment x 5 actions, hai theme, desktop và mobile", async ({
  page,
}) => {
  const cases: [string, number[], number[]][] = [
    [
      "header-03",
      [342, 342, 342, 342, 300, 300],
      [276, 276, 276, 276, 276, 276],
    ],
    [
      "header-04",
      [438, 438, 438, 438, 368, 368],
      [416, 416, 416, 416, 416, 416],
    ],
    [
      "header-05",
      [442, 430, 442, 430, 372, 360],
      [360, 348, 360, 348, 360, 348],
    ],
    [
      "header-06",
      [464, 464, 464, 464, 394, 394],
      [446, 446, 446, 446, 446, 446],
    ],
    [
      "header-07",
      [438, 438, 438, 438, 368, 368],
      [352, 352, 352, 352, 352, 352],
    ],
  ]
  for (const [name, desk, mob] of cases) {
    expect(await sectionHeights(page, name, 1440)).toEqual(desk)
    expect(await sectionHeights(page, name, 393)).toEqual(mob)
  }
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/header-05")
  await ready(page)
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(6)
  // Theme brand: chữ tab chưa chọn đổi sang on-brand (pill-brand gốc xám không đọc được trên nền brand, FB-117).
  const brandTabs = page
    .locator('section[data-theme="brand"]')
    .first()
    .getByRole("tab")
  await brandTabs.first().focus()
  await page.keyboard.press("ArrowRight")
  await expect(brandTabs.nth(1)).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(brandTabs.nth(1)).toHaveAttribute("aria-selected", "true")
  // Space-between desktop: mô tả nằm cột phải cùng hàng tiêu đề.
  const split = page.locator('section[data-alignment="space-between"]').first()
  const h1 = await split.getByRole("heading", { level: 1 }).boundingBox()
  const desc = await split.locator("p").nth(1).boundingBox()
  expect(desc!.x).toBeGreaterThan(h1!.x + 600)
  await page.goto("/view/header-06")
  await expect(page.getByRole("textbox", { name: "Email" })).toHaveCount(6)
})

test("block not-found-03 đến 06: h1, hai nút, phần riêng từng type (lưới nền, thẻ, ô tìm, danh sách link)", async ({
  page,
}) => {
  for (const w of [1440, 393]) {
    await page.setViewportSize({ width: w, height: 900 })
    for (const name of [
      "not-found-03",
      "not-found-04",
      "not-found-05",
      "not-found-06",
    ]) {
      await page.goto(`/view/${name}`)
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1)
      await expect(page.getByRole("button", { name: "Go back" })).toBeVisible()
      const home = page.getByRole("link", { name: /home/ })
      await expect(home).toHaveAttribute("href", "/")
      const back = await page
        .getByRole("button", { name: "Go back" })
        .boundingBox()
      const homeBox = await home.boundingBox()
      // Desktop: hai nút cạnh nhau; mobile: xếp dọc, nút chính trên.
      if (w === 1440) expect(Math.round(back!.y)).toBe(Math.round(homeBox!.y))
      else expect(homeBox!.y).toBeLessThan(back!.y)
    }
  }
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/not-found-04")
  await expect(page.getByRole("listitem")).toHaveCount(3)
  const card = await page.getByRole("listitem").first().boundingBox()
  expect(Math.round(card!.height)).toBe(224)
  await page.goto("/view/not-found-05")
  await expect(page.getByRole("search")).toHaveCount(1)
  await expect(
    page.getByRole("searchbox", { name: "Search our site" })
  ).toBeVisible()
  await page.goto("/view/not-found-06")
  const links = page.getByRole("list").getByRole("link")
  await expect(links).toHaveCount(3)
  expect(Math.round((await page.getByRole("list").boundingBox())!.width)).toBe(
    512
  )
})

test("block not-found-07 đến 11: chữ trái ảnh phải (desktop), ảnh dưới chữ (mobile), phần thao tác theo type", async ({
  page,
}) => {
  const cases: [string, number, boolean, boolean, number][] = [
    // tên, cao ảnh mobile, có ô tìm, có hai nút, số link gợi ý
    ["not-found-07", 240, true, false, 0],
    ["not-found-08", 240, false, true, 0],
    ["not-found-09", 240, true, false, 0],
    ["not-found-10", 280, false, true, 0],
    ["not-found-11", 280, true, false, 3],
  ]
  for (const [name, mobileImage, search, buttons, links] of cases) {
    await page.setViewportSize({ width: 1440, height: 960 })
    await page.goto(`/view/${name}`)
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1)
    await expect(page.getByRole("search")).toHaveCount(search ? 1 : 0)
    await expect(page.getByRole("button", { name: "Go back" })).toHaveCount(
      buttons ? 1 : 0
    )
    await expect(page.getByRole("listitem")).toHaveCount(links)
    const img = page.locator('[data-slot="not-found-image"]')
    const h1 = await page.getByRole("heading", { level: 1 }).boundingBox()
    const box = await img.boundingBox()
    expect(box!.x).toBeGreaterThan(h1!.x + 500)
    expect(Math.round(box!.width)).toBe(
      ["not-found-08", "not-found-09"].includes(name) ? 720 : 696
    )
    await page.setViewportSize({ width: 393, height: 900 })
    const m = await img.boundingBox()
    const mh1 = await page.getByRole("heading", { level: 1 }).boundingBox()
    expect(Math.round(m!.height)).toBe(mobileImage)
    expect(Math.round(m!.width)).toBe(361)
    expect(m!.y).toBeGreaterThan(mh1!.y)
  }
})

test("block not-found-12 đến 14: hình minh hoạ bên phải (desktop) hoặc trên chữ (mobile), màn hình tràn mép phải", async ({
  page,
}) => {
  for (const [name, search] of [
    ["not-found-12", false],
    ["not-found-13", false],
    ["not-found-14", true],
  ] as const) {
    await page.setViewportSize({ width: 1440, height: 960 })
    await page.goto(`/view/${name}`)
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1)
    await expect(page.getByRole("search")).toHaveCount(search ? 1 : 0)
    await expect(page.getByRole("button", { name: "Go back" })).toHaveCount(
      search ? 0 : 1
    )
    const h1 = await page.getByRole("heading", { level: 1 }).boundingBox()
    if (name === "not-found-13") {
      const screen = await page
        .locator('[data-slot="screen-mockup"] > div')
        .boundingBox()
      expect(screen!.x).toBeGreaterThan(h1!.x + 500)
      expect(screen!.x + screen!.width).toBeGreaterThan(1440)
    } else {
      // Đám mây trên điện thoại là hình vẽ riêng 152 x 118.
      const art = page
        .locator(
          'svg[viewBox="0 0 480 350"], svg[viewBox="0 0 152 118"], svg[viewBox="0 0 514 164"]'
        )
        .filter({ visible: true })
      await expect(art).toHaveCount(1)
      const box = await art.boundingBox()
      expect(box!.x).toBeGreaterThan(h1!.x + 500)
      expect(Math.round(box!.width)).toBe(name === "not-found-12" ? 480 : 514)
      await page.setViewportSize({ width: 393, height: 900 })
      const m = await art.boundingBox()
      const mh1 = await page.getByRole("heading", { level: 1 }).boundingBox()
      expect(Math.round(m!.width)).toBe(name === "not-found-12" ? 152 : 280)
      expect(m!.y).toBeLessThan(mh1!.y)
    }
  }
})

test("block log-in-05 đến 08: cột 360 cao đúng Figma, thanh trên log-in-07 chỉ từ tablet", async ({
  page,
}) => {
  const col = page.locator('[class*="max-w-[360px]"]').first()
  // [tên, desktop: đỉnh, cao; mobile: đỉnh, cao] theo Figma Log in page.
  const cases: [string, number, number, number, number][] = [
    ["log-in-05", 96, 604, 48, 566],
    ["log-in-06", 96, 439, 48, 449],
    ["log-in-07", 168, 608, 48, 710],
    ["log-in-08", 96, 690, 48, 662],
  ]
  for (const [name, top, h, mTop, mH] of cases) {
    await page.setViewportSize({ width: 1440, height: 960 })
    await page.goto(`/view/${name}`)
    let box = (await col.boundingBox())!
    expect([name, Math.round(box.y), Math.round(box.height)]).toEqual([
      name,
      top,
      h,
    ])
    await page.setViewportSize({ width: 393, height: 812 })
    box = (await col.boundingBox())!
    expect([name, Math.round(box.y), Math.round(box.height)]).toEqual([
      name,
      mTop,
      mH,
    ])
  }
  // log-in-06: nút mạng xã hội đứng trước ô email.
  await page.goto("/view/log-in-06")
  const google = (await page
    .getByRole("button", { name: "Continue with Google" })
    .boundingBox())!
  const email = (await page
    .getByRole("textbox", { name: /Email/ })
    .boundingBox())!
  expect(google.y).toBeLessThan(email.y)
  // log-in-07: thanh trên ẩn ở mobile, hiện từ tablet; Tabs vẫn đổi form.
  await expect(page.locator("header")).toHaveCount(0)
  await page.goto("/view/log-in-07")
  await ready(page)
  const sso = page.getByRole("link", { name: "Continue with SAML SSO" })
  await expect(page.locator("header")).toBeHidden()
  await expect(sso).toBeVisible()
  await page.setViewportSize({ width: 1440, height: 960 })
  await expect(page.locator("header")).toBeVisible()
  await expect(sso).toBeVisible()
  await page.getByRole("tab", { name: "Sign up" }).click()
  await expect(
    openPanel(page).getByRole("button", { name: "Get started" })
  ).toBeVisible()
})

test("block log-in-09 đến 13: cột form đúng vị trí Figma, dưới 1024 chỉ còn form", async ({
  page,
}) => {
  const col = page.locator('[class*="max-w-[360px]"]').first()
  // [tên, desktop: trái, đỉnh, cao] theo Figma Log in page split-*; mobile: đỉnh 48, cao 590.
  const cases: [string, number, number, number][] = [
    ["log-in-09", 180, 134, 596],
    ["log-in-10", 900, 210, 540],
    ["log-in-11", 180, 210, 540],
    ["log-in-12", 180, 210, 540],
    ["log-in-13", 180, 182, 596],
  ]
  for (const [name, left, top, h] of cases) {
    await page.setViewportSize({ width: 1440, height: 960 })
    await page.goto(`/view/${name}`)
    let box = (await col.boundingBox())!
    expect([
      name,
      Math.round(box.x),
      Math.round(box.y),
      Math.round(box.height),
    ]).toEqual([name, left, top, h])
    // Figma: riêng log-in-13 không có dòng bản quyền.
    const rights = page.getByText("© Healing UI 2077")
    if (name === "log-in-13") await expect(rights).toHaveCount(0)
    else await expect(rights.first()).toBeVisible()
    await page.setViewportSize({ width: 393, height: 812 })
    box = (await col.boundingBox())!
    expect([name, Math.round(box.y), Math.round(box.height)]).toEqual([
      name,
      48,
      590,
    ])
    await expect(page.getByText("© Healing UI 2077").first()).toBeHidden()
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth)
    ).toBe(393)
  }
  // log-in-11: nút Next đổi trích dẫn, thông báo qua aria-live.
  await page.setViewportSize({ width: 1440, height: 960 })
  await page.goto("/view/log-in-11")
  await ready(page)
  await page.getByRole("button", { name: "Next testimonial" }).click()
  await expect(page.locator("[aria-live=polite]")).toContainText(
    "Testimonial 2 of 3"
  )
})

test("block log-in-14 đến 16: cột form đúng Figma, nửa media cắt ở chiều cao màn hình, carousel đổi slide", async ({
  page,
}) => {
  const col = page.locator('[class*="max-w-[360px]"]').first()
  const cases: [string, number][] = [
    ["log-in-14", 180],
    ["log-in-15", 108],
    ["log-in-16", 140],
  ]
  for (const [name, left] of cases) {
    await page.setViewportSize({ width: 1440, height: 960 })
    await page.goto(`/view/${name}`)
    let box = (await col.boundingBox())!
    expect([
      name,
      Math.round(box.x),
      Math.round(box.y),
      Math.round(box.height),
    ]).toEqual([name, left, 106, 652])
    expect(
      await page.evaluate(() => document.documentElement.scrollHeight)
    ).toBe(960)
    await page.setViewportSize({ width: 393, height: 812 })
    box = (await col.boundingBox())!
    expect([name, Math.round(box.y), Math.round(box.height)]).toEqual([
      name,
      48,
      590,
    ])
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth)
    ).toBe(393)
  }
  await page.setViewportSize({ width: 1440, height: 960 })
  await page.goto("/view/log-in-14")
  await ready(page)
  await expect(
    page.getByRole("button", { name: "Go to slide 1" })
  ).toHaveAttribute("aria-current", "true")
  await page.getByRole("button", { name: "Next slide" }).click()
  await expect(
    page.getByRole("button", { name: "Go to slide 2" })
  ).toHaveAttribute("aria-current", "true")
  await expect(page.getByText("Track users over time")).toBeVisible()
})

test("block sign-up-02 đến 06: chiều cao đúng Figma, điều kiện mật khẩu đổi trạng thái", async ({
  page,
}) => {
  const col = page
    .locator('[class*="max-w-[440px]"], [class*="max-w-[360px]"]')
    .first()
  // [tên, desktop: đỉnh, cao] theo Figma Sign up page.
  const cases: [string, number, number][] = [
    ["sign-up-02", 96, 732],
    ["sign-up-03", 96, 716],
    ["sign-up-04", 168, 680],
    ["sign-up-05", 96, 439],
    ["sign-up-06", 96, 618],
  ]
  for (const [name, top, h] of cases) {
    await page.setViewportSize({ width: 1440, height: 960 })
    await page.goto(`/view/${name}`)
    const box = (await col.boundingBox())!
    expect([name, Math.round(box.y), Math.round(box.height)]).toEqual([
      name,
      top,
      h,
    ])
    await page.setViewportSize({ width: 393, height: 812 })
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth)
    ).toBe(393)
  }
  // sign-up-04: điện thoại cũng đăng nhập được bằng SSO của công ty.
  await page.goto("/view/sign-up-04")
  await expect(
    page.getByRole("link", { name: "Continue with SAML SSO" })
  ).toBeVisible()
  // sign-up-02: gõ mật khẩu đủ 8 ký tự thì điều kiện chuyển sang met.
  await page.goto("/view/sign-up-02")
  await ready(page)
  await expect(page.getByText("not met")).toHaveCount(1)
  await page.getByLabel("Password", { exact: true }).fill("abcdefgh")
  await expect(page.getByText("not met")).toHaveCount(0)
  // sign-up-06: bốn nút mạng xã hội sau OR.
  await page.goto("/view/sign-up-06")
  await expect(
    page.getByRole("button", { name: /^Sign up with / })
  ).toHaveCount(4)
})

test("block sign-up-07 đến 12: cột form đúng Figma, chân trang có email hỗ trợ, dưới 1024 chỉ còn form", async ({
  page,
}) => {
  const col = page.locator('[class*="max-w-[360px]"]').first()
  // [tên, desktop: trái, đỉnh, cao, có chân trang] theo Figma Sign up page split-*.
  const cases: [string, number, number, number, boolean][] = [
    ["sign-up-07", 180, 174, 612, true],
    ["sign-up-08", 180, 174, 612, false],
    ["sign-up-09", 180, 171, 618, false],
    ["sign-up-10", 108, 174, 612, true],
    ["sign-up-11", 108, 174, 612, true],
    ["sign-up-12", 180, 174, 612, true],
  ]
  for (const [name, left, top, h, footer] of cases) {
    await page.setViewportSize({ width: 1440, height: 960 })
    await page.goto(`/view/${name}`)
    const box = (await col.boundingBox())!
    expect([
      name,
      Math.round(box.x),
      Math.round(box.y),
      Math.round(box.height),
    ]).toEqual([name, left, top, h])
    await expect(
      page.getByRole("link", { name: "help@company.com" })
    ).toHaveCount(footer ? 1 : 0)
    expect(
      await page.evaluate(() => document.documentElement.scrollHeight)
    ).toBe(960)
    await page.setViewportSize({ width: 393, height: 812 })
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth)
    ).toBe(393)
    if (footer)
      await expect(
        page.getByRole("link", { name: "help@company.com" })
      ).toBeHidden()
  }
})

test("block sign-up-13 đến 16: cột form đúng Figma, carousel trích dẫn đổi slide", async ({
  page,
}) => {
  const col = page.locator('[class*="max-w-[360px]"]').first()
  // [tên, desktop: trái, đỉnh, cao] theo Figma Sign up page; mobile: đỉnh 48, cao 662.
  const cases: [string, number, number, number][] = [
    ["sign-up-13", 900, 174, 612],
    ["sign-up-14", 1004, 142, 676],
    ["sign-up-15", 180, 174, 612],
    ["sign-up-16", 180, 212, 536],
  ]
  for (const [name, left, top, h] of cases) {
    await page.setViewportSize({ width: 1440, height: 960 })
    await page.goto(`/view/${name}`)
    let box = (await col.boundingBox())!
    expect([
      name,
      Math.round(box.x),
      Math.round(box.y),
      Math.round(box.height),
    ]).toEqual([name, left, top, h])
    expect(
      await page.evaluate(() => document.documentElement.scrollHeight)
    ).toBe(960)
    await page.setViewportSize({ width: 393, height: 812 })
    box = (await col.boundingBox())!
    expect([name, Math.round(box.y), Math.round(box.height)]).toEqual([
      name,
      48,
      662,
    ])
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth)
    ).toBe(393)
  }
  await page.setViewportSize({ width: 1440, height: 960 })
  await page.goto("/view/sign-up-13")
  await ready(page)
  await page.getByRole("button", { name: "Next testimonial" }).click()
  await expect(
    page.getByRole("button", { name: "Go to slide 2" })
  ).toHaveAttribute("aria-current", "true")
  await expect(page.getByText("Candice Wu")).toBeVisible()
})

test("block sign-up-16: mũi tên vẽ tay chỉ vào Log in ở mọi cỡ cửa sổ, không đè lên chữ nào", async ({
  page,
}) => {
  await page.goto("/view/sign-up-16")
  await ready(page)
  for (const [width, height] of [
    [1440, 960],
    [1440, 789],
    [1366, 620],
    [1280, 720],
    [1024, 700],
  ]) {
    await page.setViewportSize({ width, height })
    const at = await page.evaluate(() => {
      const box = (el: Element) => el.getBoundingClientRect()
      const named = (selector: string, text: string) =>
        [...document.querySelectorAll(selector)].find((el) => el.textContent!.trim() === text)!
      // Hàng ngang của chữ bên phải: chữ bắt đầu ở đâu thì nét vẽ phải dừng trước đó.
      const drawn = box(document.querySelector('path[fill="var(--color-fg-brand-primary)"]')!)
      const head = box(document.querySelector('path[fill="var(--color-fg-brand-primary)"]')!.closest("svg")!)
      const link = box(named("a", "Log in"))
      return {
        across: head.left - link.right,
        down: head.top + head.height * 0.04 - (link.top + link.bottom) / 2,
        underButton: head.top - box(named("button", "Sign up with GitHub")).bottom,
        aboveFooter: box(named("a", "help@company.com")).top - drawn.bottom,
        beforeText: box(named("p", "Start turning your ideas into reality.")).left - drawn.right,
      }
    })
    const size = `${width} x ${height}`
    expect(at.across, size).toBeGreaterThan(20)
    expect(at.across, size).toBeLessThan(50)
    expect(Math.abs(at.down), size).toBeLessThan(20)
    expect(at.underButton, size).toBeGreaterThanOrEqual(0)
    expect(at.aboveFooter, size).toBeGreaterThanOrEqual(4)
    expect(at.beforeText, size).toBeGreaterThanOrEqual(12)
  }
})

test("block sign-up-17 đến 21: form mật khẩu và Steps đúng Figma, điều kiện 8 ký tự đổi trạng thái", async ({
  page,
}) => {
  // [tên, desktop: trái ô mật khẩu, đỉnh, đỉnh Steps (null: Steps ở cột trái 128)]; mobile: đỉnh ô đầu.
  const cases: [string, number, number, number, number][] = [
    ["sign-up-17", 732, 348, 128, 222],
    ["sign-up-18", 732, 324, 128, 198],
    ["sign-up-19", 540, 260, 872, 198],
    ["sign-up-20", 540, 260, 804, 198],
    ["sign-up-21", 540, 260, 844, 198],
  ]
  for (const [name, left, top, stepsTop, mobileTop] of cases) {
    await page.setViewportSize({ width: 1440, height: 960 })
    await page.goto(`/view/${name}`)
    const field = page.locator("[data-slot=field]").first()
    let box = (await field.boundingBox())!
    expect([name, Math.round(box.x), Math.round(box.y)]).toEqual([
      name,
      left,
      top,
    ])
    const steps = page.getByRole("list", { name: "Sign up steps" })
    const sBox = (await steps.boundingBox())!
    expect([name, Math.round(sBox.y)]).toEqual([name, stepsTop])
    await expect(steps.locator('[aria-current="step"]')).toHaveCount(1)
    expect(
      await page.evaluate(() => document.documentElement.scrollHeight)
    ).toBe(960)
    await page.setViewportSize({ width: 393, height: 812 })
    box = (await field.boundingBox())!
    expect([
      name,
      Math.round(box.x),
      Math.round(box.y),
      Math.round(box.width),
    ]).toEqual([name, 16, mobileTop, 361])
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth)
    ).toBe(393)
  }
  await page.setViewportSize({ width: 1440, height: 960 })
  await page.goto("/view/sign-up-21")
  await ready(page)
  const rule = page.getByText("Must be at least 8 characters.").last()
  await page.getByLabel("Password", { exact: true }).fill("abcdefgh")
  await expect(page.locator("[data-slot=field]").first()).not.toContainText(
    "not met"
  )
  await expect(rule).toBeVisible()
})

/** Màn điện thoại: menu mở ra, mục Resources trong menu mở được, trang không cuộn ngang. */
const expectPhoneMenu = async (page: Page, name: string) => {
  await page.setViewportSize({ width: 393, height: 812 })
  await page.goto(`/view/${name}`)
  await ready(page)
  await page.getByRole("button", { name: "Menu" }).click()
  const sub = page.getByRole("button", { name: "Resources" })
  await sub.click()
  await expect(sub).toHaveAttribute("aria-expanded", "true")
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    393
  )
}

// [tên, cao thanh desktop, rộng và cao panel theo Figma (chưa tính viền 1)].
for (const [name, barH, w, h] of [
  ["navbar-02", 72, 640, 402],
  ["navbar-03", 72, 768, 448],
  ["navbar-04", 72, 640, 464],
  ["navbar-05", 72, 800, 480],
  ["navbar-06", 76, 800, 480],
  ["navbar-07", 72, 336, 524],
  ["navbar-08", 76, 336, 524],
  ["navbar-09", 72, 640, 374],
  ["navbar-10", 76, 640, 374],
] as const)
  test(`block ${name}: panel Resources đúng cỡ Figma, khung menu mobile mở được panel`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    await ready(page)
    const header = page.locator("header").first()
    expect([name, Math.round((await header.boundingBox())!.height)]).toEqual([
      name,
      barH,
    ])
    const trigger = page.getByRole("button", { name: "Resources" })
    await openByKey(trigger)
    await expect(trigger).toHaveAttribute("aria-expanded", "true")
    const popup = page.locator("[data-slot=navigation-menu-popup]")
    await settled(popup)
    const box = (await popup.boundingBox())!
    expect([
      name,
      Math.round(box.width) - 2,
      Math.round(box.height) - 2,
    ]).toEqual([name, w, h])
    // Panel canh giữa dưới mục Resources.
    const t = (await trigger.boundingBox())!
    expect(Math.abs(box.x + box.width / 2 - (t.x + t.width / 2))).toBeLessThan(
      2
    )
    await page.keyboard.press("Escape")
    await expect(popup).toBeHidden()
    await expectPhoneMenu(page, name)
  })

test("block navbar-09: nút Dismiss ẩn thẻ thông báo", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/navbar-09")
  await ready(page)
  await openByKey(page.getByRole("button", { name: "Resources" }))
  await expect(page.getByText("We've just released an update!")).toBeVisible()
  await page.getByRole("button", { name: "Dismiss" }).click()
  await expect(page.getByText("We've just released an update!")).toHaveCount(0)
})

// [tên, cao thanh desktop, cao panel theo Figma Full-width header navigation (Menu, floating gồm khoảng cách 12)].
for (const [name, barH, h] of [
  ["navbar-11", 72, 438],
  ["navbar-12", 72, 348],
  ["navbar-13", 72, 388],
  ["navbar-14", 72, 418],
  ["navbar-15", 72, 468],
  ["navbar-16", 76, 480],
  ["navbar-17", 72, 348],
  ["navbar-18", 72, 202],
  ["navbar-19", 76, 206],
  ["navbar-20", 76, 446],
] as const)
  test(`block ${name}: panel Resources rộng bằng màn hình, cao đúng Figma, Esc đóng và trả focus`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    await ready(page)
    const header = page.locator("header").first()
    expect([name, Math.round((await header.boundingBox())!.height)]).toEqual([
      name,
      barH,
    ])
    const trigger = page.getByRole("button", { name: "Resources" })
    await openByKey(trigger)
    await expect(trigger).toHaveAttribute("aria-expanded", "true")
    const popup = page.locator("[data-slot=navigation-menu-popup]")
    await settled(popup)
    const box = (await popup.boundingBox())!
    expect([
      name,
      Math.round(box.x),
      Math.round(box.y),
      Math.round(box.width),
      Math.round(box.height),
    ]).toEqual([name, 0, barH, 1440, h])
    await page.keyboard.press("Escape")
    await expect(popup).toBeHidden()
    await expect(trigger).toBeFocused()
    await expectPhoneMenu(page, name)
  })

test("block hero-02 đến 06: chiều cao và vị trí tiêu đề đúng Figma, hàng đợi tệp xoá được", async ({
  page,
}) => {
  // [tên, desktop: cao section, đỉnh tiêu đề, trái tiêu đề; mobile: cao section] theo Figma (đã trừ thanh điều hướng).
  const cases: [string, number, number, number, number][] = [
    ["hero-02", 720, 171, 164, 845],
    ["hero-03", 800, 207, 100, 800],
    ["hero-04", 800, 145, 100, 912],
    ["hero-05", 800, 207, 100, 804],
    ["hero-06", 800, 194, 100, 834],
  ]
  for (const [name, secH, top, left, mobileH] of cases) {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    const section = page.locator("section").first()
    const h1 = page.getByRole("heading", { level: 1 })
    const s = (await section.boundingBox())!
    const h = (await h1.boundingBox())!
    expect([
      name,
      Math.round(s.height),
      Math.round(h.y - s.y),
      Math.round(h.x),
    ]).toEqual([name, secH, top, left])
    await page.setViewportSize({ width: 393, height: 812 })
    expect([name, Math.round((await section.boundingBox())!.height)]).toEqual([
      name,
      mobileH,
    ])
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth)
    ).toBe(393)
  }
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/hero-03")
  await ready(page)
  await expect(page.getByText("My Podcast - Episode 1.mp3")).toBeVisible()
  await page.getByRole("button", { name: /Episode 1\.mp3/ }).click()
  await expect(page.getByText("My Podcast - Episode 1.mp3")).toHaveCount(0)
})

test("block hero-07 đến 14: chiều cao và vị trí tiêu đề đúng Figma, hình minh hoạ ẩn khỏi trình đọc màn hình", async ({
  page,
}) => {
  // [tên, desktop: cao section, đỉnh tiêu đề, trái tiêu đề; mobile: cao section] theo Figma (đã trừ thanh điều hướng;
  // 08 và 10 mobile gồm cả khối logo bên dưới). hero-10 mobile dùng mô tả ngắn như desktop (FB-124) nên thấp hơn Figma 28.
  const cases: [string, number, number, number, number][] = [
    ["hero-07", 908, 96, 208, 778],
    ["hero-08", 790, 114, 100, 982],
    ["hero-09", 1020, 96, 208, 776],
    ["hero-10", 754, 96, 100, 1008],
    ["hero-11", 956, 144, 208, 888],
    ["hero-12", 868, 280, 100, 766],
    ["hero-13", 1020, 144, 208, 822],
    ["hero-14", 672, 182, 100, 794],
  ]
  for (const [name, secH, top, left, mobileH] of cases) {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    const section = page.locator("section").first()
    const h1 = page.getByRole("heading", { level: 1 })
    const s = (await section.boundingBox())!
    const h = (await h1.boundingBox())!
    expect([
      name,
      Math.round(s.height),
      Math.round(h.y - s.y),
      Math.round(h.x),
    ]).toEqual([name, secH, top, left])
    await expect(
      section
        .locator("[data-slot=screen-mockup], [data-slot=laptop-mockup]")
        .first()
    ).toHaveAttribute("aria-hidden", "true")
    await page.setViewportSize({ width: 393, height: 812 })
    expect([name, Math.round((await section.boundingBox())!.height)]).toEqual([
      name,
      mobileH,
    ])
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth)
    ).toBe(393)
  }
  // Dải logo: desktop nằm dưới chữ, mobile thành khối riêng; luôn chỉ một danh sách hiện.
  await page.goto("/view/hero-08")
  await expect(page.getByRole("list", { name: "Customers" })).toHaveCount(1)
  await page.setViewportSize({ width: 1440, height: 900 })
  await expect(page.getByRole("list", { name: "Customers" })).toHaveCount(1)
})

test("block hero-15 đến 18: chiều cao và vị trí tiêu đề đúng Figma, ô số điện thoại gửi được", async ({
  page,
}) => {
  // [tên, desktop: cao section, đỉnh tiêu đề, trái tiêu đề; mobile: cao section] theo Figma (đã trừ thanh điều hướng).
  const cases: [string, number, number, number, number][] = [
    ["hero-15", 832, 278, 100, 904],
    ["hero-16", 760, 203, 100, 844],
    ["hero-17", 672, 105, 100, 870],
    ["hero-18", 800, 143, 100, 982],
  ]
  for (const [name, secH, top, left, mobileH] of cases) {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    const section = page.locator("section").first()
    const h1 = page.getByRole("heading", { level: 1 })
    const s = (await section.boundingBox())!
    const h = (await h1.boundingBox())!
    expect([
      name,
      Math.round(s.height),
      Math.round(h.y - s.y),
      Math.round(h.x),
    ]).toEqual([name, secH, top, left])
    await page.setViewportSize({ width: 393, height: 812 })
    expect([name, Math.round((await section.boundingBox())!.height)]).toEqual([
      name,
      mobileH,
    ])
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth)
    ).toBe(393)
  }
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/hero-17")
  await ready(page)
  const phone = page.getByRole("textbox", { name: "Phone number" })
  await expect(phone).toHaveAttribute("placeholder", "+1 (555) 000-0000")
  await phone.fill("5550000000")
  await page.getByRole("button", { name: "Text me a link" }).click()
  await expect(page.getByRole("status")).toHaveText(
    "Thanks! We’ve sent you a download link."
  )
  await page.goto("/view/hero-15")
  const main = page.locator("section").first()
  await expect(main.getByRole("link", { name: "Demo" })).toBeVisible()
  await expect(main.getByRole("link", { name: "Sign up" })).toBeVisible()
})

test("block hero-19 đến 22: chiều cao và vị trí tiêu đề đúng Figma, ô email trên thẻ màu gửi được", async ({
  page,
}) => {
  // [tên, desktop: cao section, đỉnh tiêu đề, trái tiêu đề; mobile: cao section] theo Figma (đã trừ thanh điều hướng).
  const cases: [string, number, number, number, number][] = [
    ["hero-19", 1198, 128, 336, 858],
    ["hero-20", 768, 159, 164, 830],
    ["hero-21", 1218, 128, 336, 786],
    ["hero-22", 768, 114, 164, 786],
  ]
  for (const [name, secH, top, left, mobileH] of cases) {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    const section = page.locator("section").first()
    const h1 = page.getByRole("heading", { level: 1 })
    const s = (await section.boundingBox())!
    const h = (await h1.boundingBox())!
    expect([
      name,
      Math.round(s.height),
      Math.round(h.y - s.y),
      Math.round(h.x),
    ]).toEqual([name, secH, top, left])
    await page.setViewportSize({ width: 393, height: 812 })
    expect([name, Math.round((await section.boundingBox())!.height)]).toEqual([
      name,
      mobileH,
    ])
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth)
    ).toBe(393)
  }
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/hero-19")
  await ready(page)
  await expect(page.locator("[data-slot=chart-card]")).toHaveAttribute(
    "aria-hidden",
    "true"
  )
  await page.getByRole("textbox", { name: "Email" }).fill("a@b.co")
  await page.getByRole("button", { name: "Get started" }).click()
  await expect(page.getByRole("status")).toHaveText(
    "Thanks! We’ll be in touch shortly."
  )
})

test("block hero-23 đến 33: chiều cao và tiêu đề đúng Figma, thẻ đặt đúng chỗ và ẩn với trình đọc màn hình", async ({
  page,
}) => {
  // [tên, desktop: cao section, đỉnh tiêu đề, trái tiêu đề; mobile: cao section, đỉnh tiêu đề] theo Figma (đã trừ thanh điều hướng).
  const cases: [string, number, number, number, number, number][] = [
    ["hero-23", 940, 144, 208, 864, 108],
    ["hero-24", 800, 246, 100, 884, 108],
    ["hero-25", 976, 144, 208, 704, 108],
    ["hero-26", 720, 206, 100, 884, 108],
    ["hero-27", 926, 132, 336, 736, 96],
    ["hero-28", 982, 132, 336, 644, 96],
    ["hero-29", 720, 215, 100, 844, 96],
    ["hero-30", 1086, 96, 100, 1054, 64],
    ["hero-31", 720, 206, 100, 912, 108],
    ["hero-32", 1092, 96, 100, 868, 64],
    ["hero-33", 720, 176, 164, 914, 108],
  ]
  for (const [name, secH, top, left, mobileH, mobileTop] of cases) {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    const section = page.locator("section").first()
    const h1 = page.getByRole("heading", { level: 1 })
    const s = (await section.boundingBox())!
    const h = (await h1.boundingBox())!
    expect([
      name,
      Math.round(s.height),
      Math.round(h.y - s.y),
      Math.round(h.x),
    ]).toEqual([name, secH, top, left])
    await page.setViewportSize({ width: 393, height: 812 })
    const sm = (await section.boundingBox())!
    const hm = (await h1.boundingBox())!
    expect([name, Math.round(sm.height), Math.round(hm.y - sm.y)]).toEqual([
      name,
      mobileH,
      mobileTop,
    ])
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth)
    ).toBe(393)
  }
  // Thẻ trên cùng của 09 (Demi Wilkinson) đặt theo ma trận Figma: góc trên trái ở (237, 16) của khung 604 x 560.
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/hero-31")
  const stage = page.locator("[data-slot=hero-card-stage]")
  await expect(stage).toHaveAttribute("aria-hidden", "true")
  const box = (await stage.boundingBox())!
  expect([Math.round(box.width), Math.round(box.height)]).toEqual([604, 560])
  const corner = await page.evaluate(() => {
    const cards = [
      ...document.querySelectorAll<HTMLElement>(
        "[data-slot=hero-card-stage] [data-slot=credit-card]"
      ),
    ].filter((card) => card.offsetParent !== null)
    const stageBox = document
      .querySelector("[data-slot=hero-card-stage]")!
      .getBoundingClientRect()
    const top = cards[cards.length - 1]
    const m = new DOMMatrix(getComputedStyle(top).transform)
    const parent = top.parentElement!.getBoundingClientRect()
    return [
      cards.length,
      Math.round(parent.left + m.e - stageBox.left),
      Math.round(parent.top + m.f - stageBox.top),
    ]
  })
  expect(corner).toEqual([4, 237, 16])
  // Ô email của 08 gửi được.
  await page.goto("/view/hero-30")
  await ready(page)
  await page.getByRole("textbox", { name: "Email" }).fill("a@b.co")
  await page.getByRole("button", { name: "Get started" }).click()
  await expect(page.getByRole("status")).toHaveText(
    "Thanks! We’ll be in touch shortly."
  )
})

test("block hero-34, 35: chiều cao, tiêu đề và thẻ đăng ký đúng Figma, form gửi được", async ({
  page,
}) => {
  // [tên, desktop: cao section, đỉnh h1, đỉnh form, trái form; mobile: cao, đỉnh tiêu đề form] theo Figma (đã trừ thanh điều hướng).
  const cases: [string, number, number, number, number, number, number][] = [
    ["hero-34", 774, 193, 258, 940, 986, 430],
    ["hero-35", 878, 212, 306, 900, 1108, 552],
  ]
  for (const [name, secH, top, formTop, formLeft, mobileH, h2Top] of cases) {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    await ready(page)
    const section = page.locator("section").first()
    const s = (await section.boundingBox())!
    const h = (await page.getByRole("heading", { level: 1 }).boundingBox())!
    const f = (await page.locator("form").boundingBox())!
    expect([
      name,
      Math.round(s.height),
      Math.round(h.y - s.y),
      Math.round(f.y - s.y),
      Math.round(f.x),
    ]).toEqual([name, secH, top, formTop, formLeft])
    await page.setViewportSize({ width: 393, height: 812 })
    const sm = (await section.boundingBox())!
    const h2 = (await page
      .getByRole("heading", { level: 2, name: "Create an account" })
      .boundingBox())!
    expect([name, Math.round(sm.height), Math.round(h2.y - sm.y)]).toEqual([
      name,
      mobileH,
      h2Top,
    ])
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth)
    ).toBe(393)
  }
  const form = page.getByRole("form", { name: "Create an account" })
  await form.getByRole("textbox", { name: "Name" }).fill("Olivia Rhye")
  await form.getByRole("textbox", { name: "Email" }).fill("a@b.co")
  await form.getByRole("button", { name: "Get started" }).click()
  await expect(page.getByRole("status")).toHaveText(
    "Thanks! Check your inbox to finish signing up."
  )
})

test("block hero-36 đến 38: chiều cao, tiêu đề và mảng khối đúng Figma", async ({
  page,
}) => {
  // [tên, desktop: cao section, đỉnh h1, trái h1, [x, đỉnh, rộng, cao] khối; mobile: cao, đỉnh h1, đỉnh khối] theo Figma
  // (đã trừ thanh điều hướng).
  const cases: [
    string,
    number,
    number,
    number,
    number[],
    number,
    number,
    number,
  ][] = [
    ["hero-36", 900, 236, 100, [736, 64, 592, 740], 906, 64, 500],
    ["hero-37", 720, 150, 164, [720, 0, 720, 720], 950, 108, 544],
    ["hero-38", 932, 144, 208, [112, 532, 1216, 304], 950, 108, 544],
  ]
  const measure = () =>
    page.evaluate(() => {
      const s = document.querySelector("section")!.getBoundingClientRect()
      const h = document.querySelector("h1")!.getBoundingClientRect()
      const svg = [...document.querySelectorAll("section svg[viewBox]")]
        .map((e) => e.getBoundingClientRect())
        .filter((r) => r.width > 0)
        .at(-1)!
      return {
        height: Math.round(s.height),
        top: Math.round(h.y - s.y),
        left: Math.round(h.x),
        shapes: [svg.x, svg.y - s.y, svg.width, svg.height].map(Math.round),
      }
    })
  for (const [name, secH, top, left, shapes, mobileH, mTop, mShapes] of cases) {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    const d = await measure()
    expect([name, d.height, d.top, d.left, d.shapes]).toEqual([
      name,
      secH,
      top,
      left,
      shapes,
    ])
    await page.setViewportSize({ width: 393, height: 812 })
    const m = await measure()
    expect([name, m.height, m.top, m.shapes]).toEqual([
      name,
      mobileH,
      mTop,
      [16, mShapes, 361, 342],
    ])
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth)
    ).toBe(393)
  }
})

test("block hero-39, 40: chiều cao, tiêu đề, ô ảnh và gạch chân đúng Figma", async ({
  page,
}) => {
  const box = (selector: string) =>
    page.evaluate((sel) => {
      const s = document.querySelector("section")!.getBoundingClientRect()
      const r = document.querySelector(sel)!.getBoundingClientRect()
      return [r.x, r.y - s.y, r.width, r.height].map(Math.round)
    }, selector)
  for (const name of ["hero-39", "hero-40"]) {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    // Figma (đã trừ thanh điều hướng): section 1096, h1 tại (100, 96) rộng 1024 cao 144, ô ảnh 1240 x 516 tại đỉnh 484.
    expect(
      Math.round((await page.locator("section").first().boundingBox())!.height)
    ).toBe(1096)
    expect(await box("h1")).toEqual([100, 96, 1024, 144])
    expect(await box("section > div > div:last-child")).toEqual([
      100, 484, 1240, 516,
    ])
    await page.setViewportSize({ width: 393, height: 812 })
    expect(
      Math.round((await page.locator("section").first().boundingBox())!.height)
    ).toBe(848)
    expect(await box("section > div > div:last-child")).toEqual([
      16, 544, 361, 240,
    ])
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth)
    ).toBe(393)
  }
  // 02: gạch chân dưới chữ "experiences", đỉnh 142 (mobile) như Figma.
  const underline = await box("h1 svg")
  expect(underline[1]).toBe(142)
  expect(underline[3]).toBe(8)
})

test("block hero-41 đến 44: chiều cao, tiêu đề và hình đúng Figma", async ({
  page,
}) => {
  // [tên, desktop: cao section, [x, đỉnh, rộng, cao] hình; mobile: cao section, [x, đỉnh, rộng, cao] hình] theo Figma (đã trừ thanh
  // điều hướng). Video mobile của 01 theo 16:9 (Figma 194, FB-127).
  const cases: [string, number, number[], number, number[]][] = [
    ["hero-41", 1168, [240, 532, 960, 540], 839, [16, 572, 361, 203]],
    ["hero-42", 1168, [240, 532, 960, 540], 839, [16, 572, 361, 203]],
    ["hero-43", 1310, [208, 532, 1024, 682], 864, [26, 572, 342, 228]],
    ["hero-44", 948, [208, 532, 1024, 599], 838, [26, 572, 342, 200]],
  ]
  const measure = () =>
    page.evaluate(() => {
      const s = document.querySelector("section")!.getBoundingClientRect()
      const h = document.querySelector("h1")!.getBoundingClientRect()
      const media = [
        ...document.querySelectorAll(
          "section video, [data-slot=screen-mockup], [data-slot=laptop-mockup]"
        ),
      ]
        .map((e) => e.getBoundingClientRect())
        .find((r) => r.width > 0)!
      return {
        height: Math.round(s.height),
        heading: [h.x, h.y - s.y, h.height].map(Math.round),
        media: [media.x, media.y - s.y, media.width, media.height].map(
          Math.round
        ),
      }
    })
  for (const [name, secH, media, mobileH, mobileMedia] of cases) {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    const d = await measure()
    expect([name, d.height, d.heading, d.media]).toEqual([
      name,
      secH,
      [208, 144, 144],
      media,
    ])
    await page.setViewportSize({ width: 393, height: 812 })
    const m = await measure()
    expect([name, m.height, m.heading, m.media]).toEqual([
      name,
      mobileH,
      [16, 108, 132],
      mobileMedia,
    ])
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth)
    ).toBe(393)
  }
})

test("block content-02 đến 05: chiều cao và đoạn văn đúng Figma", async ({
  page,
  browserName,
}) => {
  // Firefox vẽ dấu chấm bằng phông riêng: mỗi mục danh sách cỡ chữ 18 cao thêm 0,5, ba mục là 1,5.
  const spare = browserName === "firefox" ? 2 : 0.5
  // [tên, cao desktop, cao mobile] theo Figma.
  const cases: [string, number, number][] = [
    ["content-02", 786, 1384],
    ["content-03", 844, 1404],
    ["content-04", 620, 1120],
    ["content-05", 454, 456],
  ]
  for (const [name, desktop, mobile] of cases) {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    const section = page.locator("section").first()
    // Ba dòng gạch đầu dòng của Figma là danh sách thật, trình đọc màn hình đếm được.
    await expect(section.getByRole("listitem")).toHaveCount(
      name === "content-05" ? 0 : 3
    )
    const { height } = (await section.boundingBox())!
    expect(
      Math.abs(height - desktop),
      `${name} cao ${height}, Figma ${desktop}`
    ).toBeLessThanOrEqual(spare)
    await page.setViewportSize({ width: 393, height: 812 })
    expect([name, Math.round((await section.boundingBox())!.height)]).toEqual([
      name,
      mobile,
    ])
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth)
    ).toBe(393)
  }
  // simple-02: đường kẻ trên đoạn văn trái, đoạn văn cách 32 như Figma.
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/content-02")
  const offset = await page.evaluate(() => {
    const line = document.querySelector("section .border-t")!
    return Math.round(
      line.querySelector("p")!.getBoundingClientRect().y -
        line.getBoundingClientRect().y
    )
  })
  expect(offset).toBe(32)
})

test("block content-06 đến 08: chiều cao, ảnh và nút đúng Figma", async ({
  page,
}) => {
  // [tên, desktop: cao, [x, đỉnh, rộng, cao] ảnh; mobile: cao, đỉnh ảnh, đỉnh nút primary] theo Figma.
  const cases: [string, number, number[], number, number, number][] = [
    ["content-06", 1020, [752, 364, 588, 560], 1318, 1014, 342],
    ["content-07", 882, [752, 96, 588, 640], 1560, 780, 1388],
    ["content-08", 862, [752, 104, 588, 654], 1248, 944, 788],
  ]
  const measure = () =>
    page.evaluate(() => {
      const s = document.querySelector("section")!.getBoundingClientRect()
      const image = [
        ...document.querySelectorAll("[aria-hidden=true].bg-tertiary, figure"),
      ]
        .map((e) => e.getBoundingClientRect())
        .find((r) => r.width > 0)!
      const buttons = [...document.querySelectorAll("section a")]
        .map((e) => e.getBoundingClientRect())
        .filter((r) => r.width > 0)
      return {
        height: Math.round(s.height),
        image: [image.x, image.y - s.y, image.width, image.height].map(
          Math.round
        ),
        primaryTop: Math.round(Math.min(...buttons.map((r) => r.y)) - s.y),
      }
    })
  for (const [name, h, image, mh, mImage, mButton] of cases) {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    const d = await measure()
    expect([name, d.height, d.image]).toEqual([name, h, image])
    await page.setViewportSize({ width: 393, height: 812 })
    const m = await measure()
    expect([name, m.height, m.image[1], m.primaryTop]).toEqual([
      name,
      mh,
      mImage,
      mButton,
    ])
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth)
    ).toBe(393)
  }
})

test("block content-09, 10: chiều cao từng mục và cuối bài đúng Figma", async ({
  page,
}) => {
  // [tên, desktop: cao, mục đầu, mục cuối; mobile: cao] theo Figma.
  const cases: [string, number, number[], number][] = [
    ["content-09", 4688, [120, 32, 98, 242, 580], 4856],
    ["content-10", 2454, [242, 98, 400, 98, 400], 3128],
  ]
  const measure = () =>
    page.evaluate(() => {
      const s = document.querySelector('[data-slot="content-rich-text"]')!
      const col = s.firstElementChild!.firstElementChild!
      return {
        height: Math.round(s.getBoundingClientRect().height),
        items: [...col.children].map((c) =>
          Math.round(c.getBoundingClientRect().height)
        ),
      }
    })
  for (const [name, h, first, mh] of cases) {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    const d = await measure()
    expect([name, d.height, d.items.slice(0, 5)]).toEqual([name, h, first])
    await page.setViewportSize({ width: 393, height: 812 })
    expect([name, (await measure()).height]).toEqual([name, mh])
  }
  // rich-text-01: cuối bài là tác giả và nút chia sẻ cao 72 (đệm trên 24).
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/content-09")
  await expect(page.getByText("Product Designer, Layers")).toBeVisible()
  await expect(page.getByRole("button", { name: "Copy link" })).toBeVisible()
})

test("block press-01: chiều cao, cỡ logo và màu theo theme đúng Figma", async ({
  page,
}) => {
  // Figma Press mentions section: desktop 288 (logo 40 một hàng ở đỉnh 152), mobile 480 (logo 36 xếp dọc cách 16).
  for (const [w, h, tops, logo] of [
    [1440, 288, [152, 152], 40],
    [393, 480, [120, 172], 36],
  ] as const) {
    await page.setViewportSize({ width: w, height: 900 })
    await page.goto("/view/press-01")
    const d = await page.evaluate(() =>
      [
        ...document.querySelectorAll('[data-slot="press-mentions-section"]'),
      ].map((s) => {
        const sr = s.getBoundingClientRect()
        const logos = [...s.querySelectorAll("li svg")].map((e) =>
          e.getBoundingClientRect()
        )
        return {
          height: Math.round(sr.height),
          tops: logos.slice(0, 2).map((r) => Math.round(r.y - sr.y)),
          heights: [...new Set(logos.map((r) => Math.round(r.height)))],
        }
      })
    )
    for (const s of d) expect(s).toEqual({ height: h, tops, heights: [logo] })
  }
  // Nền sáng giữ màu của từng logo, nền brand thì mọi logo một màu.
  const paints = await page.evaluate(() =>
    [
      ...document.querySelectorAll('[data-slot="press-mentions-section"]'),
    ].map(
      (s) =>
        new Set(
          [...s.querySelectorAll("li svg :is(path, rect)")].map(
            (e) => getComputedStyle(e).fill
          )
        ).size
    )
  )
  expect(paints[0]).toBeGreaterThan(2)
  expect(paints[1]).toBe(1)
})

test("block contact-21 đến 23: đầu trang Liên hệ cao đúng Figma", async ({
  page,
}) => {
  // [tên, desktop: header, phần dưới; mobile: header, phần dưới] theo Figma Contact page header.
  // contact-22 mobile: thẻ Visit us giữ địa chỉ hai dòng như contact-06, cao hơn Figma 24.
  const cases: [string, number[], number[]][] = [
    ["contact-21", [342, 264], [292, 600]],
    ["contact-22", [342, 386], [292, 1120]],
    ["contact-23", [342, 686], [276, 748]],
  ]
  const measure = () =>
    page.evaluate(() =>
      [
        ...document.querySelector('[data-slot="contact-page-header"]')!
          .children,
      ].map((c) => Math.round(c.getBoundingClientRect().height))
    )
  for (const [name, desktop, mobile] of cases) {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    expect([name, await measure()]).toEqual([name, desktop])
    await page.setViewportSize({ width: 393, height: 812 })
    expect([name, await measure()]).toEqual([name, mobile])
  }
  // Tiêu đề trang là h1 (Header section); form rộng 480 ở desktop.
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/contact-23")
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Get in touch"
  )
  const form = await page.locator("form").boundingBox()
  expect(Math.round(form!.width)).toBe(480)
})

test("block contact-24 đến 26: đầu trang Liên hệ hai nửa đúng Figma", async ({
  page,
}) => {
  // [tên, desktop: cao, [x, đỉnh] h1, [x, đỉnh, rộng, cao] ảnh hoặc bản đồ; mobile: cao] theo Figma.
  // contact-25 mobile: Figma có thêm ô đồng ý mà bản desktop không có, cao hơn code 48 (FB-138).
  const cases: [string, number, number[], number[], number][] = [
    ["contact-24", 960, [170, 98], [752, 64, 588, 800], 976],
    ["contact-25", 1060, [856, 96], [0, 0, 720, 1060], 1092],
    ["contact-26", 960, [136, 104], [720, 0, 720, 960], 976],
  ]
  const measure = () =>
    page.evaluate(() => {
      const s = document.querySelector('[data-slot="contact-page-header"]')!
      const sr = s.getBoundingClientRect()
      const h = s.querySelector("h1")!.getBoundingClientRect()
      const m = s
        .querySelector('[aria-hidden="true"].bg-tertiary, [role="img"]')!
        .getBoundingClientRect()
      return {
        height: Math.round(sr.height),
        h1: [h.x, h.y - sr.y].map(Math.round),
        media: [m.x, m.y - sr.y, m.width, m.height].map(Math.round),
      }
    })
  for (const [name, h, h1, media, mh] of cases) {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    expect([name, await measure()]).toEqual([name, { height: h, h1, media }])
    await page.setViewportSize({ width: 393, height: 812 })
    const m = await measure()
    // Mobile: ảnh, bản đồ ẩn như Figma.
    expect([name, m.height, m.media[2]]).toEqual([name, mh, 0])
  }
})

test("block contact-27, 28: đầu trang Liên hệ có bản đồ đúng Figma", async ({
  page,
}) => {
  // [tên, desktop: [header, phần dưới], [x, đỉnh, rộng, cao] bản đồ; mobile: [header, phần dưới]] theo Figma.
  const cases: [string, number[], number[], number[]][] = [
    ["contact-27", [342, 696], [100, 342, 1240, 400], [276, 896]],
    ["contact-28", [342, 748], [208, 342, 1024, 488], [320, 1114]],
  ]
  const measure = () =>
    page.evaluate(() => {
      const s = document.querySelector('[data-slot="contact-page-header"]')!
      const sr = s.getBoundingClientRect()
      const m = s
        .querySelector('[role="img"], [role="group"]')!
        .getBoundingClientRect()
      return {
        parts: [...s.children].map((c) =>
          Math.round(c.getBoundingClientRect().height)
        ),
        map: [m.x, m.y - sr.y, m.width, m.height].map(Math.round),
      }
    })
  for (const [name, parts, map, mobile] of cases) {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/view/${name}`)
    expect([name, await measure()]).toEqual([name, { parts, map }])
    await page.setViewportSize({ width: 393, height: 812 })
    expect([name, (await measure()).parts]).toEqual([name, mobile])
  }
})

test("block email-template-01 đến 10: cao từng phần đúng Figma", async ({
  page,
}) => {
  // [tên, [cả email, đầu, thân, chân]] theo Figma Email template (rộng 640).
  const cases: [string, number[]][] = [
    ["email-template-01", [772, 136, 376, 196]],
    ["email-template-03", [746, 80, 406, 196]],
    ["email-template-04", [604, 80, 264, 196]],
    ["email-template-05", [1516, 80, 1176, 196]],
    ["email-template-02", [1140, 80, 800, 196]],
    ["email-template-06", [1109, 80, 625, 340]],
    ["email-template-07", [909, 80, 569, 196]],
    ["email-template-09", [1061, 80, 657, 260]],
    ["email-template-08", [1236, 80, 736, 356]],
    ["email-template-10", [1160, 80, 756, 260]],
  ]
  await page.setViewportSize({ width: 1440, height: 900 })
  for (const [name, heights] of cases) {
    await page.goto(`/view/${name}`)
    const d = await page.evaluate(() => {
      const s = document.querySelector('[data-slot="email-template"]')!
      return [s, ...s.children].map((c) =>
        Math.round(c.getBoundingClientRect().height)
      )
    })
    expect([name, d]).toEqual([name, heights])
  }
  // Mã xác minh đọc được như một nhóm có nhãn.
  await page.goto("/view/email-template-03")
  await expect(
    page.getByRole("group", { name: "Verification code 3066" })
  ).toBeVisible()
})

test("block faq-02: mục đang mở có nền, mục đóng không nền", async ({
  page,
}) => {
  await page.goto("/view/faq-02")
  const items = page
    .locator("[data-slot=faq-cards]")
    .first()
    .locator("h3")
    .locator("..")
  const bg = (i: number) =>
    items.nth(i).evaluate((e) => getComputedStyle(e).backgroundColor)
  expect(await bg(0)).not.toBe("rgba(0, 0, 0, 0)")
  expect(await bg(1)).toBe("rgba(0, 0, 0, 0)")
})

test("block pricing-09 đến 13: đầu trang bảng giá, số đo Figma Pricing page header", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  // [block, cao trang, cao Header section, rộng x cao thẻ] đo trong Figma 1393:7528.
  const cases: [string, number, number, number, number][] = [
    ["09", 1032, 342, 392, 594],
    ["10", 1008, 342, 392, 570],
    ["11", 1048, 438, 392, 514],
    ["12", 1230, 442, 392, 692],
    ["13", 1112, 422, 392, 594],
  ]
  for (const [n, h, head, w, ch] of cases) {
    await page.goto(`/view/pricing-${n}`)
    const root = page.locator('[data-slot="pricing-page-header"]')
    expect(Math.round((await root.boundingBox())!.height), `pricing-${n}`).toBe(
      h
    )
    expect(
      Math.round((await root.locator("section").first().boundingBox())!.height)
    ).toBe(head)
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1)
    const card = await root.locator("ul > li").first().boundingBox()
    expect(
      [Math.round(card!.width), Math.round(card!.height)],
      `pricing-${n} thẻ`
    ).toEqual([w, ch])
  }
})

test("block pricing-12, 13: Tabs và Switch đổi giá", async ({ page }) => {
  await page.goto("/view/pricing-12")
  await ready(page)
  await expect(page.getByText("$10", { exact: true })).toBeVisible()
  await expect(async () => {
    await page.getByRole("tab", { name: "Annual billing" }).click()
    await expect(page.getByText("$8", { exact: true })).toBeVisible({
      timeout: 1000,
    })
  }).toPass()

  await page.goto("/view/pricing-13")
  await ready(page)
  await expect(page.getByText("$10/mth")).toBeVisible()
  const sw = page.getByRole("switch", { name: "Annual billing" })
  await expect(sw).toBeChecked()
  await expect(async () => {
    await sw.click()
    await expect(page.getByText("$12/mth")).toBeVisible({ timeout: 1000 })
  }).toPass()
  await expect(page.getByText("Billed monthly.").first()).toBeVisible()
})

test("block pricing-14 đến 19: thẻ gói kiểu mới, số đo Figma Pricing page header", async ({
  page,
}) => {
  // [block, cao trang desktop, cao trang mobile, rộng x cao thẻ đầu desktop, cao thẻ đầu mobile] đo trong Figma 1393:7528.
  const cases: [string, number, number, number, number, number][] = [
    ["14", 1123, 2279, 392, 589, 565],
    ["15", 1108, 2082, 392, 562, 538],
    ["16", 1064, 2014, 392, 562, 530],
    ["17", 1099, 2119, 413, 589, 565],
    ["18", 948, 1902, 392, 510, 486],
    ["19", 1068, 2070, 392, 574, 542],
  ]
  for (const [w, mobile] of [
    [1440, false],
    [393, true],
  ] as const) {
    await page.setViewportSize({ width: w, height: 900 })
    for (const [n, hd, hm, cw, chd, chm] of cases) {
      await page.goto(`/view/pricing-${n}`)
      const root = page.locator('[data-slot="pricing-page-cards"]')
      expect(
        Math.round((await root.boundingBox())!.height),
        `pricing-${n} ${w}`
      ).toBe(mobile ? hm : hd)
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1)
      const card = await root.locator("ul > li").first().boundingBox()
      expect(
        mobile
          ? Math.round(card!.height)
          : [Math.round(card!.width), Math.round(card!.height)],
        `pricing-${n} thẻ ${w}`
      ).toEqual(mobile ? chm : [cw, chd])
    }
  }
  // simple-banner: thẻ phổ biến có dải "Most popular plan", cao hơn 44px.
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/pricing-15")
  const cards = page
    .locator('[data-slot="pricing-page-cards"] ul')
    .first()
    .locator(":scope > li")
  expect(Math.round((await cards.nth(1).boundingBox())!.height)).toBe(606)
  await expect(cards.nth(1).getByText("Most popular plan")).toBeVisible()
})

test("block pricing-15: Tabs đổi giá theo năm", async ({ page }) => {
  await page.goto("/view/pricing-15")
  await ready(page)
  await expect(page.getByText("$10/mth")).toBeVisible()
  await expect(async () => {
    await page.getByRole("tab", { name: "Annual billing" }).click()
    await expect(page.getByText("$8/mth")).toBeVisible({ timeout: 1000 })
  }).toPass()
})

test("block pricing-20: bảng so sánh có thanh trượt người dùng, số đo Figma large-table-02", async ({
  page,
}) => {
  // Figma 1356:194790 (desktop 2448) và 1356:194816 (mobile 5214; code giữ Tabs ở mobile nên cao hơn 84).
  for (const [w, h] of [
    [1440, 2448],
    [393, 5298],
  ] as const) {
    await page.setViewportSize({ width: w, height: 900 })
    await page.goto("/view/pricing-20")
    const root = page.locator('[data-slot="pricing-users-table"]')
    expect(Math.round((await root.boundingBox())!.height), `${w}`).toBe(h)
  }
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/view/pricing-20")
  await ready(page)
  const table = page.getByRole("table", { name: "Compare plans" })
  // Đầu cột gồm hai hàng: tên gói (đứng riêng trong thead để lặp lại ở mỗi tờ khi in) và giá.
  const names = (await table.locator("thead").boundingBox())!.height
  const prices = (await table.getByRole("row").nth(1).boundingBox())!.height
  expect(Math.round(names + prices)).toBe(334)
  await expect(table.getByRole("columnheader")).toHaveText([
    "Basic plan",
    "Business plan",
    "Enterprise plan",
  ])
  await expect(table.getByRole("row")).toHaveCount(2 + 6 + 1 + 8 + 1 + 4 + 1)
  // Tiêu đề nhóm trải cả hàng, các cột gói không còn icon lẻ.
  const groups = table.locator('th[scope="rowgroup"]')
  await expect(groups).toHaveCount(2)
  await expect(groups.first()).toHaveAttribute("colspan", "4")

  const slider = page.getByRole("slider", { name: "Number of users" })
  await expect(slider).toHaveAttribute("aria-valuetext", "12 users")
  await expect(page.getByText("12 users", { exact: true })).toBeVisible()
  await expect(async () => {
    await slider.focus()
    await page.keyboard.press("ArrowRight")
    await expect(slider).toHaveAttribute("aria-valuetext", "13 users", {
      timeout: 1000,
    })
  }).toPass()
  await expect(page.getByText("13 users", { exact: true })).toBeVisible()

  await expect(table.getByText("$20/mth")).toBeVisible()
  await expect(async () => {
    await page.getByRole("tab", { name: "Annual billing" }).click()
    await expect(table.getByText("$16/mth")).toBeVisible({ timeout: 1000 })
  }).toPass()
})

test("block blog: bấm trúng ảnh tác giả trong thẻ vẫn mở bài viết", async ({
  page,
}) => {
  for (const name of ["blog-01", "blog-03", "blog-13", "blog-20"]) {
    await page.goto(`/view/${name}`)
    const avatars = page.locator("article [data-slot=avatar]:visible")
    await expect(avatars.first()).toBeVisible()
    // Liên kết của bài phủ cả thẻ: điểm giữa ảnh tác giả phải trúng liên kết đó.
    const covered = await avatars.evaluateAll((nodes) =>
      nodes.map((node) => {
        node.scrollIntoView({ block: "center" })
        const box = node.getBoundingClientRect()
        const hit = document.elementFromPoint(
          box.x + box.width / 2,
          box.y + box.height / 2
        )
        return hit?.closest("a") ? "link" : "avatar"
      })
    )
    expect(new Set(covered), name).toEqual(new Set(["link"]))
  }
})

// Logo và dòng chân trang của các trang này đặt nổi ở góc, form canh giữa theo chiều cao. Laptop 1366 x 768 chỉ còn khoảng 620 px cho trang.
test("trang đăng nhập, đăng ký: cửa sổ thấp thì form không nằm dưới logo, chân trang, không sát mép trên", async ({
  page,
}) => {
  test.slow()
  await page.setViewportSize({ width: 1366, height: 600 })
  const wrong: string[] = []
  for (const { name } of BLOCKS) {
    if (!/^(log-in|sign-up)-\d+$/.test(name)) continue
    await page.goto(`/view/${name}`)
    const found = await page.evaluate(() => {
      const main = document.querySelector("main")!
      let column: Element = main.querySelector("form")!
      while (!column.querySelector("h1")) column = column.parentElement!
      const form = column.getBoundingClientRect()
      const corners = [...main.querySelectorAll("*")].filter(
        (el) =>
          getComputedStyle(el).position === "absolute" &&
          el.checkVisibility() &&
          /Healing UI/.test(el.textContent) &&
          !el.contains(column)
      )
      const covering = corners
        .flatMap((corner) =>
          corner.children.length ? [...corner.children] : corner
        )
        .filter((part) => {
          const box = part.getBoundingClientRect()
          return (
            box.right > form.left &&
            box.left < form.right &&
            box.bottom > form.top &&
            box.top < form.bottom
          )
        })
        .map((part) => part.textContent)
      return [...covering, ...(form.top < 24 ? [`sát mép ${form.top}`] : [])]
    })
    if (found.length) wrong.push(`${name}: ${found.join(", ")}`)
  }
  expect(wrong).toEqual([])
})
