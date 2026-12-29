import { expect, test, type Locator, type Page } from "@playwright/test"

import {
  gradientColorAt,
  gradientToCss,
  imageFilter,
  widestGap,
} from "../registry/healing/lib/fill"
import { ready } from "./hydrated"
import { openPanel } from "./open-panel"
import { clickItem, settled } from "./settled"

// Gradient picker, Image fill picker, Fill picker và các kiểu nhỏ của Color picker: phím, kéo, thêm xoá điểm màu, tải ảnh,
// nhớ giá trị từng tab, bảng màu mở từ trong một popover khác, vừa màn điện thoại.

const DOCS = "/docs/components/color-picker"
const REVIEW = "/review/fill-picker"
const PHOTO = "public/examples/landscape.svg"

const section = (page: Page, id: string) =>
  page.locator(`section[aria-labelledby="${id}"]`)

async function open(page: Page, path = DOCS) {
  await page.goto(path)
  await ready(page)
}

/** Đưa phần tử vào giữa màn (không chuyển động) rồi trả về khung của nó. */
async function boxOf(target: Locator) {
  await target.evaluate((el) =>
    el.scrollIntoView({ block: "center", behavior: "instant" })
  )
  return (await target.boundingBox())!
}

async function choose(page: Page, select: Locator, option: string) {
  await select.click()
  await clickItem(page.getByRole("option", { name: option, exact: true }))
}

async function pickFile(
  page: Page,
  button: Locator,
  file: string | { name: string; mimeType: string; buffer: Buffer }
) {
  const chooser = page.waitForEvent("filechooser")
  await button.click()
  await (await chooser).setFiles(file)
}

const rowsOf = (picker: Locator) => picker.locator("li[data-row]")
/** Vị trí của các điểm, theo thứ tự đang hiện trong danh sách. */
const positions = (picker: Locator) =>
  rowsOf(picker).evaluateAll((rows) =>
    rows.map((row) => row.querySelector("input")!.value)
  )

test("lib/fill: màu ở giữa hai điểm, chỗ trống rộng nhất, CSS, bộ lọc ảnh", () => {
  const redToBlue = [
    { color: "#FF0000", position: 0 },
    { color: "#0000FF", position: 100 },
  ]
  expect(gradientColorAt(redToBlue, 50)).toBe("#800080")
  expect(gradientColorAt(redToBlue, 0)).toBe("#FF0000")
  // Nửa trong suốt trộn theo độ trong, như trình duyệt: màu của điểm trong suốt không lẫn vào.
  expect(
    gradientColorAt(
      [{ color: "#FF000000", position: 0 }, redToBlue[1]],
      50
    ).slice(0, 7)
  ).toBe("#0000FF")
  expect(widestGap(redToBlue)).toBe(50)
  expect(widestGap([...redToBlue, { color: "#00FF00", position: 40 }])).toBe(70)
  // Chưa có điểm nào ở hai đầu thì khoảng tới mép cũng tính.
  expect(widestGap([{ color: "#00FF00", position: 90 }])).toBe(45)
  expect(
    gradientToCss({ type: "linear", stops: [...redToBlue].reverse() })
  ).toBe("linear-gradient(180deg, #FF0000 0%, #0000FF 100%)")
  expect(imageFilter({ exposure: 0, tint: 0 })).toBeNull()
  expect(imageFilter({ saturation: -100 })?.saturate).toBe(0)
})

