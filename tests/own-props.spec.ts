import { expect, test, type Page } from "@playwright/test"

import { ready } from "./hydrated"
import { inFullView } from "./full-view"
import { clickItem } from "./settled"

// Nơi dùng truyền ref, sự kiện, style vào component: component vẫn chạy đủ, ref trỏ đúng phần tử, sự kiện của nơi dùng được gọi
// và chặn được bằng preventDefault() (trang /review/own-props). Luật own-props của check:rules bắt lỗi này lúc viết mã.

type Lab = {
  refs: Record<string, HTMLElement | null>
  calls: Record<string, number>
  stop: string
  rename: (title: string) => void
}
type LabWindow = Window & { lab: Lab }

const at = (page: Page, name: string) => page.locator(`[data-case="${name}"]`)

/** Thuộc tính của phần tử mà ref đang trỏ; null khi ref trống hoặc phần tử đã rời trang. */
const held = (page: Page, name: string, attribute = "data-slot") =>
  page.evaluate(
    ([key, attr]) => {
      const el = (window as unknown as LabWindow).lab.refs[key]
      return el?.isConnected ? el.getAttribute(attr) : null
    },
    [name, attribute] as const
  )

const called = (page: Page, name: string) =>
  page.evaluate(
    (key) => (window as unknown as LabWindow).lab.calls[key] ?? 0,
    name
  )

/** Từ giờ sự kiện này của nơi dùng gọi preventDefault(). */
const stop = (page: Page, name: string) =>
  page.evaluate((key) => {
    ;(window as unknown as LabWindow).lab.stop = key
  }, name)

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto("/review/own-props")
  await ready(page)
  // Máy bận thì React gắn sự kiện muộn hơn lúc mạng yên.
  await page.waitForFunction(() => "lab" in window)
})

test("own props: Audio waveform vẫn đo bề ngang, Field vẫn ẩn gợi ý khi có lỗi", async ({
  page,
}) => {
  expect(await held(page, "waveform")).toBe("audio-waveform")
  const waves = at(page, "waveform").locator("[data-slot=audio-waveform]")
  const bars = await waves.nth(1).locator("> span").count()
  expect(bars).toBeGreaterThan(48)
  await expect(waves.first().locator("> span")).toHaveCount(bars)

  expect(await held(page, "field-error")).toBe("field-error")
  await expect(page.getByText("Enter a full email.")).toBeVisible()
  await expect(page.getByText("We never share it.")).toHaveCount(0)
})

test("field error: không truyền chữ thì hiện thông báo của trình duyệt hoặc của máy chủ", async ({
  page,
}) => {
  const website = page.getByRole("textbox", { name: "Website" })
  await website.fill("healing")
  await website.blur()
  const browser = page.getByTestId("browser-error")
  await expect(browser).not.toHaveText("")
  await expect(browser.locator("svg")).toHaveCount(0)
  await website.fill("https://example.com")
  await website.blur()
  await expect(browser).toHaveCount(0)

  // Lỗi của Form (máy chủ trả về) theo name; render nhận trạng thái như Base UI.
  const server = page.getByTestId("server-error")
  await expect(server).toHaveText("This name is taken.")
  await expect(server.locator("svg")).toHaveCount(1)
  await expect(server).toHaveAttribute("data-valid-state", "false")
  expect(await server.evaluate((el) => el.tagName)).toBe("P")
  await expect(
    page.getByRole("textbox", { name: "Username" })
  ).toHaveAccessibleDescription("This name is taken.")
})

test("log in, sign up: form nhận onSubmit hoặc action, không tải lại trang", async ({
  page,
}) => {
  for (const [block, submit] of [
    ["login", "Sign in"],
    ["signup", "Get started"],
  ])
    for (const [form, prop] of [
      ["Handler", "onSubmit"],
      ["Action", "action"],
    ]) {
      const root = at(page, block).getByRole("form", { name: form })
      if (block === "signup")
        await root.getByRole("textbox", { name: "Name" }).fill("Linh Hoang")
      await root
        .getByRole("textbox", { name: "Email" })
        .fill("linh@example.com")
      await root.getByLabel("Password", { exact: true }).fill("secret-password")
      await root.getByRole("button", { name: submit, exact: true }).click()
      await expect
        .poll(() => called(page, `${block}.${prop}`), `${block} ${prop}`)
        .toBe(1)
    }
  expect(new URL(page.url()).search).toBe("")
})

