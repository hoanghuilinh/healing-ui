import { expect, test, type Locator, type Page } from "@playwright/test"
import { background } from "./colors"
import { hydrated } from "./hydrated"
import { standOn } from "./stand-on"

// Attachment lúc đang tải lên, tải hỏng, mở xem trước. Trang thử: /review/attachment-states.

const box = (page: Page, name: string) => page.locator(`[data-case="${name}"]`)
const cards = (root: Locator) => root.locator("[data-slot=attachment]")
const size = (el: Locator) =>
  el.evaluate((node) => {
    const { width, height } = node.getBoundingClientRect()
    return [Math.round(width), Math.round(height)] as const
  })
/** Bấm mà không dời focus: trạng thái đổi trong lúc người dùng đang đứng ở chỗ khác. */
const behind = (page: Page, name: string) =>
  page
    .getByRole("button", { name, exact: true })
    .evaluate((el) => (el as HTMLElement).click())

test.beforeEach(async ({ page }) => {
  await page.goto("/review/attachment-states")
  await hydrated(page)
})

test("attachment: mọi trạng thái cùng một chiều cao, tên ngắn thì thẻ không co giãn", async ({
  page,
}) => {
  for (const card of await cards(box(page, "file")).all())
    expect((await size(card))[1]).toBe(56)
  const short = await Promise.all(
    (await cards(box(page, "short name")).all()).slice(1).map(size)
  )
  expect(short).toEqual([
    [200, 56],
    [200, 56],
    [200, 56],
    [200, 56],
  ])
  // Ảnh: đang tải vẫn là ô 56, hỏng thì thành thẻ.
  const photos = await Promise.all(
    (await cards(box(page, "image")).all()).map(size)
  )
  expect(photos.map(([, height]) => height)).toEqual([56, 56, 56, 56, 56])
  expect(photos.map(([width]) => width === 56)).toEqual([
    true,
    true,
    true,
    false,
    true,
  ])
})

test("attachment: thẻ nằm gọn trong khung hẹp", async ({ page }) => {
  const narrow = box(page, "narrow")
  const frame = (await narrow.getByRole("list").boundingBox())!
  for (const card of await cards(narrow).all()) {
    const b = (await card.boundingBox())!
    expect(b.x + b.width).toBeLessThanOrEqual(frame.x + frame.width + 0.5)
    const name = card.locator("[data-slot=attachment-name]")
    expect((await size(name))[0]).toBeGreaterThan(60)
  }
  // Khung hẹp hơn cả bề rộng tối thiểu của thẻ đang tải (200).
  const least = cards(box(page, "narrower than a card"))
  expect(await size(least.first())).toEqual([160, 56])
  expect((await size(least.nth(1)))[0]).toBe(160)
})

test("attachment: tiến độ có tên và số; chưa biết bao nhiêu thì là vòng quay", async ({
  page,
}) => {
  const file = cards(box(page, "file"))
  const bar = file.nth(1).getByRole("progressbar")
  await expect(bar).toHaveAccessibleName("Uploading Quarterly report 2026.pdf")
  await expect(bar).toHaveAttribute("aria-valuenow", "64")
  await expect(file.nth(1)).toContainText("64%")
  await expect(file.nth(1)).not.toContainText("1.2 MB")
  await expect(file.nth(2)).toContainText("Uploading...")
  await expect(file.nth(2).getByRole("progressbar")).toHaveCount(0)

  const image = cards(box(page, "image"))
  await expect(image.nth(1).getByRole("progressbar")).toHaveAttribute(
    "aria-valuenow",
    "64"
  )
  const unknown = image.nth(2).getByRole("progressbar")
  await expect(unknown).toHaveAccessibleName("Uploading Team photo.jpg")
  await expect(unknown).not.toHaveAttribute("aria-valuenow")
  // Chữ của nơi dùng thay cho "Uploading...".
  await expect(
    box(page, "own text").getByText("Reading the file")
  ).toBeVisible()
})

test("attachment: chưa chia được phần trăm thì là vòng quay, quá 100 thì dừng ở 100", async ({
  page,
}) => {
  const [file, image, over] = [0, 1, 2].map((i) =>
    cards(box(page, "odd progress")).nth(i)
  ) as [Locator, Locator, Locator]
  await expect(file).toContainText("Uploading...")
  await expect(file.getByRole("progressbar")).toHaveCount(0)
  await expect(image.getByRole("progressbar")).toHaveCount(1)
  await expect(image.getByRole("progressbar")).not.toHaveAttribute(
    "aria-valuenow"
  )
  await expect(image.locator("[data-slot=progress-track]")).toHaveCount(0)
  await expect(over).toContainText("100%")
  await expect(over.getByRole("progressbar")).toHaveAttribute(
    "aria-valuenow",
    "100"
  )
})

