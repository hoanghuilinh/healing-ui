import { readFile } from "node:fs/promises"
import { expect, test, type Locator, type Page } from "@playwright/test"

import { allowCopy, pasted } from "./clipboard"
import { ready } from "./hydrated"
import { clickItem, settled } from "./settled"

// Block Data table 01 đến 05 (Figma Table 1227:110587, Table cell editor 13806:22078): sắp xếp, chọn hàng, xoá có hoàn tác, lọc, phân
// trang, xuất tệp, sửa tại ô. Sau mỗi thao tác focus phải ở chỗ dùng tiếp được, không rơi về đầu trang.

const open = async (page: Page, name: string, width = 1280) => {
  await page.setViewportSize({ width, height: 900 })
  await page.goto(`/view/${name}`)
  await ready(page)
}

/** Vùng cuộn của bảng, mang tên của thẻ: nơi nhận focus khi nút vừa bấm biến mất. */
const region = (page: Page, name: string) =>
  page.getByRole("region", { name, exact: true })
/** Số mục ở cạnh tiêu đề: "48 members", "2 of 48 members". */
const count = (page: Page) => page.getByRole("status").first()
/** Tên hàng, theo thứ tự đang hiện. */
const names = (page: Page) => page.getByRole("rowheader")
const pick = (page: Page, name: string) =>
  page.getByRole("checkbox", { name: `Select ${name}`, exact: true })
const selectedRows = (page: Page) =>
  page.locator("tbody tr[aria-selected=true]")
const bar = (page: Page) => page.getByRole("toolbar", { name: /^Actions for/ })
const button = (scope: Page | Locator, name: string | RegExp) =>
  scope.getByRole("button", { name, exact: true }).filter({ visible: true })
const column = (page: Page, name: string) =>
  page.getByRole("columnheader", { name, exact: true })
const next = (page: Page) => button(page, /^Next( page)?$/)
const toasts = (page: Page) => page.locator("[data-sonner-toaster]")
/** Chờ menu của hàng này mở xong: menu của hàng khác có thể còn đang đóng. */
const menuOpen = (page: Page, row: string) =>
  settled(page.getByRole("menu", { name: `Actions for ${row}`, exact: true }))

/** Bấm nút tải rồi trả về các dòng của tệp CSV, không kể BOM. */
async function download(page: Page, trigger: Locator) {
  const [file] = await Promise.all([
    page.waitForEvent("download"),
    trigger.click(),
  ])
  const text = await readFile(await file.path(), "utf8")
  return {
    name: file.suggestedFilename(),
    lines: text.replace(/^\uFEFF/, "").split("\r\n"),
  }
}

test("block data-table-01: sắp theo cột, giữ Shift chọn cả khoảng, lựa chọn giữ qua trang, chọn hết 48 người", async ({
  page,
}) => {
  await open(page, "data-table-01")
  await expect(names(page).first()).toContainText("Adem Lane")
  await expect(column(page, "Name")).toHaveAttribute("aria-sort", "ascending")
  const added = column(page, "Date added")
  await added.getByRole("button").click()
  await expect(names(page).first()).toContainText("Rayhan Zua")
  await added.getByRole("button").click()
  await expect(added).toHaveAttribute("aria-sort", "descending")
  await expect(names(page).first()).toContainText("Phoenix Baker")

  await pick(page, "Lana Steiner").click()
  await pick(page, "Drew Cano").click({ modifiers: ["Shift"] })
  await expect(selectedRows(page)).toHaveCount(5)
  expect(await page.evaluate(() => String(getSelection()))).toBe("")
  await expect(bar(page)).toHaveAccessibleName("Actions for 5 members")
  await expect(pick(page, "Drew Cano")).toBeFocused()

  await next(page).click()
  await expect(selectedRows(page)).toHaveCount(0)
  await pick(page, "Alisa Hester").click()
  // Sắp lại thì xem từ trang đầu.
  await added.getByRole("button").click()
  await added.getByRole("button").click()
  await expect(names(page).first()).toContainText("Phoenix Baker")
  await expect(selectedRows(page)).toHaveCount(5)
  await expect(bar(page)).toHaveAccessibleName("Actions for 6 members")

  await pick(page, "all rows on this page").click()
  await button(page, "Select all 48").click()
  await expect(bar(page)).toHaveAccessibleName("Actions for 48 members")
  // Nút Select all vừa bấm biến mất: focus về nút đầu của thanh. Esc bỏ chọn, thanh mất thì focus về bảng.
  await expect(
    button(page, "Clear selection, 48 members selected")
  ).toBeFocused()
  await page.keyboard.press("Escape")
  await expect(bar(page)).toHaveCount(0)
  await expect(selectedRows(page)).toHaveCount(0)
  await expect(pick(page, "all rows on this page")).toBeFocused()
})