test("own props: Calendar qua tháng vẫn giữ focus, Tree view vẫn đi bằng mũi tên", async ({
  page,
}) => {
  await at(page, "calendar")
    .getByRole("button", { name: "Wednesday, October 28, 2026" })
    .focus()
  await page.keyboard.press("ArrowDown")
  await expect(
    page.getByRole("button", { name: "Wednesday, November 4, 2026" })
  ).toBeFocused()
  expect(await held(page, "calendar")).toBe("calendar")

  const items = at(page, "tree-view").getByRole("treeitem")
  await items.first().focus()
  await page.keyboard.press("ArrowDown")
  const app = page.getByRole("treeitem", { name: "app.tsx" })
  await expect(app).toBeFocused()
  expect(await held(page, "tree", "role")).toBe("tree")

  // Sự kiện của nơi dùng vẫn được gọi, chặn được phím; id và style của mục không làm mất bậc thụt lề.
  await expect(app).toHaveAttribute("id", "own-item")
  await expect(app).toHaveCSS("margin-top", "4px")
  await expect(app.locator("[data-slot=tree-view-row]")).toHaveCSS(
    "padding-left",
    "32px"
  )
  expect(await called(page, "tree.onKeyDown")).toBe(1)
  expect(await called(page, "tree.onFocus")).toBe(2)
  expect(await called(page, "tree.onBlur")).toBe(1)
  expect(await called(page, "item.onFocus")).toBe(1)
  await stop(page, "tree.onKeyDown")
  await page.keyboard.press("ArrowUp")
  await expect(app).toBeFocused()
  await stop(page, "item.onClick")
  await app.click()
  expect(await called(page, "item.onClick")).toBe(1)
  await expect(app).toHaveAttribute("aria-selected", "false")
})

test("own props: biểu đồ nhận chuột, phím; nơi dùng chặn được phím", async ({
  page,
}) => {
  const chart = at(page, "chart-marks").getByRole("application")
  await chart.locator("[data-mark=a]").hover()
  await expect(page.getByText("First mark").last()).toBeVisible()
  expect(await called(page, "marks.onPointerMove")).toBeGreaterThan(0)
  await page.mouse.move(5, 5)
  await expect(chart.locator("[data-active]")).toHaveCount(0)
  expect(await called(page, "marks.onPointerLeave")).toBe(1)

  await chart.focus()
  await page.keyboard.press("ArrowRight")
  await expect(chart.locator("[data-active=key]")).toHaveCount(1)
  expect(await called(page, "marks.onKeyDown")).toBe(1)
  const active = await chart
    .locator("[data-active=key]")
    .getAttribute("data-mark")
  await stop(page, "marks.onKeyDown")
  await page.keyboard.press(active === "a" ? "ArrowRight" : "ArrowLeft")
  await expect(chart.locator("[data-active=key]")).toHaveAttribute(
    "data-mark",
    active!
  )
  await chart.blur()
  await expect(chart.locator("[data-active]")).toHaveCount(0)
  expect(await called(page, "marks.onBlur")).toBeGreaterThan(0)
  expect(await held(page, "marks", "role")).toBe("application")
})

test("own props: Prompt input gửi bằng Enter, nút Gửi và nút Dừng gọi cả onClick", async ({
  page,
}) => {
  const box = page.getByRole("textbox", { name: "Ask", exact: true })
  await box.fill("Hello")
  await box.press("Enter")
  await expect.poll(() => called(page, "prompt.submit")).toBe(1)
  expect(await held(page, "prompt")).toBe("prompt-input")
  await box.fill("Again")
  await at(page, "prompt-input").getByRole("button", { name: "Send" }).click()
  expect(await called(page, "prompt.submit")).toBe(2)
  expect(await called(page, "send.onClick")).toBe(1)

  await at(page, "prompt-input").getByRole("button", { name: "Stop" }).click()
  expect(await called(page, "stop.onClick")).toBe(1)
  expect(await called(page, "stop.onStop")).toBe(1)
  expect(await called(page, "streaming.submit")).toBe(0)
})

test("own props: Questionnaire sang câu mới thì focus vào câu hỏi", async ({
  page,
}) => {
  const root = at(page, "questionnaire")
  await root.getByRole("radio", { name: "Book" }).click()
  await root.getByRole("button", { name: "Next" }).click()
  await expect(
    root.getByRole("heading", { name: "Who is on the team?" })
  ).toBeFocused()
  expect(await held(page, "questionnaire")).toBe("questionnaire")
})