test("attachment: số phần trăm ngắn hay dài thì thanh vẫn dài như nhau", async ({
  page,
}) => {
  const flow = box(page, "flow file")
  const track = flow.locator("[data-slot=progress-track]")
  const before = await size(track)
  await expect(flow.locator("[data-slot=attachment-percent]")).toHaveText("20%")
  await behind(page, "Fail file")
  await flow.getByRole("button", { name: "Retry upload of report.pdf" }).click()
  await expect(flow.locator("[data-slot=attachment-percent]")).toHaveText("0%")
  expect(await size(track)).toEqual(before)
})

test("attachment: ảnh trình duyệt không mở được, chưa có ảnh thu nhỏ thì là ô xám có icon", async ({
  page,
}) => {
  const root = box(page, "no picture")
  const [heic, waiting, opens, failed, swapped] = [0, 1, 2, 3, 4].map((i) =>
    cards(root).nth(i)
  ) as [Locator, Locator, Locator, Locator, Locator]
  // Hỏng ngay trong HTML của máy chủ, trước khi React kịp nghe sự kiện error.
  for (const card of [heic, waiting, opens, failed]) {
    await expect(card.locator("img")).toHaveCount(0)
    await expect(card.locator("[data-slot=attachment-icon] svg")).toBeVisible()
  }
  expect(await size(heic)).toEqual([56, 56])
  expect(await size(heic.locator("[data-slot=attachment-icon]"))).toEqual([
    56, 56,
  ])
  expect(await size(failed.locator("[data-slot=attachment-icon]"))).toEqual([
    40, 40,
  ])
  // Tên tệp vẫn được đọc đúng một lần: ở ô, ở phần bấm để mở, hoặc ở chữ của thẻ.
  await expect(heic.getByRole("img")).toHaveAccessibleName("IMG_2041.heic")
  await expect(waiting.getByRole("img")).toHaveAccessibleName("IMG_2042.heic")
  // Không có ảnh thì không cần lớp phủ tối, thanh tiến độ theo màu thường.
  await expect(waiting.locator("[data-slot=attachment-progress]")).toHaveCSS(
    "background-color",
    "rgba(0, 0, 0, 0)"
  )
  await expect(waiting.locator("[data-slot=progress-indicator]")).toHaveCSS(
    "background-color",
    await background(
      box(page, "file").locator("[data-slot=progress-indicator]")
    )
  )
  await expect(opens.getByRole("img")).toHaveCount(0)
  await expect(
    opens.getByRole("button", { name: "Open IMG_2043.heic" })
  ).toBeVisible()
  await expect(failed.getByRole("img")).toHaveCount(0)
  await expect(failed).toContainText("IMG_2044.heic")

  // Đổi địa chỉ lúc đang xem: hỏng thì thay bằng ô, có ảnh mới thì hiện ảnh.
  await expect(swapped.locator("img")).toHaveCount(1)
  const swap = page.getByRole("button", { name: "Swap picture" })
  // Ảnh hỏng, rồi chưa có địa chỉ nào: cả hai đều là ô, không có thẻ img trống, dù chỉ một thoáng.
  await page.evaluate(() => {
    const look = () => {
      if (document.querySelector("img:not([src])"))
        document.body.dataset.emptyPicture = ""
    }
    new MutationObserver(look).observe(document.body, {
      subtree: true,
      childList: true,
      attributeFilter: ["src"],
    })
  })
  for (const state of ["hỏng", "chưa có địa chỉ"]) {
    await swap.click()
    await expect(swapped.locator("img"), state).toHaveCount(0)
    await expect(swapped.getByRole("img"), state).toHaveAccessibleName(
      "Swapped"
    )
  }
  await expect(page.locator("body")).not.toHaveAttribute("data-empty-picture")
  await swap.click()
  await expect(swapped.locator("img")).toHaveCount(1)
  await expect(swapped.locator("[data-slot=attachment-icon]")).toHaveCount(0)
})

