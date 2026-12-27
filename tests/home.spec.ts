import { expect, test, type Page } from "@playwright/test"

import { FIGMA_URL, REPO_URL } from "../src/lib/site"
import { hydrated } from "./hydrated"

// Trang chủ: component trong khung mẫu chạy thật, không chỉ để nhìn. Tương phản, cuộn ngang, viền focus, lần vẽ đầu nằm ở các
// test quét mọi trang.

const showcase = (page: Page) =>
  page.getByRole("region", { name: "Component thật, bấm thử được" })

let errors: string[]
test.beforeEach(async ({ page }) => {
  errors = []
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text())
  })
  page.on("pageerror", (error) => errors.push(error.message))
  await page.goto("/")
  await hydrated(page)
})
test.afterEach(() => expect(errors).toEqual([]))

test("chọn màu thương hiệu: khung mẫu đổi màu, trang Create mở ra với đúng màu đó", async ({
  page,
}) => {
  const inside = showcase(page).getByRole("button", {
    name: "Bắt đầu dùng thử",
  })
  const outside = page.getByRole("link", { name: "Bắt đầu", exact: true })
  const paint = (el: typeof inside) =>
    el.evaluate((el) => getComputedStyle(el).backgroundColor)
  const blue = await paint(inside)
  expect(await paint(outside)).toBe(blue)

  await page.getByRole("radio", { name: "Violet" }).click()
  await expect(page.getByRole("radio", { name: "Violet" })).toBeChecked()
  await expect.poll(() => paint(inside)).not.toBe(blue)
  // Ngoài khung mẫu, website giữ màu của mình.
  expect(await paint(outside)).toBe(blue)

  await showcase(page)
    .getByRole("link", { name: /^Chỉnh cả/ })
    .click()
  await expect(page).toHaveURL(/\/create\?brand=violet$/)
  await expect(page.getByRole("radio", { name: "Violet" })).toBeChecked()
})

test("thẻ doanh thu: đổi kỳ báo cáo thì con số, biểu đồ và danh sách nguồn đổi theo", async ({
  page,
}) => {
  const frame = showcase(page)
  await expect(frame.getByText("186,5")).toBeVisible()
  await expect(frame.getByText("17.840")).toBeVisible()
  await frame.getByRole("radio", { name: "Năm" }).click()
  await expect(frame.getByText("2.140")).toBeVisible()
  await expect(frame.getByText("so với năm trước")).toBeVisible()
  await expect(frame.getByText("214.600")).toBeVisible()
  await expect(frame.getByText("17.840")).toHaveCount(0)
})

test("thẻ trợ lý AI: câu trả lời chạy ra từng chữ, bấm Dừng là đứng lại, hỏi tiếp được", async ({
  page,
}) => {
  const log = showcase(page).getByRole("log", { name: "Hỏi đáp mẫu" })
  const box = showcase(page).getByRole("textbox")
  const stop = showcase(page).getByRole("button", { name: "Dừng trả lời" })
  await box.fill("Cài thế nào?")
  await box.press("Enter")
  await expect(log).toContainText("Cài thế nào?")
  await expect(box).toHaveValue("")
  await expect(log).toContainText("Đây là câu")
  await stop.click()
  await expect(stop).toHaveCount(0)
  const stopped = await log.innerText()
  expect(stopped).not.toContain("đang chạy.")
  await page.waitForTimeout(300)
  expect(await log.innerText()).toBe(stopped)

  // Không dừng thì chạy tới hết câu, nút trở lại thành nút gửi.
  await box.fill("Câu thứ hai")
  await showcase(page).getByRole("button", { name: "Gửi tin nhắn" }).click()
  await expect(log).toContainText("báo câu trả lời đang chạy.")
  await expect(stop).toHaveCount(0)
})