test("own props: Resizable kéo được bằng chuột", async ({ page }) => {
  const handle = at(page, "resizable").getByRole("separator")
  await handle.scrollIntoViewIfNeeded()
  const before = Number(await handle.getAttribute("aria-valuenow"))
  const box = (await handle.boundingBox())!
  await page.mouse.move(box.x + box.width / 2, box.y + 10)
  await page.mouse.down()
  await page.mouse.move(box.x + box.width / 2 + 72, box.y + 10, { steps: 4 })
  await page.mouse.up()
  await expect
    .poll(async () => Number(await handle.getAttribute("aria-valuenow")))
    .toBeGreaterThan(before + 10)
  expect(await held(page, "resizable")).toBe("resizable-panel-group")
})

test("own props: Search bar xoá chữ thì focus về ô, Tag input xoá thẻ cuối cũng vậy", async ({
  page,
}) => {
  const search = at(page, "search-bar").getByRole("searchbox")
  await search.fill("tabs")
  await at(page, "search-bar").getByRole("button", { name: "Clear" }).click()
  await expect(search).toHaveValue("")
  await expect(search).toBeFocused()
  expect(await held(page, "search", "type")).toBe("search")

  const tags = at(page, "tag-input")
  await tags.getByRole("button", { name: "Remove Design" }).click()
  await tags.getByRole("button", { name: "Remove Research" }).click()
  await expect(tags.getByRole("textbox")).toBeFocused()
  // Đổi layout là một ô nhập mới: ref phải theo.
  await tags.getByRole("button", { name: "Toggle layout" }).click()
  expect(await held(page, "tag-input", "aria-label")).toBe("Labels")
})

test("own props: Tabs có nút cuộn, đổi tab bằng ô chọn trên điện thoại", async ({
  page,
}) => {
  const root = at(page, "tabs")
  expect(await held(page, "tabs")).toBe("tabs")
  await root.getByRole("button", { name: "Toggle scroll buttons" }).click()
  const list = root.getByRole("tablist")
  const right = root.getByRole("button", { name: "Scroll right" })
  await expect(right).toBeVisible()
  await right.click()
  await expect
    .poll(() => list.evaluate((el) => el.scrollLeft))
    .toBeGreaterThan(50)
  // Bật nút cuộn là một hàng tab mới: ref phải theo.
  expect(await held(page, "tabs-list")).toBe("tabs-list")
  // Hàng mới cũng phải cuộn tới tab đang chọn: bỏ rồi bật lại nút cuộn khi đang ở tab cuối.
  await right.click()
  const last = root.getByRole("tab", { name: "Section 9" })
  await last.click()
  for (const buttons of [0, 1]) {
    await root.getByRole("button", { name: "Toggle scroll buttons" }).click()
    await expect(right).toHaveCount(buttons)
    // Vị trí cuộn là số nguyên, bề rộng tab có phần lẻ: thiếu chưa tới 1 px vẫn là thấy đủ.
    await inFullView(last)
  }

  await page.setViewportSize({ width: 393, height: 852 })
  await root.getByRole("combobox", { name: "Sections" }).click()
  await clickItem(page.getByRole("option", { name: "Section 5" }))
  await expect(root.getByText("Panel 5")).toBeVisible()
})

test("own props: Video player đổi trạng thái và gọi sự kiện của nơi dùng", async ({
  page,
}) => {
  const root = at(page, "video-player")
  const video = root.locator("video")
  const fire = (type: string) => video.dispatchEvent(type)
  await expect(root.getByRole("button", { name: "Pause" })).toHaveCount(0)
  await fire("play")
  await expect(root.getByRole("button", { name: "Pause" })).toHaveCount(1)
  await fire("pause")
  await expect(root.getByRole("button", { name: "Pause" })).toHaveCount(0)
  await video.evaluate((el: HTMLVideoElement) => {
    el.muted = true
  })
  await expect(root.getByRole("button", { name: "Unmute" })).toBeVisible()
  await fire("ratechange")
  await fire("seeked")
  await fire("play")
  await expect(root.getByRole("button", { name: "Pause" })).toHaveCount(1)
  await fire("emptied")
  await expect(root.getByRole("button", { name: "Pause" })).toHaveCount(0)
  expect(await called(page, "video.onRateChange")).toBeGreaterThan(0)
  expect(await called(page, "video.onEmptied")).toBeGreaterThan(0)
  for (const [event, times] of [
    ["onPlay", 2],
    ["onPause", 1],
    ["onSeeked", 1],
  ] as const)
    expect(await called(page, `video.${event}`), event).toBe(times)
  expect(await called(page, "video.onVolumeChange")).toBeGreaterThan(0)
  expect(await held(page, "video", "data-slot")).toBe(
    await video.getAttribute("data-slot")
  )

  // Bấm vào hình là phát; nơi dùng chặn được.
  await page.evaluate(() => {
    HTMLMediaElement.prototype.play = function () {
      const { calls } = (window as unknown as LabWindow).lab
      calls.play = (calls.play ?? 0) + 1
      return Promise.resolve()
    }
  })
  await video.click({ position: { x: 16, y: 16 } })
  expect(await called(page, "play")).toBe(1)
  await stop(page, "video.onClick")
  await video.click({ position: { x: 16, y: 16 } })
  expect(await called(page, "video.onClick")).toBe(2)
  expect(await called(page, "play")).toBe(1)
})

