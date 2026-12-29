import { expect, test, type Page } from "@playwright/test"

import { copyText, pasted } from "./clipboard"
import { ready } from "./hydrated"
import { clickItem, settled } from "./settled"

// Table cell editor (docs/mapping/table-cell-editor.md): bảng là một điểm dừng Tab và đi bằng phím theo mẫu Grid của APG;
// sửa bằng Enter, F2, gõ thẳng; Enter lưu, Esc huỷ (không đóng hộp thoại), Tab sang ô kế; chép, dán; kiểm lỗi; số đo Figma.

const DOCS = "/docs/components/table-cell-editor"
const REVIEW = "/review/table-cell-editor"

const longGrid = (page: Page) => page.getByRole("grid", { name: "Bảng dài" })
const cell = (page: Page, name: string) =>
  longGrid(page).getByRole("button", { name, exact: true })

/** Chỗ đang đứng: "hàng,cột" trong bảng, kèm tên thẻ khi ô chỉ có chữ. */
const at = (page: Page) =>
  page.evaluate(() => {
    const el = document.activeElement
    const box = el?.closest("td, th") as HTMLTableCellElement | null
    if (!el || !box) return el?.textContent ?? ""
    const row = (box.parentElement as HTMLTableRowElement).rowIndex
    return `${row},${box.cellIndex}${el === box ? " ô" : ""}`
  })

async function open(page: Page, path: string) {
  await page.goto(path)
  await ready(page)
}

/** Bấm lần lượt từng phím, trả về chỗ đứng sau mỗi phím. */
async function walk(page: Page, keys: string[]) {
  const seen: string[] = []
  for (const key of keys) {
    await page.keyboard.press(key)
    seen.push(await at(page))
  }
  return seen
}

test("table grid: một điểm dừng Tab, Tab ra rồi vào lại đúng ô vừa đứng", async ({
  page,
}) => {
  await open(page, REVIEW)
  await expect(longGrid(page).locator('[tabindex="0"]')).toHaveCount(1)
  await page.getByRole("button", { name: "Trước bảng" }).focus()
  expect(await walk(page, ["Tab", "Tab", "Shift+Tab"])).toEqual([
    "0,0",
    "Sau bảng",
    "0,0",
  ])
  // Vùng cuộn của bảng có role grid không phải là một điểm dừng riêng.
  await expect(longGrid(page).locator("..")).not.toHaveAttribute(
    "tabindex",
    "0"
  )

  await cell(page, "Hàng 3").focus()
  expect(await walk(page, ["Tab", "Shift+Tab"])).toEqual(["Sau bảng", "3,1"])
  await expect(longGrid(page).locator('[tabindex="0"]')).toHaveCount(1)
})

test("table grid: mũi tên, Home, End, Page Up, Page Down, Ctrl", async ({
  page,
}) => {
  await open(page, REVIEW)
  await page.getByRole("button", { name: "Trước bảng" }).focus()
  await page.keyboard.press("Tab")
  // Tiêu đề chỉ có chữ (Ghi chú, Mã) thì bỏ qua; cột cuối có hai nút, đi qua từng nút; tới mép thì đứng yên.
  expect(
    await walk(page, [
      "ArrowRight",
      "ArrowRight",
      "ArrowDown",
      "ArrowRight",
      "ArrowRight",
      "ArrowRight",
      "ArrowRight",
      "ArrowRight",
    ])
  ).toEqual(["0,1", "0,1", "1,1", "1,2", "1,3 ô", "1,4", "1,4", "1,4"])
  await expect(
    longGrid(page).getByRole("row").nth(1).getByRole("button", { name: "Xoá" })
  ).toBeFocused()
  expect(await walk(page, ["ArrowDown"])).toEqual(["2,4"])
  await expect(
    longGrid(page).getByRole("row").nth(2).getByRole("button", { name: "Xoá" })
  ).toBeFocused()

  expect(
    await walk(page, [
      "Home",
      "End",
      "Control+Home",
      "Control+End",
      "Control+Home",
    ])
  ).toEqual(["2,0", "2,4", "0,0", "15,4", "0,0"])
  // Trong thân bảng: nhảy 10 hàng, không lên hàng tiêu đề.
  expect(
    await walk(page, ["ArrowDown", "PageDown", "PageDown", "PageUp", "PageUp"])
  ).toEqual(["1,0", "11,0", "15,0", "5,0 ô", "1,0"])
  // Qua hàng gộp cột vẫn nhớ cột cũ.
  await cell(page, "Ghi chú 4").focus()
  expect(await walk(page, ["ArrowDown", "ArrowDown"])).toEqual(["5,0 ô", "6,2"])
})