test("block data-table-01: xoá nhiều hàng rồi hoàn tác; xoá bằng phím thì focus sang nút đó ở hàng thế chỗ", async ({
  page,
}) => {
  await open(page, "data-table-01")
  await pick(page, "Alisa Hester").click()
  await pick(page, "Andi Lane").click()
  await button(page, "Remove 2 members").click()
  await expect(count(page)).toHaveText("46 members")
  await expect(bar(page)).toHaveCount(0)
  await expect(pick(page, "all rows on this page")).toBeFocused()
  await expect(toasts(page)).toContainText("2 members removed")
  await button(page, "Undo").click()
  await expect(count(page)).toHaveText("48 members")
  await expect(pick(page, "Alisa Hester")).not.toBeChecked()
  await expect(pick(page, "all rows on this page")).toBeFocused()

  await button(page, "Remove Andi Lane").focus()
  await page.keyboard.press("Enter")
  await expect(button(page, "Remove Ava Wright")).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(button(page, "Remove Billie Wright")).toBeFocused()
  // Mỗi lúc chỉ một thông báo: của lần xoá mới nhất.
  await expect(toasts(page).getByText("removed")).toHaveText([
    "Ava Wright removed",
  ])

  // Xoá hết trang cuối: lùi về trang trước, focus vẫn ở vị trí cũ trên màn hình.
  await button(page, "Last page").click()
  await expect(names(page)).toHaveCount(6)
  await button(page, /^Remove/)
    .first()
    .focus()
  for (let left = 5; left > 0; left--) {
    await page.keyboard.press("Enter")
    await expect(names(page)).toHaveCount(left)
  }
  await page.keyboard.press("Enter")
  await expect(names(page)).toHaveCount(10)
  await expect(count(page)).toHaveText("40 members")
  await expect(button(page, /^Remove/).first()).toBeFocused()
})

test("block data-table-01: hộp thoại mời và sửa báo lỗi từng ô, lưu xong focus về chỗ cũ", async ({
  page,
}) => {
  await open(page, "data-table-01")
  const invite = page.getByRole("dialog", { name: "Invite member" })
  await button(page, "Invite member").click()
  await settled(invite)
  const name = invite.getByRole("textbox", { name: "Name" })
  const email = invite.getByRole("textbox", { name: "Email" })
  await button(invite, "Send invite").click()
  await expect(name).toBeFocused()
  await expect(name).toHaveAccessibleDescription("Enter a name.")
  await expect(email).toHaveAccessibleDescription("Enter an email.")
  await name.fill("Aaron Silva")
  await email.fill("aaron")
  await button(invite, "Send invite").click()
  await expect(email).toHaveAccessibleDescription(
    "Enter an email like name@example.com."
  )
  await expect(email).toBeFocused()
  await invite.getByRole("checkbox", { name: "Design" }).click()
  await email.fill("aaron@example.com")
  await page.keyboard.press("Enter")
  await expect(invite).toHaveCount(0)
  await expect(toasts(page)).toContainText("Invite sent to aaron@example.com")
  await expect(count(page)).toHaveText("49 members")
  await expect(button(page, "Invite member")).toBeFocused()
  const row = page.getByRole("row").filter({ hasText: "Aaron Silva" })
  await expect(row).toContainText("InvitedEditorJan 6, 2026Design")

  // Đổi tên làm hàng sang trang khác: nút Edit không còn nên focus về bảng.
  await button(page, "Edit Alisa Hester").click()
  const edit = page.getByRole("dialog", { name: "Edit member" })
  await settled(edit)
  await expect(edit.getByRole("textbox", { name: "Email" })).toHaveValue(
    "alisa@example.com"
  )
  await edit.getByRole("textbox", { name: "Name" }).fill("Zoe Hester")
  await button(edit, "Save changes").click()
  await expect(edit).toHaveCount(0)
  await expect(page.getByRole("rowheader", { name: "Hester" })).toHaveCount(0)
  await expect(region(page, "Team members")).toBeFocused()
})