test("own props: Wheel picker nghe phím, kéo; nơi dùng chặn được phím", async ({
  page,
}) => {
  const column = at(page, "wheel-picker").getByRole("spinbutton")
  await column.focus()
  await page.keyboard.press("ArrowDown")
  await expect(column).toHaveAttribute("aria-valuetext", "6")
  await stop(page, "wheel.onKeyDown")
  await page.keyboard.press("ArrowDown")
  await expect(column).toHaveAttribute("aria-valuetext", "6")
  expect(await called(page, "wheel.onKeyDown")).toBe(2)

  // Cột còn đang trượt mà bấm vào thì nó đứng lại ở giữa đường, kéo xong lệch một hàng.
  await expect(column.locator("[style*=transform]")).toHaveCount(0)
  const box = (await column.boundingBox())!
  const x = box.x + box.width / 2
  await page.mouse.move(x, box.y + 80)
  await page.mouse.down()
  await page.mouse.move(x, box.y + 16, { steps: 4 })
  // Cột tính đà theo 100 ms cuối: đứng tay lâu hơn thế rồi mới buông, không thì cột trôi tiếp tới cuối danh sách.
  await page.waitForTimeout(120)
  await page.mouse.up()
  await expect(column).toHaveAttribute("aria-valuetext", "8")
  expect(await called(page, "wheel.onPointerDown")).toBe(1)
  expect(await called(page, "wheel.onPointerMove")).toBeGreaterThan(0)
  expect(await called(page, "wheel.onPointerUp")).toBe(1)
  expect(await held(page, "wheel")).toBe("wheel-picker-column")
})

test("own props: Rating, Editable heading, File upload giữ trạng thái riêng", async ({
  page,
}) => {
  const rating = at(page, "rating")
  const filled = rating.locator("svg.text-fg-rating")
  await rating.getByRole("radio", { name: "4 stars" }).hover()
  await expect(filled).toHaveCount(4)
  await page.mouse.move(5, 5)
  await expect(filled).toHaveCount(1)
  expect(await called(page, "rating.onMouseLeave")).toBe(1)

  const heading = page.getByRole("textbox", { name: "Title" })
  await heading.fill("My draft")
  await page.evaluate(() =>
    (window as unknown as LabWindow).lab.rename("From outside")
  )
  await expect(heading).toHaveValue("My draft")
  await heading.press("Enter")
  await expect.poll(() => called(page, "heading.save")).toBe(1)
  expect(await called(page, "heading.onFocus")).toBeGreaterThan(0)

  const drop = page.locator("[data-slot=file-upload-dropzone]")
  await drop.dispatchEvent("dragenter")
  await expect(drop).toHaveAttribute("data-dragover", "true")
  await drop.dispatchEvent("dragleave")
  await expect(drop).not.toHaveAttribute("data-dragover", "true")
  expect(await called(page, "drop.onDragEnter")).toBe(1)
  expect(await called(page, "drop.onDragLeave")).toBe(1)
})

test("own props: Meter theo bề rộng của className, Social button giữ màu hãng khi có style", async ({
  page,
}) => {
  const root = at(page, "style")
  await expect(root.getByRole("meter")).toHaveCSS("width", "376px")
  const facebook = root.getByRole("button", { name: "Sign in with Facebook" })
  await expect(facebook).toHaveCSS("margin-top", "8px")
  expect(
    await facebook.evaluate((el) => getComputedStyle(el).backgroundColor)
  ).not.toBe("rgba(0, 0, 0, 0)")
  await expect(
    root.getByRole("button", { name: "Sign in with Google" })
  ).toHaveCSS("margin-top", "8px")
})