test("table grid: chữ viết từ phải sang trái thì mũi tên trái phải đổi chiều", async ({
  page,
}) => {
  await open(page, REVIEW)
  const grid = page.getByRole("grid", { name: "Bảng phải sang trái" })
  await grid.getByRole("button", { name: "An", exact: true }).focus()
  expect(await walk(page, ["ArrowLeft", "ArrowRight", "ArrowRight"])).toEqual([
    "1,1 ô",
    "1,0",
    "1,0",
  ])
})

test("table grid: sắp xếp, chọn hàng bằng phím; xoá hàng đang đứng thì focus sang hàng thế chỗ", async ({
  page,
}) => {
  await open(page, REVIEW)
  const grid = longGrid(page)
  await grid.getByRole("button", { name: "Tên" }).focus()
  await page.keyboard.press("Enter")
  await expect(grid.getByRole("columnheader", { name: "Tên" })).toHaveAttribute(
    "aria-sort",
    "ascending"
  )
  await expect(grid.getByRole("button", { name: "Tên" })).toBeFocused()
  expect(await walk(page, ["ArrowDown", "ArrowLeft"])).toEqual(["1,1", "1,0"])
  await page.keyboard.press("Space")
  await expect(grid.getByRole("row", { name: /Hàng 14/ })).toHaveAttribute(
    "aria-selected",
    "true"
  )

  const row = grid.getByRole("row", { name: /Hàng 13/ })
  await row.getByRole("button", { name: "Xoá" }).focus()
  await page.keyboard.press("Enter")
  await expect(row).toHaveCount(0)
  await expect(
    grid
      .getByRole("row", { name: /Hàng 12/ })
      .getByRole("button", { name: "Xoá" })
  ).toBeFocused()
  await expect(grid.locator('[tabindex="0"]')).toHaveCount(1)
})

test("table grid: rời menu của một ô bằng phím nào thì cũng vẫn đứng đúng nút đó của ô", async ({
  page,
}) => {
  await open(page, REVIEW)
  const grid = page.getByRole("grid", { name: "Bảng có menu" })
  const button = (name: string) =>
    grid.getByRole("button", { name, exact: true })
  const leaveMenu = async (key: string) => {
    await button("Menu An").focus()
    await page.keyboard.press("Enter")
    await expect(
      page.getByRole("menuitem", { name: "Sửa", exact: true })
    ).toBeFocused()
    await page.keyboard.press(key)
    await expect(page.getByRole("menu")).toHaveCount(0)
  }
  for (const key of ["Escape", "Shift+Tab"]) {
    await leaveMenu(key)
    await expect(button("Menu An")).toBeFocused()
    // Đúng một điểm dừng Tab, là nút đang đứng; mũi tên xuống tới cùng nút đó ở hàng dưới.
    await expect(grid.locator('[tabindex="0"]')).toHaveText(["Menu An"])
    await page.keyboard.press("ArrowDown")
    await expect(button("Menu Bình")).toBeFocused()
  }
  // Tab rời cả bảng; quay lại thì vào đúng nút đã mở menu.
  await leaveMenu("Tab")
  await expect(grid.locator(":focus")).toHaveCount(0)
  await page.keyboard.press("Shift+Tab")
  await expect(button("Menu An")).toBeFocused()

  // Popover: Shift+Tab về nút mở mà khung vẫn mở, Tab vào lại khung, Tab nữa thì rời bảng. Quay lại cũng vào đúng nút đó.
  const inside = page.getByRole("button", { name: "Sửa ghi chú" })
  await button("Ghi chú An").focus()
  await page.keyboard.press("Enter")
  await expect(inside).toBeFocused()
  await page.keyboard.press("Shift+Tab")
  await expect(button("Ghi chú An")).toBeFocused()
  await page.keyboard.press("Tab")
  await expect(inside).toBeFocused()
  await page.keyboard.press("Tab")
  await expect(inside).toHaveCount(0)
  await expect(grid.locator(":focus")).toHaveCount(0)
  await page.keyboard.press("Shift+Tab")
  await expect(button("Ghi chú An")).toBeFocused()
})