test("block data-table-01: lọc thì về trang đầu và đếm lại; không còn hàng thì ẩn chân bảng, khoá Export; bỏ lọc trả focus về bảng", async ({
  page,
}) => {
  await open(page, "data-table-01")
  const pages = page.getByRole("navigation", { name: "Pagination" })
  await button(page, "Page 3").click()
  await page.keyboard.press("ControlOrMeta+k")
  await page.keyboard.type("lane")
  await expect(count(page)).toHaveText("2 of 48 members")
  await expect(names(page)).toHaveText([/^ALAdem Lane/, /^ALAndi Lane/])
  await expect(pages).toContainText("Page 1 of 1")

  await page.getByRole("searchbox").fill("zzz")
  await expect(
    page.getByRole("heading", { name: "No members match" })
  ).toBeVisible()
  await expect(pages).toHaveCount(0)
  await expect(button(page, "Export")).toBeDisabled()
  await button(page, "Clear filters").click()
  await expect(count(page)).toHaveText("48 members")
  await expect(region(page, "Team members")).toBeFocused()

  // Cột Teams có nhiều giá trị: hàng khớp khi một trong số đó khớp (Finance không đứng đầu ở hàng nào).
  await button(page, "Filters").click()
  await button(page, "Add filter").click()
  const menu = page.getByRole("dialog", { name: "Filters" })
  await settled(menu)
  await menu.getByRole("combobox", { name: "Field" }).click()
  await clickItem(page.getByRole("option", { name: "Team" }))
  await menu.getByRole("combobox").last().click()
  await clickItem(page.getByRole("option", { name: "Finance" }))
  await button(page, "Apply").last().click()
  await expect(page.getByRole("option")).toHaveCount(0)
  await button(menu, "Apply").click()
  await expect(menu).toHaveCount(0)
  await expect(count(page)).toHaveText("24 of 48 members")
  // Từ nhóm thứ tư trở đi nằm trong "+2", vẫn có chữ cho trình đọc màn hình.
  await expect(
    page.locator("tbody tr").filter({ hasText: "Finance" })
  ).toHaveCount(10)
  await button(page, "Clear").click()
  await expect(count(page)).toHaveText("48 members")
})

test("block data-table-01: ẩn cột, tải lại, số hàng mỗi trang, gõ số trang, xuất đúng các hàng đang lọc theo thứ tự đang sắp", async ({
  page,
}) => {
  await open(page, "data-table-01")
  const options = button(page, "Table options")
  await options.click()
  await clickItem(page.getByRole("menuitemcheckbox", { name: "Role" }))
  await expect(column(page, "Role")).toHaveCount(0)
  await clickItem(page.getByRole("menuitem", { name: "Refresh" }))
  await expect(page.locator("table[aria-busy=true]")).toBeVisible()
  await expect(page.locator("table[aria-busy=true]")).toHaveCount(0)
  await expect(options).toBeFocused()

  const input = page.getByRole("textbox", { name: "Page number" })
  const pages = page.getByRole("navigation", { name: "Pagination" })
  await input.fill("3")
  await page.keyboard.press("Enter")
  await expect(pages).toContainText("Page 3 of 5")
  await expect(input).toBeFocused()
  await input.fill("99")
  await page.keyboard.press("Tab")
  await expect(pages).toContainText("Page 5 of 5")
  await expect(next(page)).toBeDisabled()
  await page.getByRole("combobox", { name: "Rows per page" }).click()
  await clickItem(page.getByRole("option", { name: "20" }))
  // Hàng thứ 41 vẫn trong tầm mắt.
  await expect(pages).toContainText("Page 3 of 3")
  await expect(names(page)).toHaveCount(8)

  await column(page, "Date added").getByRole("button").click()
  await page.getByRole("searchbox").fill("lane")
  const { name, lines } = await download(page, button(page, "Export"))
  expect(name).toBe("team-members.csv")
  expect(lines[0]).toBe("Name,Email,Status,Role,Date added,Teams")
  expect(lines.slice(1).map((line) => line.split(",")[0])).toEqual([
    "Adem Lane",
    "Andi Lane",
  ])
})