test("thẻ tải tệp: tệp vừa chọn hiện trong danh sách, chạy tới hết rồi xoá được", async ({
  page,
}) => {
  const list = showcase(page).getByRole("list", { name: "Tệp đã chọn" })
  await expect(list.getByRole("listitem")).toHaveCount(1)
  await showcase(page)
    .locator("input[type=file]")
    .setInputFiles({
      name: "anh-bia.png",
      mimeType: "image/png",
      buffer: Buffer.alloc(2048),
    })
  const added = list.getByRole("listitem").filter({ hasText: "anh-bia.png" })
  await expect(added).toContainText("Hoàn tất")
  // Dòng có sẵn vẫn dừng ở chỗ cũ.
  await expect(list.getByRole("listitem")).toHaveCount(2)
  await expect(list).toContainText("64%")
  await added.getByRole("button", { name: /anh-bia\.png/ }).click()
  await expect(added).toHaveCount(0)
  await expect(list.getByRole("listitem")).toHaveCount(1)
})

test("thẻ lịch và thẻ chọn gói: chọn được, nút báo đang chạy rồi báo xong", async ({
  page,
}) => {
  const frame = showcase(page)
  const picked = frame.locator("[role=gridcell][aria-selected=true]")
  await expect(picked).toHaveCount(4)
  const days = frame.locator("[data-day]")
  await days.nth(19).click()
  await expect(picked).toHaveCount(1)
  await days.nth(21).click()
  await expect(picked).toHaveText(["20", "21", "22"])

  await frame.getByRole("radio", { name: /^Công ty/ }).click()
  await expect(frame.getByRole("radio", { name: /^Công ty/ })).toBeChecked()
  await frame.getByRole("button", { name: "Bắt đầu dùng thử" }).click()
  await expect(
    frame.getByRole("button", { name: "Đã bật dùng thử" })
  ).toBeVisible()
  // Đổi gói thì phải bấm lại.
  await frame.getByRole("radio", { name: /^Cá nhân/ }).click()
  await expect(
    frame.getByRole("button", { name: "Bắt đầu dùng thử" })
  ).toBeVisible()
})

test("khung Figma sang mã: chọn thuộc tính thì nút và đoạn mã đổi theo", async ({
  page,
}) => {
  const frame = page.getByRole("region", {
    name: "Một bộ tên cho cả Figma và mã",
  })
  const button = frame.getByRole("button", { name: "Xác nhận" })
  const height = async () => (await button.boundingBox())!.height
  const paint = () =>
    button.evaluate((el) => getComputedStyle(el).backgroundColor)
  const [primary, md] = [await paint(), await height()]
  await expect(frame.locator("pre")).toHaveText(
    /hierarchy="primary"\s+tone="default"\s+size="md"/
  )
  for (const [property, value] of [
    ["tone", "danger"],
    ["size", "lg"],
  ])
    await frame
      .getByRole("radiogroup", { name: property })
      .getByRole("radio", { name: value })
      .click()
  await expect(frame.locator("pre")).toHaveText(
    /hierarchy="primary"\s+tone="danger"\s+size="lg"/
  )
  await expect.poll(paint).not.toBe(primary)
  expect(await height()).toBeGreaterThan(md)
})

test("mọi link trên trang chủ tới đúng nơi", async ({ page, request }) => {
  const links = await page
    .getByRole("link")
    .evaluateAll((all) => [
      ...new Set(all.map((a) => a.getAttribute("href") ?? "")),
    ])
  expect(links.length).toBeGreaterThan(15)
  for (const href of links) {
    if (/^https?:/.test(href)) {
      // Link ra ngoài chỉ có kho mã và file Figma.
      expect(
        [REPO_URL, FIGMA_URL].some((url) => href.startsWith(url)),
        href
      ).toBe(true)
      continue
    }
    const [path, id] = href.split("#")
    const response = await request.get(path || "/")
    expect(response.status(), href).toBe(200)
    if (id) expect(await response.text(), href).toContain(`id="${id}"`)
  }
})