test.describe("gradient", () => {
  test("hướng: phím, ô góc, kéo tay nắm, Shift theo bước 15", async ({
    page,
  }) => {
    await open(page)
    const box = section(page, "gradient")
    const css = box.getByTestId("gradient-value")
    const angle = box.getByRole("slider", { name: "Angle" })
    await expect(angle).toHaveAttribute("aria-valuetext", "135°")
    await angle.focus()
    await page.keyboard.press("ArrowRight")
    await expect(angle).toHaveAttribute("aria-valuetext", "136°")
    await page.keyboard.press("Shift+ArrowLeft")
    await expect(angle).toHaveAttribute("aria-valuetext", "121°")
    await page.keyboard.press("Home")
    await page.keyboard.press("ArrowLeft")
    await expect(angle).toHaveAttribute("aria-valuetext", "359°")

    // Tab vào ô rồi gõ là thay số cũ, không phải nối thêm vào sau.
    const degrees = box.getByRole("textbox", { name: "Angle in degrees" })
    await expect(degrees).toHaveValue("359°")
    await box.getByRole("combobox", { name: "Gradient type" }).focus()
    await page.keyboard.press("Tab")
    await expect(degrees).toBeFocused()
    await page.keyboard.type("90")
    await page.keyboard.press("Enter")
    await expect(css).toContainText("linear-gradient(90deg,")

    const area = await boxOf(box.locator("[data-slot=gradient-picker-area]"))
    const middle = { x: area.x + area.width / 2, y: area.y + area.height / 2 }
    const at = (turn: number, reach: number) =>
      [
        middle.x + Math.sin((turn * Math.PI) / 180) * reach,
        middle.y - Math.cos((turn * Math.PI) / 180) * reach,
      ] as const
    await page.mouse.move(...at(90, area.width / 2 - 2))
    await page.mouse.down()
    // Ra ngoài khung, quá góc trên bên phải: hướng vẫn đi theo con trỏ.
    await page.mouse.move(...at(40, area.width), { steps: 4 })
    await expect(css).toContainText("linear-gradient(40deg,")
    await page.mouse.move(...at(20, area.width), { steps: 4 })
    await expect(css).toContainText("linear-gradient(20deg,")
    await page.keyboard.down("Shift")
    await page.mouse.move(...at(21, area.width))
    await expect(css).toContainText("linear-gradient(15deg,")
    await page.keyboard.up("Shift")
    await page.mouse.up()
    await expect(angle).toBeFocused()
  })

  test("Radial và Angular: tay nắm tâm bằng phím và một cú bấm", async ({
    page,
  }) => {
    await open(page)
    const box = section(page, "gradient")
    const css = box.getByTestId("gradient-value")
    const type = box.getByRole("combobox", { name: "Gradient type" })
    await expect(box.getByRole("slider", { name: "Angle" })).toBeVisible()
    await choose(page, type, "Radial")
    await expect(css).toContainText("radial-gradient(circle at 50% 50%,")
    // Tròn thì không có hướng: tay nắm và ô góc biến mất.
    await expect(box.getByRole("slider", { name: "Angle" })).toHaveCount(0)
    await expect(
      box.getByRole("textbox", { name: "Angle in degrees" })
    ).toHaveCount(0)
    const center = box.getByRole("slider", { name: "Center" })
    await center.focus()
    await page.keyboard.press("ArrowRight")
    await page.keyboard.press("Shift+ArrowDown")
    await expect(center).toHaveAttribute(
      "aria-valuetext",
      "51% from left, 60% from top"
    )
    await expect(css).toContainText("circle at 51% 60%")

    const area = await boxOf(box.locator("[data-slot=gradient-picker-area]"))
    await page.mouse.click(
      area.x + area.width * 0.25,
      area.y + area.height * 0.25
    )
    await expect(css).toContainText("circle at 25% 25%")

    await choose(page, type, "Angular")
    await expect(css).toContainText("conic-gradient(from 135deg at 25% 25%,")
    await expect(box.getByRole("slider", { name: "Center" })).toBeVisible()
    await expect(box.getByRole("slider", { name: "Angle" })).toBeVisible()
  })

  test("thêm, xoá điểm bằng nút: focus luôn có chỗ, còn hai điểm thì không xoá được", async ({
    page,
  }) => {
    await open(page)
    const box = section(page, "gradient")
    const add = box.getByRole("button", { name: "Add color stop" })
    const remove = (n: number) =>
      box.getByRole("button", { name: `Remove stop ${n}` })
    expect(await positions(box)).toEqual(["0%", "100%"])
    await expect(remove(1)).toBeDisabled()

    await add.click()
    await expect(rowsOf(box)).toHaveCount(3)
    expect(await positions(box)).toEqual(["0%", "50%", "100%"])
    // Điểm mới lấy đúng màu đang có ở chỗ đó, gradient nhìn không đổi.
    await expect(
      box.getByRole("textbox", { name: "Stop 2 hex color" })
    ).toHaveValue("6142A6")
    await expect(add).toBeFocused()
    await add.click()
    await expect(rowsOf(box)).toHaveCount(4)
    expect(await positions(box)).toEqual(["0%", "25%", "50%", "100%"])

    await remove(2).click()
    expect(await positions(box)).toEqual(["0%", "50%", "100%"])
    await expect(remove(2)).toBeFocused()
    await page.keyboard.press("Enter")
    expect(await positions(box)).toEqual(["0%", "100%"])
    // Nút xoá đã khoá: focus sang ô mã màu của điểm kế bên.
    await expect(
      box.getByRole("textbox", { name: "Stop 2 hex color" })
    ).toBeFocused()
    await expect(remove(2)).toBeDisabled()
  })

  test("thanh màu: bấm chỗ trống thêm điểm rồi kéo luôn, phím dời, Delete xoá", async ({
    page,
  }) => {
    await open(page)
    const box = section(page, "gradient")
    const bar = box.getByRole("group", { name: "Stops" })
    const handles = bar.getByRole("slider")
    const focused = bar.locator(":focus")
    await expect(handles).toHaveCount(2)
    const r = await boxOf(bar)
    // Tay nắm 20 nằm trọn trong thanh: quãng chạy chừa mỗi đầu 10.
    const x = (at: number) => r.x + 10 + (r.width - 20) * at
    const y = r.y + r.height / 2
    await page.mouse.move(x(0.3), y)
    await page.mouse.down()
    await expect(handles).toHaveCount(3)
    await expect(focused).toHaveAttribute("aria-valuenow", "30")
    await page.mouse.move(x(0.6), y + 30, { steps: 5 })
    await expect(focused).toHaveAttribute("aria-valuenow", "60")
    await page.mouse.up()

    await page.keyboard.press("ArrowRight")
    await expect(focused).toHaveAttribute("aria-valuenow", "61")
    await page.keyboard.press("PageDown")
    await expect(focused).toHaveAttribute("aria-valuenow", "51")
    // Vượt qua điểm khác: thứ tự đổi mà focus vẫn ở đúng điểm đang dời.
    await page.keyboard.press("End")
    await page.keyboard.press("ArrowLeft")
    await expect(focused).toHaveAttribute("aria-valuetext", /^99%, /)

    await page.keyboard.press("Delete")
    await expect(handles).toHaveCount(2)
    await expect(focused).toHaveCount(1)
    // Còn hai điểm thì không xoá nữa: gradient phải giữ nguyên cả hai màu.
    const value = box.getByTestId("gradient-value")
    const before = (await value.textContent())!
    await page.keyboard.press("Delete")
    await page.keyboard.press("Backspace")
    await expect(handles).toHaveCount(2)
    await expect(value).toHaveText(before)
  })

  test("danh sách đứng yên lúc đang gõ vị trí, rời danh sách mới xếp lại", async ({
    page,
  }) => {
    await open(page)
    const box = section(page, "gradient")
    await box.getByRole("button", { name: "Add color stop" }).click()
    const first = rowsOf(box).first().getByRole("textbox").first()
    await first.click()
    await first.fill("80")
    await page.keyboard.press("Enter")
    // Đang ở trong ô nên không có dấu %.
    await expect(first).toHaveValue("80")
    await expect(first).toBeFocused()
    await expect(first).toHaveAccessibleName("Stop 2 position percent")
    await expect(box.getByTestId("gradient-value")).toContainText("50%, #7F56")
    expect((await positions(box)).slice(1)).toEqual(["50%", "100%"])
    await box.getByRole("textbox", { name: "Angle in degrees" }).focus()
    await expect.poll(() => positions(box)).toEqual(["50%", "80%", "100%"])
  })

  test("đổi màu một điểm: bảng màu, gõ mã, độ trong", async ({ page }) => {
    await open(page)
    const box = section(page, "gradient")
    const css = box.getByTestId("gradient-value")
    const trigger = box.getByRole("button", { name: "Choose color of stop 1" })
    await boxOf(trigger)
    await trigger.click()
    const dialog = page.getByRole("dialog", { name: "Choose color of stop 1" })
    await settled(dialog)
    await dialog.getByRole("radio", { name: "Green #16A34A" }).click()
    await expect(css).toContainText("#16A34A 0%")
    await page.keyboard.press("Escape")
    await expect(dialog).toHaveCount(0)
    await expect(trigger).toBeFocused()

    const hex = box.getByRole("textbox", { name: "Stop 2 hex color" })
    await hex.fill("fff")
    await hex.press("Enter")
    await expect(css).toContainText("#FFFFFF 100%")
    const alpha = box.getByRole("textbox", { name: "Stop 2 opacity percent" })
    await alpha.fill("50")
    await alpha.press("Enter")
    await expect(css).toContainText("#FFFFFF80 100%")
  })

  test("đảo màu; mẫu đã lưu; lưu trùng thì vẫn một ô", async ({ page }) => {
    await open(page)
    const box = section(page, "gradient")
    const css = box.getByTestId("gradient-value")
    await box.getByRole("button", { name: "Reverse colors" }).click()
    await expect(css).toContainText(
      "linear-gradient(135deg, #432E73 0%, #7F56D9 100%)"
    )
    const saved = box.getByRole("radiogroup", { name: "Saved" })
    const swatches = saved.getByRole("radio")
    await expect(swatches).toHaveCount(9)
    await swatches.nth(1).click()
    await expect(swatches.nth(1)).toBeChecked()
    await expect(css).toContainText("linear-gradient(180deg,")

    const add = box.getByRole("button", { name: "Add to saved" })
    await add.click()
    await expect(swatches).toHaveCount(9)
    const angle = box.getByRole("slider", { name: "Angle" })
    await angle.focus()
    await page.keyboard.press("ArrowRight")
    await expect(swatches.nth(1)).not.toBeChecked()
    await add.click()
    await expect(swatches).toHaveCount(10)
    await expect(swatches.last()).toBeChecked()
  })
})