test("block data-table-02: ô Sort by và tiêu đề cột là một; ô chọn trên thanh lọc ngay, Clear giữ focus", async ({
  page,
}) => {
  await open(page, "data-table-02")
  const sort = page.getByRole("combobox", { name: "Sort by" })
  await expect(names(page).first()).toHaveText("#3066")
  await sort.click()
  await clickItem(page.getByRole("option", { name: "Highest amount" }))
  await expect(column(page, "Amount")).toHaveAttribute(
    "aria-sort",
    "descending"
  )
  await column(page, "Amount").getByRole("button").click()
  await expect(sort).toContainText("Lowest amount")
  await column(page, "Invoice").getByRole("button").click()
  await expect(sort).toContainText("Oldest first")

  const clear = button(page, "Clear")
  await expect(clear).toBeDisabled()
  await page.getByRole("combobox", { name: "Status" }).click()
  await clickItem(page.getByRole("option", { name: "Refunded" }))
  await expect(count(page)).toHaveText(/^\d+ of 100 invoices$/)
  await expect(page.locator("tbody tr").first()).toContainText("Refunded")
  await clear.click()
  await expect(count(page)).toHaveText("100 invoices")
  await expect(clear).toBeFocused()

  await button(page, "Delete invoice #2967").focus()
  await page.keyboard.press("Enter")
  await expect(toasts(page)).toContainText("Invoice #2967 deleted")
  await expect(button(page, "Delete invoice #2968")).toBeFocused()
})

test("block data-table-03: Today, khoảng có sẵn và lịch cùng một giá trị; xoá từ menu của hàng thì focus sang menu hàng thế chỗ", async ({
  page,
}) => {
  await open(page, "data-table-03")
  const company = await names(page).first().locator("a").textContent()
  await expect(
    page.getByRole("meter", { name: `${company} license use` })
  ).toHaveAttribute("aria-valuetext", /^\d+%$/)
  const since = page.getByRole("combobox", { name: "Customer since" })
  await button(page, "Today").click()
  await expect(since).toHaveText("Today")
  await since.click()
  await clickItem(page.getByRole("option", { name: "Last 365 days" }))
  await expect(count(page)).toHaveText(/^\d+ of 34 companies$/)
  await button(page, "Clear").click()
  await expect(since).toHaveText("Any time")
  await expect(region(page, "Companies")).toBeFocused()

  // Gói sắp theo cỡ, không theo bảng chữ cái: Starter, Business, Enterprise.
  await column(page, "Plan").getByRole("button").click()
  await expect(page.locator("tbody tr").first()).toContainText("Starter")
  await column(page, "Plan").getByRole("button").click()
  await expect(page.locator("tbody tr").first()).toContainText("Enterprise")
  await column(page, "Company").getByRole("button").click()

  const menuOf = (name: string) => button(page, `Actions for ${name}`)
  const shown = await names(page).locator("a").allTextContents()
  await menuOf(shown[1]).focus()
  await page.keyboard.press("Enter")
  await expect(page.getByRole("menuitem", { name: "Open" })).toBeFocused()
  await page.keyboard.press("End")
  await page.keyboard.press("Enter")
  await expect(count(page)).toHaveText("33 companies")
  await expect(menuOf(shown[2])).toBeFocused()
  await page.keyboard.press("Enter")
  await menuOpen(page, shown[2])
  await clickItem(page.getByRole("menuitem", { name: "Delete" }))
  await expect(count(page)).toHaveText("32 companies")
  await expect(menuOf(shown[3])).toBeFocused()
  await button(page, "Undo").click()
  await expect(names(page).nth(1).locator("a")).toHaveText(shown[2])
})