test("table cell input: Enter, F2, bấm để sửa; Enter lưu, Esc huỷ, bấm ra ngoài thì lưu", async ({
  page,
}) => {
  await open(page, REVIEW)
  await cell(page, "Hàng 1").focus()
  await page.keyboard.press("Enter")
  const input = longGrid(page).getByRole("textbox")
  await expect(input).toBeFocused()
  await expect(input).toHaveAccessibleName("Edit Tên, row Hàng 1")
  // Con trỏ ở cuối chữ cũ.
  await page.keyboard.type(" mới")
  await expect(input).toHaveValue("Hàng 1 mới")
  await page.keyboard.press("Escape")
  await expect(cell(page, "Hàng 1")).toBeFocused()

  await page.keyboard.press("F2")
  await page.keyboard.type("0  ")
  await page.keyboard.press("Enter")
  await expect(cell(page, "Hàng 10").first()).toBeFocused()
  expect(await walk(page, ["ArrowDown"])).toEqual(["2,1"])

  await cell(page, "Hàng 5").click()
  await page.keyboard.type(" sửa")
  await page.getByRole("button", { name: "Sau bảng" }).click()
  await expect(cell(page, "Hàng 5 sửa")).toBeVisible()
  await expect(page.getByRole("button", { name: "Sau bảng" })).toBeFocused()
})

test("table cell input: gõ thẳng thay giá trị, Delete xoá trắng, bộ gõ mở được ô", async ({
  page,
}) => {
  await open(page, REVIEW)
  await cell(page, "Ghi chú 1").focus()
  await page.keyboard.type("Xin")
  const input = longGrid(page).getByRole("textbox")
  await expect(input).toHaveValue("Xin")
  await page.keyboard.press("Enter")
  await expect(cell(page, "Xin")).toBeFocused()

  await page.keyboard.press("Delete")
  await expect(input).toHaveValue("")
  await page.keyboard.press("Enter")
  await expect(
    longGrid(page)
      .getByRole("row")
      .nth(1)
      .getByRole("button", { name: "Empty" })
  ).toBeFocused()

  // Bộ gõ tiếng Nhật trên Windows gửi phím Process: ô mở, chữ cũ được chọn hết để chữ mới thay vào.
  await cell(page, "Ghi chú 3").focus()
  await cell(page, "Ghi chú 3").evaluate((el) => {
    el.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Process", bubbles: true })
    )
  })
  await expect(input).toHaveValue("Ghi chú 3")
  expect(
    await input.evaluate((el: HTMLInputElement) => [
      el.selectionStart,
      el.selectionEnd,
    ])
  ).toEqual([0, 9])
  // Enter chốt chữ của bộ gõ (Safari: keyCode 229) chưa phải lệnh lưu.
  await input.evaluate((el) => {
    el.dispatchEvent(
      new KeyboardEvent("keydown", {
        key: "Enter",
        keyCode: 229,
        bubbles: true,
      })
    )
  })
  await expect(input).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(input).toHaveCount(0)
})

test("table cell input: Tab lưu rồi mở ô kế, dừng ở ô khác, Shift+Tab ngược lại, Esc thôi đi", async ({
  page,
}) => {
  await open(page, REVIEW)
  await cell(page, "Hàng 3").focus()
  await page.keyboard.press("Enter")
  await page.keyboard.type("x")
  const input = longGrid(page).getByRole("textbox")
  await page.keyboard.press("Tab")
  await expect(cell(page, "Hàng 3x")).toBeVisible()
  await expect(input).toHaveValue("Ghi chú 3")
  expect(await walk(page, ["Tab", "Tab", "Tab", "Tab", "Tab"])).toEqual([
    "3,3 ô",
    "3,4",
    "3,4",
    "4,0",
    "4,1",
  ])
  await expect(input).toHaveValue("Hàng 4")
  expect(await walk(page, ["Shift+Tab", "Shift+Tab"])).toEqual(["4,0", "3,4"])
  // Mũi tên chuyển về chế độ đi lại: Tab kế tiếp ra khỏi bảng.
  expect(await walk(page, ["ArrowLeft", "Tab"])).toEqual(["3,4", "Sau bảng"])
})