test.describe("ảnh", () => {
  test("chọn tệp; sai kiểu hoặc tệp hỏng thì báo lỗi, giữ ảnh cũ", async ({
    page,
  }) => {
    await open(page)
    const picker = section(page, "image").getByRole("group", {
      name: "Ảnh nền",
    })
    const layer = picker.locator("[data-slot=fill-view-image]")
    const exposure = picker.getByRole("slider", { name: "Exposure" })
    await expect(exposure).toBeDisabled()
    await expect(layer).toHaveCount(0)

    await pickFile(
      page,
      picker.getByRole("button", { name: "Click to upload" }),
      PHOTO
    )
    const replace = picker.getByRole("button", { name: "Replace" })
    await expect(replace).toBeVisible()
    // Vẫn là nút vừa bấm, chỉ đổi chữ và chỗ đứng: focus không rơi mất.
    await expect(replace).toBeFocused()
    await expect(layer).toHaveCSS("background-image", /^url\("blob:/)
    await expect(exposure).toBeEnabled()
    const shown = () =>
      layer.evaluate((el) => getComputedStyle(el).backgroundImage)

    const wrong = picker.getByText("This file is not a supported image.")
    for (const [name, mimeType] of [
      ["ghi-chu.txt", "text/plain"],
      ["hong.png", "image/png"],
    ]) {
      const kept = await shown()
      await expect(wrong).toHaveCount(0)
      const buffer = Buffer.from("không phải ảnh")
      await pickFile(page, replace, { name, mimeType, buffer })
      await expect(wrong).toBeVisible()
      expect(await shown()).toBe(kept)
      await pickFile(page, replace, PHOTO)
      await expect.poll(shown).not.toBe(kept)
      await expect(wrong).toHaveCount(0)
    }
  })

  test("thả tệp vào khung; tệp không đúng accept thì báo lỗi", async ({
    page,
  }) => {
    await open(page)
    const files = () =>
      page.evaluateHandle(() => {
        const data = new DataTransfer()
        const svg =
          '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="20"/>'
        data.items.add(new File([svg], "anh.svg", { type: "image/svg+xml" }))
        return data
      })
    const picker = section(page, "image").getByRole("group", {
      name: "Ảnh nền",
    })
    const area = picker.locator("[data-slot=image-fill-picker-area]")
    const dataTransfer = await files()
    await area.dispatchEvent("dragenter", { dataTransfer })
    await expect(area).toHaveAttribute("data-dragover", "true")
    await area.dispatchEvent("drop", { dataTransfer })
    await expect(area).not.toHaveAttribute("data-dragover")
    await expect(picker.getByRole("button", { name: "Replace" })).toBeVisible()

    await open(page, REVIEW)
    const strict = page.getByRole("group", { name: "Chỉ nhận PNG" })
    await expect(strict.getByRole("slider")).toHaveCount(1)
    await strict
      .locator("[data-slot=image-fill-picker-area]")
      .dispatchEvent("drop", { dataTransfer: await files() })
    await expect(
      strict.getByText("This file is not a supported image.")
    ).toBeVisible()
    await expect(
      strict.getByRole("button", { name: "Click to upload" })
    ).toBeVisible()
  })

  test("mức chỉnh: phím đi từng nấc qua 0, bấm gần giữa hút về 0, Reset, xoay, cách đặt ảnh", async ({
    page,
  }) => {
    await open(page)
    const picker = section(page, "image").getByRole("group", {
      name: "Ảnh bìa",
    })
    const layer = picker.locator("[data-slot=fill-view-image]")
    const slider = (name: string) => picker.getByRole("slider", { name })
    await expect(slider("Exposure")).toHaveValue("10")
    await expect(layer).toHaveCSS("filter", /^url\(/)
    const contrast = slider("Contrast")
    await expect(contrast).toHaveValue("0")
    await contrast.focus()
    await page.keyboard.press("ArrowRight")
    await expect(contrast).toHaveValue("1")
    await page.keyboard.press("ArrowLeft")
    await page.keyboard.press("ArrowLeft")
    await expect(contrast).toHaveValue("-1")

    const track = await boxOf(
      picker.locator("[data-slot=image-fill-picker-slider]").nth(1)
    )
    const x = (level: number) =>
      track.x + 8 + (track.width - 16) * ((level + 100) / 200)
    const y = track.y + track.height / 2
    await page.mouse.click(x(40), y)
    expect(Number(await contrast.inputValue())).toBeGreaterThan(35)
    await page.mouse.click(x(2), y)
    await expect(contrast).toHaveValue("0")

    const reset = picker.getByRole("button", { name: "Reset" })
    await reset.click()
    await expect(reset).toHaveCount(0)
    await expect(slider("Exposure")).toBeFocused()
    for (const input of await picker.getByRole("slider").all())
      await expect(input).toHaveValue("0")
    await expect(layer).toHaveCSS("filter", "none")

    const turn = picker.getByRole("button", { name: "Rotate 90 degrees" })
    const rotation = () =>
      layer.evaluate((el: HTMLElement) => el.style.transform)
    await turn.click()
    expect(await rotation()).toContain("rotate(90deg)")
    for (let i = 0; i < 3; i++) await turn.click()
    expect(await rotation()).toContain("rotate(0deg)")

    const size = picker.getByRole("combobox", { name: "Image size" })
    await expect(layer).toHaveCSS("background-size", "cover")
    await choose(page, size, "Fit")
    await expect(layer).toHaveCSS("background-size", "contain")
    await choose(page, size, "Tile")
    await expect(layer).toHaveCSS("background-repeat", "repeat")
  })
})

test.describe("Fill picker", () => {
  test("mỗi tab nhớ giá trị riêng; Image chưa có ảnh thì chưa đổi kiểu tô", async ({
    page,
  }) => {
    await open(page)
    const box = section(page, "fill")
    const value = box.getByTestId("fill-value")
    const tab = (name: string) => box.getByRole("tab", { name })
    await expect(value).toHaveText("Gradient 2 điểm màu")
    await box.getByRole("button", { name: "Add color stop" }).click()
    await expect(value).toHaveText("Gradient 3 điểm màu")

    await tab("Solid").click()
    await expect(value).toHaveText("Màu #7F56D9")
    const hex = openPanel(box).getByRole("textbox", { name: "Hex color" })
    await hex.fill("16a34a")
    await hex.press("Enter")
    await expect(value).toHaveText("Màu #16A34A")

    await tab("Gradient").click()
    await expect(value).toHaveText("Gradient 3 điểm màu")
    await tab("Image").click()
    await expect(
      openPanel(box).getByRole("button", { name: "Click to upload" })
    ).toBeVisible()
    await expect(value).toHaveText("Gradient 3 điểm màu")
    await pickFile(
      page,
      openPanel(box).getByRole("button", { name: "Click to upload" }),
      PHOTO
    )
    await expect(value).toHaveText("Ảnh")
    await tab("Solid").click()
    await expect(value).toHaveText("Màu #16A34A")
    await tab("Image").click()
    await expect(value).toHaveText("Ảnh")
  })

  test("dạng thả xuống: X trả focus; bảng màu của điểm mở bên trong không làm đóng bảng ngoài", async ({
    page,
  }) => {
    await open(page)
    const box = section(page, "fill-dropdown")
    const value = box.getByTestId("fill-value")
    const trigger = box.locator("[data-trigger=button]")
    await expect(trigger).toHaveAccessibleName("Bìa, Gradient")
    await boxOf(trigger)
    await trigger.click()
    const outer = page.getByRole("dialog", { name: "Bìa", exact: true })
    await settled(outer)
    await outer.getByRole("button", { name: "Close" }).click()
    await expect(outer).toHaveCount(0)
    await expect(trigger).toBeFocused()

    await page.keyboard.press("Enter")
    await settled(outer)
    const stop = outer.getByRole("button", { name: "Choose color of stop 1" })
    await stop.click()
    const inner = page.getByRole("dialog", { name: "Choose color of stop 1" })
    await settled(inner)
    await inner.getByRole("radio", { name: "Red #DC2626" }).click()
    await expect(
      outer.getByRole("textbox", { name: "Stop 1 hex color" })
    ).toHaveValue("DC2626")
    // Chờ qua chuyển động đóng (100 ms) rồi mới nói là còn mở.
    await page.waitForTimeout(300)
    await expect(inner).toBeVisible()
    await expect(outer).toBeVisible()

    await page.keyboard.press("Escape")
    await expect(inner).toHaveCount(0)
    await expect(stop).toBeFocused()
    await page.waitForTimeout(300)
    await expect(outer).toBeVisible()
    await outer.getByRole("tab", { name: "Solid" }).click()
    await expect(value).toHaveText("Màu #DC2626")
    await page.keyboard.press("Escape")
    await expect(outer).toHaveCount(0)
    await expect(trigger).toBeFocused()
    await expect(trigger).toHaveAccessibleName("Bìa, #DC2626")
  })

  test("ảnh tải xong sau khi đã sang tab khác: chỉ nhớ, không đổi kiểu tô đang chọn", async ({
    page,
  }) => {
    await open(page, REVIEW)
    const picker = page.getByRole("group", { name: "Tải ảnh lên máy chủ" })
    const value = page.getByTestId("upload-value")
    await picker.getByRole("tab", { name: "Image" }).click()
    const button = openPanel(picker).getByRole("button", {
      name: /^(Click to upload|Uploading)/,
    })
    await pickFile(page, button, PHOTO)
    await expect(button).toHaveAccessibleName(/^Uploading/)
    await picker.getByRole("tab", { name: "Solid" }).click()
    const hex = openPanel(picker).getByRole("textbox", { name: "Hex color" })
    await hex.fill("16a34a")
    await hex.press("Enter")
    await expect(value).toContainText('"color":"#16A34A"')
    const before = await value.textContent()

    await page.getByRole("button", { name: "Tải xong" }).click()
    await page.waitForTimeout(300)
    await expect(value).toHaveText(before!)
    await picker.getByRole("tab", { name: "Image" }).click()
    await expect(value).toContainText('"src":"/examples/landscape.svg"')
    await expect(
      openPanel(picker).getByRole("button", { name: "Replace" })
    ).toBeVisible()
  })

  test("máy chủ báo lỗi thì hiện câu thử lại; đổi cách đặt ảnh lúc đang tải thì ảnh mới theo", async ({
    page,
  }) => {
    await open(page, REVIEW)
    const picker = page.getByRole("group", { name: "Tải ảnh lên máy chủ" })
    const value = page.getByTestId("upload-value")
    await picker.getByRole("tab", { name: "Image" }).click()
    const panel = openPanel(picker)
    await pickFile(
      page,
      panel.getByRole("button", { name: "Click to upload" }),
      PHOTO
    )
    await page.getByRole("button", { name: "Tải lỗi" }).click()
    const failed = panel.getByText("Upload failed. Try again.")
    await expect(failed).toBeVisible()
    await expect(value).toContainText('"type":"solid"')

    await pickFile(
      page,
      panel.getByRole("button", { name: "Click to upload" }),
      PHOTO
    )
    await expect(failed).toHaveCount(0)
    await page.getByRole("button", { name: "Tải xong" }).click()
    await expect(value).toContainText('"fit":"fill"')

    await pickFile(page, panel.getByRole("button", { name: "Replace" }), PHOTO)
    await choose(
      page,
      panel.getByRole("combobox", { name: "Image size" }),
      "Tile"
    )
    await expect(value).toContainText('"fit":"tile"')
    const calls = Number.parseInt((await value.textContent())!)
    await page.getByRole("button", { name: "Tải xong" }).click()
    await expect(value).toHaveText(new RegExp(`^${calls + 1} lần`))
    await expect(value).toContainText('"fit":"tile"')
  })

  test("gradient đầu tiên bắt đầu từ màu đang chọn", async ({ page }) => {
    await open(page, REVIEW)
    const picker = page.getByRole("group", { name: "Tải ảnh lên máy chủ" })
    const value = page.getByTestId("upload-value")
    // Màu vừa đổi, không phải màu lúc mới mở bảng.
    const hex = picker.getByRole("textbox", { name: "Hex color" })
    await expect(hex).not.toHaveValue("DB2777")
    await hex.fill("db2777")
    await hex.press("Enter")
    await picker.getByRole("tab", { name: "Gradient" }).click()
    await expect(value).toContainText(
      '"stops":[{"color":"#DB2777","position":0}'
    )
  })

  test("giá trị đổi từ bên ngoài: bảng theo ngay, không báo ngược lại", async ({
    page,
  }) => {
    await open(page, REVIEW)
    const picker = page.getByRole("group", { name: "Đổi từ ngoài" })
    const calls = page.getByTestId("outside-calls")
    await expect(rowsOf(picker)).toHaveCount(2)
    await page.getByRole("button", { name: "Đặt mẫu" }).click()
    await expect(
      picker.getByRole("combobox", { name: "Gradient type" })
    ).toHaveText("Radial")
    await expect.poll(() => positions(picker)).toEqual(["0%", "40%", "100%"])
    await expect(
      picker.getByRole("textbox", { name: "Stop 1 hex color" })
    ).toHaveValue("16A34A")
    await expect(calls).toHaveText("0 lần")
    await picker.getByRole("slider", { name: "Center" }).focus()
    await page.keyboard.press("ArrowRight")
    await expect(calls).toHaveText("1 lần")
  })

  test("types: chỉ hiện các tab đã chọn, giá trị thuộc kiểu khác thì mở tab đầu", async ({
    page,
  }) => {
    await open(page, REVIEW)
    const picker = page.getByRole("group", { name: "Chỉ màu và gradient" })
    await expect(picker.getByRole("tab")).toHaveText(["Solid", "Gradient"])
    await expect(picker.getByRole("tab", { name: "Solid" })).toHaveAttribute(
      "aria-selected",
      "true"
    )
    await expect(
      openPanel(picker).getByRole("textbox", { name: "Hex color" })
    ).toBeVisible()
  })

  test("FillView: có mô tả thì là ảnh, xoay ngang vẫn phủ kín khung", async ({
    page,
  }) => {
    await open(page, REVIEW)
    const view = page.getByRole("img", { name: "Đồi xanh" })
    await expect(view).toBeVisible()
    const [frame, layer] = await Promise.all([
      view.boundingBox(),
      view.locator("[data-slot=fill-view-image]").boundingBox(),
    ])
    expect(layer).toEqual(frame)
    const plain = page.locator("#view [data-slot=fill-view]").last()
    await expect(plain).toHaveAttribute("aria-hidden", "true")
    await expect(plain).toHaveCSS("background-image", /^radial-gradient/)
  })
})

test.describe("các kiểu nhỏ", () => {
  test("đúng cỡ Figma, chữ trong ô không bị cắt, Add lưu màu đang chọn", async ({
    page,
  }) => {
    await open(page)
    const box = section(page, "compact")
    const picker = (variant: string) =>
      box.locator(`[data-slot=color-picker][data-variant=${variant}]`)
    for (const [variant, width] of [
      ["swatches", 248],
      ["swatches-sm", 208],
      ["preview", 220],
      ["hue", 312],
      ["alpha", 312],
    ] as const)
      expect((await picker(variant).boundingBox())!.width, variant).toBe(width)
    expect((await picker("hue").boundingBox())!.height).toBe(52)
    // Kiểu nhỏ nhất không có ô %, mã luôn 6 số.
    await expect(
      picker("swatches").getByRole("textbox", { name: "Opacity percent" })
    ).toHaveCount(1)
    await expect(
      picker("swatches-sm").getByRole("textbox", { name: "Opacity percent" })
    ).toHaveCount(0)

    const saved = picker("swatches").getByRole("radio")
    await expect(saved).toHaveCount(16)
    const add = box.getByRole("button", { name: "Add to saved" })
    await add.click()
    await expect(saved).toHaveCount(16)
    const hue = picker("hue").getByRole("slider", { name: "Hue" })
    await hue.focus()
    await page.keyboard.press("Home")
    await expect(picker("hue")).toContainText("0°")
    await add.click()
    await expect(saved).toHaveCount(17)
    await expect(saved.last()).toBeChecked()

    const alpha = picker("alpha").getByRole("slider", { name: "Opacity" })
    await alpha.focus()
    await page.keyboard.press("Shift+ArrowLeft")
    await expect(picker("alpha")).toContainText("90%")
    await expect(
      picker("swatches").getByRole("textbox", { name: "Opacity percent" })
    ).toHaveValue("90%")
  })

  test("bộ màu chủ đề: tên màu theo ô đang chọn, Reset về màu đầu", async ({
    page,
  }) => {
    await open(page)
    const box = section(page, "swatch-sets")
    const group = box.getByRole("radiogroup", { name: "Brand" })
    await expect(group.getByRole("radio")).toHaveCount(17)
    await expect(box.getByText("Blue", { exact: true })).toBeVisible()
    await group.getByRole("radio", { name: "Violet" }).click()
    await expect(box.getByText("Violet", { exact: true })).toBeVisible()
    await box.getByRole("button", { name: "Reset" }).first().click()
    await expect(group.getByRole("radio", { name: "Blue" })).toBeChecked()
  })
})

test.describe("màn 320", () => {
  test.use({ viewport: { width: 320, height: 568 } })

  test("mã màu và phần trăm hiện đủ, bảng thả xuống nằm trọn trong màn", async ({
    page,
  }) => {
    await open(page)
    const cut = await section(page, "examples")
      .locator("input:not([type=range])")
      .evaluateAll((inputs) => {
        const text = inputs as HTMLInputElement[]
        return {
          total: text.length,
          cut: text
            .filter((el) => el.scrollWidth > el.clientWidth)
            .map((el) => `${el.getAttribute("aria-label")} ${el.value}`),
        }
      })
    expect(cut.total).toBeGreaterThan(15)
    expect(cut.cut).toEqual([])

    const inside = async (popup: Locator) => {
      await settled(popup)
      const r = (await popup.boundingBox())!
      expect(Math.round(r.x)).toBeGreaterThanOrEqual(8)
      expect(Math.round(r.y)).toBeGreaterThanOrEqual(8)
      expect(Math.round(r.x + r.width)).toBeLessThanOrEqual(312)
      expect(Math.round(r.y + r.height)).toBeLessThanOrEqual(560)
      return r
    }
    const fill = section(page, "fill-dropdown").locator("[data-trigger=button]")
    await boxOf(fill)
    await fill.click()
    await inside(page.getByRole("dialog", { name: "Bìa", exact: true }))
    await page.keyboard.press("Escape")

    const color = section(page, "dropdown").locator("[data-trigger=button]")
    await boxOf(color)
    await color.click()
    await inside(page.locator("[data-slot=color-picker-popover-content]"))
    await page.keyboard.press("Escape")

    const stop = section(page, "gradient").getByRole("button", {
      name: "Choose color of stop 1",
    })
    await boxOf(stop)
    await stop.click()
    const popup = page.getByRole("dialog", { name: "Choose color of stop 1" })
    const r = await inside(popup)
    // Nằm đè lên bảng gradient nên hiện trọn, không phải cuộn: đủ cả vùng màu, hai thanh, ô mã, màu đã lưu.
    expect(r.height).toBeGreaterThan(400)
    expect(
      await popup
        .locator("[data-slot=color-picker]")
        .evaluate((el) => el.scrollHeight - el.clientHeight)
    ).toBeLessThanOrEqual(1)
  })
})
