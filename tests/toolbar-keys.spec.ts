import { expect, test, type Page } from "@playwright/test"

import { ready } from "./hydrated"

// role="toolbar" hứa với người dùng trình đọc màn hình là đi được bằng phím mũi tên. MessageActions, AssistantMessageActions nhận nút,
// Toggle, nút mở menu, link do nơi dùng đặt vào: toolbarKeys của lib/tab-stops lo phím cho cả hàng.

async function open(page: Page) {
  await page.goto("/review/toolbar-keys")
  await ready(page)
}
const focused = (page: Page) =>
  page.evaluate(() => {
    const el = document.activeElement as HTMLElement
    return el.ariaLabel ?? el.innerText
  })
/** Bấm lần lượt từng phím, trả về tên phần tử đang focus sau mỗi lần. */
async function press(page: Page, ...keys: string[]) {
  const names: string[] = []
  for (const key of keys) {
    await page.keyboard.press(key)
    names.push(await focused(page))
  }
  return names
}

test("mỗi hàng nút là một điểm dừng của Tab, đi tới và đi lui", async ({
  page,
}) => {
  await open(page)
  await page.getByRole("button", { name: "Before" }).focus()
  expect(await press(page, "Tab", "Tab", "Tab", "Tab")).toEqual([
    "Reply",
    "Copy",
    "Copy right to left",
    "Copy text",
  ])
  expect(
    await press(page, "Shift+Tab", "Shift+Tab", "Shift+Tab", "Shift+Tab")
  ).toEqual(["Refresh right to left", "More", "Delete", "Before"])
})

test("Tab rồi Shift+Tab bấm liền nhau vẫn vào đúng nút cuối hàng", async ({
  page,
}) => {
  await page.clock.install({ time: 0 })
  await open(page)
  // Đồng hồ đứng: như lúc trang đang bận, hẹn giờ chưa kịp chạy giữa hai lần bấm.
  await page.clock.pauseAt(60_000)
  await page.getByRole("button", { name: "Copy right to left" }).focus()
  expect(await press(page, "Tab", "Shift+Tab", "Shift+Tab")).toEqual([
    "Copy text",
    "Refresh right to left",
    "More",
  ])
})

test("mũi tên đi qua nút, Toggle, nút mở menu, bỏ qua nút khoá, nút ẩn, hết hàng thì quay vòng", async ({
  page,
}) => {
  await open(page)
  await expect(page.locator("[aria-label^=Hidden]")).toHaveCount(2)
  await page.getByRole("button", { name: "Copy", exact: true }).focus()
  const right = "ArrowRight"
  expect(await press(page, right, right, right, right)).toEqual([
    "Good answer",
    "Bad answer",
    "More",
    "Copy",
  ])
  expect(await press(page, "ArrowLeft", "ArrowLeft", "Home", "End")).toEqual([
    "More",
    "Bad answer",
    "Copy",
    "More",
  ])
})

test("rời hàng xong, thứ tự Tab của các nút trở lại như cũ", async ({
  page,
}) => {
  await open(page)
  const stops = () =>
    page
      .getByRole("toolbar")
      .locator("button, a")
      .evaluateAll((all) => all.map((el) => el.getAttribute("tabindex")))
  const before = await stops()
  await page.getByRole("button", { name: "Before" }).focus()
  await press(page, "Tab", "Tab", "Tab", "Shift+Tab", "Shift+Tab")
  await expect.poll(stops).toEqual(before)
})

test("Tab bị khung ngoài giữ lại, focus không đi đâu: thứ tự Tab vẫn được trả lại", async ({
  page,
}) => {
  await open(page)
  const copy = page.getByRole("button", { name: "Copy in trap" })
  const share = page.getByRole("button", { name: "Share in trap" })
  const before = await share.getAttribute("tabindex")
  await copy.focus()
  await page.keyboard.press("Tab")
  await expect(copy).toBeFocused()
  await expect
    .poll(() => share.evaluate((el) => el.getAttribute("tabindex")))
    .toBe(before)
})

test("bấm Toggle rồi đi tiếp bằng mũi tên", async ({ page }) => {
  await open(page)
  const good = page.getByRole("button", { name: "Good answer" })
  await good.focus()
  await page.keyboard.press("Space")
  await expect(good).toHaveAttribute("aria-pressed", "true")
  expect(await press(page, "ArrowRight")).toEqual(["Bad answer"])
})

test("menu mở từ một nút: phím trong menu là của menu, đóng thì về đúng nút", async ({
  page,
}) => {
  await open(page)
  const more = page.getByRole("button", { name: "More" })
  await more.focus()
  await page.keyboard.press("Enter")
  await expect(page.getByRole("menuitem", { name: "Report" })).toBeFocused()
  await page.keyboard.press("End")
  await expect(page.getByRole("menuitem", { name: "Archive" })).toBeFocused()
  await page.keyboard.press("ArrowRight")
  await expect(page.getByRole("menuitem", { name: "Archive" })).toBeFocused()
  await page.keyboard.press("Escape")
  await expect(more).toBeFocused()
  expect(await press(page, "ArrowRight")).toEqual(["Copy"])
})

test("trang viết từ phải sang trái: mũi tên trái là nút kế", async ({
  page,
}) => {
  await open(page)
  await page.getByRole("button", { name: "Copy right to left" }).focus()
  expect(await press(page, "ArrowLeft", "ArrowLeft", "ArrowRight")).toEqual([
    "Share right to left",
    "Refresh right to left",
    "Share right to left",
  ])
})

test("Toggle group trong hàng giữ mũi tên của nó, Tab từ đó sang nút kế", async ({
  page,
}) => {
  await open(page)
  await page.getByRole("button", { name: "Copy text" }).focus()
  expect(
    await press(page, "ArrowRight", "ArrowRight", "ArrowRight", "Tab", "Tab")
  ).toEqual(["Short", "Long", "Short", "Share", "After"])
})

test("phím có Alt, Ctrl là của trình duyệt; nơi dùng chặn phím nào thì hàng nút bỏ qua phím đó", async ({
  page,
}) => {
  await open(page)
  await page.getByRole("button", { name: "Copy text" }).focus()
  expect(await press(page, "Control+ArrowRight", "Shift+ArrowRight")).toEqual([
    "Copy text",
    "Copy text",
  ])
  expect(await press(page, "End")).toEqual(["Copy text"])
  await expect(page.getByText("Last key: End")).toBeVisible()
})