test.describe("data-table-04", () => {
  test.beforeEach(({ context }) => allowCopy(context))

  test("block data-table-04: tệp tải lên hiện ngay ở đầu bảng dù đang lọc; chép link một tệp, nhiều tệp; xoá có hoàn tác", async ({
    page,
  }) => {
    await open(page, "data-table-04")
    await page.getByRole("combobox", { name: "Type" }).click()
    await clickItem(page.getByRole("option", { name: "Design" }))
    await expect(count(page)).toHaveText(/^\d+ of 36 files$/)
    const [chooser] = await Promise.all([
      page.waitForEvent("filechooser"),
      button(page, "Upload").click(),
    ])
    const file = (name: string, size: number) => ({
      name,
      mimeType: "application/octet-stream",
      buffer: Buffer.alloc(size),
    })
    await chooser.setFiles([file("Contract.pdf", 2048), file("notes.xyz", 300)])
    await expect(count(page)).toHaveText("38 files")
    const rows = page.locator("tbody tr")
    await expect(rows.nth(0)).toContainText("Contract.pdfUploads2 KBDocument")
    await expect(rows.nth(1)).toContainText("notes.xyzUploads300 BOther")

    await button(page, "Actions for notes.xyz").click()
    await menuOpen(page, "notes.xyz")
    await clickItem(page.getByRole("menuitem", { name: "Copy link" }))
    await expect(toasts(page)).toContainText("Link copied")
    expect(await pasted(page)).toMatch(/\/view\/data-table-04#f38$/)

    await pick(page, "Contract.pdf").click()
    await pick(page, "notes.xyz").click()
    await button(page, "Copy links 2 files").click()
    await expect(toasts(page)).toContainText("2 links copied")
    expect((await pasted(page)).split("\n")).toHaveLength(2)
    await button(page, "Delete 2 files").click()
    await expect(count(page)).toHaveText("36 files")
    await button(page, "Undo").click()
    await expect(count(page)).toHaveText("38 files")
  })
})

test("block data-table-05: thêm một hàng và điền hết bằng bàn phím", async ({
  page,
}) => {
  await open(page, "data-table-05")
  const said = page.getByRole("status").last()
  const row = page.locator("tbody tr").first()
  const field = page.locator(":focus")
  await button(page, "Add product").click()
  await expect(count(page)).toHaveText("11 products")
  await expect(field).toHaveAccessibleName("Edit Product, row Product name")
  await page.keyboard.type("Walnut side table")
  await page.keyboard.press("Tab")
  await expect(said).toHaveText("Saved: name of Walnut side table")
  await expect(field).toHaveAccessibleName("Category of Walnut side table")

  // Chọn trong danh sách bằng cách gõ chữ đầu; Tab tiếp vẫn đi trong hàng.
  await page.keyboard.press("Enter")
  await settled(page.getByRole("listbox"))
  await page.keyboard.type("Dec")
  await page.keyboard.press("Enter")
  await expect(field).toHaveText("Decor")
  await expect(page.getByRole("listbox")).toHaveCount(0)
  await page.keyboard.press("Tab")
  await expect(field).toHaveAccessibleName("Tags of Walnut side table")
  await page.keyboard.press("Enter")
  await clickItem(page.getByRole("option", { name: "Handmade" }))
  await page.keyboard.press("Escape")
  await expect(field).toHaveText("Handmade")

  // Tồn kho: Esc bỏ thay đổi, Enter lưu cả hai số một lần.
  await page.keyboard.press("ArrowRight")
  await expect(field).toHaveText("Store0Warehouse0")
  const stock = page.getByRole("dialog", { name: "Stock of Walnut side table" })
  for (const [key, shown] of [
    ["Escape", "Store0Warehouse0"],
    ["Enter", "Store7Warehouse12"],
  ]) {
    await page.keyboard.press("Enter")
    await settled(stock)
    await stock.getByRole("textbox", { name: "Store" }).fill("7")
    await stock.getByRole("textbox", { name: "Warehouse" }).fill("12")
    await page.keyboard.press(key)
    await expect(stock).toHaveCount(0)
    await expect(field).toHaveText(shown)
  }

  // Giá: chữ không phải số thì ở lại ô và báo lỗi; chép "$1,149.50" từ nơi khác vẫn đọc được.
  await page.keyboard.press("ArrowRight")
  await page.keyboard.type("abc")
  await page.keyboard.press("Enter")
  await expect(field).toHaveAccessibleDescription("Enter a price like 24.90.")
  await field.fill("$1,149.50")
  await page.keyboard.press("Enter")
  await expect(field).toHaveText("$1,149.50")
  await expect(row).toContainText("P-1011Decor")

  const { lines } = await download(page, button(page, "Export"))
  expect(lines.slice(0, 2)).toEqual([
    "SKU,Product,Category,Tags,Store,Warehouse,Price",
    "P-1011,Walnut side table,Decor,Handmade,7,12,1149.5",
  ])
})

test("block data-table-05: hoàn tác bằng phím và nút, nhân bản, xoá từ menu; focus không ra khỏi bảng", async ({
  page,
}) => {
  await open(page, "data-table-05")
  const said = page.getByRole("status").last()
  const field = page.locator(":focus")
  await expect(button(page, "Undo")).toBeDisabled()

  await page.getByRole("button", { name: "$389.00", exact: true }).focus()
  await page.keyboard.type("400")
  await page.keyboard.press("Enter")
  await expect(field).toHaveText("$400.00")
  await page.keyboard.press("ControlOrMeta+z")
  await expect(field).toHaveText("$389.00")
  await expect(said).toHaveText("Undone: price of Oak lounge chair")
  await page.keyboard.press("ControlOrMeta+Shift+z")
  await expect(field).toHaveText("$400.00")
  await button(page, "Undo").click()
  await expect(said).toHaveText("Undone: price of Oak lounge chair")
  // Hết bước để lùi: nút tắt mà vẫn giữ focus.
  await expect(button(page, "Undo")).toBeFocused()
  await expect(button(page, "Undo")).toBeDisabled()

  await button(page, "Actions for Linen sofa").focus()
  await page.keyboard.press("Enter")
  await menuOpen(page, "Linen sofa")
  await clickItem(page.getByRole("menuitem", { name: "Duplicate" }))
  await expect(count(page)).toHaveText("11 products")
  await expect(field).toHaveValue("Linen sofa copy")
  await expect(field).toHaveAccessibleName("Edit Product, row Linen sofa copy")
  await page.keyboard.press("Escape")
  await page.keyboard.press("End")
  await expect(field).toHaveAccessibleName("Actions for Linen sofa copy")
  await page.keyboard.press("Enter")
  await menuOpen(page, "Linen sofa copy")
  await page.keyboard.press("End")
  await page.keyboard.press("Enter")
  await expect(count(page)).toHaveText("10 products")
  await expect(field).toHaveAccessibleName("Actions for Folding stool")

  // Xoá hết: bảng nhường chỗ cho trạng thái trống, focus về nút thêm.
  for (let left = 9; left >= 0; left--) {
    // Tìm menu theo tên: menu của hàng vừa xoá có thể còn đang đóng.
    const actions = button(page, /^Actions for/).first()
    const name = (await actions.getAttribute("aria-label"))!
    await actions.click()
    const menu = page.getByRole("menu", { name, exact: true })
    await settled(menu)
    await menu.getByRole("menuitem", { name: "Delete" }).click()
    await expect(count(page)).toHaveText(
      `${left} product${left === 1 ? "" : "s"}`
    )
  }
  await expect(
    page.getByRole("heading", { name: "No products yet" })
  ).toBeVisible()
  await expect(button(page, "Export")).toBeDisabled()
  await expect(button(page, "Add product")).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(field).toHaveAccessibleName("Edit Product, row Product name")
})

test("block data-table: từ 1024 bảng nằm gọn trong thẻ ở mọi trang; màn hẹp cuộn trong thẻ, trang không cuộn ngang", async ({
  page,
}) => {
  const overflow = () =>
    page.evaluate(() => {
      const scroll = document.querySelector("[data-slot=table-scroll]")!
      const root = document.documentElement
      return [
        scroll.scrollWidth - scroll.clientWidth,
        root.scrollWidth - root.clientWidth,
      ]
    })
  for (const n of [1, 2, 3, 4, 5]) {
    const name = `data-table-0${n}`
    await open(page, name, 1024)
    for (let current = 1; ; current++) {
      expect(await overflow(), `${name} trang ${current}`).toEqual([0, 0])
      if (n === 5 || !(await next(page).isEnabled())) break
      await next(page).click()
    }
    await page.setViewportSize({ width: 320, height: 900 })
    await expect.poll(async () => (await overflow())[1], name).toBe(0)
  }
})

test("block data-table: điện thoại vẫn sắp xếp, lọc, bỏ lọc, đổi số hàng, thao tác hàng loạt; thông báo không che thanh chọn hàng", async ({
  page,
}) => {
  await open(page, "data-table-02", 375)
  await column(page, "Invoice").getByRole("button").click()
  await expect(names(page).first()).toHaveText("#2967")
  await button(page, "Table options").click()
  await clickItem(page.getByRole("menuitemradio", { name: "20" }))
  await page.keyboard.press("Escape")
  await expect(names(page)).toHaveCount(20)

  await button(page, "Search invoices").click()
  await page.keyboard.type("lana")
  await expect(count(page)).toHaveText(/^\d+ of 100 invoices$/)
  await button(page, "Clear").click()
  await expect(count(page)).toHaveText("100 invoices")
  await expect(region(page, "Invoices")).toBeFocused()

  await button(page, "Delete invoice #2967").click()
  const toast = toasts(page).locator("[data-sonner-toast]")
  await expect(toast).toContainText("Invoice #2967 deleted")
  await page
    .getByRole("checkbox", { name: "Select invoice #2968" })
    .scrollIntoViewIfNeeded()
  await pick(page, "invoice #2968").click()
  const gap = async () => {
    const [above, below] = await Promise.all([
      toast.boundingBox(),
      bar(page).boundingBox(),
    ])
    return Math.round(below!.y - (above!.y + above!.height))
  }
  await expect.poll(gap).toBeGreaterThanOrEqual(8)
  await button(page, "Delete 1 invoice").click()
  await expect(count(page)).toHaveText("98 invoices")
})