test("table cell input: chưa hợp lệ thì ở lại chế độ sửa và đọc câu lỗi", async ({
  page,
}) => {
  await open(page, REVIEW)
  await cell(page, "Hàng 2").focus()
  await page.keyboard.press("Backspace")
  await page.keyboard.press("Enter")
  const input = longGrid(page).getByRole("textbox")
  await expect(input).toBeFocused()
  await expect(input).toHaveAttribute("aria-invalid", "true")
  await expect(input).toHaveAccessibleDescription("Nhập tên.")
  const error = page.getByRole("alert").filter({ hasText: "Nhập tên." })
  await expect(error).toBeVisible()
  // Tab cũng không rời được ô chưa hợp lệ bằng phím; rời bằng chuột thì chữ và câu lỗi vẫn còn.
  await page.keyboard.press("Tab")
  await expect(input).toBeFocused()
  await page.getByRole("button", { name: "Sau bảng" }).click()
  await expect(error).toBeVisible()
  await input.click()
  await page.keyboard.type("Hai")
  await expect(error).toHaveCount(0)
  await page.keyboard.press("Enter")
  await expect(cell(page, "Hai")).toBeFocused()
})

test.describe("table cell input: chép và dán", () => {
  test("chép cả giá trị, dán vào ô khác, dán chữ chưa hợp lệ thì mở ô", async ({
    page,
  }) => {
    await open(page, REVIEW)
    await cell(page, "Hàng 5").focus()
    await page.keyboard.press("ControlOrMeta+c")
    await page.keyboard.press("ArrowRight")
    await page.keyboard.press("ControlOrMeta+v")
    await expect(
      longGrid(page)
        .getByRole("row", { name: /M5/ })
        .getByRole("button", { name: "Hàng 5" })
    ).toHaveCount(2)

    await copyText(page, "  hai\n dòng ")
    await cell(page, "Ghi chú 6").focus()
    await page.keyboard.press("ControlOrMeta+v")
    await expect(cell(page, "hai dòng")).toBeFocused()

    await open(page, DOCS)
    const grid = page.getByRole("grid", { name: "Nhóm dự án" })
    await grid.getByRole("button", { name: "Trần Bình" }).focus()
    await page.keyboard.press("ControlOrMeta+c")
    await page.keyboard.press("End")
    await page.keyboard.press("ControlOrMeta+v")
    await expect(grid.getByRole("textbox")).toHaveValue("Trần Bình")
    await expect(grid.getByRole("textbox")).toHaveAccessibleDescription(
      "Chỉ nhập số, không có dấu chấm."
    )
  })

  test("trang đang bôi đen chữ ở chỗ khác: dán vẫn vào ô đang đứng, chép thì chép chữ bôi đen", async ({
    page,
  }) => {
    await open(page, DOCS)
    const grid = page.getByRole("grid", { name: "Nhóm dự án" })
    const cell = (name: string) => grid.getByRole("button", { name })
    await copyText(page, "Đỗ Quyên")
    const title = page.getByRole("heading", { level: 1 })
    const mark = () =>
      title.evaluate((el) => getSelection()!.selectAllChildren(el))
    await mark()
    await cell("Trần Bình").focus()
    await page.keyboard.press("ControlOrMeta+v")
    await expect(cell("Đỗ Quyên")).toBeFocused()

    // Safari bỏ bôi đen khi focus sang chỗ khác nên bôi lại.
    await mark()
    await page.keyboard.press("ControlOrMeta+c")
    expect(await pasted(page)).toBe(await title.textContent())
    await page.evaluate(() => getSelection()!.removeAllRanges())
    await page.keyboard.press("ControlOrMeta+c")
    expect(await pasted(page)).toBe("Đỗ Quyên")
  })

  // Nút của ô vừa bị gỡ để thay bằng ô nhập; Firefox, Safari không báo blur lúc đó.
  test("đang mở ô để gõ: dán vào chỗ con trỏ như ô nhập thường", async ({
    page,
  }) => {
    await open(page, REVIEW)
    await copyText(page, " thêm")
    await cell(page, "Hàng 5").focus()
    await page.keyboard.press("Enter")
    const input = longGrid(page).getByRole("textbox")
    await expect(input).toBeFocused()
    await page.keyboard.press("End")
    await page.keyboard.press("ControlOrMeta+v")
    await expect(input).toHaveValue("Hàng 5 thêm")
    await page.keyboard.press("Escape")
    await expect(cell(page, "Hàng 5")).toBeFocused()
  })
})