test("own props: ref của ô trong form trỏ tới chỗ nhận focus", async ({
  page,
}) => {
  const focused = (name: string) =>
    page.evaluate((key) => {
      const el = (window as unknown as LabWindow).lab.refs[key]
      el?.focus()
      return el !== null && document.activeElement === el
        ? el.getAttribute("role") ||
            el.getAttribute("data-slot") ||
            el.tagName.toLowerCase()
        : null
    }, name)
  expect(await focused("date-input")).toBe("input-group-control")
  expect(await focused("date-range")).toBe("input-group-control")
  expect(await held(page, "date-range", "aria-label")).toBe("Start date")
  // Ô chọn ngày nằm trong Suspense nên React gắn sau phần còn lại của trang.
  await expect.poll(() => focused("date-picker")).toBe("date-picker-trigger")
  expect(await focused("time-picker")).toBe("combobox")
  expect(await focused("color-input")).toBe("input-group-control")
  expect(await focused("color-popover")).toBe("color-picker-popover-trigger")
  expect(await focused("inline-color")).toBe("inline-field-color")
  await expect.poll(() => focused("editor")).toBe("textbox")
})

test("own props: ref của nhóm và bảng chọn trỏ tới khung ngoài, còn nguyên khi nối với Field", async ({
  page,
}) => {
  const slots = [
    "toggle-group",
    "chip-group",
    "color-picker",
    "gradient-picker",
    "image-fill-picker",
    "fill-picker",
    "radio-group",
    "checkbox-group",
    "segmented-control",
    "rating-input",
    "slider",
    "slider-field",
    "number-input",
    "input-otp",
    "image-upload",
  ]
  for (const slot of slots) expect(await held(page, slot)).toBe(slot)
  // Hai nhóm có nhãn riêng ở trên: ref là phần chọn, không gồm nhãn.
  for (const group of ["color-swatch-group", "time-slot-group"])
    expect(await held(page, group, "role")).toBe("radiogroup")
})

test("code block tabs: nhiều khối cùng đổi theo lựa chọn chung", async ({
  page,
}) => {
  const blocks = at(page, "code-tabs").locator("[data-slot=code-block-tabs]")
  await blocks.first().getByRole("tab", { name: "bun" }).click()
  await expect(blocks.first().getByText("bun add one")).toBeVisible()
  await expect(blocks.nth(1).getByText("bun add two")).toBeVisible()
  // Khối đầu không có yarn: mở tab đầu của nó.
  await blocks.nth(1).getByRole("tab", { name: "yarn" }).click()
  await expect(blocks.nth(1).getByText("yarn add two")).toBeVisible()
  await expect(
    blocks.first().getByRole("tab", { name: "npm" })
  ).toHaveAttribute("aria-selected", "true")
  await expect(blocks.first().getByText("npm install one")).toBeVisible()
})

test("own props: DrawerTitle có id riêng vẫn đặt tên cho khung và danh sách trong sheet", async ({
  page,
}) => {
  await page.goto("/review/own-props")
  await ready(page)
  await expect(
    page.getByRole("complementary", { name: "Details" })
  ).toBeVisible()
  await expect(page.locator("#own-panel-title")).toHaveText("Details")
  await at(page, "drawer-title")
    .getByRole("button", { name: "Open sheet" })
    .click()
  await expect(page.getByRole("dialog", { name: "Sort by" })).toBeVisible()
  await expect(page.locator("#own-sheet-title")).toHaveText("Sort by")
  await expect(page.getByRole("menu", { name: "Sort by" })).toBeVisible()
})

test("own props: Toaster có ref của nơi dùng vẫn mở chồng khi focus bằng phím", async ({
  page,
}) => {
  await page.goto("/review/own-props")
  await ready(page)
  await at(page, "toaster")
    .getByRole("button", { name: "Show toasts" })
    .press("Enter")
  const list = page.locator("[data-sonner-toaster][data-x-position=left]")
  await expect(list.locator("li")).toHaveCount(2)
  await expect(list.locator("li[data-expanded=true]")).toHaveCount(0)
  await list.getByRole("button", { name: "Undo Second" }).focus()
  await expect(list.locator("li[data-expanded=true]")).toHaveCount(2)
  expect(await held(page, "toaster", "aria-label")).toContain("Notifications")
})