test("attachment: tải hỏng thì báo ngay kèm tên tệp, có nút thử lại, lý do dài không bị cắt", async ({
  page,
}) => {
  const failed = cards(box(page, "file")).nth(3)
  await expect(failed.getByRole("alert")).toHaveText(
    "Quarterly report 2026.pdf: Upload failed"
  )
  await expect(failed.getByRole("button")).toHaveCount(2)
  const own = cards(box(page, "own text"))
  const reason = own.nth(1).getByRole("alert")
  await expect(reason).toHaveText(
    "recording.mp4: File is larger than 10 MB. Choose a smaller file."
  )
  expect(await reason.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(
    true
  )
  expect((await size(reason))[1]).toBeGreaterThanOrEqual(32)
  // Không có onRetry thì không có nút thử lại; không có nút nào thì không chừa chỗ.
  await expect(own.nth(2).getByRole("button")).toHaveCount(1)
  await expect(
    own.nth(3).locator("[data-slot=attachment-actions]")
  ).toHaveCount(0)
})

test("attachment: tên nút theo trạng thái; thử lại bằng bàn phím thì focus sang nút huỷ", async ({
  page,
}) => {
  const flow = box(page, "flow file")
  await expect(
    flow.getByRole("button", { name: "Cancel upload of report.pdf" })
  ).toBeVisible()
  await behind(page, "Fail file")
  await expect(
    flow.getByRole("button", { name: "Remove report.pdf" })
  ).toBeVisible()
  await standOn(
    flow.getByRole("button", { name: "Retry upload of report.pdf" })
  )
  await page.keyboard.press("Enter")
  await expect(
    flow.getByRole("button", { name: "Cancel upload of report.pdf" })
  ).toBeFocused()
  await behind(page, "Finish file")
  await expect(
    flow.getByRole("button", { name: "Remove report.pdf" })
  ).toBeFocused()
  await expect(cards(flow)).toContainText("1.2 MB")
})

test("attachment: ảnh hỏng thành thẻ có lý do, thử lại thì về ô ảnh, đang đứng ở đâu vẫn ở đó", async ({
  page,
}) => {
  const flow = box(page, "flow image")
  const card = cards(flow)
  expect(await size(card)).toEqual([56, 56])

  // Đang đứng ở nút huỷ.
  await flow.getByRole("button", { name: "Cancel upload of photo.jpg" }).focus()
  await behind(page, "Fail image")
  await expect(card.getByRole("alert")).toHaveText("photo.jpg: Upload failed")
  await expect(
    flow.getByRole("button", { name: "Remove photo.jpg" })
  ).toBeFocused()
  expect(await size(card.locator("img"))).toEqual([40, 40])

  // Đang đứng ở phần mở xem trước.
  const open = flow.getByRole("button", { name: "Open photo.jpg" })
  await open.focus()
  await flow
    .getByRole("button", { name: "Retry upload of photo.jpg" })
    .evaluate((el) => (el as HTMLElement).click())
  await expect(card.getByRole("progressbar")).toBeVisible()
  expect(await size(card)).toEqual([56, 56])
  await expect(open).toBeFocused()
})

test("attachment: bấm bất kỳ đâu trên thẻ để mở, nút gỡ thì không mở", async ({
  page,
}) => {
  const list = page.getByRole("list", { name: "Open with a button" })
  const dialog = page.getByRole("dialog")
  const icon = list.locator("[data-slot=attachment-icon]")
  await icon.scrollIntoViewIfNeeded()
  const at = (await icon.boundingBox())!
  await page.mouse.click(at.x + 6, at.y + 6)
  await expect(dialog).toHaveAccessibleName("contract.docx")
  await page.keyboard.press("Escape")
  await expect(dialog).toHaveCount(0)
  await expect(
    list.getByRole("button", { name: "Open contract.docx" })
  ).toBeFocused()

  await list.getByRole("button", { name: "Remove contract.docx" }).click()
  await list.getByRole("button", { name: "Remove Product shot" }).click()
  await expect(dialog).toHaveCount(0)

  await list.getByRole("button", { name: "Open Product shot" }).focus()
  await page.keyboard.press("Enter")
  await expect(dialog).toHaveAccessibleName("Product shot")
})

test("attachment: tên tệp chỉ đọc một lần", async ({ page }) => {
  // Ảnh mở được: tên nằm ở nút mở, ảnh không đọc lại. Ảnh chỉ để xem: tên nằm ở ảnh.
  const list = page.getByRole("list", { name: "Open with a button" })
  await expect(
    list.getByRole("button", { name: "Open Product shot" })
  ).toBeVisible()
  await expect(list.getByRole("img")).toHaveCount(0)
  await expect(
    cards(box(page, "image"))
      .first()
      .getByRole("img", { name: "Team photo.jpg", exact: true })
  ).toHaveCount(1)
  // Ảnh hỏng thành thẻ có chữ tên thì ảnh cũng thôi đọc.
  await expect(cards(box(page, "image")).nth(3).getByRole("img")).toHaveCount(0)
  // Link chỉ có chữ tên: không lặp lại tên ở aria-label.
  await expect(
    page
      .getByRole("list", { name: "Open with a trigger" })
      .getByRole("link", { name: /^A page of this site/ })
  ).not.toHaveAttribute("aria-label")
})

test("attachment: render nhận DialogTrigger và Link", async ({ page }) => {
  const list = page.getByRole("list", { name: "Open with a trigger" })
  const trigger = list.getByRole("button", { name: "Open summary.pdf" })
  await expect(trigger).toHaveAttribute("aria-haspopup", "dialog")
  await trigger.focus()
  await page.keyboard.press("Enter")
  await expect(page.getByRole("dialog")).toHaveAccessibleName("summary.pdf")
  await page.keyboard.press("Escape")
  await expect(page.getByRole("dialog")).toHaveCount(0)
  await expect(trigger).toBeFocused()

  // Link: tên là tên tệp, tên dài vẫn cắt bằng dấu ba chấm.
  const link = list.getByRole("link", { name: /^A page of this site/ })
  await expect(link).toHaveAccessibleName(
    "A page of this site with a rather long name.html"
  )
  expect(await link.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(
    true
  )
  await link.click()
  await expect(page).toHaveURL(/#next-link$/)
  await list.getByRole("link", { name: "Sent photo" }).click()
  await expect(page).toHaveURL(/#sent-photo$/)
})

test("attachment: vòng focus của phần mở ôm cả thẻ, đang đứng ở nút gỡ thì không", async ({
  page,
}) => {
  const card = cards(
    page.getByRole("list", { name: "Open with a button" })
  ).first()
  const plain = await card.evaluate((el) => getComputedStyle(el).boxShadow)
  await card.getByRole("button", { name: "Remove contract.docx" }).focus()
  await page.keyboard.press("Shift+Tab")
  await expect(
    card.getByRole("button", { name: "Open contract.docx" })
  ).toBeFocused()
  await expect
    .poll(() => card.evaluate((el) => getComputedStyle(el).boxShadow))
    .not.toBe(plain)
  await page.keyboard.press("Tab")
  await expect
    .poll(() => card.evaluate((el) => getComputedStyle(el).boxShadow))
    .toBe(plain)
})

/** Độ tương phản giữa hai điểm của trang, theo WCAG. */
async function contrast(
  page: Page,
  a: { x: number; y: number },
  b: { x: number; y: number }
) {
  const colors: number[][] = []
  for (const at of [a, b]) {
    const png = await page.screenshot({
      clip: { x: Math.floor(at.x), y: Math.floor(at.y), width: 1, height: 1 },
      animations: "disabled",
    })
    colors.push(
      await page.evaluate(async (data) => {
        const bytes = Uint8Array.from(atob(data), (c) => c.charCodeAt(0))
        const canvas = new OffscreenCanvas(1, 1)
        const context = canvas.getContext("2d")!
        context.drawImage(await createImageBitmap(new Blob([bytes])), 0, 0)
        return [...context.getImageData(0, 0, 1, 1).data.slice(0, 3)]
      }, png.toString("base64"))
    )
  }
  const [light, dark] = colors
    .map((rgb) => {
      const [r, g, b] = rgb.map((v) => {
        const c = v / 255
        return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
      }) as [number, number, number]
      return 0.2126 * r + 0.7152 * g + 0.0722 * b
    })
    .sort((x, y) => y - x) as [number, number]
  return (light + 0.05) / (dark + 0.05)
}

test("attachment: thanh tiến độ trên ảnh trắng tinh vẫn thấy rõ", async ({
  page,
}) => {
  await page.route("**/sample-video-poster.jpg", (route) =>
    route.fulfill({
      contentType: "image/svg+xml",
      body: '<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8"><path fill="white" d="M0 0h8v8H0z"/></svg>',
    })
  )
  await page.reload()
  await hydrated(page)
  const tile = cards(box(page, "image")).nth(1)
  await tile.scrollIntoViewIfNeeded()
  const track = (await tile
    .locator("[data-slot=progress-track]")
    .boundingBox())!
  const y = track.y + track.height / 2
  const done = { x: track.x + 6, y }
  const left = { x: track.x + track.width - 6, y }
  const above = { x: track.x + 6, y: track.y - 5 }
  expect(await contrast(page, done, above)).toBeGreaterThanOrEqual(3)
  expect(await contrast(page, done, left)).toBeGreaterThanOrEqual(3)
})

test("attachment: tương phản cao vẫn thấy ảnh đang tải", async ({ page }) => {
  await page.emulateMedia({ forcedColors: "active" })
  const tile = cards(box(page, "image")).nth(1)
  // Trình duyệt đổi màu nền theo bảng màu của hệ thống nhưng giữ độ trong suốt.
  await expect(tile.locator("[data-slot=attachment-progress]")).toHaveCSS(
    "background-color",
    /, 0\)$/
  )
  await expect(tile.getByRole("progressbar")).toBeVisible()
})

test("attachment: viết từ phải sang trái thì nút gỡ sang bên trái", async ({
  page,
}) => {
  const tile = cards(box(page, "rtl").getByRole("list").nth(1)).first()
  const frame = (await tile.boundingBox())!
  const remove = (await tile
    .getByRole("button", { name: "Remove Team photo.jpg" })
    .boundingBox())!
  expect(Math.round(remove.x - frame.x)).toBe(4)
  expect(Math.round(remove.y - frame.y)).toBe(4)
})