test("Esc khi đang sửa chỉ huỷ sửa, không đóng hộp thoại (ô bảng, tiêu đề, thanh kéo, ô tìm)", async ({
  page,
}) => {
  await open(page, REVIEW)
  await page.getByRole("button", { name: "Mở hộp thoại" }).click()
  const dialog = page.getByRole("dialog")
  const closing = page.locator(
    "[role=dialog][data-ending-style], [role=dialog][data-closed]"
  )
  /** Hộp thoại đang đóng vẫn còn trong trang lúc chạy hiệu ứng, nên phải xem nó có bắt đầu đóng không. */
  const stillOpen = async () => {
    await page.waitForTimeout(100)
    await expect(closing).toHaveCount(0)
    await expect(dialog).toBeVisible()
  }

  const title = dialog.getByRole("textbox", { name: "Tên phòng" })
  await title.focus()
  await page.keyboard.type("x")
  await page.keyboard.press("Escape")
  await stillOpen()
  await expect(title).toHaveValue("Phòng 1")

  const slider = dialog.getByRole("slider")
  await slider.focus()
  await page.keyboard.press("Enter")
  await page.keyboard.type("9")
  await page.keyboard.press("Escape")
  await stillOpen()
  await expect(slider).toHaveValue("40")
  await expect(slider).toBeFocused()

  const search = dialog.getByRole("searchbox")
  await search.focus()
  await page.keyboard.press("Escape")
  await stillOpen()
  await expect(search).toHaveValue("")

  await settled(dialog)
  await dialog.getByRole("button", { name: "An", exact: true }).click()
  await page.keyboard.type("x")
  await page.keyboard.press("Escape")
  await stillOpen()
  await expect(
    dialog.getByRole("button", { name: "An", exact: true })
  ).toBeFocused()

  await page.keyboard.press("Escape")
  await expect(dialog).toHaveCount(0)
})

test("table cell editor: mũi tên không mở Select, Combobox; Enter, Alt + mũi tên mới mở", async ({
  page,
}) => {
  await open(page, DOCS)
  const grid = page.getByRole("grid", { name: "Nhóm dự án" })
  const role = grid.getByRole("combobox", { name: "Vai trò của Nguyễn An" })
  const skills = grid.getByRole("combobox", { name: "Kỹ năng của Nguyễn An" })
  await grid.getByRole("button", { name: "Nguyễn An" }).focus()
  await page.keyboard.press("ArrowRight")
  await expect(role).toBeFocused()
  await page.keyboard.press("ArrowDown")
  await expect(
    grid.getByRole("combobox", { name: "Vai trò của Trần Bình" })
  ).toBeFocused()
  await expect(page.getByRole("listbox")).toHaveCount(0)
  await page.keyboard.press("ArrowUp")
  await page.keyboard.press("Alt+ArrowDown")
  await clickItem(page.getByRole("option", { name: "Nghiên cứu" }))
  await expect(role).toHaveText("Nghiên cứu")
  await expect(role).toBeFocused()

  await page.keyboard.press("ArrowRight")
  await expect(skills).toBeFocused()
  // Ô ở đầu màn hình: đủ chỗ cho hộp chọn mở xuống dưới.
  await skills.evaluate((el) =>
    el.scrollIntoView({ block: "start", behavior: "instant" })
  )
  await page.keyboard.press("F2")
  // Bấm lúc hộp còn đang mở thì Playwright cuộn trang để thử lại, ô tụt xuống cuối màn và hộp lật lên trên.
  await settled(page.getByRole("dialog"))
  await clickItem(page.getByRole("option", { name: "Kiểm thử" }))
  await expect(page.getByText("Đã lưu kỹ năng của Nguyễn An.")).toBeVisible()
  // Hộp chọn canh theo mép trái của ô, nằm ngay dưới ô.
  const box = (await skills.locator("xpath=ancestor::td").boundingBox())!
  const popup = (await page.getByRole("dialog").boundingBox())!
  expect(Math.abs(popup.x - box.x)).toBeLessThanOrEqual(1)
  expect(popup.y - (box.y + box.height)).toBeGreaterThanOrEqual(0)
  expect(popup.y - (box.y + box.height)).toBeLessThanOrEqual(8)
  await page.keyboard.press("Escape")
  await expect(skills).toBeFocused()
})

test("trong Table thường: Tab tới từng ô sửa, ô readOnly không có nút", async ({
  page,
}) => {
  await open(page, DOCS)
  const table = page.getByRole("table", { name: "Bảng giá" })
  await table.getByRole("button", { name: "190.000 ₫" }).focus()
  await page.keyboard.press("Enter")
  await page.keyboard.press("ControlOrMeta+a")
  await page.keyboard.type("210000")
  await page.keyboard.press("Tab")
  await expect(table.getByRole("button", { name: "210.000 ₫" })).toBeVisible()
  await expect(table.getByRole("button", { name: "490.000 ₫" })).toBeFocused()
  await expect(table.getByRole("button")).toHaveCount(2)
  await expect(
    table.getByRole("rowheader", { name: "Cơ bản" })
  ).toHaveAttribute("scope", "row")
})

test("gõ xong bấm ra ngoài: giá trị tới nơi dùng trước, onBlur của ô nhập chạy sau", async ({
  page,
}) => {
  await open(page, REVIEW)
  const table = page.getByRole("table", { name: "Bảng thường" })
  await table.getByRole("button", { name: "100" }).click()
  await page.keyboard.type("5")
  await page.getByRole("button", { name: "Sau bảng" }).click()
  await expect(page.getByTestId("calls")).toHaveText("1005, rời ô")
})

test("số đo theo Figma: cao 48, 64, 72; ring bo 4, shadow bo 6, viền 2; màu đang đứng, đang gõ", async ({
  page,
}) => {
  await open(page, DOCS)
  for (const [size, height] of [
    ["xs", 48],
    ["sm", 64],
    ["md", 72],
  ] as const) {
    const row = page
      .getByRole("grid", { name: `Việc, cỡ ${size}` })
      .getByRole("rowheader")
      .first()
    expect((await row.boundingBox())!.height).toBe(height)
  }
  const look = (variant: string) =>
    page
      .getByRole("grid", { name: `Việc, ${variant}` })
      .getByRole("rowheader")
      .first()
      .evaluate((el) => {
        const style = getComputedStyle(el)
        const back = getComputedStyle(el, "::before")
        const token = (name: string) => {
          const probe = document.createElement("i")
          probe.style.color = `var(${name})`
          el.append(probe)
          const color = getComputedStyle(probe).color
          probe.remove()
          return color
        }
        const names = [
          "--color-bg-brand-primary-alt",
          "--color-bg-primary",
          "--color-border-brand",
          "--color-border-primary",
        ]
        const name = (color: string) =>
          names.find((n) => token(n) === color) ?? color
        return [
          style.borderRadius,
          style.outlineWidth,
          style.outlineStyle,
          name(style.outlineColor),
          name(back.backgroundColor),
          back.boxShadow !== "none",
        ]
      })
  for (const [variant, radius, focused, line, shadow] of [
    [
      "ring",
      "4px",
      "--color-bg-brand-primary-alt",
      "--color-border-brand",
      false,
    ],
    ["shadow", "6px", "--color-bg-primary", "--color-border-primary", true],
  ] as const) {
    const button = page
      .getByRole("grid", { name: `Việc, ${variant}` })
      .getByRole("button", { name: "Vẽ luồng đăng ký" })
    await button.focus()
    await page.keyboard.press("ArrowDown")
    await page.keyboard.press("ArrowUp")
    expect(await look(variant)).toEqual([
      radius,
      "2px",
      "solid",
      "--color-border-brand",
      focused,
      false,
    ])
    await page.keyboard.press("Enter")
    expect(await look(variant)).toEqual([
      radius,
      "2px",
      "solid",
      line,
      "--color-bg-primary",
      shadow,
    ])
    await page.keyboard.press("Escape")
  }
})
